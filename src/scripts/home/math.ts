/** The shape of the film. */
export const AR = 1280 / 536;
export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
export const smooth = (from: number, to: number, t: number) => { const x = clamp((t - from) / (to - from)); return x * x * (3 - 2 * x); };
