/** Length of the film on the homepage, in seconds. */
export const LENGTH = 57.17;
/** The presets of the app's player menu. */
export const SPEEDS = [0.5, 1, 1.25, 1.5, 1.75, 2, 3];
export const ZOOMS = [1, 1.25, 1.5, 1.75, 2, 2.5, 3];
/** Minutes. */
export const TIMERS = [5, 10, 15, 20, 30, 45, 60, 90];
export const showZoom = (zoom: number) => (zoom === 1 ? 'Off' : `${Math.round(zoom * 100)}%`);
export const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds) % 60).padStart(2, '0')}`;
