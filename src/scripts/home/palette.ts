import { SPEEDS } from './data';
import type { Player } from './player';

interface Command { group: string; label: string; detail?: string; words?: string; current?: () => boolean; run: () => void }
type Themes = { apply: (preference: string) => void; preference: () => string };

/** The app's command palette. Here, its tabs are the scenes of the page. */
export function createPalette(root: HTMLElement, element: HTMLElement, player: Player, stage: { open: () => boolean; close: () => void; strength: (value: number) => void; visit: (section: HTMLElement) => void }) {
	const input = element.querySelector('input')!; const list = element.querySelector<HTMLElement>('[role="listbox"]')!;
	const theme = () => (window as unknown as { otxTheme: Themes }).otxTheme;
	const visit = (href: string) => () => { location.href = href; };
	const scene = (id: string) => () => stage.visit(document.getElementById(id)!);
	const setting = (group: string, name: string, values: [string, () => void, string?][]) => values.map(([value, run, words]) => ({ group, label: `${name}: ${value}`, words, run }));
	const commands: Command[] = [
		{ group: 'Tabs', label: 'Switch to tab: Home', run: () => stage.visit(root.querySelector('.hero')!) },
		...[...root.querySelectorAll<HTMLAnchorElement>('[data-stop]')].map((link) => ({
			group: 'Tabs', label: `Switch to tab: ${link.textContent}`, current: () => link.classList.contains('is-on'),
			run: scene(link.dataset.stop!),
		})),
		{ group: 'Tabs', label: 'Switch to tab: More features', run: () => stage.visit(root.querySelector('.wall')!) },
		{ group: 'Local videos', label: 'Spring - Blender Open Movie', detail: 'Play from the start', run: () => { player.seek(0); player.setPlaying(true); scene('menu')(); } },
		...setting('Settings', 'Theme', [['Dark', () => theme().apply('dark'), 'night black'], ['Light', () => theme().apply('light'), 'day white'], ['Like the system', () => theme().apply('auto'), 'auto']]),
		...setting('Settings', 'Playback speed', SPEEDS.map((speed) => [`${speed}x`, () => player.setSpeed(speed), 'fast slow'])),
		...setting('Settings', 'Ambient Mode strength', [30, 60, 100].map((value) => [`${value}%`, () => { stage.strength(value); scene('ambient')(); }, 'glow light'])),
		{ group: 'Pages', label: 'Download OpenTubeX', words: 'install windows macos linux android ios tv', run: visit('/downloads/') },
		{ group: 'Pages', label: 'Try the web demo', run: visit('/demo/') },
		{ group: 'Pages', label: 'See all features', run: visit('/features/') },
		{ group: 'Pages', label: 'Read the docs', words: 'help guide documentation', run: visit('/docs/') },
		{ group: 'Pages', label: 'Changelog', words: 'news releases versions', run: visit('/changelog/') },
		{ group: 'Pages', label: 'Compare clients', words: 'alternatives', run: visit('/compare/') },
	];
	let shown: { command: Command; option: HTMLElement }[] = []; let selected = 0;

	function select(index: number, scroll = false) {
		if (!shown.length) { input.removeAttribute('aria-activedescendant'); return; }
		selected = (index + shown.length) % shown.length;
		shown.forEach(({ option }, at) => option.setAttribute('aria-selected', String(at === selected)));
		const { option } = shown[selected];
		input.setAttribute('aria-activedescendant', option.id);
		// Only the list may scroll, never the page.
		if (scroll) list.scrollTop = Math.min(Math.max(list.scrollTop, option.offsetTop + option.offsetHeight + 10 - list.clientHeight), selected ? option.offsetTop - 34 : 0);
	}
	function run({ command }: { command: Command }) {
		if (command.current?.()) return;
		input.value = '';
		// Otherwise, the keyboard of a phone covers what the command did.
		if (matchMedia('(hover: none)').matches) input.blur();
		command.run();
		render();
	}
	/** The label with the words that were typed in bold. */
	function mark(label: string, words: string[]) {
		const pattern = words.length ? new RegExp(`(${words.map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi') : undefined;
		return (pattern ? label.split(pattern) : [label]).map((text, index) => {
			if (index % 2 === 0) return text;
			const strong = document.createElement('strong');
			strong.textContent = text;
			return strong;
		});
	}
	function render() {
		const words = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
		const found = commands.filter(({ label, detail = '', words: more = '', group }) => words.every((word) => `${label} ${detail} ${more} ${group}`.toLowerCase().includes(word)));
		shown = [];
		const groups = [...new Set(found.map(({ group }) => group))].map((name) => {
			const group = document.createElement('div'); const heading = document.createElement('h3');
			group.setAttribute('role', 'group'); group.setAttribute('aria-label', name);
			heading.textContent = name; heading.ariaHidden = 'true';
			group.append(heading, ...found.filter((command) => command.group === name).map((command) => {
				const option = document.createElement('div'); const text = document.createElement('span'); const current = command.current?.();
				option.id = `command-${commands.indexOf(command)}`;
				option.setAttribute('role', 'option');
				if (current) option.setAttribute('aria-disabled', 'true');
				text.append(...mark(command.label, words));
				const icon = element.querySelector<HTMLTemplateElement>(`template[data-icon="${name}"]`)!.content.cloneNode(true);
				const detail = current ? 'This is the active tab' : command.detail;
				option.append(icon, text);
				if (detail) option.append(Object.assign(document.createElement('small'), { textContent: detail }));
				const entry = { command, option }; const index = shown.push(entry) - 1;
				option.addEventListener('pointermove', () => { if (selected !== index) select(index); });
				option.addEventListener('click', () => run(entry));
				return option;
			}));
			return group;
		});
		if (!groups.length) groups.push(Object.assign(document.createElement('div'), { className: 'palette__empty', textContent: 'No matching results' }));
		list.replaceChildren(...groups);
		list.scrollTop = 0;
		input.setAttribute('aria-expanded', String(shown.length > 0));
		select(0);
	}
	input.addEventListener('input', render);
	input.addEventListener('focus', render);
	input.addEventListener('keydown', (event) => {
		if (event.isComposing) return;
		if (event.key === 'ArrowDown') select(selected + 1, true);
		else if (event.key === 'ArrowUp') select(selected - 1, true);
		else if (event.key === 'Enter') { if (shown[selected]) run(shown[selected]); }
		else if (event.key === 'Escape') stage.close();
		else return;
		event.preventDefault();
	});
	element.querySelector('[data-palette-close]')!.addEventListener('click', stage.close);
	addEventListener('keydown', (event) => {
		if (!(event.ctrlKey || event.metaKey) || event.altKey || event.shiftKey || event.key.toLowerCase() !== 'k') return;
		if (stage.open()) event.preventDefault();
	});
	render();
	return { focus: () => { input.focus({ preventScroll: true }); input.select(); }, render };
}
