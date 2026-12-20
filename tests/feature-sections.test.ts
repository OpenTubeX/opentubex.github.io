import { describe, expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { fromHtml } from 'hast-util-from-html';
import { toHtml } from 'hast-util-to-html';
import rehypeFeatureSections from '../src/plugins/rehype-feature-sections.mjs';
import { featureHighlights } from '../src/data/feature-highlights';
import { legacyAnchorTargets, parseFeatureCatalog, type FeatureHeading } from '../src/lib/feature-catalog';

const markdown = readFileSync(new URL('../src/content/extra-features.md', import.meta.url), 'utf8');

/** GitHub-style heading IDs, enough for the plain headings this file uses. */
function headingsOf(source: string): FeatureHeading[] {
	const seen = new Map<string, number>();
	return [...source.matchAll(/^(#{2,3}) (.+)$/gm)].map(([, hashes, text]) => {
		const base = text.toLowerCase().replace(/[^\p{L}\p{N} -]/gu, '').replace(/ /g, '-');
		const count = seen.get(base) ?? 0;
		seen.set(base, count + 1);
		return { depth: hashes.length, text, slug: count ? `${base}-${count}` : base };
	});
}

const catalog = parseFeatureCatalog(markdown, headingsOf(markdown));

describe('feature catalog', () => {
	test('gives every category an icon and summary and every feature a summary', () => {
		expect(catalog.length).toBeGreaterThan(0);
		for (const category of catalog) {
			expect(category.icon).toMatch(/^[a-z0-9-]+$/);
			expect(category.summary.length).toBeGreaterThan(0);
			expect(category.features.length).toBeGreaterThan(0);
			for (const feature of category.features) expect(feature.summary.length).toBeGreaterThan(0);
		}
	});

	test('reads summaries, platforms and description text, and links into the category page', () => {
		const source = [
			'---', 'title: Features', '---', '',
			'## Playback', '', '<!--', 'icon: circle-play', 'summary: Play things.', '-->', '',
			'### Speed', '', '<!-- summary: Go faster. -->', '', 'Press **G** to [toggle](/docs/) speed.', '',
			'![Speed bar](https://example.com/speed.png)', '',
			'### Gestures', '', '<!--', 'summary: Swipe to seek.', 'platforms: Android, iOS', 'aliases: swipe-to-seek', '-->', '', 'Swipe.',
		].join('\n');
		const [category] = parseFeatureCatalog(source, headingsOf(source));
		expect(category).toMatchObject({ title: 'Playback', icon: 'circle-play', summary: 'Play things.', href: '/features/playback/' });
		expect(category.features).toEqual([
			{ title: 'Speed', slug: 'speed', summary: 'Go faster.', platforms: [], href: '/features/playback/#speed', aliases: [], text: 'Press G to toggle speed.' },
			{ title: 'Gestures', slug: 'gestures', summary: 'Swipe to seek.', platforms: ['Android', 'iOS'], href: '/features/playback/#gestures', aliases: ['swipe-to-seek'], text: 'Swipe.' },
		]);
	});

	test('rejects a feature without a summary', () => {
		const source = '## Playback\n\n<!--\nicon: play\nsummary: Play.\n-->\n\n### Speed\n\nGo faster.\n';
		expect(() => parseFeatureCatalog(source, headingsOf(source))).toThrow('Missing summary comment under "Speed"');
	});

	test('sends old overview anchors to the category pages', () => {
		const targets = legacyAnchorTargets(catalog);
		expect(targets['download-support']).toBe('/features/downloads/#download-support');
		expect(targets.playback).toBe('/features/playback/');
		// Merged into Watch history.
		expect(targets['history-retention-and-cleanup']).toBe('/features/subscriptions-and-library/#watch-history');
	});

	test('links every highlight to an existing feature heading', () => {
		const titles = catalog.flatMap((category) => category.features.map((feature) => feature.title));
		expect(featureHighlights.length).toBeGreaterThan(0);
		for (const highlight of featureHighlights) expect(titles).toContain(highlight.feature);
	});

	test('points comparison sources at existing feature pages', () => {
		const comparisons = readFileSync(new URL('../src/data/comparisons.ts', import.meta.url), 'utf8');
		const links = [...comparisons.matchAll(/https:\/\/opentubex\.org(\/features\/[^'"`\s]*)/g)].map((match) => match[1]);
		const hrefs = catalog.flatMap((category) => category.features.map((feature) => feature.href));
		expect(links.length).toBeGreaterThan(0);
		for (const link of links) expect(hrefs).toContain(link);
	});
});

describe('feature sections', () => {
	test('keeps each description and its media with the correct feature', () => {
		const tree = fromHtml('<h2 id="playback">Playback</h2><!-- icon: play --><h3 id="captions">Captions</h3><!-- summary: Read along. --><p>Translate captions.</p><img src="captions.webp" alt="Captions"><h3 id="speed">Speed</h3><p>Adjust speed.</p><h2 id="appearance">Appearance</h2><h3 id="themes">Themes</h3><video src="theme.webm" controls></video>', { fragment: true });
		rehypeFeatureSections()(tree, { path: '/src/content/extra-features.md' });
		expect(toHtml(tree)).toBe('<div class="feature-category"><h2 id="playback" hidden>Playback</h2><section class="feature-entry"><h3 id="captions">Captions</h3><p>Translate captions.</p><img src="captions.webp" alt="Captions"></section><section class="feature-entry"><h3 id="speed">Speed</h3><p>Adjust speed.</p></section></div><div class="feature-category"><h2 id="appearance" hidden>Appearance</h2><section class="feature-entry"><h3 id="themes">Themes</h3><video src="theme.webm" controls></video></section></div>');
	});

	test('lists platform limits and lets screenshots follow the site theme', () => {
		const tree = fromHtml('<h2>Platforms</h2><h3>Widgets</h3><!--\nsummary: Add widgets.\nplatforms: Android, iOS\n--><picture><source media="(prefers-color-scheme: dark)" srcset="dark.webp"><source media="(prefers-color-scheme: light)" srcset="light.webp"><img src="dark.webp" alt="Widgets"></picture>', { fragment: true });
		rehypeFeatureSections()(tree, { path: '/src/content/extra-features.md' });
		expect(toHtml(tree)).toBe('<div class="feature-category"><h2 hidden>Platforms</h2><section class="feature-entry"><h3>Widgets</h3><ul class="feature-platforms" aria-label="Available on"><li>Android</li><li>iOS</li></ul><picture><source media="(prefers-color-scheme: dark)" srcset="dark.webp" data-shot-theme="dark"><source media="(prefers-color-scheme: light)" srcset="light.webp" data-shot-theme="light"><img src="dark.webp" alt="Widgets"></picture></section></div>');
	});

	test('marks themed sources in raw HTML, as Astro passes it through', () => {
		const tree = { type: 'root', children: [
			{ type: 'element', tagName: 'h2', properties: {}, children: [] },
			{ type: 'element', tagName: 'h3', properties: {}, children: [] },
			{ type: 'raw', value: '<picture>\n  <source media="(prefers-color-scheme: dark)" srcset="dark.webp">\n  <source data-shot-theme="light" media="(prefers-color-scheme: light)" srcset="light.webp">\n</picture>' },
		] };
		rehypeFeatureSections()(tree, { path: '/src/content/extra-features.md' });
		expect(toHtml(tree, { allowDangerousHtml: true })).toContain('<source media="(prefers-color-scheme: dark)" data-shot-theme="dark" srcset="dark.webp">\n  <source data-shot-theme="light" media="(prefers-color-scheme: light)" srcset="light.webp">');
	});

	test('does not restructure other Markdown pages', () => {
		const tree = fromHtml('<h2>Privacy</h2><h3>Storage</h3><p>Your settings.</p>', { fragment: true });
		const original = toHtml(tree);
		rehypeFeatureSections()(tree, { path: '/src/content/privacy.md' });
		expect(toHtml(tree)).toBe(original);
	});
});
