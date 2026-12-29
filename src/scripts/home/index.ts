/** Decides between the moving stage and the still captures of the homepage. */
import { detectOS } from '../../lib/detect-os';
import { MOVES, NARROW, SHORT } from './data';
import { startStage } from './film';

const root = document.querySelector<HTMLElement>('.home')!;
/** The same condition as in the script at the top of index.astro, which sets `is-live` and `is-short` before the first paint. */
const moves = matchMedia(MOVES); const short = matchMedia(SHORT); const narrow = matchMedia(NARROW);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const video = root.querySelector('video') as HTMLVideoElement & { webkitDisplayingFullscreen?: boolean };
let stage: ReturnType<typeof startStage> | undefined;
const now = () => ({ width: innerWidth, height: innerHeight, reduced: reduced.matches, narrow: narrow.matches });
let seen = now();

// The visitor's own system comes first in the list of downloads.
const os = detectOS(navigator) ?? 'Linux';
const platform = root.querySelector<HTMLElement>(`[data-os="${os === 'Android' && /TV/.test(navigator.userAgent) ? 'TV' : os}"]`)!;
const entry = platform.closest('li')!;
entry.parentElement!.prepend(entry);

function start() {
	try {
		stage = startStage(root, platform);
		// Tells the script in index.astro that nothing went wrong.
		root.dataset.stage = '';
	} catch (error) {
		root.classList.remove('is-live', 'is-short');
		throw error;
	}
}
function change() {
	// A film in fullscreen turns with the phone, and the page behind it must not stop it.
	if (document.fullscreenElement || video.webkitDisplayingFullscreen) return;
	// Phones hide and show their address bar while scrolling. A split screen changes the height by more. The styles for phones follow every change, though.
	const { width, height, reduced: still, narrow: upright } = now();
	if (width === seen.width && Math.abs(height - seen.height) < 130 && still === seen.reduced && upright === seen.narrow && matchMedia('(hover: none)').matches) return;
	seen = now();
	root.classList.toggle('is-short', moves.matches && short.matches);
	if (moves.matches === root.classList.contains('is-live')) return;
	root.classList.toggle('is-live', moves.matches);
	if (stage) stage.set(moves.matches); else if (moves.matches) start();
}

/*
 * Keeps the place. The sections are as long as the layout needs, so after a change, the same scroll position is
 * somewhere else.
 */
const nav = document.querySelector<HTMLElement>('.nav')!;
const sections = [...root.querySelectorAll<HTMLElement>(':scope > section')];
const isLive = () => root.classList.contains('is-live');
/** Changes when the sections get other sizes, but not when a phone hides its address bar. The first one is as high as the window. */
const layout = () => `${document.documentElement.clientWidth} ${sections[0].offsetHeight} ${isLive()}`;
let known = layout(); let place: { section: HTMLElement; part: number } | undefined;
function remember() {
	if (layout() !== known) return;
	const y = scrollY + nav.offsetHeight - root.offsetTop;
	const section = y < root.offsetHeight ? sections.findLast(({ offsetTop }) => offsetTop <= y + 2) : undefined;
	place = section && { section, part: Math.max(0, y - section.offsetTop) / section.offsetHeight };
}
addEventListener('scroll', remember, { passive: true });
new ResizeObserver(() => {
	if (layout() === known) return;
	known = layout();
	if (!place || scrollY + nav.offsetHeight <= root.offsetTop) return;
	// The still version starts a section with its text.
	const { section, part } = place;
	scrollTo({ top: section.offsetTop + root.offsetTop - nav.offsetHeight + (isLive() ? part * section.offsetHeight : 0), behavior: 'instant' });
}).observe(root);

if (isLive()) start();
moves.addEventListener('change', change);
// The window may cross the limit while it is still changing its height.
addEventListener('resize', change);
document.addEventListener('fullscreenchange', change);
video.addEventListener('webkitendfullscreen', change);
