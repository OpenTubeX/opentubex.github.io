import { fromHtml } from 'hast-util-from-html';
import { toHtml } from 'hast-util-to-html';
import { visit } from 'unist-util-visit';
import type { ChangelogRelease } from './github-releases';
import { escapeXml } from './xml';

/** Many feed readers don't resolve relative links in entries. */
function withAbsoluteUrls(html: string, base: URL): string {
	const tree = fromHtml(html, { fragment: true });
	visit(tree, 'element', ({ properties }) => {
		for (const name of ['href', 'src', 'srcSet']) {
			const value = properties[name];
			if (typeof value === 'string' && /^[/#]/.test(value)) properties[name] = new URL(value, base).href;
		}
	});
	return toHtml(tree);
}

export function changelogFeed(site: URL, releases: (ChangelogRelease & { html: string })[]): string {
	const page = new URL('/changelog/', site);
	const feed = new URL('feed.xml', page).href;
	const entries = releases.map(({ tag, name, publishedAt, html }) => {
		const url = escapeXml(new URL(`#${encodeURIComponent(tag)}`, page).href);
		return `	<entry>
		<id>${url}</id>
		<title>${escapeXml(name)}</title>
		<link rel="alternate" type="text/html" href="${url}"/>
		<published>${publishedAt}</published>
		<updated>${publishedAt}</updated>
		<content type="html">${escapeXml(withAbsoluteUrls(html, page))}</content>
	</entry>
`;
	});

	return `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="en">
	<id>${feed}</id>
	<title>OpenTubeX releases</title>
	<subtitle>Release notes for stable OpenTubeX releases, without nightlies.</subtitle>
	<link rel="self" type="application/atom+xml" href="${feed}"/>
	<link rel="alternate" type="text/html" href="${page.href}"/>
	<icon>${new URL('/favicon.ico', site).href}</icon>
	<author><name>OpenTubeX</name></author>
	<updated>${releases[0]?.publishedAt ?? ''}</updated>
${entries.join('')}</feed>
`;
}
