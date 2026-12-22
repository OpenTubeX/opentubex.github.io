import positions from '../../assets/home/positions.json';
import { clamp } from './math';

/**
 * Expanded Ambient Mode, calculated like in the app: the blurred film fills the window behind the interface, and a
 * second glow surrounds the player. A CSS blur would have to work at full size on every frame.
 */
const WIDTH = 48; const HEIGHT = 30; const BLUR = 3;
/** How strong the two glows are at a strength of 50%. */
const WINDOW = 0.32; const PLAYER = 0.42;
/** The player's glow: where it is on the canvas, and how far its soft edge reaches. Like in the app, it is a bit larger than the player. */
const [scale, [left, top, width, height]] = [WIDTH / positions.ambient.window[0], positions.ambient.video];
const around = { x: (left - width * 0.04) * scale, y: (top - height * 0.05) * scale, w: width * 1.08 * scale, h: height * 1.14 * scale, soft: 52 * scale };
/** One box edge, blurred. */
const fade = (distance: number) => 1 / (1 + Math.exp((-1.7 * distance) / around.soft));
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
	/** For every pixel: which pixel of the film the player's glow shows, and how much of it. */
	const rim = Array.from({ length: WIDTH * HEIGHT }, (_, index) => {
		const x = (index % WIDTH) + 0.5 - around.x; const y = Math.floor(index / WIDTH) + 0.5 - around.y;
		const pixel = (value: number, size: number) => clamp(Math.floor(value * size), 0, size - 1);
		return { from: pixel(y / around.h, HEIGHT) * WIDTH + pixel(x / around.w, WIDTH), share: fade(x) * fade(around.w - x) * fade(y) * fade(around.h - y) };
	});
	return {
		/** 0 to 1, like the app's setting. */
		strength: 1,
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
