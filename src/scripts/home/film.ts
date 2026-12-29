/**
 * The film on the homepage never stops while everything around it changes. This script computes where the film is
 * for the current scroll position, then places every device so that its video area lies exactly under the film.
 * Without it, the sections show still captures instead, see index.ts.
 */
import positions from '../../assets/home/positions.json';
import { NARROW } from './data';
import { createGlow } from './glow';
import { AR, clamp, ease, mix, smooth } from './math';
import { createPalette } from './palette';
import { createPlayer } from './player';

const BASE = 1000;
/**
 * Where the film goes in a capture. The app measured the place of its own video there, whose shape may differ. The film
 * covers that place, and `crop` is the share it loses at each side. The captures and positions.json come from
 * `pnpm run screenshots:homepage` in the app's repository.
 */
function hole({ window: [w, h], video: [x, y, width, height] }: { window: number[]; video: number[] }, scale = 1) {
	const video = Math.max(width, height * AR);
	return {
		w: w * scale, h: h * scale, x: (x + (width - video) / 2) * scale, y: (y + (height - video / AR) / 2) * scale,
		video: video * scale, crop: (1 - width / video) / 2,
	};
}
const HOLES = {
	// Drawn larger, so it stays sharp.
	tv: hole(positions['tv-feed'], 2),
	desktop: hole(positions.watch), phone: hole(positions['phone-watch']), feed: hole(positions['phone-feed']), night: hole(positions.ambient),
	themes: hole(positions.theme), tabs: hole(positions.tabs), download: hole(positions['phone-download']),
};
type Name = keyof typeof HOLES;
/** On narrow screens, these are captures of the phone app. */
const PHONE: Partial<typeof HOLES> = {
	night: hole(positions['phone-ambient']), themes: hole(positions['phone-theme']), tabs: hole(positions['phone-tabs']),
};
type Device = 'tv' | 'desktop' | 'phone';
/** The player controls and how wide the film is in them, in the app's CSS pixels. */
const CONTROLS = { player: 930.65625, compact: 412, phone: 231.75 * AR, mini: 360, card: 216 * AR };
type Controls = keyof typeof CONTROLS;
type Rect = { x: number; y: number; w: number; h: number };
interface State {
	video: { x: number; y: number; w: number }; crop: number; radius: number;
	frame: Rect; frameRadius: number; bezel: number; show: number;
	/** `toggle` is the small button for a film without other controls. `scrim` darkens the film behind an open sheet, like its capture. */
	layers: Partial<Record<Name | 'black' | 'stand' | 'window' | 'bar' | 'lift' | 'toggle' | 'scrim', number>>;
	controls: Partial<Record<Controls, number>>;
	/** Where the capture of the last device is once it scrolls away and the film stays. */
	loose?: Rect;
}

/** In milliseconds. */
const FADE = 250;
/** Something that is either there or not. It fades on its own, so it never stays halfway in where the page stops. */
function createFade() {
	let on = false; let from = 0; let start = -1e9;
	/** The amount in the last frame. */
	let at = 0;
	return {
		/** Returns how far it has come in, 0 to 1. */
		to(next: boolean) {
			const now = performance.now();
			if (next !== on) { from = at; on = next; start = now; }
			return at = now - start < FADE ? mix(from, Number(on), smooth(0, FADE, now - start)) : Number(on);
		},
		/** Not by the clock, because a slow frame can outlast the fade. */
		moves: () => at !== Number(on),
	};
}

