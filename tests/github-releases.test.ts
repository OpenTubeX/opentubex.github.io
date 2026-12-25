import { afterEach, describe, expect, test } from 'bun:test';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const originalCwd = process.cwd();
const originalFetch = globalThis.fetch;
const originalOfflineBuild = process.env.OPENTUBEX_OFFLINE_BUILD;
const originalCi = process.env.CI;

afterEach(() => {
	process.chdir(originalCwd);
	globalThis.fetch = originalFetch;
	if (originalOfflineBuild === undefined) delete process.env.OPENTUBEX_OFFLINE_BUILD;
	else process.env.OPENTUBEX_OFFLINE_BUILD = originalOfflineBuild;
	if (originalCi === undefined) delete process.env.CI;
	else process.env.CI = originalCi;
});

describe('getChangelogReleases', () => {
	test('fails a deploy but not a local build when GitHub is unavailable', async () => {
		const directory = mkdtempSync(join(tmpdir(), 'opentubex-releases-'));
		process.chdir(directory);
		globalThis.fetch = async () =>
			new Response(null, { status: 503, statusText: 'Service Unavailable' });

		try {
			const { getChangelogReleases } = await import('../src/lib/github-releases');
			process.env.CI = 'true';
			await expect(getChangelogReleases()).rejects.toThrow('503');
			delete process.env.CI;
			expect((await getChangelogReleases())[0]?.tag).toBe('v0.30.2-beta');
		} finally {
			process.chdir(originalCwd);
			rmSync(directory, { recursive: true, force: true });
		}
	});

	test('does not contact GitHub during offline builds', async () => {
		process.env.OPENTUBEX_OFFLINE_BUILD = '1';
		// Any request would fail instead of falling back.
		process.env.CI = 'true';
		globalThis.fetch = async () => {
			throw new Error('unexpected network request');
		};

		const { getChangelogReleases } = await import('../src/lib/github-releases');
		const releases = await getChangelogReleases();

		expect(releases.length).toBeGreaterThan(0);
		expect(releases[0]?.tag).toBe('v0.30.2-beta');
	});
});
