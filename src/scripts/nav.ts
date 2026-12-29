const nav = document.getElementById('nav')!;
const toggle = nav.querySelector('.nav__toggle')!;
const setOpen = (open: boolean) => {
	nav.classList.toggle('is-open', open);
	toggle.setAttribute('aria-expanded', String(open));
};
toggle.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
nav.querySelectorAll('.nav__links a').forEach((link) => link.addEventListener('click', () => setOpen(false)));

const targets = [...document.querySelectorAll<HTMLElement>('.reveal')];
if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
	targets.forEach((target) => target.classList.add('is-visible'));
	document.querySelectorAll('animate').forEach((animation) => animation.remove());
} else {
	let nextRevealAt = 0;
	const observer = new IntersectionObserver((entries) => {
		// Stagger each newly visible batch in page order, without wrapping mid-row.
		const visible = entries.filter((entry) => entry.isIntersecting).map((entry) => entry.target as HTMLElement)
			.sort((a, b) => targets.indexOf(a) - targets.indexOf(b));
		// Quick scrolling can deliver another batch before the previous one has started.
		const now = performance.now();
		nextRevealAt = Math.max(nextRevealAt, now);
		for (const target of visible) {
			target.style.transitionDelay = `${(nextRevealAt - now) / 1000}s`;
			nextRevealAt += 50;
			target.classList.add('is-visible');
			observer.unobserve(target);
		}
	}, { rootMargin: '0px 0px -40px 0px' });
	targets.forEach((target) => observer.observe(target));
}
