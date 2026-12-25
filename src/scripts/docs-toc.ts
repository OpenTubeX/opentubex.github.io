export {};

const toc = document.querySelector<HTMLElement>('.docs-layout .page-index, .features-layout .page-index, .privacy-toc');
const sections = Array.from(toc?.querySelectorAll<HTMLAnchorElement>('a[href^="#"]') ?? [])
	.map((link) => {
		const heading = document.getElementById(decodeURIComponent(link.hash.slice(1)));
		return heading ? { link, heading } : null;
	})
	.filter((section) => section !== null);

if (sections.length) {
	const select = toc?.querySelector<HTMLSelectElement>('[data-jump-select]');
	const scroller = toc?.querySelector<HTMLElement>('.feature-toc__scroll');
	// The changelog and the privacy policy highlight nothing until their first section is reached.
	const initial = toc?.closest('.resource-page') ? sections[0] : undefined;
	let active: HTMLAnchorElement | undefined;
	let scheduled = false;

	function update() {
		scheduled = false;
		const offset = parseFloat(getComputedStyle(sections[0].heading).scrollMarginTop) || 0;
		let current = initial;
		for (const section of sections) {
			if (section.heading.getBoundingClientRect().top <= offset + 1) current = section;
		}
		if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1) {
			current = sections[sections.length - 1];
		}
		if (active === current?.link) return;
		active = current?.link;
		for (const { link } of sections) {
			link.classList.toggle('is-active', link === active);
			if (link === active) link.setAttribute('aria-current', 'location');
			else link.removeAttribute('aria-current');
		}
		if (select) select.value = active?.getAttribute('href') ?? '';
		if (!active || !scroller) return;
		// Keep the highlighted link in view when the index is taller than the window.
		const view = scroller.getBoundingClientRect();
		const link = active.getBoundingClientRect();
		if (!window.scrollY) scroller.scrollTop = 0;
		else if (link.top < view.top) scroller.scrollTop -= view.top - link.top;
		else if (link.bottom > view.bottom) scroller.scrollTop += link.bottom - view.bottom;
	}

	function scheduleUpdate() {
		if (scheduled) return;
		scheduled = true;
		requestAnimationFrame(update);
	}

	window.addEventListener('scroll', scheduleUpdate, { passive: true });
	window.addEventListener('resize', scheduleUpdate);
	update();
}
