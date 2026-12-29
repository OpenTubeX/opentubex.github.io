import { expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const script = new Bun.Transpiler({ loader: 'ts', target: 'browser' }).transformSync(
	readFileSync('src/scripts/docs-toc.ts', 'utf8').replace('export {};', ''),
);

function setup(initialScroll = 0, ids = ['first', 'second', 'last'], page = '.resource-page') {
	const listeners = new Map<string, () => void>();
	const frames: (() => void)[] = [];
	const window = {
		scrollY: initialScroll,
		innerHeight: 800,
		addEventListener: (event: string, listener: () => void) => { listeners.set(event, listener); },
	};
	const links = ids.map((id) => {
		const classes = new Set<string>();
		const attributes = new Map<string, string>([['href', `#${id}`]]);
		return {
			hash: new URL(`#${id}`, 'https://opentubex.org').hash,
			getAttribute: (name: string) => attributes.get(name) ?? null,
			classList: { toggle: (name: string, on: boolean) => { on ? classes.add(name) : classes.delete(name); } },
			setAttribute: (name: string, value: string) => { attributes.set(name, value); },
			removeAttribute: (name: string) => { attributes.delete(name); },
			get active() { return classes.has('is-active'); },
			get current() { return attributes.get('aria-current'); },
		};
	});
	const select = { value: '/docs/installing/' };
	const headings = ids.map((id, index) => ({
		id,
		getBoundingClientRect: () => ({ top: [300, 1300, 2800][index] - window.scrollY }),
	}));
	const toc = {
		querySelectorAll: () => links,
		querySelector: (selector: string) => selector === '[data-jump-select]' ? select : null,
		closest: (selector: string) => selector === page ? {} : null,
	};
	const document = {
		documentElement: { scrollHeight: 3200 },
		querySelector: () => toc,
		getElementById: (id: string) => headings.find((heading) => heading.id === id) ?? null,
	};
	runInNewContext(script, {
		document,
		window,
		getComputedStyle: () => ({ scrollMarginTop: '92px' }),
		requestAnimationFrame: (callback: () => void) => { frames.push(callback); },
	});

	function scroll(top: number) {
		window.scrollY = top;
		listeners.get('scroll')?.();
		frames.splice(0).forEach((callback) => callback());
	}
	return { links, select, scroll };
}

test('scrolling updates the section and keeps it active between headings', () => {
	const { links, select, scroll } = setup();
	scroll(1250);
	expect(links.map((link) => link.active)).toEqual([false, true, false]);
	expect(links[0].current).toBeUndefined();
	expect(links[1].current).toBe('location');
	expect(select.value).toBe('#second');
	scroll(2000);
	expect(links[1].active).toBe(true);
	scroll(500);
	expect(links.map((link) => link.active)).toEqual([true, false, false]);
});

test('the changelog highlights nothing above its first release and resets the picker there', () => {
	const { links, select, scroll } = setup(0, undefined, 'main');
	expect(links.some((link) => link.active)).toBe(false);
	scroll(1250);
	expect(select.value).toBe('#second');
	scroll(0);
	expect(links.some((link) => link.active)).toBe(false);
	expect(select.value).toBe('');
});

test('non-ASCII fragments keep the picker on the matching rendered option value', () => {
	const { links, select } = setup(1500, ['first', 'café', 'last']);
	expect(links[1].hash).toBe('#caf%C3%A9');
	expect(links[1].active).toBe(true);
	expect(select.value).toBe('#café');
});

test('the last section becomes active at the bottom even if its heading cannot reach the top', () => {
	const { links, scroll } = setup();
	scroll(2400);
	expect(links.map((link) => link.active)).toEqual([false, false, true]);
});
