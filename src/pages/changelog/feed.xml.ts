import type { APIRoute } from 'astro';
import { changelogFeed } from '../../lib/changelog-feed';
import { renderChangelogBodies } from '../../lib/changelog-markdown';
import { getChangelogReleases } from '../../lib/github-releases';

// Feed readers download the whole file on every check.
const MAX_ENTRIES = 20;

export const GET: APIRoute = async ({ site }) => {
	const releases = (await getChangelogReleases()).slice(0, MAX_ENTRIES);
	const bodies = await renderChangelogBodies(releases.map(({ body }) => body));
	const xml = changelogFeed(
		site ?? new URL('https://opentubex.org'),
		releases.map((release, index) => ({ ...release, html: bodies[index]! })),
	);

	return new Response(xml, { headers: { 'Content-Type': 'application/atom+xml; charset=utf-8' } });
};
