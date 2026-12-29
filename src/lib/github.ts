/** CI checks and builds without network use the committed data. */
export const isOfflineBuild = () => process.env.OPENTUBEX_OFFLINE_BUILD === '1';

/** Uses the token of the environment, if there is one, for its higher rate limit. */
export function githubHeaders(accept = 'application/vnd.github+json'): Record<string, string> {
	const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
	return {
		Accept: accept,
		'User-Agent': 'opentubex.github.io',
		'X-GitHub-Api-Version': '2022-11-28',
		...(token && { Authorization: `Bearer ${token}` }),
	};
}
