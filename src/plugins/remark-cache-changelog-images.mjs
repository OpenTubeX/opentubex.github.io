import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import { copyFile, mkdir, readdir, rename, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { promisify } from 'node:util';
import { fromHtml } from 'hast-util-from-html';
import { toHtml } from 'hast-util-to-html';
import sharp from 'sharp';
import { visit } from 'unist-util-visit';
import { githubHeaders } from '../lib/github.ts';

// Images from other hosts stay remote.
const ALLOWED_HOSTS = new Set([
	'github.com',
	'private-user-images.githubusercontent.com',
	'raw.githubusercontent.com',
	'user-images.githubusercontent.com',
]);

const ALLOWED_DOWNLOAD_HOSTS = new Set([
	...ALLOWED_HOSTS,
	'github-production-user-asset-6210df.s3.amazonaws.com',
	'release-assets.githubusercontent.com',
]);

// SVGs are rasterized like every other format, so their active content never
// becomes a same-origin navigable asset on the site.
const SUPPORTED_TYPES = new Set(['image/gif', 'image/jpeg', 'image/png', 'image/svg+xml', 'image/webp']);
const SUPPORTED_FORMATS = new Set(['gif', 'jpeg', 'png', 'svg', 'webp']);
// SVGs render at twice their size (144 DPI) so they stay sharp on high-density screens.
const SVG_SUFFIX = '@2x.optimized.webp';
const OPTIMIZED_SUFFIX = '.optimized.webp';
const VIDEO_TYPES = new Map([
	['video/mp4', '.mp4'],
	['video/webm', '.webm'],
	['video/quicktime', '.mov'],
]);
const MAX_CONCURRENT_DOWNLOADS = 3;
const MAX_DOWNLOAD_ATTEMPTS = 3;
const MAX_ASSET_BYTES = 100 * 1024 * 1024;

const cacheDirectory = resolve('.cache/changelog-images');
const publicDirectory = resolve('public/changelog-images');
const previousImagesDirectory = process.env.OPENTUBEX_PREVIOUS_SITE
	? resolve(process.env.OPENTUBEX_PREVIOUS_SITE, 'changelog-images')
	: undefined;
const downloads = new Map();
const run = promisify(execFile);
let activeDownloads = 0;
const downloadWaiters = [];

async function withDownloadSlot(job) {
	while (activeDownloads >= MAX_CONCURRENT_DOWNLOADS) {
		await new Promise((resolveWaiter) => downloadWaiters.push(resolveWaiter));
	}
	activeDownloads += 1;
	try {
		return await job();
	} finally {
		activeDownloads -= 1;
		downloadWaiters.shift()?.();
	}
}

function isAllowedUrl(value, hosts = ALLOWED_HOSTS) {
	try {
		const url = new URL(value);
		return url.protocol === 'https:' && hosts.has(url.hostname);
	} catch {
		return false;
	}
}

function cacheKey(url) {
	const attachment = url.match(/\/user-attachments\/assets\/([a-f0-9-]+)/i);
	if (attachment) return attachment[1];
	return createHash('sha1').update(url).digest('hex').slice(0, 20);
}

function formatDownloadError(url, error) {
	const message = error instanceof Error ? error.message : String(error);
	const cause =
		error instanceof Error && error.cause != null
			? ` (${error.cause instanceof Error ? error.cause.message : error.cause})`
			: '';
	return `Failed to download ${url}: ${message}${cause}`;
}

async function fetchAsset(url, accept) {
	return withDownloadSlot(async () => {
		let lastError;
		for (let attempt = 1; attempt <= MAX_DOWNLOAD_ATTEMPTS; attempt += 1) {
			try {
				const response = await fetch(url, {
					headers: githubHeaders(accept),
					redirect: 'follow',
					signal: AbortSignal.timeout(30_000),
				});
				if (!response.ok) throw new Error(`HTTP ${response.status}`);
				if (!isAllowedUrl(response.url, ALLOWED_DOWNLOAD_HOSTS)) {
					throw new Error(`Blocked asset host after redirect: ${response.url}`);
				}
				if (Number(response.headers.get('content-length')) > MAX_ASSET_BYTES) {
					throw new Error(`Asset exceeds ${MAX_ASSET_BYTES} byte limit`);
				}
				// The header can be missing, so count what arrives too.
				const chunks = [];
				let receivedBytes = 0;
				for await (const chunk of response.body) {
					receivedBytes += chunk.byteLength;
					if (receivedBytes > MAX_ASSET_BYTES) throw new Error(`Asset exceeds ${MAX_ASSET_BYTES} byte limit`);
					chunks.push(chunk);
				}
				return {
					bytes: Buffer.concat(chunks),
					contentType: response.headers.get('content-type')?.split(';')[0]?.trim(),
					downloadHost: new URL(response.url).hostname,
				};
			} catch (error) {
				lastError = error;
				if (attempt < MAX_DOWNLOAD_ATTEMPTS) await delay(250 * 2 ** (attempt - 1));
			}
		}
		throw lastError;
	});
}

/** Share one download between all uses of a file, but let a failed one be tried again. */
function memoized(key, job) {
	if (!downloads.has(key)) {
		downloads.set(key, job().catch((error) => {
			downloads.delete(key);
			throw error;
		}));
	}
	return downloads.get(key);
}

/** Publish a file from the cache or the previous deployment under one of these names. */
async function restore(filenames) {
	await mkdir(cacheDirectory, { recursive: true });
	await mkdir(publicDirectory, { recursive: true });
	for (const directory of [cacheDirectory, previousImagesDirectory]) {
		const files = directory ? await readdir(directory).catch((error) => {
			if (error?.code === 'ENOENT') return [];
			throw error;
		}) : [];
		const file = filenames.find((name) => files.includes(name));
		if (!file) continue;
		if (directory !== cacheDirectory) await copyFile(resolve(directory, file), resolve(cacheDirectory, file));
		await copyFile(resolve(cacheDirectory, file), resolve(publicDirectory, file));
		return file;
	}
}

/** Write through a temporary file, so an interrupted build leaves no partial file in the cache. */
async function store(filename, write) {
	const path = resolve(cacheDirectory, filename);
	await write(`${path}.tmp`);
	await rename(`${path}.tmp`, path);
	await copyFile(path, resolve(publicDirectory, filename));
}

/** Display size of a cached image; SVG renders are twice their display size. */
async function cachedImage(filename) {
	const metadata = await sharp(resolve(cacheDirectory, filename), {
		animated: true,
		limitInputPixels: false,
	}).metadata();
	const scale = filename.endsWith(SVG_SUFFIX) ? 2 : 1;
	return {
		src: `/changelog-images/${filename}`,
		width: Math.round(metadata.width / scale),
		height: Math.round((metadata.pageHeight ?? metadata.height) / scale),
	};
}

async function downloadImage(url) {
	const id = cacheKey(url);
	return memoized(id, async () => {
		const restored = await restore([`${id}${OPTIMIZED_SUFFIX}`, `${id}${SVG_SUFFIX}`]);
		if (restored) return cachedImage(restored);

		const { bytes, contentType, downloadHost } = await fetchAsset(url, 'image/*');
		const isGithubReleaseAsset =
			downloadHost === 'release-assets.githubusercontent.com' && contentType === 'application/octet-stream';
		if (!SUPPORTED_TYPES.has(contentType) && !isGithubReleaseAsset) {
			throw new Error(`Unsupported image type: ${contentType ?? 'unknown'}`);
		}
		const { format } = await sharp(bytes, { animated: true, limitInputPixels: false }).metadata();
		if (!SUPPORTED_FORMATS.has(format)) throw new Error(`Unsupported image format: ${format ?? 'unknown'}`);

		const filename = `${id}${format === 'svg' ? SVG_SUFFIX : OPTIMIZED_SUFFIX}`;
		await store(filename, (path) => {
			if (format === 'webp') return writeFile(path, bytes);
			if (format === 'svg') return sharp(bytes, { density: 144 }).webp({ lossless: true }).toFile(path);
			return sharp(bytes, { animated: true, autoOrient: true }).webp().toFile(path);
		});
		return cachedImage(filename);
	});
}

/** Display size so the player reserves its space before metadata loads. */
async function cachedVideo(filename) {
	try {
		const { stdout } = await run('ffprobe', [
			'-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height:stream_side_data=rotation',
			'-of', 'json', resolve(cacheDirectory, filename),
		]);
		const { width, height, side_data_list: sideData = [] } = JSON.parse(stdout).streams?.[0] ?? {};
		const rotated = sideData.some(({ rotation }) => Math.abs(rotation) % 180 === 90);
		return { src: `/changelog-images/${filename}`, width: rotated ? height : width, height: rotated ? width : height };
	} catch {
		return { src: `/changelog-images/${filename}` };
	}
}

async function downloadVideo(url) {
	if (!isAllowedUrl(url)) return null;
	const id = cacheKey(url);
	return memoized(`video:${id}`, async () => {
		const restored = await restore([...VIDEO_TYPES.values()].map((extension) => `${id}${extension}`));
		if (restored) return cachedVideo(restored);

		const { bytes, contentType } = await fetchAsset(url, 'video/*');
		const extension = VIDEO_TYPES.get(contentType);
		if (!extension) return null;
		await store(`${id}${extension}`, (path) => writeFile(path, bytes));
		return cachedVideo(`${id}${extension}`);
	});
}

async function rewriteBatch(items, getUrl, setUrl, download = downloadImage) {
	for (let index = 0; index < items.length; index += 8) {
		await Promise.all(
			items.slice(index, index + 8).map(async (item) => {
				const url = getUrl(item);
				try {
					setUrl(item, await download(url));
				} catch (error) {
					console.warn(`[changelog] ${formatDownloadError(url, error)}`);
				}
			}),
		);
	}
}

function addImageProperties(properties, asset) {
	if (properties.width == null && properties.height == null) {
		properties.width = asset.width;
		properties.height = asset.height;
	} else if (typeof properties.width === 'number' && properties.height == null) {
		properties.height = Math.round((properties.width * asset.height) / asset.width);
	} else if (typeof properties.height === 'number' && properties.width == null) {
		properties.width = Math.round((properties.height * asset.width) / asset.height);
	}

	properties.loading = 'lazy';
	properties.decoding = 'async';
}

async function cacheImages(tree) {
	const images = [];
	visit(tree, 'element', (node) => {
		const property = node.tagName === 'img' ? 'src' : node.tagName === 'source' ? 'srcSet' : null;
		const src = property ? node.properties?.[property] : undefined;
		if (typeof src === 'string' && isAllowedUrl(src)) images.push({ node, property });
	});
	await rewriteBatch(
		images,
		({ node, property }) => node.properties[property],
		({ node, property }, asset) => {
			node.properties[property] = asset.src;
			if (node.tagName === 'img') addImageProperties(node.properties, asset);
		},
	);
}

function markThemePictures(tree) {
	visit(tree, 'element', (node) => {
		if (node.tagName !== 'picture') return;
		for (const child of node.children ?? []) {
			if (child.type !== 'element' || child.tagName !== 'source') continue;
			const media = child.properties?.media;
			if (media === '(prefers-color-scheme: dark)') {
				child.properties.dataChangelogTheme = 'dark';
			} else if (media === '(prefers-color-scheme: light)') {
				child.properties.dataChangelogTheme = 'light';
			}
		}
	});
}

/**
 * Astro copies `public/` before pages render, so images downloaded during changelog
 * rendering never make it into `dist/` unless we copy the cache after the build.
 */
export async function copyCachedChangelogImages(distDirectory) {
	const files = await readdir(cacheDirectory).catch((error) => {
		if (error?.code === 'ENOENT') return [];
		throw error;
	});
	const images = files.filter(
		(file) => file.endsWith(OPTIMIZED_SUFFIX) || [...VIDEO_TYPES.values()].some((type) => file.endsWith(type)),
	);
	if (!images.length) return 0;

	const outputDirectory = resolve(distDirectory, 'changelog-images');
	await mkdir(outputDirectory, { recursive: true });

	await Promise.all(
		images.map((file) => copyFile(resolve(cacheDirectory, file), resolve(outputDirectory, file))),
	);
	return images.length;
}

/** Serve the images and videos of rendered release notes from the site. */
export async function cacheImagesInHtml(html) {
	const tree = fromHtml(html, { fragment: true });
	await cacheImages(tree);
	markThemePictures(tree);
	const videos = [];
	visit(tree, 'element', (node, index, parent) => {
		if (
			node.tagName === 'video' &&
			typeof node.properties?.src === 'string' &&
			typeof index === 'number' &&
			parent
		) {
			videos.push({ node, index, parent });
		}
	});
	await rewriteBatch(
		videos,
		({ node }) => node.properties.src,
		({ node, index, parent }, video) => {
			if (video) {
				node.properties.src = video.src;
				node.properties.width ??= video.width;
				node.properties.height ??= video.height;
				return;
			}
			const href = node.properties.src;
			parent.children[index] = {
				type: 'element',
				tagName: 'a',
				properties: { href, rel: ['noopener', 'noreferrer'] },
				children: [{ type: 'text', value: href }],
			};
		},
		async (url) => {
			try {
				return await downloadVideo(url);
			} catch (error) {
				console.warn(`[changelog] ${formatDownloadError(url, error)}`);
				return null;
			}
		},
	);
	return toHtml(tree);
}
