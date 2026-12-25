/** Where the homepage shows the phone app. A phone held sideways shows the desktop app, with the text next to it. The styles use the same limit. */
export const NARROW = '(max-width: 860px) and (max-aspect-ratio: 3/2)';
/** Windows that are too low for the normal stage, such as a phone held sideways. They get a more compact one. */
export const SHORT = '(min-aspect-ratio: 151/100) and ((max-height: 539px) or (max-width: 860px))';
/** Very small windows, and visitors who don't want motion, get still captures instead of the stage. */
export const MOVES = `(prefers-reduced-motion: no-preference) and ((${NARROW} and (min-height: 620px)) or ((min-width: 600px) and (min-aspect-ratio: 151/100) and (min-height: 260px)) or ((min-width: 861px) and (min-height: 540px)))`;
/** Length of the film on the homepage, in seconds. */
export const LENGTH = 57.17;
/** The presets of the app's player menu. */
export const SPEEDS = [0.5, 1, 1.25, 1.5, 1.75, 2, 3];
export const ZOOMS = [1, 1.25, 1.5, 1.75, 2, 2.5, 3];
/** Minutes. */
export const TIMERS = [5, 10, 15, 20, 30, 45, 60, 90];
export const showZoom = (zoom: number) => (zoom === 1 ? 'Off' : `${Math.round(zoom * 100)}%`);
export const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds) % 60).padStart(2, '0')}`;
