import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import fallbackData from '../data/changelog-releases.fallback.json';

const REPO = 'OpenTubeX/OpenTubeX';
const API = `https://api.github.com/repos/${REPO}/releases`;
const CACHE_TTL_MS = 24 * 60 * 60 * 1000;
const CACHE_PATH = resolve('.cache/github-releases.json');
const OFFLINE_BUILD = process.env.OPENTUBEX_OFFLINE_BUILD === '1';

export type ChangelogRelease = {
	id: number;
	tag: string;
	name: string;
	url: string;
	publishedAt: string;
	body: string;
};

type CacheFile = {
	fetchedAt: number;
	releases: ChangelogRelease[];
};

type GithubRelease = {
	id: number;
	tag_name: string;
	name: string | null;
	html_url: string;
	published_at: string | null;
	body: string | null;
	draft: boolean;
	prerelease: boolean;
};

function readCache(): CacheFile | null {
	try {
		const parsed = JSON.parse(readFileSync(CACHE_PATH, 'utf8')) as CacheFile;
		return parsed?.fetchedAt && Array.isArray(parsed.releases) ? parsed : null;
	} catch {
		return null;
	}
}

function writeCache(releases: ChangelogRelease[]) {
	mkdirSync(dirname(CACHE_PATH), { recursive: true });
	const payload: CacheFile = { fetchedAt: Date.now(), releases };
	writeFileSync(CACHE_PATH, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');
}

function authHeaders(): HeadersInit {
	const headers: Record<string, string> = {
		Accept: 'application/vnd.github+json',
		'User-Agent': 'opentubex.github.io-changelog',
		'X-GitHub-Api-Version': '2022-11-28',
	};
	const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
	if (token) headers.Authorization = `Bearer ${token}`;
	return headers;
}

function isStableRelease(release: GithubRelease): boolean {
	return !release.draft && !release.prerelease;
}

function mapRelease(release: GithubRelease): ChangelogRelease {
	return {
		id: release.id,
		tag: release.tag_name,
		name: release.name?.trim() || release.tag_name,
		url: release.html_url,
		publishedAt: release.published_at || '',
		body: release.body?.trim() || '',
	};
}

async function fetchFromGithub(): Promise<ChangelogRelease[]> {
	const releases: ChangelogRelease[] = [];
	let page = 1;

	while (page <= 10) {
		const response = await fetch(`${API}?per_page=100&page=${page}`, {
			headers: authHeaders(),
			signal: AbortSignal.timeout(30_000),
		});

		if (!response.ok) {
			throw new Error(`GitHub releases fetch failed (${response.status} ${response.statusText})`);
		}

		const batch = (await response.json()) as GithubRelease[];
		if (!batch.length) break;

		for (const release of batch) {
			if (isStableRelease(release)) releases.push(mapRelease(release));
		}

		if (batch.length < 100) break;
		page += 1;
	}

	return releases;
}

/** Stable (non-prerelease) releases, refreshed at most once per day at build time. */
export async function getChangelogReleases(): Promise<ChangelogRelease[]> {
	if (OFFLINE_BUILD) return fallbackData.releases;

	const cached = readCache();
	if (cached && Date.now() - cached.fetchedAt <= CACHE_TTL_MS) return cached.releases;

	try {
		const releases = await fetchFromGithub();
		writeCache(releases);
		return releases;
	} catch (error) {
		// A failed deploy keeps the site as it was, which beats publishing old release notes.
		if (process.env.CI === 'true') throw error;
		console.warn(
			`[changelog] GitHub releases unavailable (${error instanceof Error ? error.message : error}); using ${cached ? 'an old cache' : 'the committed fallback'}.`,
		);
		return cached?.releases ?? fallbackData.releases;
	}
}

export function formatReleaseDate(iso: string): string {
	if (!iso) return '';
	return new Intl.DateTimeFormat('en', {
		year: 'numeric',
		month: 'short',
		day: 'numeric',
		timeZone: 'UTC',
	}).format(new Date(iso));
}
