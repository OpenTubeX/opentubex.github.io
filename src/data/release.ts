export const releaseVersion = '0.39.1';

export const releaseTag = `v${releaseVersion}-beta`;
const releaseBaseUrl = `https://github.com/OpenTubeX/OpenTubeX/releases/download/${releaseTag}`;

export const allReleasesUrl = 'https://github.com/OpenTubeX/OpenTubeX/releases';
export const githubReleaseUrl = `https://github.com/OpenTubeX/OpenTubeX/releases/tag/${releaseTag}`;

export const downloadServiceUrl = 'https://download.opentubex.org';
export const aptRepositoryUrl = 'https://apt.opentubex.org';
export const coprRepositoryUrl = 'https://copr.fedorainfracloud.org/coprs/d3sox/opentubex/';
export const rpmRepositoryUrl = 'https://rpm.opentubex.org';
export const opensuseOneClickUrl = `${rpmRepositoryUrl}/opentubex.ymp`;
export const opensuseNightlyOneClickUrl = `${rpmRepositoryUrl}/opentubex-nightly.ymp`;
export const archRepositoryUrl = 'https://arch.opentubex.org';
export const flatpakSiteUrl = 'https://flatpak.opentubex.org';
export const flatpakRefUrl = `${flatpakSiteUrl}/opentubex.flatpakref`;
export const flatpakNightlyRefUrl = `${flatpakSiteUrl}/opentubex-nightly.flatpakref`;
export const flatparkSiteUrl = 'https://flatpark.org/apps/org.opentubex.OpenTubeX/';
const flatpakReleaseBaseUrl = `https://github.com/OpenTubeX/flatpak/releases/download/${releaseTag}`;
export const snapSiteUrl = 'https://snapcraft.io/opentubex';
export const snapStoreAppUrl = 'snap://opentubex';
export const nixRepositoryUrl = 'https://github.com/OpenTubeX/nix';
const snapReleaseBaseUrl = `https://github.com/OpenTubeX/snap/releases/download/${releaseTag}`;
export const fdroidSiteUrl = 'https://fdroid.opentubex.org/';
export const sidestoreSiteUrl = 'https://sidestore.opentubex.org/';
export const obtainiumUrl =
	'https://apps.obtainium.imranr.dev/redirect?r=obtainium://app/%7B%22id%22%3A%22org.opentubex.app%22%2C%22url%22%3A%22https%3A%2F%2Fgithub.com%2FOpenTubeX%2FOpenTubeX%22%2C%22author%22%3A%22OpenTubeX%22%2C%22name%22%3A%22OpenTubeX%22%2C%22additionalSettings%22%3A%22%7B%5C%22apkFilterRegEx%5C%22%3A%5C%22-lite%5B.-%5D%5C%22%2C%5C%22invertAPKFilter%5C%22%3Atrue%2C%5C%22autoApkFilterByArch%5C%22%3Atrue%7D%22%7D';
export const obtainiumLiteUrl =
	'https://apps.obtainium.imranr.dev/redirect?r=obtainium://app/%7B%22id%22%3A%22org.opentubex.app.lite%22%2C%22url%22%3A%22https%3A%2F%2Fgithub.com%2FOpenTubeX%2FOpenTubeX%22%2C%22author%22%3A%22OpenTubeX%22%2C%22name%22%3A%22OpenTubeX%20Lite%22%2C%22additionalSettings%22%3A%22%7B%5C%22apkFilterRegEx%5C%22%3A%5C%22-lite%5B.-%5D%5C%22%2C%5C%22autoApkFilterByArch%5C%22%3Atrue%7D%22%7D';
