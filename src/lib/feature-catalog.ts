/** Features page structure, read from the headings and summary comments in `src/content/extra-features.md`. */

export interface FeatureHeading {
	depth: number;
	slug: string;
	text: string;
}

export interface Feature {
	title: string;
	slug: string;
	summary: string;
	/** Empty when the feature works on every platform. */
	platforms: string[];
	href: string;
	/** Headings of former entries merged into this one, so their old links still arrive here. */
	aliases: string[];
	/** Plain description text, for search. */
	text: string;
}

export interface FeatureCategory {
	title: string;
	slug: string;
	icon: string;
	summary: string;
	href: string;
	features: Feature[];
}

export const FEATURES_PATH = '/features/';

/**
 * Read `<!-- key: value -->` or a multi-line `<!--\nkey: value\n-->` comment
 * that directly follows a heading.
 */
export function parseMetaComment(section: string): { meta: Record<string, string>; rest: string } {
	const match = section.match(/^\s*<!--([\s\S]*?)-->/);
	if (!match) return { meta: {}, rest: section };
	const meta: Record<string, string> = {};
	for (const line of match[1].split('\n')) {
		const field = line.match(/^\s*([a-z]+):\s*(.+?)\s*$/);
		if (field) meta[field[1]] = field[2];
	}
	return { meta, rest: section.slice(match[0].length) };
}

/** Strip Markdown and HTML so search matches what readers see. */
export function plainText(markdown: string): string {
	return markdown
		.replace(/<!--[\s\S]*?-->/g, ' ')
		.replace(/<(?:picture|video)\b[\s\S]*?<\/(?:picture|video)>/g, ' ')
		.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
		.replace(/<img\b[^>]*>/g, ' ')
		.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
		.replace(/<[^>]+>/g, ' ')
		.replace(/[*_`]/g, '')
		.replace(/\s+/g, ' ')
		.trim();
}

/**
 * Build the categories and features from the Markdown source and the headings
 * Astro rendered from it, so the links match the rendered heading IDs.
 */
export function parseFeatureCatalog(markdown: string, headings: FeatureHeading[]): FeatureCategory[] {
	const body = markdown.replace(/^---\n[\s\S]*?\n---\n/, '');
	const sections = body.split(/^(?=#{2,3} )/m).filter((section) => /^#{2,3} /.test(section));
	const structural = headings.filter((heading) => heading.depth === 2 || heading.depth === 3);
	if (sections.length !== structural.length) {
		throw new Error(`Expected ${structural.length} feature headings, found ${sections.length}`);
	}

	const categories: FeatureCategory[] = [];
	sections.forEach((section, index) => {
		const heading = structural[index];
		const [, hashes, title] = section.match(/^(#{2,3}) (.+)\n/) ?? [];
		if (title?.trim() !== heading.text || hashes.length !== heading.depth) {
			throw new Error(`Feature heading mismatch: "${title}" and "${heading.text}"`);
		}
		const { meta, rest } = parseMetaComment(section.slice(section.indexOf('\n') + 1));
		if (!meta.summary) throw new Error(`Missing summary comment under "${title}"`);

		if (heading.depth === 2) {
			if (!meta.icon) throw new Error(`Missing icon in the summary comment under "${title}"`);
			categories.push({
				title: heading.text,
				slug: heading.slug,
				icon: meta.icon,
				summary: meta.summary,
				href: `${FEATURES_PATH}${heading.slug}/`,
				features: [],
			});
			return;
		}

		const category = categories.at(-1);
		if (!category) throw new Error(`Feature "${title}" comes before the first category`);
		const list = (value?: string) => value ? value.split(',').map((item) => item.trim()).filter(Boolean) : [];
		category.features.push({
			title: heading.text,
			slug: heading.slug,
			summary: meta.summary,
			platforms: list(meta.platforms),
			href: `${category.href}#${heading.slug}`,
			aliases: list(meta.aliases),
			text: plainText(rest),
		});
	});
	return categories;
}

/** Where links to headings on the old single `/extra-features/` page should go now. */
export function legacyAnchorTargets(categories: FeatureCategory[]): Record<string, string> {
	const targets: Record<string, string> = {};
	for (const category of categories) {
		targets[category.slug] = category.href;
		for (const feature of category.features) {
			targets[feature.slug] = feature.href;
			for (const alias of feature.aliases) targets[alias] = feature.href;
		}
	}
	return targets;
}