/** Starts the moving version of the homepage. `platform` is the link to the downloads for the visitor's system. */
export function startStage(root: HTMLElement, platform: HTMLElement) {
	const $ = <T extends HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
	const layer = $('[data-layer]');
	const film = $('[data-film]');
	const all = (selector: string) => [...root.querySelectorAll<HTMLElement>(selector)];
	let live = true;
	/** The same limit as in the styles. A scroll bar makes the page narrower than the window. */
	const phone = matchMedia(NARROW);

	// Without the stage, these are plain text.
	for (const text of all('[data-button]')) {
		const button = document.createElement('button');
		button.type = 'button';
		for (const { name, value } of text.attributes) button.setAttribute(name, value);
		button.append(...text.childNodes);
		text.replaceWith(button);
	}

	/** How far each feature has come in, 0 to 1. */
	const fx = { menu: 0, ambient: 0, palette: 0, downloads: 0, off: 0 };
	const fades = { menu: createFade(), palette: createFade(), downloads: createFade(), off: createFade() };
	// On phones, the menu covers the player, so it makes way for finding the other point.
	const player = createPlayer(root, () => schedule(), (keyboard) => { if (narrow) openMenu(false, keyboard); });
	const { video } = player;

	/* Geometry */
	/** The film's rectangle for a capture shown at x, y with the given width. */
	const holeOf = (name: Name) => (narrow && PHONE[name]) || HOLES[name];
	const inside = (name: Name, x: number, y: number, width: number) => {
		const hole = holeOf(name); const s = width / hole.w;
		return { x: x + hole.x * s, y: y + hole.y * s, w: hole.video * s };
	};
	const windowState = (x: number, y: number, w: number): State => ({
		video: inside('desktop', x, y, w), crop: 0, radius: 12 * (w / 1440),
		frame: { x, y, w, h: (w * 900) / 1440 }, frameRadius: 10, bezel: 1, show: 1, layers: { desktop: 1, window: 1 },
		controls: { [narrow ? 'compact' : 'player']: 1 },
	});
	/** A camera on the watch page: `frame` shows the part of the window that starts at `cx`, `cy` and is `wide` pixels wide. */
	const camera = (name: Name, frame: Rect, cx: number, cy: number, wide: number): State => {
		const k = frame.w / wide; const hole = HOLES.desktop;
		return {
			video: { x: frame.x + (hole.x - cx) * k, y: frame.y + (hole.y - cy) * k, w: hole.video * k }, crop: 0, radius: 12 * k,
			frame, frameRadius: 10, bezel: 1, show: 1, layers: { desktop: 1, [name]: 1, window: 1 }, controls: { player: 1 },
		};
	};
	const phoneState = (cx: number, y: number, h: number, name: Name = 'phone'): State => {
		const s = h / (892 + 30); const w = 412 * s; const sheet = name === 'download'; const bare = sheet || name === 'feed' || name === 'tabs';
		return {
			video: inside(name, cx - w / 2, y + 30 * s, w), crop: holeOf(name).crop, radius: name === 'feed' ? 12 * s : 0,
			frame: { x: cx - w / 2, y, w, h }, frameRadius: 40 * s, bezel: Math.max(5, 10 * s), show: 1,
			// The player stays below the themes, which come in one by one.
			layers: { [name]: 1, ...(name === 'themes' && { phone: 1 }), ...(bare && { toggle: 1 }), ...(sheet && { scrim: 1 }) }, controls: bare ? {} : { phone: 1 },
		};
	};
	const tvState = (cx: number, cy: number, w: number, feed: boolean): State => {
		const h = (w * 9) / 16; const x = cx - w / 2; const y = cy - h / 2;
		return {
			video: feed ? inside('tv', x, y, w) : { x, y: y + (h - w / AR) / 2, w },
			crop: feed ? HOLES.tv.crop : 0, radius: feed ? 16 * (w / 1920) : 0,
			frame: { x, y, w, h }, frameRadius: 4, bezel: Math.max(5, w * 0.011), show: 1,
			layers: { black: 1, tv: feed ? 1 : 0, stand: 1 }, controls: { [feed ? 'card' : narrow ? 'compact' : 'player']: 1 },
		};
	};

	/** The size of the stage while a phone shows its address bar, and the full height of the layer without it. */
	let W = 0; let H = 0; let full = 0; let top = 0; let length = 0;
	/** The lower edge of the screen. It moves with the address bar. */
	let low = 0;
	let narrow = false; let docks = true;
	/** A low window, such as a phone held sideways. index.ts decides, so nothing changes when the address bar hides. */
	let short = false;
	/** Keeps the scene in the middle of a low window while the address bar is hidden, where that adds a lot of its height. */
	let drop = 0;
	let device: Device = 'desktop';
	let scenes: Record<string, { el: HTMLElement; top: number; height: number }> = {};
	let S: Record<string, State> = {};

	function dock(kind: Device): State {
		const cx = narrow ? W / 2 : W - Math.max(20, W * 0.06) - Math.min(W * 0.48, 1000) / 2; const cy = narrow ? H * 0.2 : H * 0.48;
		const maxW = narrow ? W - 40 : Math.min(W * 0.48, 1000); const maxH = narrow ? dockHeight : H * 0.78;
		if (kind === 'phone') { const h = Math.min(maxH, 860); return phoneState(cx, narrow ? 18 : cy - h / 2, narrow ? maxH - 8 : h); }
		if (kind === 'tv') { const w = Math.min(maxW, (maxH * 0.86 * 16) / 9); return tvState(cx, narrow ? 18 + (w * 9) / 32 : cy, w, player.state.closed); }
		const w = Math.min(maxW, maxH * 1.6);
		return windowState(cx - w / 2, narrow ? 14 : cy - (w * 0.625) / 2, w);
	}
	let dockHeight = 0;

	/** The mini player in the corner of the page. It docks to one side, like in the app, and can be dragged and resized. */
	const mini = { left: false, bottom: 24, normal: 320, width: 320, moved: false, grab: undefined as { x: number; y: number } | undefined, glide: { x: 0, y: 0, start: -1e9 } };
	const GAP = 24;
	/** Free space at the sides of the page. */
	let margin = 0;
	/** Goes a little too far before it settles. */
	const bounce = (t: number) => 1 + 2.70158 * (t - 1) ** 3 + 1.70158 * (t - 1) ** 2;
	function corner(): State {
		if (narrow) {
			const { video, frame } = S.corner; const down = low - H;
			return { ...S.corner, video: { ...video, y: video.y + down }, frame: { ...frame, y: frame.y + down } };
		}
		const w = mini.width; const h = w / AR;
		const rest = { x: mini.left ? GAP : W - GAP - w, y: low - clamp(mini.bottom, GAP, low - GAP - h) - h };
		const t = bounce(clamp((performance.now() - mini.glide.start) / 380));
		const { x, y } = mini.grab ?? { x: mix(mini.glide.x, rest.x, t), y: mix(mini.glide.y, rest.y, clamp(t)) };
		return { video: { x, y, w }, crop: 0, radius: (10 * w) / CONTROLS.mini, frame: { x, y, w, h }, frameRadius: 9, bezel: 0, show: 0, layers: { lift: 1 }, controls: { mini: 1 } };
	}
	/** The feed behind the window in the hero: how wide it is and how much of it is visible above, relative to the window. Its first row of videos stays uncovered. */
	const [, firstRow, , rowHeight] = positions.feed.video;
	const BACK = { width: 0.94, shown: (0.94 * (firstRow + rowHeight + 16)) / 1440 };
	/** The phone in front of the window in the hero, in the pixels of the page. It covers a part of the playlist, but nothing of the player. */
	const POCKET = { w: 432, h: 942 };
	/** The player and the details below it, without the playlist next to them. */
	const column = { top: HOLES.desktop.y - HOLES.desktop.x, width: HOLES.desktop.video + 2 * HOLES.desktop.x };
	/** How far a section can scroll before the next one shows, even without the address bar. Where the page snaps to the sections, it can't rest any further down. */
	const travel = (height: number) => Math.max(0, height - layerTop - full);
	/** The scroll distance until the last theme is there. Ambient Mode comes after it. */
	const themed = () => travel(scenes.themes.height) * 0.72;
	const order = ['hero', ...[...root.querySelectorAll<HTMLElement>('.scene')].map(({ id }) => id)];
	const last = order.at(-1)!;
	/** Whether the text of a section is on another side of the device than the text of the next one. */
	const side = (id: string) => ['left', 'right', 'phone'].find((name) => scenes[id].el.classList.contains(`scene--${name}`)) ?? 'left';
	const crosses = (id: string, next: string) => side(id) !== side(next);
	/** The section with text on both sides of the phone. The device comes from the left there, so it never covers what is on the right. */
	const both = root.querySelector('.scene--phone')!;

	function measure() {
		W = layer.clientWidth; full = layer.clientHeight; H = full + parseFloat(getComputedStyle(layer).marginBottom); top = root.offsetTop; length = root.offsetHeight; narrow = phone.matches; short = root.classList.contains('is-short');
		for (const [name, element] of Object.entries(pops)) sizes[name] = { w: element.offsetWidth, h: element.offsetHeight };
		const end = $('.end');
		dockHeight = H - $('[data-end-copy]').offsetHeight - 52;
		docks = !short && (!narrow || dockHeight > 130);
		end.classList.toggle('has-dock', docks);
		scenes = Object.fromEntries([...root.querySelectorAll<HTMLElement>('[data-scene]')].map((el) => [el.dataset.scene!, { el, top: el.offsetTop, height: el.offsetHeight }]));

		light.shape(narrow);

		if (narrow) {
			const copy = $('.hero__copy'); const most = (Math.min(W * 0.78, 340) * 922) / 412;
			/** The phone rises from the lower edge of the screen, below the text. Where little room is left, it gets smaller, so the whole player still fits. */
			const rising = (below: number, name?: Name) => {
				const y = below + 24;
				return phoneState(W / 2, y, Math.min(most, ((H - y - 12) * 922) / 322), name);
			};
			const scene = (id: string, name?: Name) => {
				const { el } = scenes[id];
				return rising([...el.querySelectorAll('.copy')].at(-1)!.getBoundingClientRect().bottom - el.querySelector('.pin')!.getBoundingClientRect().top, name);
			};
			S = {
				hero: rising(copy.offsetTop + copy.offsetHeight), feed: scene('feed', 'feed'),
				sponsorblock: scene('sponsorblock'), menu: scene('menu'), themes: scene('themes', 'themes'), tabs: scene('tabs', 'tabs'), downloads: scene('downloads', 'download'), sync: scene('sync'),
				corner: { video: { x: 10, y: H - 32 - 80 / AR / 2, w: 80 }, crop: 0, radius: 0, frame: { x: 10, y: H - 54, w: 80, h: 45 }, frameRadius: 4, bezel: 0, show: 0, layers: { bar: 1 }, controls: {} },
			};
		} else {
			const { offsetLeft: edge, offsetWidth: text } = scenes.feed.el.querySelector<HTMLElement>('.copy')!;
			margin = edge;
			const tvW = short ? Math.min(W - 2 * edge - text - 28, (H * 0.76 * 16) / 9) : Math.min(W * 0.59, (H * 0.7 * 16) / 9, 1240); const tvX = W - edge - tvW / 2;
			const bigW = short ? Math.min(W - edge - text - 48, H * 0.88 * 2.1) : Math.min(W * 0.655, H * 0.8 * 1.6, 1440);
			// In a short window, it is wider than the captures, which lose their lower part.
			const bigH = short ? Math.min(H * 0.88, bigW * 0.625) : bigW * 0.625;
			// Between the two columns of text.
			const free = W - 2 * (edge + both.querySelector<HTMLElement>('.copy')!.offsetWidth) - 56;
			// It ends above the links to the scenes. Where that would make it tiny, it rises from the lower edge of the screen instead.
			const phoneH = short ? (Math.min(free, H * 0.66) * 922) / 412 : Math.min(H * 0.86, 940, (free * 922) / 412, 2 * (H * 0.53 - 70));
			const normal = parseFloat(getComputedStyle(root).getPropertyValue('--mini'));
			mini.width = Math.min(mini.width * normal / mini.normal, normal + margin * 0.8); mini.normal = normal;
			// A short window has no room for the feed behind it.
			const heroW = short ? Math.min(W * 0.48, H * 1.36) : Math.min(W * 0.54, H * 0.93, 1280);
			/** The film stays in one window for several features. Only the camera moves. */
			const frame = { x: (W - edge - text - bigW) * 0.4, y: H * (short ? 0.5 : 0.47) - bigH / 2, w: bigW, h: bigH };
			const close = camera('desktop', frame, 0, column.top, column.width);
			S = {
				hero: windowState(W - edge * 0.6 - heroW, H / 2 + heroW * ((short ? 0 : BACK.shown / 2) - 0.3125), heroW), feed: tvState(tvX, H * (short ? 0.44 : 0.46), tvW, true),
				sponsorblock: close, menu: close, themes: camera('themes', frame, 0, 0, 1440), tabs: camera('tabs', frame, 0, 0, column.width),
				downloads: camera('desktop', frame, 0, 0, 1440), sync: phoneState(W * 0.5, short ? H * 0.08 : H * 0.47 - phoneH / 2, phoneH),
			};
		}
	}

	function between(a: State, b: State, raw: number): State {
		if (raw <= 0) return a;
		if (raw >= 1) return b;
		const t = ease(raw);
		const layers: State['layers'] = {};
		// A small preview first grows to the size of the player, because the screen around it grows along.
		const grows = narrow && !!a.layers.toggle && a.video.w < b.video.w * 0.8;
		// Another kind of device shows another interface. In between, only the film stays on, on an empty screen. Otherwise, both would show through each other.
		const clears = a.show && b.show && (['black', 'window'] as const).some((key) => (a.layers[key] ?? 0) !== (b.layers[key] ?? 0));
		const fades: Partial<Record<keyof State['layers'], number>> = clears ? {
			black: b.layers.black ? smooth(0, 0.03, t) : smooth(0.7, 0.8, t), stand: smooth(0.25, 0.5, t), window: smooth(0.03, 0.25, t),
		} : {};
		for (const key of new Set([...Object.keys(a.layers), ...Object.keys(b.layers)]) as Set<keyof State['layers']>) {
			const from = a.layers[key] ?? 0; const to = b.layers[key] ?? 0;
			// The new screen fades in over the old one, which stays until it is covered. The feed is larger than its frame from the start, so it can come first. A device that grows out of the mini player shows its screen at once.
			layers[key] = !a.show && from < to ? to : grows ? mix(from, to, from < to ? smooth(0.5, 0.85, t) : smooth(0.8, 0.95, t)) : clears ? mix(from, to, fades[key] ?? (from < to ? smooth(0.42, 0.7, t) : smooth(0.03, 0.25, t))) : key === 'bar' ? mix(from, to, smooth(0, 0.05, t)) : from > to ? mix(from, to, smooth(0.5, 0.8, t)) : key === 'feed' || (narrow && key === 'tabs') ? mix(from, to, smooth(0.08, 0.4, t)) : mix(from, to, smooth(0.3, 0.62, t));
		}
		const controls: State['controls'] = {};
		for (const key of Object.keys(CONTROLS) as Controls[]) {
			const from = a.controls[key] ?? 0; const to = b.controls[key] ?? 0;
			controls[key] = from === to ? from : mix(from, to, from > to ? smooth(0, 0.25, t) : smooth(0.75, 1, t));
		}
		const rect = (p: Rect, q: Rect) => ({ x: mix(p.x, q.x, t), y: mix(p.y, q.y, t), w: mix(p.w, q.w, t), h: mix(p.h, q.h, t) });
		const frame = rect(a.frame, b.frame); const video = { x: mix(a.video.x, b.video.x, t), y: mix(a.video.y, b.video.y, t), w: mix(a.video.w, b.video.w, t) };
		if (clears && !b.layers.black) {
			// The film takes its place on the empty screen before the next interface comes in around it. That interface is placed by the film, so it covers the screen from the start.
			const placed = smooth(0.15, 0.45, t);
			video.x = frame.x + frame.w * mix((a.video.x - a.frame.x) / a.frame.w, (b.video.x - b.frame.x) / b.frame.w, placed);
			video.y = frame.y + frame.h * mix((a.video.y - a.frame.y) / a.frame.h, (b.video.y - b.frame.y) / b.frame.h, placed);
			video.w = frame.w * mix(a.video.w / a.frame.w, b.video.w / b.frame.w, placed);
		}
		return {
			video,
			// Cropped only while the feed is there. Otherwise, the still picture under the film would show at its sides. A phone cuts them off with its own edges.
			crop: mix(a.crop, b.crop, a.crop < b.crop ? (b.layers.phone ? smooth(0.95, 1, t) : smooth(0.35, 0.8, t)) : a.layers.phone ? smooth(0, 0.05, t) : smooth(0, 0.35, t)), radius: mix(a.radius, b.radius, t),
			frame, frameRadius: mix(a.frameRadius, b.frameRadius, t), bezel: mix(a.bezel, b.bezel, t),
			show: a.show === b.show ? a.show : mix(a.show, b.show, a.show > b.show ? smooth(0, 0.5, t) : smooth(0.01, 0.06, t)), layers, controls,
		};
	}

	const refs = {
		chassis: $('[data-chassis]'), bezel: $('[data-bezel]'), stand: root.querySelector<SVGElement>('[data-stand]')!, screen: $('[data-screen]'), black: $('[data-black]'),
		room: $('[data-room]'), dim: $('[data-dim]'), off: $('[data-off]'), filmOff: $('[data-film-off]'), listening: $('[data-listening]'),
		glow: $('[data-glow]'), halo: $('[data-halo]'), power: $('[data-power-key]'), powerLabel: $('[data-power] span'), back: $('[data-back]'), pocket: $('[data-pocket]'), bar: $('[data-bar]'), lift: $('[data-lift]'), cardToggle: $('[data-card-toggle]'), aside: $('[data-aside]'), stops: $('[data-stops]'),
	};
	const shots = Object.fromEntries((Object.keys(HOLES) as Name[]).map((name) => [name, $(`[data-shot-layer="${name}"]`)])) as Record<Name, HTMLElement>;

	const controls = Object.fromEntries((Object.keys(CONTROLS) as Controls[]).map((name) => [name, $(`[data-chrome="${name}"]`)])) as Record<Controls, HTMLElement>;
	const pops: Record<string, HTMLElement> = Object.fromEntries(['notice', 'menu', 'palette', 'downloads'].map((name) => [name, $(`[data-pop="${name}"]`)]));
	const sizes: Record<string, { w: number; h: number }> = {};
	const themeShots = all('[data-theme-shot]');
	const swatches = all('[data-swatches] li:not([data-ambient])'); const ambientSwatch = $('[data-ambient]');
	const stops = all('[data-stop]');
	/** The screens load one after the other, or as soon as they are needed. */
	const need = (name: Name) => shots[name].classList.add('is-loaded');
	/** Since when a screen that isn't loaded yet has been on the stage. Those that only fly by can wait. */
	const waiting: Partial<Record<Name, number>> = {};
	function want(name: Name) {
		if (shots[name].classList.contains('is-loaded')) return;
		waiting[name] ??= performance.now();
		if (performance.now() - waiting[name] > 200) need(name); else setTimeout(schedule, 220);
	}
	/** Marks the current one of several, for the eyes and for screen readers. */
	function mark(element: HTMLElement, on: boolean, target = element) {
		if (element.classList.contains('is-on') === on) return;
		element.classList.toggle('is-on', on);
		if (on) target.setAttribute('aria-current', 'true'); else target.removeAttribute('aria-current');
	}

	const light = createGlow(video, $<HTMLCanvasElement>('[data-glow]'), $<HTMLCanvasElement>('[data-halo]'));
	let lit = 0; let shining = false;
	/** Frames drawn since the film was paused. It takes a few until the light has settled. */
	let settled = 0;
	function shine(now: number) {
		if (!fx.ambient || !player.state.visible) { shining = false; lit = 0; return; }
		if (now - lit > 95 && video.readyState > 1) { light.draw(!lit); lit = now; settled = video.paused ? settled + 1 : 0; }
		if (video.paused && (settled > 16 || video.readyState < 2)) { shining = false; return; }
		requestAnimationFrame(shine);
	}
	function glow() {
		if (shining || !fx.ambient) return;
		shining = true;
		requestAnimationFrame(shine);
	}
	for (const type of ['play', 'seeked', 'loadeddata']) video.addEventListener(type, () => { settled = 0; glow(); });
	const strength = $<HTMLInputElement>('[data-strength]');
	function setStrength(value: number) {
		strength.value = String(value); light.strength = value / 100;
		strength.style.setProperty('--at', String(value / 100));
		strength.ariaValueText = $('[data-strength-value]').textContent = `${value}%`;
		settled = 0;
		glow();
	}
	/** Scrolls to where Ambient Mode is on. It comes in on top of the current theme, without the ones in between. */
	const showAmbient = () => {
		if (picked) picked.next = undefined; else picked = { wipe, start: performance.now(), y: scrollY };
		schedule();
		scrollTo({ top: scenes.themes.top + top - layerTop + travel(scenes.themes.height) * 0.98 });
	};
	/** When the slider last asked for it. The page takes a moment to get there. */
	let asked = -1e9;
	strength.addEventListener('input', () => {
		setStrength(Number(strength.value));
		if (fx.ambient > 0.5 || performance.now() - asked < 1000) return;
		asked = performance.now();
		showAmbient();
	});
	ambientSwatch.querySelector('button')!.addEventListener('click', showAmbient);

	/** Whether the menu is open while its scene is on the stage. It fades like in the app. */
	let sheet = { open: true, from: 1, start: -1e9 };
	const opened = () => mix(sheet.from, Number(sheet.open), clamp((performance.now() - sheet.start) / 150));
	/** Ambient Mode of the player menu. Like the zoom, it only shows while the scene of the menu is on the stage. */
	let lamp = { on: false, from: 0, start: -1e9 };
	const lighted = () => mix(lamp.from, Number(lamp.on), clamp((performance.now() - lamp.start) / 300));
	/** Shows a part of the interface that is drawn in the app's pixels, `width` pixels wide on the page. */
	function place(name: string, amount: number, x: number, y: number, width: number, from = 0.92) {
		const element = pops[name];
		element.style.opacity = String(amount);
		element.style.visibility = amount ? 'inherit' : 'hidden';
		element.classList.toggle('is-open', amount > 0.6);
		element.style.transform = `translate(${x}px, ${y + (from < 1 ? (1 - amount) * 18 : 0)}px) scale(${(width / sizes[name].w) * mix(from, 1, amount)})`;
	}

	function render(state: State) {
		const { video: v, frame: f, layers } = state;
		const s = v.w / BASE;
		film.style.transform = `translate(${v.x}px, ${v.y}px) scale(${s})`;
		// The film never leaves its window, except on the way to the corner.
		const held = !state.loose && state.show > 0; const height = v.w / AR; const side = state.crop * v.w;
		const cut = held
			? { top: f.y - v.y, right: Math.max(side, v.x + v.w - f.x - f.w), bottom: v.y + height - f.y - f.h, left: Math.max(side, f.x - v.x) }
			: { top: 0, right: side, bottom: 0, left: side };
		const clip = (scale: number, round: number) => `inset(${[cut.top, cut.right, cut.bottom, cut.left].map((value) => (value < 0.6 ? '0' : `${value / scale}px`)).join(' ')} round ${round / scale}px)`;
		film.style.clipPath = clip(s, state.radius);
		// Nothing of the player stays on a screen that is off.
		refs.filmOff.style.opacity = String(Math.max(fx.off, (layers.scrim ?? 0) * 0.5));
		video.style.scale = String(mix(1, player.state.zoom, fx.menu));
		film.style.visibility = player.state.closed || fx.off === 1 ? 'hidden' : 'inherit';
		// In the bar of the phone app, it is part of the link behind it.
		video.style.pointerEvents = fx.off > 0.5 || (layers.bar ?? 0) > 0.5 ? 'none' : '';
		refs.lift.style.transform = film.style.transform;
		refs.lift.style.opacity = player.state.closed ? '0' : String(layers.lift ?? 0);

		const inset = (grow: number) => `inset(${f.y - grow}px ${W - f.x - f.w - grow}px ${full - f.y - f.h - grow}px ${f.x - grow}px round ${state.frameRadius + grow}px)`;
		refs.chassis.style.opacity = String(state.show);
		refs.bezel.style.clipPath = inset(state.bezel);
		refs.bezel.style.setProperty('--window', String(layers.window ?? 0));
		refs.stand.style.opacity = String(layers.stand ?? 0);
		refs.stand.style.transform = `translate(${f.x}px, ${f.y + f.h + state.bezel - 1}px) scale(${f.w / 1000})`;
		refs.screen.style.opacity = String(state.show);
		refs.screen.style.clipPath = inset(0);
		refs.black.style.opacity = String(layers.black ?? 0);
		for (const name of Object.keys(HOLES) as Name[]) {
			const opacity = layers[name] ?? 0; const hole = holeOf(name); const element = shots[name];
			element.style.opacity = String(opacity);
			element.style.visibility = opacity ? 'inherit' : 'hidden';
			if (!opacity) { delete waiting[name]; continue; }
			want(name);
			const scale = state.loose ? state.loose.w / hole.w : v.w / hole.video;
			const x = state.loose ? state.loose.x : v.x - hole.x * scale; const y = state.loose ? state.loose.y : v.y - hole.y * scale;
			element.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
		}
		const bar = player.state.closed ? 0 : (layers.bar ?? 0);
		refs.bar.style.opacity = String(bar);
		refs.bar.style.visibility = bar > 0.5 ? 'inherit' : 'hidden';

		// The player controls are as large as in the app, relative to the film. Only on a card in the feed they would be too small to press.
		for (const name of Object.keys(CONTROLS) as Controls[]) {
			const amount = player.state.closed ? 0 : (state.controls[name] ?? 0) * (1 - fx.off); const scale = v.w / CONTROLS[name]; const element = controls[name];
			// On phones, the menu covers them. Without its blur, they would show through.
			element.style.opacity = String(narrow ? amount * (1 - fx.menu * opened()) : amount);
			element.style.visibility = amount > 0.05 ? 'inherit' : 'hidden';
			element.inert = fx.palette > 0.6 || narrow && sheet.open && fx.menu > 0.6;
			if (!amount) continue;
			element.style.transform = `translate(${v.x}px, ${v.y}px) scale(${scale})`;
			element.style.clipPath = clip(scale, 0);
			element.style.setProperty('--reach', `${Math.min(0, 14 - 22 / scale)}px`);
		}
		const left = Math.max(0, v.x + Math.max(0, cut.left)); const right = Math.min(W, v.x + v.w - Math.max(0, cut.right));
		const base = Math.min(H + drop, v.y + height - Math.max(0, cut.bottom)); const shown = right - left;
		const card = player.state.closed ? 0 : Math.max(state.controls.card ?? 0, layers.toggle ?? 0);
		// On phones, it goes below the screen.
		const below = shown < 105;
		refs.cardToggle.style.opacity = String(card);
		refs.cardToggle.style.visibility = card > 0.05 ? 'inherit' : 'hidden';
		refs.cardToggle.style.transform = `translate(${Math.round(below ? f.x + f.w - 32 : left + 6)}px, ${Math.round(below ? Math.min(f.y + f.h + state.bezel + 10, low - 34) : base - 42)}px)`;

		// Real parts of the interface, placed on the film above its seek bar.
		const floor = base - (narrow ? (74 * v.w) / CONTROLS.compact : (68 * v.w) / CONTROLS.player);
		const tall = (name: string) => sizes[name].h / sizes[name].w;
		const notice = narrow ? shown * 0.84 : clamp(shown * 0.42, 176, 380);
		// It fades on its own.
		place('notice', 1, right - 10 - notice, floor - notice * tall('notice'), notice);
		const ceiling = short ? 6 + drop : Math.max(v.y, f.y) + 8;
		const menu = Math.min(shown * (short ? 0.8 : 0.66), 620, (floor - ceiling) / tall('menu'));
		// The phone app lays it over the whole player.
		if (narrow) place('menu', fx.menu * opened(), left, v.y, shown, 1);
		else place('menu', fx.menu * opened(), right - 12 - menu, floor - menu * tall('menu'), menu);
		const palette = narrow ? Math.min(f.w - 20, 460, (f.h - 40) / tall('palette')) : short ? Math.min(f.w * 0.88, (f.h * 0.92) / tall('palette')) : Math.min(f.w * 0.76, 700, (f.h * 0.8) / tall('palette'));
		place('palette', fx.palette, f.x + (f.w - palette) / 2, narrow ? f.y + 30 : short ? f.y + (f.h - palette * tall('palette')) / 2 : f.y + f.h * 0.17, palette);
		refs.dim.style.clipPath = refs.screen.style.clipPath;
		const dialog = Math.min(f.w * 0.72, (f.h * (short ? 0.92 : 0.8)) / tall('downloads'));
		place('downloads', fx.downloads, f.x + (f.w - dialog) / 2, f.y + (f.h - dialog * tall('downloads')) / 2, dialog);
		refs.dim.style.opacity = String(Math.max(fx.palette, fx.downloads) * 0.5);
		refs.off.style.opacity = String(fx.off);
		const key = f.w / 412;
		refs.power.style.opacity = String(onPhone);
		refs.power.style.visibility = onPhone > 0.5 ? 'inherit' : 'hidden';
		refs.power.style.transform = `translate(${f.x + f.w + state.bezel - 1}px, ${f.y + f.h * 0.2}px) scale(${key})`;
		refs.listening.style.opacity = String(player.state.playing ? smooth(0.6, 1, fx.off) : 0);
		refs.room.style.opacity = String(fx.ambient);
		refs.glow.style.opacity = String(fx.ambient);
		if (fx.ambient) {
			refs.halo.style.transform = `translate(${f.x + f.w / 2}px, ${f.y + f.h / 2}px) scale(${(f.w * 1.75) / 480}, ${(f.h * 2.1) / 480}) translate(-50%, -50%)`;
			glow();
		}
	}

	/** Whether the visitor turned the screen of the phone off or on again. Lasts until the phone leaves the stage. */
	let turnedOff: boolean | undefined; let onPhone = 0;
	const powers = all('[data-power]');
	for (const button of powers) button.addEventListener('click', () => { turnedOff = fx.off < 0.5; schedule(); });
	/** Closed with Escape or its button, until the scene is left. */
	let paletteClosed = false; let paletteOpen = false; let paletteAwaited = false;

	let tween: { from: State | null; to: Device; start: number } = { from: null, to: device, start: -1e9 };
	const dockState = (): State => ({ ...(tween.from ? between(tween.from, dock(tween.to), clamp((performance.now() - tween.start) / 650)) : dock(tween.to)) });

	/** How many themes have come in, by scrolling. */
	let wipe = 0;
	/** A theme picked by its button comes in on top of those at `wipe`, so the ones the page scrolls past don't show. `next` waits for it. Ambient Mode has no `index`, because it covers all of them. */
	let picked: { wipe: number; index?: number; start: number; y: number; next?: number } | undefined;
	const WIPE = 450;

	const styles = getComputedStyle(layer);
	/** How much of the strip with the gesture bar was visible when the address bar last stood still. */
	let chin = 0;
	/** How far down the page is visible. Only the visual viewport follows the address bar while it moves, and in Chrome it leaves out what that strip gains or loses until the finger lifts. */
	function lowerEdge() {
		if (!visualViewport) return innerHeight;
		const height = visualViewport.height * visualViewport.scale; const now = parseFloat(styles.getPropertyValue('--chin')) || 0;
		if (Math.abs(height - innerHeight) < 1) chin = now;
		return height + now - chin;
	}

	function update() {
		const y = Math.max(0, scrollY - top + layerTop);
		low = Math.min(lowerEdge() - layerTop, full, H + Math.max(0, length - H - y));
		for (const element of [refs.bar, refs.aside, refs.stops]) element.style.translate = `0 ${low - H}px`;
		/** 0 while a section is below the fold, 1 once it fills the stage. */
		const entered = (id: string) => clamp((y - (scenes[id].top - H)) / H);
		/** Where the device changes sides, no text fits next to it on the way, so it is faster. */
		const early = (from: string, to: string) => (!narrow && crosses(from, to) ? clamp((entered(to) - 0.04) / 0.6) : clamp((entered(to) - 0.06) / 0.86));
		/** 0 when a scene fills the stage, 1 when the next one starts to come in. */
		const held = (id: string) => clamp((y - scenes[id].top) / Math.max(1, scenes[id].height - H));
		let state = S.hero;
		order.slice(1).forEach((id, index) => { if (entered(id) > 0) state = between(S[order[index]], S[id], early(order[index], id)); });
		/** Whether the feature of a scene is there: as soon as the player and the text are, and until they make way. The page can stop anywhere, so it is never halfway in. */
		const shows = (id: string, until = 0.26) => entered(id) > (narrow ? 0.65 : 0.5) && entered(order[order.indexOf(id) + 1]) < (narrow ? 0.2 : until);

		player.guard(shows('sponsorblock', 0.5));
		fx.menu = fades.menu.to(shows('menu'));
		// Its Ambient Mode shows this screen at once.
		if (fx.menu) need('night');
		// It opens with its tiles.
		if (!fx.menu) { player.showView('main'); sheet = { open: true, from: 1, start: -1e9 }; }
		if (player.state.ambient !== lamp.on) lamp = { on: player.state.ambient, from: lighted(), start: performance.now() };
		// The menu's own scene, or the end of the themes.
		fx.ambient = Math.max(fx.menu * lighted(), smooth(0.78, 0.94, (y - scenes.themes.top) / Math.max(1, travel(scenes.themes.height))) * (1 - smooth(0.05, 0.5, entered('tabs'))));
		if (fx.ambient) state = { ...state, layers: { ...state.layers, night: fx.ambient } };
		root.classList.toggle('is-dark', fx.ambient > 0.5);
		// Ctrl+K works from anywhere, so the page may still be on its way here.
		if (entered('tabs') > 0.9 && entered('downloads') < 0.1) paletteAwaited = false;
		else if (!paletteAwaited && (entered('tabs') < 0.5 || entered('downloads') > 0.5)) paletteClosed = paletteOpen = false;
		// The phone shows its own way to find tabs instead.
		fx.palette = fades.palette.to(!paletteClosed && shows('tabs') && (paletteOpen || !narrow && held('tabs') > 0.4));
		// The window starts to turn into the phone soon after.
		fx.downloads = fades.downloads.to(!narrow && shows('downloads', 0.15));
		onPhone = smooth(0.66, 0.94, entered('sync')) * (1 - smooth(0.02, 0.26, entered('wall')));
		if (!onPhone) turnedOff = undefined;
		// The film gets its light back for the way to the corner, unless the visitor turned it off.
		fx.off = fades.off.to(turnedOff ?? (held('sync') > 0.39 && entered('wall') < 0.05));
		root.classList.toggle('is-screen-off', fx.off > 0.5);
		const label = `Turn the screen ${fx.off > 0.5 ? 'on' : 'off'}`;
		if (refs.powerLabel.textContent !== label) refs.powerLabel.textContent = label;
		const now = performance.now();
		if (picked && now - picked.start > WIPE) {
			if (picked.next !== undefined) picked = { wipe: picked.index === undefined ? picked.wipe : picked.index + 1, index: picked.next, start: now, y: scrollY };
			// It stays until the page has stopped scrolling.
			else if (scrollY === picked.y) picked = undefined;
		}
		if (picked) picked.y = scrollY;
		wipe = picked?.wipe ?? clamp((y - scenes.themes.top) / themed()) * themeShots.length;
		themeShots.forEach((shot, index) => {
			const onTop = picked?.index === index;
			const edge = 100 - (onTop ? smooth(0, WIPE, now - picked!.start) : clamp(wipe - index)) * 130;
			shot.style.zIndex = onTop ? '1' : '';
			// The status bar of the phone is above the picture.
			shot.style.clipPath = edge >= 100 ? 'inset(0 100% 0 0)' : `polygon(${edge + 30}% -60px, 101% -60px, 101% 101%, ${edge}% 101%)`;
		});
		const theme = picked?.next ?? picked?.index ?? Math.ceil(wipe - 0.5) - 1;
		swatches.forEach((swatch, index) => mark(swatch, index === theme && fx.ambient <= 0.5, swatch.querySelector('button')!));
		mark(ambientSwatch, fx.ambient > 0.5, ambientSwatch.querySelector('button')!);
		const leaving = clamp(entered('wall') * 1.05);
		if (leaving > 0) {
			// The phone scrolls away with the page. The film stays and settles in the corner.
			const from = S[last]; const gone = y - (scenes.wall.top - H); const scale = from.video.w / HOLES.phone.video;
			const moved = { ...from.frame, y: from.frame.y - gone };
			state = {
				...between(from, corner(), leaving / (narrow ? 0.24 : 0.6)), frame: moved, frameRadius: from.frameRadius, bezel: from.bezel,
				// Where it reaches below the screen, it has to go before the next section comes in there.
				show: narrow || short ? 1 - smooth(0, 0.3, leaving) : 1, loose: { ...moved, x: from.video.x - HOLES.phone.x * scale, y: from.video.y - HOLES.phone.y * scale - gone, w: HOLES.phone.w * scale },
				layers: { phone: 1, lift: narrow ? 0 : smooth(0.05, 0.4, leaving), bar: narrow ? smooth(0.1, 0.2, leaving) : 0 },
			};
			if (gone > from.frame.y + from.frame.h + 80) state = corner();
		}
		// Slow enough to stay below the text that scrolls out above it.
		const ending = docks ? clamp((entered('end') - 0.06) / 0.94) : 0;
		if (ending > 0) {
			const target = dockState(); const { closed } = player.state;
			if (narrow || closed) {
				// The device rises with its section: on phones in the gap above the heading, elsewhere if there is no mini player that it can grow out of.
				const rest = (1 - entered('end')) * H;
				target.video = { ...target.video, y: target.video.y + rest };
				target.frame = { ...target.frame, y: target.frame.y + rest };
			}
			state = between(corner(), target, narrow ? clamp((entered('end') - 0.06) / 0.3) : closed ? 1 : ending);
		}
		if (player.state.closed && entered('wall') < 0.1) player.close(false);
		const docked = !narrow && state.controls.mini === 1 && leaving === 1;
		root.classList.toggle('is-docked', docked);
		// The page makes room for it on either side.
		const left = mini.left && entered('wall') > 0.6; const wider = Math.max(0, mini.width - mini.normal);
		root.classList.toggle('is-left', left);
		root.style.setProperty('--shift', `${left ? mini.normal + 64 - margin + wider : -wider}px`);
		const dropped = short ? ((low - H) / 2) * (1 - clamp(leaving / 0.6)) : 0;
		if (dropped !== drop) root.style.setProperty('--drop', `${drop = dropped}px`);
		if (drop) {
			const lower = <T extends { y: number }>(rect: T) => ({ ...rect, y: rect.y + drop });
			state = { ...state, video: lower(state.video), frame: lower(state.frame), loose: state.loose && lower(state.loose) };
		}
		render(state);
		// The feed behind the window in the hero stays there while the window leaves.
		const { frame } = S.hero; const gone = smooth(0, 0.4, entered('feed'));
		refs.back.style.opacity = String(1 - gone);
		refs.back.style.visibility = gone < 1 ? 'inherit' : 'hidden';
		refs.back.style.transform = `translate(${frame.x + (frame.w * (1 - BACK.width)) / 2}px, ${frame.y - frame.w * BACK.shown - gone * 60}px) scale(${(frame.w * BACK.width) / 1440})`;
		// The phone in front of it leaves through the lower edge. If it faded, the window would show through.
		const down = smooth(0, 0.3, entered('feed')); const size = (frame.w * 0.52) / POCKET.h;
		const rest = frame.y + frame.h + Math.min(frame.w * 0.05, (H - frame.y - frame.h) / 2) - POCKET.h * size;
		refs.pocket.style.visibility = down < 1 ? 'inherit' : 'hidden';
		refs.pocket.style.transform = `translate(${frame.x + frame.w + (W - frame.x - frame.w) * 0.5 - POCKET.w * size}px, ${mix(rest + drop, full + 40, down)}px) scale(${size})`;

		refs.aside.style.opacity = player.state.closed || mini.moved ? '0' : String(smooth(0.76, 0.92, entered('wall')) * (1 - smooth(0.1, 0.24, entered('end'))));
		refs.aside.style.visibility = refs.aside.style.opacity === '0' ? 'hidden' : 'inherit';
		scenes.hero.el.style.setProperty('--in', String(1 - (narrow ? smooth(0.05, 0.38, entered('feed')) : smooth(0.4, 0.75, entered('feed')))));
		refs.stops.style.opacity = String(smooth(0.8, 1, entered('feed')) * (1 - smooth(0.05, 0.3, entered('wall'))));
		refs.stops.style.visibility = refs.stops.style.opacity === '0' ? 'hidden' : 'inherit';
		refs.stops.style.pointerEvents = 'auto';
		const sections = [...order.slice(1), 'wall'];
		sections.slice(0, -1).forEach((id, index) => {
			// Text on the same side of the device scrolls through, so there is always something to read. Where the device changes
			// sides, the old text makes way before it arrives. On phones, the text stays in place and changes there.
			const next = sections[index + 1];
			const comes = narrow ? smooth(0.42, 0.75, entered(id)) : crosses(order[index], id) ? smooth(0.46, 0.6, entered(id)) : smooth(0.15, 0.45, entered(id));
			const goes = narrow ? smooth(0.05, 0.4, entered(next)) : next === 'wall' ? smooth(0.14, 0.44, entered(next)) : scenes[next].el === both ? smooth(0.38, 0.5, entered(next)) : crosses(id, next) ? smooth(0.09, 0.26, entered(next)) : smooth(0.45, 0.75, entered(next));
			const show = comes * (1 - goes);
			scenes[id].el.style.setProperty('--in', String(show));
			// The text on the right waits for the one before it, not for the device.
			if (scenes[id].el === both) scenes[id].el.style.setProperty('--in-second', narrow ? '' : String(smooth(0.48, 0.62, entered(id)) * (1 - goes)));
			scenes[id].el.classList.toggle('is-off', !show);
			mark(stops[index], entered(id) > 0.5 && entered(sections[index + 1]) <= 0.5);
		});
		return !!picked || now - sheet.start < 170 || now - lamp.start < 320 || now - tween.start < 700 || now - mini.glide.start < 420 || Object.values(fades).some(({ moves }) => moves());
	}

	let layerTop = 0; let queued = false;
	function schedule() {
		if (queued || !live) return;
		queued = true;
		requestAnimationFrame(() => { queued = false; if (live && update()) schedule(); });
	}
	function pick(link: HTMLElement) {
		root.querySelectorAll('.platforms a').forEach((other) => other.classList.toggle('is-on', other === link));
		const next = link.dataset.device as Device;
		if (next === tween.to) return;
		tween = { from: S.hero ? dockState() : null, to: next, start: performance.now() };
		device = next;
		schedule();
	}
	root.querySelectorAll<HTMLElement>('.platforms a').forEach((link) => {
		link.addEventListener('pointerenter', (event) => { if (event.pointerType === 'mouse') pick(link); });
		link.addEventListener('focus', () => pick(link));
	});
	swatches.forEach((swatch, index) => swatch.addEventListener('click', () => {
		const { el } = scenes.themes;
		if (picked) picked.next = index === picked.index ? undefined : index;
		// Nothing lies between neighbors, so scrolling is enough. Ambient Mode comes after the last theme.
		else if (Math.abs(index + 1 - (fx.ambient ? swatches.length + 1 : wipe)) > 1) picked = { wipe, index, start: performance.now(), y: scrollY };
		schedule();
		scrollTo({ top: el.getBoundingClientRect().top + scrollY - layerTop + themed() * ((index + 1) / swatches.length) });
	}));
	pick(platform);
	tween = { from: null, to: device, start: -1e9 };
	/** Closes the mini player. The sections take its space, and what is in the middle of the screen stays there. */
	function dismiss() {
		const middle = innerHeight / 2;
		const part = all('.wall .head, .wall__card, .reasons, .faq').find((element) => element.getBoundingClientRect().bottom > middle) ?? scenes.end.el;
		const before = part.getBoundingClientRect(); const at = (middle - before.top) / before.height;
		player.close(true);
		// The next frame needs the new places of the sections.
		measure();
		const after = part.getBoundingClientRect();
		// Not with scrollBy, which would snap to the section before this one if the way goes up.
		scrollTo({ top: scrollY + after.top + at * after.height - middle, behavior: 'instant' });
		rest();
	}
	for (const close of all('[data-close]')) close.addEventListener('click', () => { if (narrow || !document.startViewTransition) dismiss(); else document.startViewTransition(dismiss); });

	/* The film itself. Like in the app, a click plays or pauses it. */
	// In fullscreen, the browser's own controls react to it.
	video.addEventListener('click', () => { if (!video.controls) player.toggle(); });
	new IntersectionObserver(([entry]) => { player.state.visible = entry.isIntersecting; player.sync(); }).observe(layer);

	/* Dragging the mini player. It moves to the side that is closer when it is let go. */
	// Otherwise, a drag would select the text of the page, and the next one would move that text.
	controls.mini.addEventListener('mousedown', (event) => event.preventDefault());
	controls.mini.addEventListener('pointerdown', (event) => {
		if (event.button || !root.classList.contains('is-docked') || (event.target as Element).closest('a, button')) return;
		const { x, y, w, h } = corner().frame; const resizing = !!(event.target as Element).closest('[data-grip]'); let dragged = false;
		controls.mini.setPointerCapture(event.pointerId);
		const listening = new AbortController(); const { signal } = listening;
		const move = (moved: PointerEvent) => {
			const { clientX, clientY, buttons } = moved;
			// WebKit doesn't always tell when the button was released.
			if (!buttons) { drop(moved); return; }
			const dx = clientX - event.clientX; const dy = clientY - event.clientY;
			if (!dragged && Math.hypot(dx, dy) < 5) return;
			dragged = mini.moved = true;
			root.classList.add('is-dragging');
			if (resizing) mini.width = clamp(w + (mini.left ? dx : -dx), mini.normal * 0.75, mini.normal + margin * 0.8);
			else mini.grab = { x: clamp(x + dx, 0, W - w), y: clamp(y + dy, 0, low - h) };
			schedule();
		};
		const drop = ({ type }: Event) => {
			listening.abort();
			if (controls.mini.hasPointerCapture(event.pointerId)) controls.mini.releasePointerCapture(event.pointerId);
			root.classList.remove('is-dragging');
			if (!dragged) { if (type === 'pointerup') player.toggle(); return; }
			if (mini.grab) {
				mini.left = mini.grab.x + w / 2 < W / 2; mini.bottom = low - mini.grab.y - h;
				mini.glide = { ...mini.grab, start: performance.now() }; mini.grab = undefined;
			}
			schedule();
		};
		controls.mini.addEventListener('pointermove', move, { signal });
		for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) controls.mini.addEventListener(type, drop, { signal });
	});

	/* The keyboard. The stage comes last in the document, but belongs behind the text of the section that is shown. */
	const sections = [...root.querySelectorAll<HTMLElement>(':scope > section')];
	const current = () => sections.findLast((section) => scrollY - top + layerTop >= section.offsetTop - H / 2) ?? sections[0];
	const reachable = (scope: ParentNode) => [...scope.querySelectorAll<HTMLElement>('a[href], button:not(:disabled), input, summary, [tabindex="0"]')]
		.filter((element) => element.tabIndex >= 0 && element.getClientRects().length && getComputedStyle(element).visibility === 'visible' && !element.closest('[inert], details:not([open]) > :not(summary)'));
	const settle = (section: HTMLElement) => {
		const y = scrollY - top + layerTop; const last = section.offsetTop + travel(section.offsetHeight);
		if (y < section.offsetTop || y > last) scrollTo({ top: clamp(y, section.offsetTop, last) + top - layerTop });
	};
	/** Puts the focus on the heading of a section, so the keyboard goes on from there. */
	function rest(section = current()) {
		const heading = section.querySelector<HTMLElement>('h1, h2')!;
		heading.tabIndex = -1;
		heading.focus({ preventScroll: true });
	}
	/** While the page scrolls to a section itself. */
	let visiting = false;
	function visit(section: HTMLElement) {
		scrollTo({ top: section.offsetTop + top - layerTop + 1 });
		visiting = true;
		rest(section);
		visiting = false;
	}
	root.addEventListener('focusin', ({ target }) => {
		const section = (target as Element).closest<HTMLElement>('.hero, .scene');
		// A text is only readable once its section fills the stage.
		if (live && !visiting && section && (target as Element).matches(':focus-visible')) requestAnimationFrame(() => settle(section));
	});
	const noticeBox = $('[data-notice]');
	addEventListener('keydown', (event) => {
		if (event.key !== 'Tab' || event.altKey || event.ctrlKey || event.metaKey || !live) return;
		const from = document.activeElement as HTMLElement | null; const section = current(); const texts = reachable(section);
		const everything = reachable(document).filter((element) => !layer.contains(element));
		const isAfter = (element: Element) => !!(section.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_FOLLOWING) && !section.contains(element);
		// The notice doesn't stay for long, so it comes first. The links to all scenes come once, not again in every scene.
		const onStage = reachable(layer).filter((element) => !refs.stops.contains(element) || section.id === 'sponsorblock' || refs.stops.contains(from));
		const stage = [...onStage.filter((element) => noticeBox.contains(element)), ...onStage.filter((element) => !noticeBox.contains(element))];
		let to: HTMLElement | undefined;
		if (from && layer.contains(from)) {
			const index = stage.indexOf(from);
			if (event.shiftKey) to = stage[index - 1] ?? texts.at(-1) ?? everything.findLast((element) => !isAfter(element));
			else to = stage[index + 1] ?? everything.find(isAfter);
		} else if (!event.shiftKey) {
			// From the text to the stage, and from the navigation of the site to the section that is shown.
			const next = from ? everything[everything.indexOf(from) + 1] : undefined;
			if (from === texts.at(-1) || from === section.querySelector('h1, h2') && !texts.length) to = stage[0];
			else if (from && from !== document.body && !root.contains(from) && next && root.contains(next)) to = texts[0] ?? stage[0];
		}
		if (!to) return;
		event.preventDefault();
		to.focus();
	});
	// Closed with the keyboard, the notice hands the focus to the player.
	$('[data-notice-close]').addEventListener('click', ({ detail }) => { if (!detail) reachable(layer).find((element) => !noticeBox.contains(element))?.focus(); });

	/* The player menu */
	/** `focus` hands the focus on, for the keyboard. */
	function openMenu(open: boolean, focus = false) {
		if (open !== sheet.open) sheet = { open, from: opened(), start: performance.now() };
		// Right away, because what is hidden or covered can't take the focus.
		if (open) pops.menu.style.visibility = 'inherit'; else for (const element of Object.values(controls)) element.inert = false;
		if (focus) (open ? reachable(pops.menu)[0] : reachable(layer).find((element) => element.matches('.settings')))?.focus({ preventScroll: true });
		schedule();
	}
	for (const link of all('.settings')) link.addEventListener('click', (event) => {
		// From other scenes, it leads to this one.
		if (!live || fx.menu < 0.6) return;
		event.preventDefault();
		if (!sheet.open) player.showView('main');
		// In Firefox, the click of a link pressed with the keyboard looks like one of the mouse.
		openMenu(!sheet.open, link.matches(':focus-visible'));
	});
	// Before the player shows the view in it.
	for (const button of all('[data-press]')) button.addEventListener('click', () => openMenu(true), true);
	$('[data-menu-close]').addEventListener('click', ({ detail }) => openMenu(false, !detail));
	pops.menu.addEventListener('click', ({ target }) => { if (narrow && (target === pops.menu || (target as Element).matches('[data-view="main"]'))) openMenu(false); });
	pops.menu.addEventListener('keydown', (event) => { if (event.key === 'Escape' && !event.defaultPrevented) openMenu(false, true); });

	/* The command palette */
	/** What had the focus before it was opened. */
	let before: HTMLElement | undefined;
	function open() {
		if (!live) return false;
		const focused = document.activeElement;
		if (focused instanceof HTMLElement && focused !== document.body && !pops.palette.contains(focused)) before = focused;
		paletteClosed = false; paletteOpen = paletteAwaited = true;
		settle(scenes.tabs.el);
		// It can take the focus once it has come in.
		const until = performance.now() + 3000;
		const wait = () => { if (pops.palette.classList.contains('is-open')) palette.focus(); else if (performance.now() < until) requestAnimationFrame(wait); };
		schedule();
		wait();
		return true;
	}
	const palette = createPalette(root, pops.palette, player, {
		ambient: (value) => { setStrength(value); visit(scenes.themes.el); showAmbient(); },
		visit,
		close: () => {
			paletteClosed = true; schedule();
			if (!pops.palette.contains(document.activeElement)) return;
			if (before?.isConnected && reachable(document).includes(before) && !before.closest('.hero, .scene:not(#tabs)')) before.focus({ preventScroll: true }); else rest();
		},
		open,
	});
	$('[data-open-palette]').addEventListener('click', () => open());
	pops.palette.addEventListener('focusin', () => { paletteOpen = true; schedule(); });

	const refresh = () => {
		if (!live) return;
		layerTop = parseFloat(getComputedStyle(layer).top) || 0;
		measure();
		schedule();
	};
	addEventListener('scroll', schedule, { passive: true });
	visualViewport?.addEventListener('resize', schedule);
	// Load and decode the screens one by one once the page is there, so scrolling doesn't have to wait for them.
	const prepare = async () => {
		const names = new Set<Name>(narrow ? ['phone', 'feed', 'themes', 'night', 'tabs', 'download'] : ['tv', 'desktop', 'themes', 'night', 'tabs', 'phone']);
		while (names.size) {
			// First the one that the visitor is waiting for.
			const name = [...names].find((each) => waiting[each]) ?? [...names][0];
			names.delete(name);
			need(name);
			for (const image of [...shots[name].querySelectorAll('img'), ...(name === 'tabs' && !narrow ? pops.downloads.querySelectorAll('img') : [])]) {
				// Browsers don't load lazy pictures that are covered or clipped.
				image.loading = 'eager';
				await image.decode().catch(() => {});
			}
		}
	};
	player.setPlaying(player.state.playing);
	setStrength(100);
	refresh();
	new ResizeObserver(refresh).observe(root);
	// The text may wrap differently with its real font, without making the page longer.
	document.fonts.addEventListener('loadingdone', refresh);
	if (document.readyState === 'complete') prepare(); else addEventListener('load', prepare);
	// The devices around the window in the hero wait for their own pictures.
	for (const device of [refs.back, refs.pocket]) {
		const image = device.querySelector('img')!; const show = () => device.classList.add('is-loaded');
		if (image.complete && image.naturalWidth) show(); else image.addEventListener('load', show, { once: true });
	}
	// The app comes in with its picture, not as an empty window.
	const first = shots[narrow ? 'phone' : 'desktop'].querySelector('img')!;
	Promise.race([first.decode().catch(() => {}), new Promise((resolve) => setTimeout(resolve, 2500))]).then(() => root.classList.add('is-ready'));

	return {
		/** Switches between the stage and the still captures. */
		set(on: boolean) {
			live = on;
			for (const button of root.querySelectorAll<HTMLButtonElement>('[data-button]')) {
				button.disabled = !on;
				// Then it is only a text again.
				if (on) button.removeAttribute('role'); else button.role = 'none';
			}
			if (on) { refresh(); return; }
			root.classList.remove('is-dark', 'is-docked', 'is-left', 'is-screen-off');
			for (const swatch of [...swatches, ambientSwatch]) mark(swatch, false, swatch.querySelector('button')!);
		},
	};
}
