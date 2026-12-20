import { basename } from 'node:path';
import { parseMetaComment } from '../lib/feature-catalog.ts';

const element = (tagName, properties, children = []) => ({ type: 'element', tagName, properties, children });
const text = (value) => ({ type: 'text', value });

/** Summary comments become raw nodes or comment nodes depending on how the HTML was parsed. */
function commentMeta(node) {
	if (node.type === 'comment') return parseMetaComment(`<!--${node.value}-->`).meta;
	if (node.type === 'raw' && /^\s*<!--[\s\S]*-->\s*$/.test(node.value)) return parseMetaComment(node.value).meta;
	return undefined;
}

function platformList(platforms) {
	const names = platforms.split(',').map((platform) => platform.trim()).filter(Boolean);
	return element('ul', { className: ['feature-platforms'], ariaLabel: 'Available on' },
		names.map((name) => element('li', {}, [text(name)])));
}

/** Let themed screenshots follow the site's theme switch instead of only the system setting. */
function markThemedSources(node) {
	// Astro passes HTML written in Markdown through as raw strings.
	if (node.type === 'raw') {
		node.value = node.value.replace(/<source\b(?![^>]*data-shot-theme)([^>]*?)media="\(prefers-color-scheme:\s*(dark|light)\)"/g,
			(tag, before, theme) => `${tag} data-shot-theme="${theme}"`);
		return;
	}
	if (node.type !== 'element') return;
	if (node.tagName === 'source') {
		const theme = String(node.properties?.media ?? '').match(/prefers-color-scheme:\s*(dark|light)/)?.[1];
		if (theme) node.properties.dataShotTheme ??= theme;
	}
	node.children?.forEach(markThemedSources);
}

/**
 * Group each category and feature with its description and media, drop the
 * summary comments that the overview reads, and list platform limits.
 */
export default function rehypeFeatureSections() {
	return (tree, file) => {
		if (basename(file.path ?? '') !== 'extra-features.md') return;
		const children = [];
		let category;
		let feature;
		for (const node of tree.children) {
			const meta = commentMeta(node);
			if (meta) {
				if (feature && meta.platforms) feature.children.push(platformList(meta.platforms));
				continue;
			}
			markThemedSources(node);
			if (node.type === 'element' && node.tagName === 'h2') {
				// The category page shows the title in its header; Astro still reads this heading for getHeadings().
				node.properties.hidden = true;
				category = element('div', { className: ['feature-category'] }, [node]);
				children.push(category);
				feature = undefined;
			} else if (category && node.type === 'element' && node.tagName === 'h3') {
				feature = element('section', { className: ['feature-entry'] }, [node]);
				category.children.push(feature);
			} else {
				(feature?.children ?? category?.children ?? children).push(node);
			}
		}
		tree.children = children;
	};
}
