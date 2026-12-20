export {};

const search = document.querySelector<HTMLInputElement>('#feature-search');
const form = document.querySelector<HTMLElement>('.feature-search');
const status = document.querySelector<HTMLElement>('[data-search-status]');
const empty = document.querySelector<HTMLElement>('[data-search-empty]');

const normalize = (text: string) => text.toLocaleLowerCase().replace(/\s+/g, ' ');

if (search && form && status && empty) {
	const cards = [...document.querySelectorAll<HTMLElement>('[data-feature]')].map((element) => ({
		element,
		slug: element.dataset.feature ?? '',
		// The category name also matches, so "sponsorblock" lists that whole category.
		text: normalize(`${element.closest('[data-feature-group]')?.querySelector('h3')?.textContent ?? ''} ${element.textContent ?? ''}`),
	}));
	const groups = [...document.querySelectorAll<HTMLElement>('[data-feature-group]')];
	const catalog = document.querySelector<HTMLElement>('.feature-catalog');
	const descriptions = new Map<string, string>();
	let loading: Promise<void> | undefined;
	let failed = false;

	// Descriptions live on the category pages, so load them only once someone searches.
	const loadDescriptions = () => {
		loading ??= fetch('/features/search-index.json')
			.then((response) => {
				if (!response.ok) throw new Error(`Search index returned ${response.status}`);
				return response.json();
			})
			.then((entries: { slug: string; text: string }[]) => {
				for (const entry of entries) descriptions.set(entry.slug, normalize(entry.text));
				failed = false;
			})
			.catch(() => {
				// Say so, and retry on the next search.
				failed = true;
				loading = undefined;
			});
		return loading;
	};

	const filter = () => {
		const terms = normalize(search.value).trim().split(' ').filter(Boolean);
		// Searching lists every match, not only the features each category previews.
		catalog?.classList.toggle('is-searching', terms.length > 0);
		let matches = 0;
		for (const card of cards) {
			const text = `${card.text} ${descriptions.get(card.slug) ?? ''}`;
			card.element.hidden = !terms.every((term) => text.includes(term));
			if (!card.element.hidden) matches++;
		}
		for (const group of groups) group.hidden = !group.querySelector('[data-feature]:not([hidden])');
		const partial = failed ? ', searching names and summaries only' : '';
		status.textContent = terms.length ? `${matches} of ${cards.length} features${partial}` : '';
		empty.hidden = matches > 0;
	};

	search.addEventListener('focus', loadDescriptions, { once: true });
	search.addEventListener('input', () => {
		filter();
		loadDescriptions().then(filter);
	});
	form.hidden = false;
	if (search.value) loadDescriptions().then(filter);
}
