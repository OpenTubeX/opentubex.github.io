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
export const flatpakRemoteUrl = 'https://flatpak.opentubex.org/opentubex.flatpakrepo';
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
	isExternal?: boolean;
};

export type DownloadGroup = {
	title: string;
	icon: string;
	links: DownloadLink[];
};

const linuxPortableDownloads: DownloadLink[] = [
	{
		label: '.zip (x64)',
		url: downloadUrl(`opentubex-${releaseVersion}-beta-linux-x64-portable.zip`),
		icon: 'lucide:download',
	},
	{
		label: '.zip (arm64)',
		url: downloadUrl(`opentubex-${releaseVersion}-beta-linux-arm64-portable.zip`),
		icon: 'lucide:download',
	},
	{
		label: '.7z (x64)',
		url: downloadUrl(`opentubex-${releaseVersion}-beta-linux-x64-portable.7z`),
		icon: 'lucide:download',
	},
	{
		label: '.7z (arm64)',
		url: downloadUrl(`opentubex-${releaseVersion}-beta-linux-arm64-portable.7z`),
		icon: 'lucide:download',
	},
];

export const downloadGroups: DownloadGroup[] = [
	{
		title: 'Windows',
		icon: 'simple-icons:windows',
		links: [
			{
				label: 'Download for most PCs (x64)',
				url: downloadUrl(`opentubex-${releaseVersion}-beta-setup-x64.exe`),
				icon: 'lucide:download',
				preferred: true,
			},
			{
				label: 'Download for ARM PCs (arm64)',
				url: downloadUrl(`opentubex-${releaseVersion}-beta-setup-arm64.exe`),
				icon: 'lucide:download',
				preferred: true,
			},
			{
				label: '.zip portable (x64)',
				url: downloadUrl(`opentubex-${releaseVersion}-beta-win-x64-portable.zip`),
				icon: 'lucide:download',
			},
			{
				label: '.7z portable (x64)',
				url: downloadUrl(`opentubex-${releaseVersion}-beta-win-x64-portable.7z`),
				icon: 'lucide:download',
			},
			{
				label: '.zip portable (arm64)',
				url: downloadUrl(`opentubex-${releaseVersion}-beta-win-arm64-portable.zip`),
				icon: 'lucide:download',
			},
			{
				label: '.7z portable (arm64)',
				url: downloadUrl(`opentubex-${releaseVersion}-beta-win-arm64-portable.7z`),
				icon: 'lucide:download',
			},
		],
	},
	{
		title: 'macOS',
		icon: 'simple-icons:apple',
		links: [
			{
				label: 'Download for Apple silicon Macs',
				url: downloadUrl(`opentubex-${releaseVersion}-beta-mac-arm64.dmg`),
				icon: 'lucide:download',
				preferred: true,
			},
			{
				label: 'Download for Intel Macs',
				url: downloadUrl(`opentubex-${releaseVersion}-beta-mac-x64.dmg`),
				icon: 'lucide:download',
				preferred: true,
			},
			{
				label: '.zip (Apple silicon)',
				url: downloadUrl(`opentubex-${releaseVersion}-beta-mac-arm64.zip`),
				icon: 'lucide:download',
			},
			{
				label: '.zip (Intel)',
				url: downloadUrl(`opentubex-${releaseVersion}-beta-mac-x64.zip`),
				icon: 'lucide:download',
			},
			{
				label: '.7z (Apple silicon)',
				url: downloadUrl(`opentubex-${releaseVersion}-beta-mac-arm64.7z`),
				icon: 'lucide:download',
			},
			{
				label: '.7z (Intel)',
				url: downloadUrl(`opentubex-${releaseVersion}-beta-mac-x64.7z`),
				icon: 'lucide:download',
			},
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
				isExternal: true,
			},
			{
				label: 'Install with Obtainium',
				url: obtainiumUrl,
				icon: 'lucide:package-check',
				preferred: true,
				isExternal: true,
			},
			{
				label: '.apk (universal)',
				url: downloadUrl(`org.opentubex.app-${releaseVersion}-beta.apk`),
				icon: 'lucide:download',
			},
			{
				label: '.apk (arm64-v8a)',
				url: downloadUrl(`org.opentubex.app-${releaseVersion}-beta-arm64-v8a.apk`),
				icon: 'lucide:download',
			},
			{
				label: '.apk (armeabi-v7a)',
				url: downloadUrl(`org.opentubex.app-${releaseVersion}-beta-armeabi-v7a.apk`),
				icon: 'lucide:download',
			},
			{
				label: '.apk (x86)',
				url: downloadUrl(`org.opentubex.app-${releaseVersion}-beta-x86.apk`),
				icon: 'lucide:download',
			},
			{
				label: '.apk (x86_64)',
				url: downloadUrl(`org.opentubex.app-${releaseVersion}-beta-x86_64.apk`),
				icon: 'lucide:download',
			},
			{
				label: '.apk Lite (universal)',
				url: downloadUrl(`org.opentubex.app-${releaseVersion}-beta-lite.apk`),
				icon: 'lucide:download',
			},
			{
				label: '.apk Lite (arm64-v8a)',
				url: downloadUrl(`org.opentubex.app-${releaseVersion}-beta-lite-arm64-v8a.apk`),
				icon: 'lucide:download',
			},
			{
				label: '.apk Lite (armeabi-v7a)',
				url: downloadUrl(`org.opentubex.app-${releaseVersion}-beta-lite-armeabi-v7a.apk`),
				icon: 'lucide:download',
			},
			{
				label: '.apk Lite (x86)',
				url: downloadUrl(`org.opentubex.app-${releaseVersion}-beta-lite-x86.apk`),
				icon: 'lucide:download',
			},
			{
				label: '.apk Lite (x86_64)',
				url: downloadUrl(`org.opentubex.app-${releaseVersion}-beta-lite-x86_64.apk`),
				icon: 'lucide:download',
			},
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
			{
				label: '.ipa (unsigned)',
				url: downloadUrl(`opentubex-${releaseVersion}-ios-unsigned.ipa`),
				icon: 'lucide:download',
			},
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
				isExternal: true,
			},
			{
				label: 'Download for most PCs (x64)',
				url: downloadUrl(`opentubex_${releaseVersion}_beta_amd64.deb`),
				icon: 'lucide:download',
			},
			{
				label: 'Download for ARM PCs (arm64)',
				url: downloadUrl(`opentubex_${releaseVersion}_beta_arm64.deb`),
				icon: 'lucide:download',
			},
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
				isExternal: true,
			},
			{
				label: 'Install RPM repository',
				url: rpmRepositoryUrl,
				icon: 'lucide:boxes',
				isExternal: true,
			},
			{
				label: 'Download for most PCs (x64)',
				url: downloadUrl(`opentubex-${releaseVersion}-beta.amd64.rpm`),
				icon: 'lucide:download',
			},
			{
				label: 'Download for ARM PCs (arm64)',
				url: downloadUrl(`opentubex-${releaseVersion}-beta.arm64.rpm`),
				icon: 'lucide:download',
			},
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
				isExternal: true,
			},
			{
				label: '.rpm (x64)',
				url: downloadUrl(`opentubex-${releaseVersion}-beta.amd64.rpm`),
				icon: 'lucide:download',
			},
			{
				label: '.rpm (arm64)',
				url: downloadUrl(`opentubex-${releaseVersion}-beta.arm64.rpm`),
				icon: 'lucide:download',
			},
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
				isExternal: true,
			},
			{
				label: 'AUR (opentubex-bin)',
				url: 'https://aur.archlinux.org/packages/opentubex-bin/',
				icon: 'simple-icons:archlinux',
				isExternal: true,
			},
			{
				label: 'AUR (opentubex)',
				url: 'https://aur.archlinux.org/packages/opentubex/',
				icon: 'simple-icons:archlinux',
				isExternal: true,
			},
			{
				label: '.pacman (x64)',
				url: downloadUrl(`opentubex-${releaseVersion}-beta-amd64.pacman`),
				icon: 'lucide:download',
			},
			{
				label: '.pacman (arm64)',
				url: downloadUrl(`opentubex-${releaseVersion}-beta-arm64.pacman`),
				icon: 'lucide:download',
			},
		],
	},
	{
		title: 'AppImage',
		icon: 'simple-icons:appimage',
		links: [
			{
				label: 'Download for most PCs (x64)',
				url: downloadUrl(`opentubex-${releaseVersion}-beta-amd64.AppImage`),
				icon: 'lucide:download',
			},
			{
				label: 'Download for ARM PCs (arm64)',
				url: downloadUrl(`opentubex-${releaseVersion}-beta-arm64.AppImage`),
				icon: 'lucide:download',
			},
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
				isExternal: true,
			},
			{
				label: 'Install with Flatpark',
				url: flatparkSiteUrl,
				icon: 'simple-icons:flatpak',
				isExternal: true,
			},
			{
				label: '.flatpak (x86_64)',
				url: `${flatpakReleaseBaseUrl}/org.opentubex.OpenTubeX-${releaseTag}-x86_64.flatpak`,
				icon: 'lucide:download',
				isExternal: true,
			},
			{
				label: '.flatpak (aarch64)',
				url: `${flatpakReleaseBaseUrl}/org.opentubex.OpenTubeX-${releaseTag}-aarch64.flatpak`,
				icon: 'lucide:download',
				isExternal: true,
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
				isExternal: true,
			},
			{
				label: '.snap (amd64)',
				url: `${snapReleaseBaseUrl}/opentubex_${releaseVersion}_amd64.snap`,
				icon: 'lucide:download',
				isExternal: true,
			},
			{
				label: '.snap (arm64)',
				url: `${snapReleaseBaseUrl}/opentubex_${releaseVersion}_arm64.snap`,
				icon: 'lucide:download',
				isExternal: true,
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
				isExternal: true,
			},
		],
	},
	{
		title: 'Other Linux Distributions',
		icon: 'simple-icons:linux',
		links: linuxPortableDownloads,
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
