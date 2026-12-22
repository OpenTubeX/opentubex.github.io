import { clock, LENGTH, SPEEDS } from './data';
import { clamp } from './math';

/** Where its three parts start. */
const CUTS = [0, 15.04, 33.54];
const ZOOMS = [1, 1.25, 1.5, 2];
/** Minutes. */
const TIMERS = [0, 1, 5];

const next = <T>(list: T[], value: T) => list[(list.indexOf(value) + 1) % list.length];

/** Everything the player controls on the homepage do. `changed` runs when something moved that the page has to place. */
export function createPlayer(root: HTMLElement, changed: () => void) {
	const all = <T extends HTMLElement = HTMLElement>(selector: string) => [...root.querySelectorAll<T>(selector)];
	const video = root.querySelector('video')!;

	/* Play and pause */
	const saveData = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
	const state = { playing: !saveData, visible: true, closed: false, zoom: 1, noticed: false };
	/** AV1 is much smaller. This film is small enough to decode it without special hardware. */
	const pickSource = async () => {
		const info = await navigator.mediaCapabilities?.decodingInfo({
			type: 'file',
			video: { contentType: 'video/webm; codecs="av01.0.05M.08"', width: 1280, height: 536, bitrate: 310_000, framerate: 24 },
		}).catch(() => undefined);
		if (info?.supported && info.smooth) return video.dataset.webm!;
		return matchMedia('(max-width: 860px)').matches ? video.dataset.mp4Small! : video.dataset.mp4!;
	};
	let source: Promise<string> | undefined;
	const load = async () => {
		const url = await (source ??= pickSource());
		if (!video.src) video.src = url;
	};
	const plays = () => state.playing && state.visible && !state.closed;
	const sync = async () => {
		if (plays()) await load();
		// Browsers can refuse to start a film on their own, for example iPhones in Low Power Mode.
		if (plays()) video.play().catch((error: Error) => { if (error.name === 'NotAllowedError') setPlaying(false); });
		else video.pause();
	};
	const toggles = all('[data-toggle]');
	function setPlaying(playing: boolean) {
		// At its end, the film starts again.
		if (playing && !video.loop && video.currentTime > length() - 0.2) seek(0);
		state.playing = playing;
		root.classList.toggle('is-paused', !playing);
		for (const toggle of toggles) toggle.setAttribute('aria-label', playing ? 'Pause the film' : 'Play the film');
		sync();
		changed();
	}
	const toggle = () => setPlaying(!state.playing);
	for (const element of toggles) element.addEventListener('click', toggle);
	// Media keys, a Picture-in-Picture window and fullscreen players have buttons of their own.
	video.addEventListener('play', () => { if (!state.playing) setPlaying(true); });
	video.addEventListener('pause', () => { if (video.paused && plays() && !document.hidden) setPlaying(false); });
	video.addEventListener('error', () => setPlaying(false));
	document.addEventListener('visibilitychange', () => { if (!document.hidden) sync(); });

	/* Seeking */
	const length = () => video.duration || LENGTH;
	const bars = all('[data-seek]');
	const played = all('[data-played]'); const buffered = all('[data-buffered]'); const heads = all('[data-head]');
	const times = all('[data-time]'); const now = all('[data-now]');
	let dragging = false;
	function showProgress(at = position()) {
		const share = clamp(at / length());
		for (const bar of played) bar.style.transform = `scaleX(${share})`;
		for (const bar of buffered) bar.style.transform = `scaleX(${Math.min(1, share + 0.12)})`;
		for (const head of heads) head.style.left = `${share * 100}%`;
		const text = clock(at);
		if (now[0].textContent === text) return;
		for (const element of now) element.textContent = text;
		for (const element of times) element.textContent = `${text} / ${clock(length())}`;
		for (const bar of bars) { bar.setAttribute('aria-valuenow', String(Math.floor(at))); bar.setAttribute('aria-valuetext', `${text} of ${clock(length())}`); }
	}
	/** Where the film is going, until it has arrived. */
	let target: number | undefined; let queued: number | undefined; let overdue = 0;
	const position = () => queued ?? target ?? video.currentTime;
	function arrive() {
		clearTimeout(overdue);
		const then = queued;
		target = queued = undefined;
		if (then !== undefined) seek(then); else watch();
	}
	/** One jump at a time, and then only to the latest position. Safari can freeze when a jump interrupts another one. */
	function seek(seconds: number) {
		const at = clamp(seconds, 0, length() - 0.05);
		showProgress(at);
		if (target !== undefined) { queued = at; return; }
		target = at;
		const go = () => { video.currentTime = at; overdue = setTimeout(arrive, 700); };
		// Right away if possible, so nothing reads the old position in between.
		if (video.src) go(); else load().then(go);
	}
	video.addEventListener('seeked', arrive);
	// Some versions of WebKit never say `seeked`.
	for (const type of ['timeupdate', 'playing', 'suspend']) video.addEventListener(type, () => {
		if (target !== undefined && !video.seeking && Math.abs(video.currentTime - target) < 1) arrive();
	});
	for (const bar of bars) {
		const follow = (event: PointerEvent) => {
			const { left, width } = bar.getBoundingClientRect();
			seek(clamp((event.clientX - left) / width) * length());
		};
		bar.addEventListener('pointerdown', (event) => {
			if (event.button) return;
			event.stopPropagation();
			bar.setPointerCapture(event.pointerId);
			dragging = true;
			follow(event);
		});
		bar.addEventListener('mousedown', (event) => event.preventDefault());
		bar.addEventListener('pointermove', (event) => {
			if (!bar.hasPointerCapture(event.pointerId)) return;
			// WebKit doesn't always tell when the button was released.
			if (event.buttons) follow(event); else bar.releasePointerCapture(event.pointerId);
		});
		bar.addEventListener('lostpointercapture', () => { dragging = false; watch(); });
		bar.addEventListener('keydown', (event) => {
			const to = { ArrowLeft: position() - 5, ArrowRight: position() + 5, Home: 0, End: length() }[event.key];
			if (to === undefined) return;
			event.preventDefault();
			seek(to);
		});
	}
	for (const button of all('[data-next]')) button.addEventListener('click', () => seek(CUTS.find((start) => start > position() + 0.1) ?? 0));

	/* SponsorBlock. It only skips while its scene is on the stage. */
	const parts = all<HTMLButtonElement>('[data-part]').map((button) => ({
		button, name: button.dataset.part!, from: Number(button.dataset.from), to: Number(button.dataset.to), on: true, marks: all(`[data-mark="${button.dataset.part}"]`),
	}));
	type Part = (typeof parts)[number];
	const notice = root.querySelector<HTMLElement>('[data-notice]')!;
	const [title, timer, undo] = ['[data-notice-title]', '[data-notice-timer]', '[data-notice-undo] span'].map((selector) => notice.querySelector<HTMLElement>(selector)!);
	let guarding = false; let last: Part | undefined; let left = 0; let ticking = 0;
	/** A part that was brought back, until the film leaves it. */
	let allowed: Part | undefined; let undone = false;
	function hideNotice() { clearInterval(ticking); state.noticed = false; notice.classList.remove('is-shown'); changed(); }
	function showNotice(part: Part) {
		last = part; left = 5; state.noticed = true; undone = false;
		title.textContent = `${part.name} Skipped`; undo.textContent = 'Unskip'; timer.textContent = `${left}s`;
		notice.classList.add('is-shown');
		clearInterval(ticking);
		// Like in the app, it waits while the pointer or the focus is on it.
		ticking = setInterval(() => {
			if (notice.matches(':has(:focus-visible)') || (matchMedia('(hover: hover)').matches && notice.matches(':hover'))) return;
			timer.textContent = `${--left}s`;
			if (left <= 0) hideNotice();
		}, 1000);
		changed();
	}
	function jump(part: Part) {
		const last = part.to > length() - 0.5;
		// Without the loop, the film is over after the credits.
		allowed = last && !video.loop ? part : undefined;
		if (allowed) setPlaying(false);
		seek(last && video.loop ? 0 : part.to);
		showNotice(part);
	}
	/** Skips the part the film is in, unless it was brought back or is being repeated. */
	function watch() {
		if (!guarding || dragging || target !== undefined) return;
		const at = video.currentTime;
		if (allowed && (at < allowed.from - 0.3 || at >= allowed.to - 0.1)) allowed = undefined;
		const part = parts.find(({ on, from, to }) => on && at >= from && at < to - 0.1);
		const repeated = part && repeat.to !== undefined && repeat.from! >= part.from - 0.1 && repeat.to <= part.to;
		if (part && part !== allowed && !repeated) jump(part);
	}
	notice.querySelector('[data-notice-undo]')!.addEventListener('click', () => {
		if (!last) return;
		if (undone) {
			if (position() >= last.from - 0.3 && position() < last.to - 0.1) jump(last); else hideNotice();
			return;
		}
		allowed = last; undone = true; left = 5;
		undo.textContent = 'Reskip';
		seek(last.from);
	});
	notice.querySelector('[data-notice-close]')!.addEventListener('click', hideNotice);
	for (const part of parts) part.button.setAttribute('aria-pressed', 'true');
	for (const part of parts) part.button.addEventListener('click', () => {
		part.on = !part.on;
		part.button.setAttribute('aria-pressed', String(part.on));
		for (const mark of part.marks) mark.classList.toggle('is-off', !part.on);
		watch();
	});

	/* The player menu */
	const tiles = Object.fromEntries(all<HTMLButtonElement>('[data-tile]').map((tile) => [tile.dataset.tile!, tile]));
	function setTile(name: string, value: string, active: boolean, label?: string) {
		tiles[name].querySelector('small')!.textContent = value;
		tiles[name].classList.toggle('is-active', active);
		if (label) tiles[name].querySelector('b')!.textContent = label;
	}
	function setSpeed(speed: number) {
		video.defaultPlaybackRate = video.playbackRate = speed;
		setTile('speed', `${speed}x`, speed !== 1);
	}
	tiles.speed.addEventListener('click', () => setSpeed(next(SPEEDS, video.playbackRate)));
	tiles.zoom.addEventListener('click', () => {
		state.zoom = next(ZOOMS, state.zoom);
		setTile('zoom', state.zoom === 1 ? 'Off' : `${state.zoom * 100}%`, state.zoom !== 1);
		changed();
	});
	tiles.loop.addEventListener('click', () => { video.loop = !video.loop; setTile('loop', video.loop ? 'On' : 'Off', video.loop); });
	video.addEventListener('ended', () => setPlaying(false));
	for (const button of all<HTMLButtonElement>('[data-press]')) button.addEventListener('click', () => tiles[button.dataset.press!].click());
	let minutes = 0; let sleepAt = 0; let sleeping = 0;
	tiles.sleep.addEventListener('click', () => {
		minutes = next(TIMERS, minutes); sleepAt = performance.now() + minutes * 60_000;
		clearInterval(sleeping);
		const show = () => {
			const rest = Math.max(0, Math.ceil((sleepAt - performance.now()) / 1000));
			if (minutes && !rest) { minutes = 0; clearInterval(sleeping); setPlaying(false); }
			setTile('sleep', minutes ? clock(rest) : 'Off', !!minutes);
		};
		show();
		if (minutes) sleeping = setInterval(show, 1000);
	});
	/** A-B repeat. The first press sets the start, the second one the end, and the third one clears both. */
	const repeat: { from?: number; to?: number } = {}; const ranges = all('[data-repeat]');
	tiles.repeat.addEventListener('click', () => {
		const at = position();
		if (repeat.from === undefined || at < repeat.from + 0.5 && repeat.to === undefined) { repeat.from = at; setTile('repeat', `From ${clock(at)}`, true, 'Set repeat end'); }
		else if (repeat.to === undefined) { repeat.to = at; setTile('repeat', `${clock(repeat.from)} to ${clock(at)}`, true, 'Clear repeat'); seek(repeat.from); }
		else { delete repeat.from; delete repeat.to; setTile('repeat', 'Off', false, 'Set repeat start'); }
		for (const range of ranges) {
			range.hidden = repeat.from === undefined;
			range.style.left = `${((repeat.from ?? 0) / length()) * 100}%`;
			range.style.width = `${(((repeat.to ?? repeat.from ?? 0) - (repeat.from ?? 0)) / length()) * 100}%`;
		}
	});

	/* Picture-in-Picture and fullscreen, where the browser has them */
	const pip = all<HTMLButtonElement>('[data-pip]'); const full = all<HTMLButtonElement>('[data-fullscreen]');
	const touch = video as HTMLVideoElement & { webkitEnterFullscreen?: () => void };
	// Firefox puts a button of its own over every longer video, which takes the clicks of the controls there.
	video.disablePictureInPicture = true;
	video.addEventListener('leavepictureinpicture', () => { video.disablePictureInPicture = true; });
	if (document.pictureInPictureEnabled) for (const button of pip) {
		button.disabled = false;
		button.addEventListener('click', () => {
			if (document.pictureInPictureElement) { document.exitPictureInPicture().catch(() => {}); return; }
			video.disablePictureInPicture = false;
			video.requestPictureInPicture().catch(() => { video.disablePictureInPicture = true; });
		});
	}
	if (video.requestFullscreen || touch.webkitEnterFullscreen) for (const button of full) {
		button.disabled = false;
		button.addEventListener('click', () => { if (video.requestFullscreen) video.requestFullscreen().catch(() => {}); else touch.webkitEnterFullscreen!(); });
	}

	// Firefox shows no controls there by itself.
	document.addEventListener('fullscreenchange', () => { video.controls = document.fullscreenElement === video; });

	video.addEventListener('timeupdate', () => {
		if (dragging || target !== undefined) return;
		showProgress();
		watch();
		if (repeat.to !== undefined && video.currentTime >= repeat.to) seek(repeat.from!);
	});

	return {
		video, state, sync, toggle, setPlaying, setSpeed, seek,
		close(closed: boolean) { state.closed = closed; sync(); changed(); },
		/** Turns SponsorBlock on for its scene, and starts the film shortly before the first part. */
		guard(on: boolean) {
			if (on === guarding) return;
			guarding = on;
			if (!on) { hideNotice(); allowed = undefined; return; }
			const first = parts.find((part) => part.on);
			// Not worth a download for visitors who save data.
			if (first && video.src && !(position() > first.from - 3 && position() < first.from)) seek(Math.max(0, first.from - 2.5));
		},
	};
}
export type Player = ReturnType<typeof createPlayer>;
