const OFFLINE_BUILD = process.env.OPENTUBEX_OFFLINE_BUILD === '1';

/** How many stars the app's repository has. Read at build time, so visitors make no request to GitHub. */
export async function getStarCount(): Promise<number | undefined> {
	if (OFFLINE_BUILD) return undefined;
	const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
	try {
		const response = await fetch('https://api.github.com/repos/OpenTubeX/OpenTubeX', {
			headers: {
				Accept: 'application/vnd.github+json',
				'User-Agent': 'opentubex.github.io',
				'X-GitHub-Api-Version': '2022-11-28',
				...(token && { Authorization: `Bearer ${token}` }),
			},
			signal: AbortSignal.timeout(10_000),
		});
		if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
		const { stargazers_count: stars } = (await response.json()) as { stargazers_count: number };
		return stars;
	} catch (error) {
		// The page then only names GitHub, without a number.
		console.warn(`[stars] GitHub is unavailable (${error instanceof Error ? error.message : error}); building without the star count.`);
		return undefined;
	}
}