export const fdroidNightlyUrl = 'https://fdroid.opentubex.org/#release-channels';
export const obtainiumNightlyUrl =
	'https://apps.obtainium.imranr.dev/redirect?r=obtainium://app/%7B%22id%22%3A%22org.opentubex.app.nightly%22%2C%22url%22%3A%22https%3A%2F%2Fgithub.com%2FOpenTubeX%2FOpenTubeX%22%2C%22author%22%3A%22OpenTubeX%22%2C%22name%22%3A%22OpenTubeX%20Nightly%22%2C%22preferredApkIndex%22%3A0%2C%22additionalSettings%22%3A%22%7B%5C%22includePrereleases%5C%22%3Atrue%2C%5C%22fallbackToOlderReleases%5C%22%3Atrue%2C%5C%22filterReleaseTitlesByRegEx%5C%22%3A%5C%22nightly%5C%22%2C%5C%22apkFilterRegEx%5C%22%3A%5C%22android-%28arm64-v8a%7Carmeabi-v7a%7Cx86_64%7Cx86%7Cuniversal%29%5B.%5Dapk%24%5C%22%2C%5C%22autoApkFilterByArch%5C%22%3Atrue%7D%22%2C%22overrideSource%22%3A%22GitHub%22%7D';
export const obtainiumNightlyLiteUrl =
	'https://apps.obtainium.imranr.dev/redirect?r=obtainium://app/%7B%22id%22%3A%22org.opentubex.app.nightly.lite%22%2C%22url%22%3A%22https%3A%2F%2Fgithub.com%2FOpenTubeX%2FOpenTubeX%22%2C%22author%22%3A%22OpenTubeX%22%2C%22name%22%3A%22OpenTubeX%20Nightly%20Lite%22%2C%22preferredApkIndex%22%3A0%2C%22additionalSettings%22%3A%22%7B%5C%22includePrereleases%5C%22%3Atrue%2C%5C%22fallbackToOlderReleases%5C%22%3Atrue%2C%5C%22filterReleaseTitlesByRegEx%5C%22%3A%5C%22nightly%5C%22%2C%5C%22apkFilterRegEx%5C%22%3A%5C%22android-lite-%28arm64-v8a%7Carmeabi-v7a%7Cx86_64%7Cx86%7Cuniversal%29%5B.%5Dapk%24%5C%22%2C%5C%22autoApkFilterByArch%5C%22%3Atrue%7D%22%2C%22overrideSource%22%3A%22GitHub%22%7D';

export function downloadUrl(assetName: string): string {
	return `${releaseBaseUrl}/${assetName}`;
}

export type DownloadLink = {
	label: string;
	url: string;
	icon: string;
	preferred?: boolean;
};

export type DownloadGroup = {
	title: string;
	icon: string;
	links: DownloadLink[];
};

const file = (label: string, asset: string, preferred = false): DownloadLink => ({
	label, url: downloadUrl(asset), icon: 'lucide:download', preferred,
});

