import { expect, test } from 'bun:test';
import { changelogFeed } from '../src/lib/changelog-feed';

test('changelog feed escapes release notes and makes their site URLs absolute', () => {
	const xml = changelogFeed(new URL('https://opentubex.org'), [{
		id: 1,
		tag: 'v1.2.3-beta',
		name: 'v1.2.3 <Beta> & more',
		url: 'https://example.org/release',
		publishedAt: '2026-10-03T16:29:18Z',
		body: '',
		html: '<p>A &amp; B <a href="#notes">notes</a> <a href="https://example.org/a">link</a></p><picture><source srcset="/changelog-images/dark.webp"><img src="/changelog-images/light.webp"></picture>',
	}]);

	expect(xml).toContain('<id>https://opentubex.org/changelog/#v1.2.3-beta</id>');
	expect(xml).toContain('<title>v1.2.3 &lt;Beta&gt; &amp; more</title>');
	expect(xml).toContain('<updated>2026-10-03T16:29:18Z</updated>');
	expect(xml).toContain('&lt;p&gt;A &amp;#x26; B ');
	expect(xml).toContain('href=&quot;https://opentubex.org/changelog/#notes&quot;');
	expect(xml).toContain('href=&quot;https://example.org/a&quot;');
	expect(xml).toContain('srcset=&quot;https://opentubex.org/changelog-images/dark.webp&quot;');
	expect(xml).toContain('src=&quot;https://opentubex.org/changelog-images/light.webp&quot;');
});
