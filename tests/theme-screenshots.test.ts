import { expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

test('theme changes keep phone screenshots limited to phone viewports', () => {
	const sources = [
		{ 'data-shot-theme': 'dark', 'data-shot-viewport': '(max-width: 860px)' },
		{ 'data-shot-theme': 'dark' },
		{ 'data-shot-theme': 'light', 'data-shot-viewport': '(max-width: 860px)' },
	].map((values: Record<string, string>) => ({ media: '', getAttribute: (name: string) => values[name] ?? null }));
	const window: { matchMedia: () => object; otxTheme?: { apply: (preference: string) => void } } = {
		matchMedia: () => ({ matches: true, addEventListener() {} }),
	};
	runInNewContext(readFileSync('src/scripts/theme.js', 'utf8'), {
		window,
		localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
		document: {
			documentElement: { dataset: {} },
			getElementById: () => null,
			querySelector: () => null,
			querySelectorAll: () => sources,
		},
	});

	window.otxTheme!.apply('dark');
	expect(sources.map((source) => source.media)).toEqual(['(max-width: 860px)', 'all', 'not all']);
	window.otxTheme!.apply('light');
	expect(sources.map((source) => source.media)).toEqual(['not all', 'not all', '(max-width: 860px)']);
	window.otxTheme!.apply('auto');
	expect(sources[1].media).toBe('all');
});
