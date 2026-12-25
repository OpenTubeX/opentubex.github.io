import { visit } from 'unist-util-visit';

const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;');
const githubMedia = /https:\/\/github\.com\/(?:user-attachments\/assets|OpenTubeX\/media\/releases\/download)\/[^\s"')>]+/i;

/**
 * Turns `![Alt text](/docs-images/name-dark.webp "700x293")` in its own paragraph into a picture
 * that follows the site's theme. The light variant is `name-light.webp`.
 * Media on GitHub stops the build, because visitors would load it from there.
 */
export default function remarkThemedImages() {
	return (tree, file) => {
		const [url] = String(file).match(githubMedia) ?? [];
		if (url) throw new Error(`Add ${url} to public/ and use its path on this site instead`);
		visit(tree, 'paragraph', (node, index, parent) => {
			const [image, more] = node.children;
			const name = image.type === 'image' && !more && image.url.match(/^(\/.+)-dark\.webp$/)?.[1];
			const size = name && image.title?.match(/^(\d+)x(\d+)$/);
			if (!size) return;
			parent.children[index] = {
				type: 'html',
				value: `<picture>
  <source data-shot-theme="dark" media="(prefers-color-scheme: dark)" srcset="${name}-dark.webp" type="image/webp">
  <source data-shot-theme="light" media="(prefers-color-scheme: light)" srcset="${name}-light.webp" type="image/webp">
  <img src="${name}-dark.webp" alt="${escape(image.alt)}" width="${size[1]}" height="${size[2]}" loading="lazy" decoding="async">
</picture>`,
			};
		});
	};
}