export const downloadGroups: DownloadGroup[] = [
	{
		title: 'Windows',
		icon: 'simple-icons:windows',
		links: [
			file('Download for most PCs (x64)', `opentubex-${releaseVersion}-beta-setup-x64.exe`, true),
			file('Download for ARM PCs (arm64)', `opentubex-${releaseVersion}-beta-setup-arm64.exe`, true),
			file('.zip portable (x64)', `opentubex-${releaseVersion}-beta-win-x64-portable.zip`),
			file('.7z portable (x64)', `opentubex-${releaseVersion}-beta-win-x64-portable.7z`),
			file('.zip portable (arm64)', `opentubex-${releaseVersion}-beta-win-arm64-portable.zip`),
			file('.7z portable (arm64)', `opentubex-${releaseVersion}-beta-win-arm64-portable.7z`),
		],
	},
	{
		title: 'macOS',
		icon: 'simple-icons:apple',
		links: [
			file('Download for Apple silicon Macs', `opentubex-${releaseVersion}-beta-mac-arm64.dmg`, true),
			file('Download for Intel Macs', `opentubex-${releaseVersion}-beta-mac-x64.dmg`, true),
			file('.zip (Apple silicon)', `opentubex-${releaseVersion}-beta-mac-arm64.zip`),
			file('.zip (Intel)', `opentubex-${releaseVersion}-beta-mac-x64.zip`),
			file('.7z (Apple silicon)', `opentubex-${releaseVersion}-beta-mac-arm64.7z`),
			file('.7z (Intel)', `opentubex-${releaseVersion}-beta-mac-x64.7z`),
		],
	},
	{
		title: 'Android',
		icon: 'simple-icons:android',
		links: [
			{
				label: 'Install with F-Droid',
				url: fdroidSiteUrl,
				icon: 'simple-icons:fdroid',
				preferred: true,
			},
			{
				label: 'Install with Obtainium',
				url: obtainiumUrl,
				icon: 'lucide:package-check',
				preferred: true,
			},
			file('.apk (universal)', `org.opentubex.app-${releaseVersion}-beta.apk`),
			file('.apk (arm64-v8a)', `org.opentubex.app-${releaseVersion}-beta-arm64-v8a.apk`),
			file('.apk (armeabi-v7a)', `org.opentubex.app-${releaseVersion}-beta-armeabi-v7a.apk`),
			file('.apk (x86)', `org.opentubex.app-${releaseVersion}-beta-x86.apk`),
			file('.apk (x86_64)', `org.opentubex.app-${releaseVersion}-beta-x86_64.apk`),
			file('.apk Lite (universal)', `org.opentubex.app-${releaseVersion}-beta-lite.apk`),
			file('.apk Lite (arm64-v8a)', `org.opentubex.app-${releaseVersion}-beta-lite-arm64-v8a.apk`),
			file('.apk Lite (armeabi-v7a)', `org.opentubex.app-${releaseVersion}-beta-lite-armeabi-v7a.apk`),
			file('.apk Lite (x86)', `org.opentubex.app-${releaseVersion}-beta-lite-x86.apk`),
			file('.apk Lite (x86_64)', `org.opentubex.app-${releaseVersion}-beta-lite-x86_64.apk`),
		],
	},
	{
		title: 'iOS / iPadOS',
		icon: 'simple-icons:apple',
		links: [
			{
				label: 'Add to SideStore',
				url: sidestoreSiteUrl,
				icon: 'sidestore',
				preferred: true,
			},
			{
				label: 'Signing and installation guide',
				url: '/docs/installing/#ios--ipados-experimental',
				icon: 'lucide:list',
			},
			file('.ipa (unsigned)', `opentubex-${releaseVersion}-ios-unsigned.ipa`),
		],
	},
	{
		title: 'Ubuntu / Debian',
		icon: 'simple-icons:ubuntu',
		links: [
			{
				label: 'Install APT repository',
				url: aptRepositoryUrl,
				icon: 'lucide:boxes',
				preferred: true,
			},
			file('Download for most PCs (x64)', `opentubex_${releaseVersion}_beta_amd64.deb`),
			file('Download for ARM PCs (arm64)', `opentubex_${releaseVersion}_beta_arm64.deb`),
		],
	},
	{
		title: 'Fedora / Red Hat',
		icon: 'simple-icons:fedora',
		links: [
			{
				label: 'Install with COPR',
				url: coprRepositoryUrl,
				icon: 'lucide:boxes',
				preferred: true,
			},
			{
				label: 'Install RPM repository',
				url: rpmRepositoryUrl,
				icon: 'lucide:boxes',
			},
			file('Download for most PCs (x64)', `opentubex-${releaseVersion}-beta.amd64.rpm`),
			file('Download for ARM PCs (arm64)', `opentubex-${releaseVersion}-beta.arm64.rpm`),
		],
	},
	{
		title: 'openSUSE',
		icon: 'simple-icons:opensuse',
		links: [
			{
				label: 'Install RPM repository',
				url: rpmRepositoryUrl,
				icon: 'lucide:boxes',
				preferred: true,
			},
			file('.rpm (x64)', `opentubex-${releaseVersion}-beta.amd64.rpm`),
			file('.rpm (arm64)', `opentubex-${releaseVersion}-beta.arm64.rpm`),
		],
	},
	{
		title: 'Arch Linux',
		icon: 'simple-icons:archlinux',
		links: [
			{
				label: 'Install Arch repository',
				url: archRepositoryUrl,
				icon: 'lucide:boxes',
				preferred: true,
			},
			{
				label: 'AUR (opentubex-bin)',
				url: 'https://aur.archlinux.org/packages/opentubex-bin/',
				icon: 'simple-icons:archlinux',
			},
			{
				label: 'AUR (opentubex)',
				url: 'https://aur.archlinux.org/packages/opentubex/',
				icon: 'simple-icons:archlinux',
			},
			file('.pacman (x64)', `opentubex-${releaseVersion}-beta-amd64.pacman`),
			file('.pacman (arm64)', `opentubex-${releaseVersion}-beta-arm64.pacman`),
		],
	},
	{
		title: 'AppImage',
		icon: 'simple-icons:appimage',
		links: [
			file('Download for most PCs (x64)', `opentubex-${releaseVersion}-beta-amd64.AppImage`),
			file('Download for ARM PCs (arm64)', `opentubex-${releaseVersion}-beta-arm64.AppImage`),
		],
	},
	{
		title: 'Flatpak',
		icon: 'simple-icons:flatpak',
		links: [
			{
				label: 'Install with OpenTubeX remote',
				url: flatpakSiteUrl,
				icon: 'simple-icons:flatpak',
				preferred: true,
			},
			{
				label: 'Install with Flatpark',
				url: flatparkSiteUrl,
				icon: 'simple-icons:flatpak',
			},
			{
				label: '.flatpak (x86_64)',
				url: `${flatpakReleaseBaseUrl}/org.opentubex.OpenTubeX-${releaseTag}-x86_64.flatpak`,
				icon: 'lucide:download',
			},
			{
				label: '.flatpak (aarch64)',
				url: `${flatpakReleaseBaseUrl}/org.opentubex.OpenTubeX-${releaseTag}-aarch64.flatpak`,
				icon: 'lucide:download',
			},
		],
	},
	{
		title: 'Snap',
		icon: 'simple-icons:snapcraft',
		links: [
			{
				label: 'Install from the Snap Store',
				url: snapSiteUrl,
				icon: 'simple-icons:snapcraft',
				preferred: true,
			},
			{
				label: '.snap (amd64)',
				url: `${snapReleaseBaseUrl}/opentubex_${releaseVersion}_amd64.snap`,
				icon: 'lucide:download',
			},
			{
				label: '.snap (arm64)',
				url: `${snapReleaseBaseUrl}/opentubex_${releaseVersion}_arm64.snap`,
				icon: 'lucide:download',
			},
		],
	},
	{
		title: 'Nix',
		icon: 'simple-icons:nixos',
		links: [
			{
				label: 'Install on NixOS, Linux or macOS',
				url: '/downloads/#install-nix',
				icon: 'lucide:terminal',
				preferred: true,
			},
			{
				label: 'Official Nix flake',
				url: nixRepositoryUrl,
				icon: 'simple-icons:github',
			},
		],
	},
	{
		title: 'Other Linux Distributions',
		icon: 'simple-icons:linux',
		links: [
			file('.zip (x64)', `opentubex-${releaseVersion}-beta-linux-x64-portable.zip`),
			file('.zip (arm64)', `opentubex-${releaseVersion}-beta-linux-arm64-portable.zip`),
			file('.7z (x64)', `opentubex-${releaseVersion}-beta-linux-x64-portable.7z`),
			file('.7z (arm64)', `opentubex-${releaseVersion}-beta-linux-arm64-portable.7z`),
		],
	},
];

export type CpuArchitecture = 'arm' | 'x86' | null;

/** The single file the hero button downloads, or undefined when the visitor should choose. */
export function recommendedDownload(os: string | null, arch: CpuArchitecture): DownloadLink | undefined {
	const labels: Record<string, string> = {
		Windows: arch === 'arm' ? 'Download for ARM PCs (arm64)' : 'Download for most PCs (x64)',
		// Safari and Firefox do not expose the CPU; current Macs use Apple silicon.
		macOS: arch === 'x86' ? 'Download for Intel Macs' : 'Download for Apple silicon Macs',
	};
	if (!os || !labels[os]) return undefined;
	return downloadGroups.find(({ title }) => title === os)?.links.find(({ label }) => label === labels[os]);
}
