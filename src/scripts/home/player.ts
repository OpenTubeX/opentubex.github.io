import { clock, LENGTH, showZoom } from './data';
import { clamp } from './math';

/** Where its three parts start. */
const CUTS = [0, 15.04, 33.54];

/** Everything the player controls on the homepage do. `changed` runs when something moved that the page has to place, and `pointed` when a point of the A-B repeat was set. */
export function createPlayer(root: HTMLElement, changed: () => void, pointed: (keyboard: boolean) => void) {
	const all = <T extends HTMLElement = HTMLElement>(selector: string) => [...root.querySelectorAll<T>(selector)];
	const video = root.querySelector('video')!;

	/* Play and pause */
	const saveData = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
	const state = { playing: !saveData, visible: true, closed: false, zoom: 1, ambient: false };
	/** Picked in the menu. */
	let quality = 'Auto';
	/** AV1 is much smaller. This film is small enough to decode it without special hardware. */
	const pickSource = async () => {
		if (quality === '540p') return video.dataset.mp4Small!;
		const info = await navigator.mediaCapabilities?.decodingInfo({
			type: 'file',
			video: { contentType: 'video/webm; codecs="av01.0.05M.08"', width: 1280, height: 536, bitrate: 310_000, framerate: 24 },
		}).catch(() => undefined);
		if (info?.supported && info.smooth) return video.dataset.webm!;
		return quality === 'Auto' && matchMedia('(max-width: 860px)').matches ? video.dataset.mp4Small! : video.dataset.mp4!;
	};
	let source: Promise<string> | undefined;
	const use = (url: string) => { video.src = url; root.classList.toggle('is-sd', url === video.dataset.mp4Small); };
	const load = async (): Promise<void> => {
		const picked = source ??= pickSource(); const url = await picked;
		// Another one was picked in the menu meanwhile.
		if (source !== picked) return load();
		if (!video.src) use(url);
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
		if (playing && video.currentTime > length() - 0.2) seek(0);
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
		const go = () => { video.currentTime = at; overdue = window.setTimeout(arrive, 700); };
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
		button, name: button.dataset.part!, from: Number(button.dataset.from), to: Number(button.dataset.to), on: true, color: button.style.getPropertyValue('--part'), marks: all(`[data-mark="${button.dataset.part}"]`),
	}));
	type Part = (typeof parts)[number];
	const notice = root.querySelector<HTMLElement>('[data-notice]')!;
	const [title, timer, undo] = ['[data-notice-title]', '[data-notice-timer]', '[data-notice-undo] span'].map((selector) => notice.querySelector<HTMLElement>(selector)!);
	const close = notice.querySelector<HTMLElement>('[data-notice-close]')!;
	let guarding = false; let last: Part | undefined; let left = 0; let ticking = 0;
	/** A part that was brought back, until the film leaves it. */
	let allowed: Part | undefined; let undone = false;
	function hideNotice() { clearInterval(ticking); notice.classList.remove('is-shown'); changed(); }
	function setUndone(on: boolean) { undone = on; notice.classList.toggle('is-undone', on); undo.textContent = on ? 'Reskip' : 'Unskip'; }
	function showNotice(part: Part) {
		last = part; left = 5; setUndone(false);
		notice.style.setProperty('--part', part.color); title.textContent = `${part.name} Skipped`; timer.textContent = `${left}s`;
		notice.classList.add('is-shown');
		clearInterval(ticking);
		// Like in the app, it waits while the pointer or the focus is on it.
		ticking = window.setInterval(() => {
			if (notice.matches(':has(:focus-visible)') || (matchMedia('(hover: hover)').matches && notice.matches(':hover'))) return;
			timer.textContent = `${--left}s`;
			if (left <= 0) hideNotice();
		}, 1000);
		changed();
	}
	function jump(part: Part) {
		const last = part.to > length() - 0.5; const over = last && !video.loop;
		// Without the loop, the film is over after the credits.
		allowed = over ? part : undefined;
		if (over) finish();
		seek(last && !over ? 0 : part.to);
		showNotice(part);
	}
	/** Like in the app, the notice of a part that was brought back stays until its end. */
	function showRest(part: Part) { timer.textContent = `${Math.ceil(part.to - position())}s`; }
	/** Skips the part the film is in, unless it was brought back or is being repeated. */
	function watch() {
		if (!guarding || dragging || target !== undefined) return;
		const at = video.currentTime;
		if (allowed && (at < allowed.from - 0.3 || at >= allowed.to - 0.1)) {
			allowed = undefined;
			// Closed like with the keyboard if the focus is on it, so the focus moves on.
			if (undone && notice.matches(':has(:focus-visible)')) close.click(); else if (undone) hideNotice();
		}
		if (allowed && undone) showRest(allowed);
		const part = parts.find(({ on, from, to }) => on && at >= from && at < to - 0.1);
		const repeated = part && repeat.on && repeat.to !== undefined && repeat.from! >= part.from - 0.1 && repeat.to <= part.to;
		if (part && part !== allowed && !repeated) jump(part);
	}
	notice.querySelector('[data-notice-undo]')!.addEventListener('click', () => {
		if (!last) return;
		if (undone) {
			if (position() >= last.from - 0.3 && position() < last.to - 0.1) jump(last); else hideNotice();
			return;
		}
		clearInterval(ticking);
		allowed = last; setUndone(true);
		seek(last.from);
		showRest(last);
	});
	close.addEventListener('click', hideNotice);
	for (const part of parts) part.button.setAttribute('aria-pressed', 'true');
	for (const part of parts) part.button.addEventListener('click', () => {
		part.on = !part.on;
		part.button.setAttribute('aria-pressed', String(part.on));
		for (const mark of part.marks) mark.classList.toggle('is-off', !part.on);
		watch();
	});

	/* The player menu. Like in the app, its tiles lead to views of their own. */
	const views = Object.fromEntries(all('[data-view]').map((view) => [view.dataset.view!, view]));
	const tiles = Object.fromEntries(all('[data-tile]').map((tile) => [tile.dataset.tile!, tile]));
	let view = 'main';
	/** Shows a view of the menu. `focus` hands the focus on, for the keyboard. */
	function showView(name: string, focus = false) {
		const from = view;
		if (name !== from) {
			view = name;
			views[from].classList.remove('is-shown');
			views[name].classList.add('is-shown');
			// On phones, a view scrolls, and starts at its top.
			for (const scroller of [views[name], ...views[name].children]) scroller.scrollTop = 0;
		}
		if (focus) (name === 'main' ? tiles[from] : views[name].querySelector<HTMLElement>('input, [aria-pressed="true"]'))?.focus({ preventScroll: true });
	}
	const back = ({ detail }: UIEvent) => showView('main', !detail);
	for (const tile of all('[data-opens]')) tile.addEventListener('click', ({ detail }) => showView(tile.dataset.opens!, !detail));
	for (const button of all('[data-press]')) button.addEventListener('click', ({ detail }) => showView(button.dataset.press!, !detail));
	for (const button of all('[data-menu-back]')) button.addEventListener('click', back);
	for (const [name, element] of Object.entries(views)) if (name !== 'main') element.addEventListener('keydown', (event) => {
		if (event.key !== 'Escape') return;
		event.preventDefault();
		showView('main', true);
	});
	function setTile(name: string, value: string, active: boolean, label?: string) {
		tiles[name].querySelector('small')!.textContent = value;
		tiles[name].classList.toggle('is-active', active);
		if (label) tiles[name].querySelector('b')!.textContent = label;
	}
	/** A tile that turns something on and off. */
	function setToggle(name: string, on: boolean) {
		setTile(name, on ? 'On' : 'Off', on);
		tiles[name].ariaPressed = String(on);
	}
	/** A view with a slider, buttons for its steps, and presets, which lead back to the menu. `late` waits for the end of a drag. */
	function createLevel(name: string, show: (value: number) => string, pick: (value: number) => void, late = false) {
		const slider = views[name].querySelector('input')!; const text = views[name].querySelector('[data-level-text]')!;
		const steps = [...views[name].querySelectorAll<HTMLButtonElement>('[data-step]')]; const presets = [...views[name].querySelectorAll<HTMLButtonElement>('[data-preset]')];
		const [min, max, step] = [slider.min, slider.max, slider.step].map(Number);
		function preview(value: number) {
			slider.style.setProperty('--at', String((value - min) / (max - min)));
			slider.ariaValueText = text.textContent = show(value);
		}
		let current: number | undefined;
		slider.addEventListener('input', () => (late ? preview : pick)(slider.valueAsNumber));
		// Unchanged after a swipe was taken back.
		if (late) slider.addEventListener('change', () => { if (slider.valueAsNumber !== (current ?? min)) pick(slider.valueAsNumber); });
		// A swipe that starts on the slider moves it before the browser knows that it scrolls the view.
		let before = min;
		slider.addEventListener('pointerdown', () => { before = slider.valueAsNumber; });
		slider.addEventListener('pointercancel', () => { if (late) update(current); else pick(before); });
		// Rounded, because 1.1 + 0.05 isn't quite 1.15.
		for (const button of steps) button.addEventListener('click', () => pick(Number(clamp((current ?? slider.valueAsNumber) + Number(button.dataset.step) * step, min, max).toFixed(2))));
		for (const button of presets) button.addEventListener('click', (event) => { pick(Number(button.dataset.preset)); back(event); });
		function update(value?: number) {
			current = value;
			slider.value = String(value ?? min);
			preview(value ?? min);
			// A disabled button can't keep the focus.
			if (steps[value === min ? 0 : value === max ? 1 : -1]?.matches(':focus-visible')) slider.focus({ preventScroll: true });
			steps[0].disabled = value === min; steps[1].disabled = value === max;
			for (const preset of presets) preset.ariaPressed = String(Number(preset.dataset.preset) === value);
		}
		return update;
	}
	const showSpeed = createLevel('speed', (speed) => `${speed.toFixed(2)}x`, setSpeed);
	function setSpeed(speed: number) {
		video.defaultPlaybackRate = video.playbackRate = speed;
		showSpeed(speed);
		setTile('speed', `${speed}x`, speed !== 1);
	}
	const showLevel = createLevel('zoom', showZoom, (zoom) => {
		state.zoom = zoom;
		showLevel(zoom);
		setTile('zoom', showZoom(zoom), zoom !== 1);
		changed();
	});

	/** The film stops after some minutes of playing, or at its end. */
	let sleep: number | 'end' | undefined; let rest = 0; let counted = 0; let sleeping = 0; let loop = true;
	const showTimer = createLevel('sleep', (minutes) => `${minutes} minutes`, setSleep, true);
	const untilEnd = root.querySelector<HTMLButtonElement>('[data-sleep-end]')!; const cancel = root.querySelector<HTMLButtonElement>('[data-sleep-cancel]')!;
	function setSleep(to?: number | 'end') {
		sleep = to; counted = performance.now();
		showTimer(to === 'end' ? undefined : to);
		untilEnd.ariaPressed = String(to === 'end'); cancel.hidden = to === undefined;
		video.loop = loop && to !== 'end';
		clearInterval(sleeping);
		if (typeof to !== 'number') { setTile('sleep', to ? 'End of video' : 'Off', !!to); return; }
		rest = to * 60_000;
		// Like in the app, it waits while the film is paused. Browsers can also pause it in a tab in the background.
		const count = () => {
			const now = performance.now();
			if (plays() && !video.paused) rest -= now - counted;
			counted = now;
			if (rest > 0) setTile('sleep', `${clock(Math.ceil(rest / 1000))} remaining`, true); else { setSleep(); setPlaying(false); }
		};
		count();
		sleeping = window.setInterval(count, 1000);
	}
	untilEnd.addEventListener('click', (event) => { setSleep('end'); back(event); });
	cancel.addEventListener('click', (event) => { setSleep(); back(event); });
	/** The film has reached its end and doesn't go on. */
	function finish() { setPlaying(false); if (sleep === 'end') setSleep(); }
	video.addEventListener('ended', finish);
	tiles.loop.addEventListener('click', () => {
		loop = !loop; video.loop = loop && sleep !== 'end';
		setToggle('loop', loop);
	});
	tiles.ambient.addEventListener('click', () => {
		state.ambient = !state.ambient;
		setToggle('ambient', state.ambient);
		changed();
	});

	for (const name of ['audio', 'captions', 'resolution']) {
		const options = [...views[name].querySelectorAll<HTMLButtonElement>('[data-option]')];
		for (const option of options) option.addEventListener('click', (event) => {
			for (const other of options) other.ariaPressed = String(other === option);
			if (name === 'resolution') setQuality(option.dataset.option!);
			back(event);
		});
	}
	async function setQuality(to: string) {
		quality = to;
		setTile('resolution', to, false);
		const picked = source = pickSource(); const url = await picked;
		if (source !== picked || !video.src || video.src === new URL(url, location.href).href) return;
		const at = position();
		if (video.readyState > 1) {
			// Otherwise, the picture from before the first frame would show until the new one is there.
			const still = Object.assign(document.createElement('canvas'), { width: video.videoWidth, height: video.videoHeight });
			still.getContext('2d')!.drawImage(video, 0, 0);
			video.poster = still.toDataURL('image/webp');
		}
		clearTimeout(overdue);
		target = queued = undefined;
		use(url);
		seek(at);
		sync();
	}

	/** A-B repeat. The first press sets the start and the second one the end. After that, it can be paused or cleared. */
	const repeat: { from?: number; to?: number; on: boolean } = { on: true }; const ranges = all('[data-repeat]');
	function showRepeat() {
		const { from, to, on } = repeat; const whole = to !== undefined;
		setTile('repeat', from === undefined ? 'Off' : whole ? `${clock(from)}–${clock(to)}` : `A ${clock(from)}`, whole && on, whole ? `${on ? 'Pause' : 'Resume'} A-B repeat` : `Set repeat ${from === undefined ? 'start' : 'end'}`);
		if (whole) tiles.repeat.ariaPressed = String(on); else tiles.repeat.removeAttribute('aria-pressed');
		tiles['repeat-clear'].hidden = from === undefined;
		for (const range of ranges) {
			range.hidden = from === undefined;
			range.style.left = `${((from ?? 0) / length()) * 100}%`;
			range.style.width = `${(((to ?? from ?? 0) - (from ?? 0)) / length()) * 100}%`;
		}
	}
	tiles.repeat.addEventListener('click', ({ detail }) => {
		const at = position();
		if (repeat.to !== undefined) repeat.on = !repeat.on;
		else {
			if (repeat.from === undefined || at < repeat.from + 0.5) repeat.from = at;
			else { repeat.to = at; repeat.on = true; seek(repeat.from); }
			pointed(!detail);
		}
		showRepeat();
	});
	tiles['repeat-clear'].addEventListener('click', ({ detail }) => {
		repeat.from = repeat.to = undefined;
		showRepeat();
		if (!detail) tiles.repeat.focus({ preventScroll: true });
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
		if (repeat.on && repeat.to !== undefined && video.currentTime >= repeat.to) seek(repeat.from!);
	});

	return {
		video, state, sync, toggle, setPlaying, setSpeed, seek, showView,
		close(closed: boolean) { state.closed = closed; root.classList.toggle('is-closed', closed); sync(); changed(); },
		/** Turns SponsorBlock on for its scene, together with the colors on the seek bar, and starts the film shortly before the first part. */
		guard(on: boolean) {
			if (on === guarding) return;
			guarding = on;
			root.classList.toggle('is-guarding', on);
			if (!on) { hideNotice(); allowed = undefined; return; }
			const first = parts.find((part) => part.on);
			// Not worth a download for visitors who save data. Otherwise, the film may only be about to load.
			if (first && (video.src || state.playing) && !(position() > first.from - 3 && position() < first.from)) seek(Math.max(0, first.from - 2.5));
		},
	};
}
export type Player = ReturnType<typeof createPlayer>;
