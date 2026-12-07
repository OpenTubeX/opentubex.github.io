// The badge worker in OpenTubeX/.github collects contributors from GitHub and Crowdin
// and serves the same data it draws into the README's contributors image.
const SOURCE = process.env.OPENTUBEX_CONTRIBUTORS_URL || 'https://opentubex-badges.withered-flower-f0f2.workers.dev/contributors.json';
const OFFLINE_BUILD = process.env.OPENTUBEX_OFFLINE_BUILD === '1';
export const AVATAR_HOSTS = ['avatars.githubusercontent.com', 'crowdin-static.cf-downloads.crowdin.com'];

export type Contributor = {
	name: string;
	url: string | null;
	avatar: string | null;
	count: number;
	weblate: number;
	maintainer: boolean;
};

export type ContributorGroup = {
	id: 'code' | 'translations' | 'issues';
	label: string;
	people: Contributor[];
};

const isCount = (value: unknown): value is number => Number.isSafeInteger(value) && (value as number) >= 0;

function isSafeUrl(value: unknown, hosts?: string[]): value is string {
	if (typeof value !== 'string') return false;
	try {
		const url = new URL(value);
		return url.protocol === 'https:' && (!hosts || hosts.includes(url.hostname));
	} catch {
		return false;
	}
}

export function parseContributors(data: unknown): ContributorGroup[] {
	const groups = (data as { groups?: unknown })?.groups;
	if (!Array.isArray(groups)) throw new Error('Invalid contributors data');
	return groups.map((group) => {
		if (!['code', 'translations', 'issues'].includes(group?.id) || typeof group.label !== 'string' || !Array.isArray(group.people)) {
			throw new Error('Invalid contributors group');
		}
		return {
			id: group.id,
			label: group.label,
			people: group.people.map((person: Record<string, unknown>) => {
				if (typeof person?.name !== 'string' || !person.name || !isCount(person.count) || !isCount(person.weblate)) {
					throw new Error('Invalid contributor');
				}
				return {
					name: person.name,
					// Only link and load what the worker is expected to send.
					url: isSafeUrl(person.url) ? person.url : null,
					avatar: isSafeUrl(person.avatar, AVATAR_HOSTS) ? person.avatar : null,
					count: person.count,
					weblate: person.weblate,
					maintainer: person.maintainer === true,
				};
			}),
		};
	});
}

let pending: Promise<ContributorGroup[]> | null = null;

// The page needs live data, so a failed request fails the build instead of
// publishing an empty or outdated list; the deployed page stays as it was.
export function loadContributors(): Promise<ContributorGroup[]> {
	if (OFFLINE_BUILD) return Promise.resolve([]);
	pending ??= (async () => {
		const response = await fetch(SOURCE, { signal: AbortSignal.timeout(30_000) });
		if (!response.ok) throw new Error(`Contributors request failed with status ${response.status}`);
		return parseContributors(await response.json());
	})();
	return pending;
}

const plural = (count: number, one: string, other: string) => `${count.toLocaleString('en-US')} ${count === 1 ? one : other}`;

export function contributionSummary(group: ContributorGroup['id'], person: Contributor): string {
	if (group === 'code') return person.maintainer ? 'Maintainer' : plural(person.count, 'merged pull request', 'merged pull requests');
	if (group === 'issues') return plural(person.count, 'implemented issue', 'implemented issues');
	if (person.count && person.weblate) return `${plural(person.count, 'string', 'strings')} on Crowdin, earlier on Weblate`;
	return person.count ? `${plural(person.count, 'string', 'strings')} on Crowdin` : 'Translated on Weblate';
}
