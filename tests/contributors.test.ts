import { expect, test } from 'bun:test';
import { contributionSummary, parseContributors } from '../src/lib/contributors';

const person = (overrides: Record<string, unknown> = {}) => ({
	name: 'someone',
	url: 'https://github.com/someone',
	avatar: 'https://avatars.githubusercontent.com/u/1?s=64&v=4',
	count: 2,
	weblate: 0,
	maintainer: false,
	...overrides,
});

test('only links HTTPS profiles and only loads avatars from GitHub and Crowdin', () => {
	const [group] = parseContributors({
		groups: [{
			id: 'issues',
			label: 'Implemented ideas and bug reports',
			people: [
				person(),
				person({ url: 'javascript:alert(1)', avatar: 'https://tracker.example/pixel.png' }),
				person({ url: null, avatar: 'http://avatars.githubusercontent.com/u/1' }),
			],
		}],
	});
	expect(group.people.map(({ url, avatar }) => [url, avatar])).toEqual([
		['https://github.com/someone', 'https://avatars.githubusercontent.com/u/1?s=64&v=4'],
		[null, null],
		[null, null],
	]);
});

test('rejects malformed contributor data instead of publishing a partial list', () => {
	for (const data of [
		null,
		{ groups: {} },
		{ groups: [{ id: 'unknown', label: 'Code', people: [] }] },
		{ groups: [{ id: 'code', label: 'Code', people: [person({ name: '' })] }] },
		{ groups: [{ id: 'code', label: 'Code', people: [person({ count: -1 })] }] },
	]) {
		expect(() => parseContributors(data)).toThrow();
	}
});

test('describes Crowdin and Weblate translations separately', () => {
	const translator = (count: number, weblate: number) => ({ ...person(), count, weblate, url: null, avatar: null });
	expect(contributionSummary('translations', translator(29, 1))).toBe('29 strings on Crowdin, earlier on Weblate');
	expect(contributionSummary('translations', translator(1, 0))).toBe('1 string on Crowdin');
	expect(contributionSummary('translations', translator(0, 41))).toBe('Translated on Weblate');
});
