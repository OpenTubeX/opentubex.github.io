/** Length of the film on the homepage, in seconds. */
export const LENGTH = 57.17;
export const SPEEDS = [1, 1.5, 2, 0.5];
export const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds) % 60).padStart(2, '0')}`;
