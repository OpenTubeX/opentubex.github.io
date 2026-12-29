// @ts-check
import { fileURLToPath } from 'node:url';
import { unified } from '@astrojs/markdown-remark';
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import expressiveCode from 'astro-expressive-code';
import icon from 'astro-icon';
import { convertAnimatedImages } from './src/plugins/animated-video.mjs';
import rehypeFeatureSections from './src/plugins/rehype-feature-sections.mjs';
import rehypeObfuscateEmail from './src/plugins/rehype-obfuscate-email.mjs';
import remarkThemedImages from './src/plugins/remark-themed-images.mjs';
import { copyCachedChangelogImages } from './src/plugins/remark-cache-changelog-images.mjs';
import { lastModified } from './src/lib/sitemap-lastmod.ts';
import { AVATAR_HOSTS } from './src/lib/contributors.ts';

/** @returns {import('astro').AstroIntegration} */
function cachedImages() {
	return {
		name: 'opentubex-cached-images',
		hooks: {
			'astro:build:done': async ({ dir }) => {
				const distDirectory = fileURLToPath(dir);
				const changelogCount = await copyCachedChangelogImages(distDirectory);
				const videos = await convertAnimatedImages(distDirectory);
				console.log(`[images] Replaced ${videos.count} animated image(s) with video (${videos.savedBytes} bytes saved)`);
				if (changelogCount > 0) {
					console.log(
						`[changelog] Copied ${changelogCount} cached image(s) into dist/changelog-images`,
					);
				}
			},
		},
	};
}

// https://astro.build/config
export default defineConfig({
	site: 'https://opentubex.org',
	trailingSlash: 'ignore',
	// GitHub Pages caches assets for only 10 minutes, so separate stylesheets mostly add a render-blocking round trip.
	build: { inlineStylesheets: 'always' },
	// Self-hosted with metric-matched fallbacks so late font swaps do not shift the layout.
	fonts: [
		{ provider: fontProviders.bunny(), name: 'IBM Plex Sans', cssVariable: '--font-body', weights: [400, 500, 600], styles: ['normal'] },
		{ provider: fontProviders.bunny(), name: 'Space Grotesk', cssVariable: '--font-display', weights: [500, 600, 700], styles: ['normal'] },
		{ provider: fontProviders.bunny(), name: 'IBM Plex Mono', cssVariable: '--font-mono', weights: [400, 500], styles: ['normal'], fallbacks: ['ui-monospace', 'monospace'] },
		// The app's own font, for the player controls on the homepage.
		{ provider: fontProviders.bunny(), name: 'Geist', cssVariable: '--font-app', weights: [400, 600], styles: ['normal'], subsets: ['latin'] },
	],
	redirects: {
		'/download': '/downloads/',
		'/try': '/demo/',
		'/install': '/docs/installing/',
		'/installation': '/docs/installing/',
		'/documentation': '/docs/',
		'/guides': '/docs/',
		'/releases': '/changelog/',
		'/release-notes': '/changelog/',
		'/comparison': '/compare/',
		'/comparisons': '/compare/',
		'/privacy-policy': '/privacy/',
		'/feature': '/features/',
		'/extra-feature': '/features/',
	},
	// Contributor avatars are downloaded during the build and served from the site.
	image: { domains: AVATAR_HOSTS },
	markdown: {
		processor: unified({
			remarkPlugins: [remarkThemedImages],
			rehypePlugins: [rehypeFeatureSections, rehypeObfuscateEmail],
		}),
	},
	integrations: [
		cachedImages(),
		expressiveCode(),
		sitemap({
			// Only forwards old links to the features page.
			filter: (page) => new URL(page).pathname !== '/extra-features/',
			serialize: async (item) => ({ ...item, lastmod: await lastModified(new URL(item.url).pathname) }),
		}),
		icon(),
	],
});
