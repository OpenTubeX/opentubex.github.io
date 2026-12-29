import positions from '../../assets/home/positions.json';
import { AR, clamp } from './math';

/**
 * Expanded Ambient Mode, calculated like in the app: the blurred film fills the window behind the interface, and a
 * second glow surrounds the player. A CSS blur would have to work at full size on every frame.
 */
const WIDTH = 48; const HEIGHT = 30; const BLUR = 3;
/** How strong the two glows are at a strength of 50%. */
const WINDOW = 0.32; const PLAYER = 0.42;
/** How far above a capture of the phone app the glow goes on, behind the status bar. */
const STATUS = 60;
/** For every pixel: which pixel of the film the player's glow shows, and how much of it. Like in the app, the glow is a bit larger than the player. */
function rimOf(phone: boolean) {
	const { window: [across, down], video: [left, top, width, height] } = phone ? positions['phone-ambient'] : positions.ambient;
	const above = phone ? STATUS : 0; const sx = WIDTH / across; const sy = HEIGHT / (down + above);
	const [x0, y0, w, h] = [(left - width * 0.04) * sx, (top + above - height * 0.05) * sy, width * 1.08 * sx, height * 1.14 * sy];
	/** The share of the film's width that the player shows. On phones, it cuts off the sides. */
	const shown = Math.min(1, width / (height * AR));
	/** One box edge, blurred. */
	const fade = (distance: number, scale: number) => 1 / (1 + Math.exp((-1.7 * distance) / (52 * scale)));
	const pixel = (value: number, size: number) => clamp(Math.floor(value * size), 0, size - 1);
	return Array.from({ length: WIDTH * HEIGHT }, (_, index) => {
		const x = (index % WIDTH) + 0.5 - x0; const y = Math.floor(index / WIDTH) + 0.5 - y0;
		return { from: pixel(y / h, HEIGHT) * WIDTH + pixel(0.5 + (x / w - 0.5) * shown, WIDTH), share: fade(x, sx) * fade(w - x, sx) * fade(y, sy) * fade(h - y, sy) };
	});
}
const kernel = Array.from({ length: BLUR * 4 + 1 }, (_, index) => Math.exp(-((index - BLUR * 2) ** 2) / (2 * BLUR ** 2)));
const total = kernel.reduce((sum, value) => sum + value);

/** Blurs one direction. The edges repeat, so the glow doesn't get darker there. */
function soften(source: ArrayLike<number>, across: boolean) {
	const result = new Float32Array(WIDTH * HEIGHT * 3); const step = source.length / (WIDTH * HEIGHT);
	for (let y = 0; y < HEIGHT; y++) for (let x = 0; x < WIDTH; x++) for (let c = 0; c < 3; c++) {
		let sum = 0;
		for (let k = 0; k < kernel.length; k++) {
			const offset = k - BLUR * 2;
			sum += kernel[k] * source[((across ? y : clamp(y + offset, 0, HEIGHT - 1)) * WIDTH + (across ? clamp(x + offset, 0, WIDTH - 1) : x)) * step + c];
		}
		result[(y * WIDTH + x) * 3 + c] = sum / total;
	}
	return result;
}

export function createGlow(video: HTMLVideoElement, canvas: HTMLCanvasElement, room: HTMLCanvasElement) {
	const context = canvas.getContext('2d')!; const halo = room.getContext('2d')!;
	const frame = Object.assign(document.createElement('canvas'), { width: WIDTH, height: HEIGHT }).getContext('2d', { willReadFrequently: true })!;
	frame.imageSmoothingQuality = 'high';
	let phone = false; let rim = rimOf(phone);
	return {
		/** 0 to 1, like the app's setting. */
		strength: 1,
		/** Fits the glow to the window of the desktop app or to the phone app. */
		shape(narrow: boolean) { if (narrow !== phone) rim = rimOf(phone = narrow); },
		/** Blends the current frame with the ones before, so cuts in the film change the light gently. */
		draw(first: boolean) {
			const strength = this.strength * 2; const behind = WINDOW * strength;
			frame.globalAlpha = first ? 1 : 0.14;
			frame.drawImage(video, 0, 0, WIDTH, HEIGHT);
			const colors = soften(soften(frame.getImageData(0, 0, WIDTH, HEIGHT).data, true), false);
			const picture = context.createImageData(WIDTH, HEIGHT); const mean = [0, 0, 0];
			rim.forEach(({ from, share }, index) => {
				const amount = PLAYER * strength * share; const alpha = 1 - (1 - behind) * (1 - amount);
				for (let c = 0; c < 3; c++) {
					picture.data[index * 4 + c] = (colors[index * 3 + c] * behind * (1 - amount) + colors[from * 3 + c] * amount) / (alpha || 1);
					mean[c] += colors[index * 3 + c] / rim.length;
				}
				picture.data[index * 4 + 3] = alpha * 255;
			});
			context.putImageData(picture, 0, 0);
			// The room only gets a hint of the light. Its color is even, so the window doesn't look transparent.
			const { width, height } = room; const spread = halo.createRadialGradient(width / 2, height / 2, 0, width / 2, height / 2, width / 2);
			for (const [at, share] of [[0, 0.75], [0.45, 0.6], [0.72, 0.2], [1, 0]]) spread.addColorStop(at, `rgb(${mean.map(Math.round).join(' ')} / ${share * this.strength})`);
			halo.globalCompositeOperation = 'copy'; halo.fillStyle = spread;
			halo.fillRect(0, 0, width, height);
		},
	};
}
