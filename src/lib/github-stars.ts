import { githubHeaders, isOfflineBuild } from './github';

/** How many stars the app's repository has. Read at build time, so visitors make no request to GitHub. */
export async function getStarCount(): Promise<number | undefined> {
	if (isOfflineBuild()) return undefined;
	try {
		const response = await fetch('https://api.github.com/repos/OpenTubeX/OpenTubeX', {
			headers: githubHeaders(),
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
