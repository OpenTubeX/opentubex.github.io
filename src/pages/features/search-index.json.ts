import type { APIRoute } from 'astro';
import { featureCategories } from '../../data/features';

/** Feature descriptions for the overview search, which only renders titles and summaries. */
export const GET: APIRoute = () => {
	const entries = featureCategories.flatMap((category) =>
		category.features.map((feature) => ({ slug: feature.slug, text: feature.text })),
	);
	return new Response(JSON.stringify(entries), {
		headers: { 'Content-Type': 'application/json; charset=utf-8' },
	});
};
