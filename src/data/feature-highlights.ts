/** Headline features on the overview. `feature` must match a feature heading in extra-features.md. */
export interface FeatureHighlight {
	title: string;
	feature: string;
	icon: string;
	body: string;
	/** Base name of a dark and light WebP pair in public/features/images, with its pixel size. */
	image: { name: string; width: number; height: number };
}

export const featureHighlights: FeatureHighlight[] = [
	{ title: 'Keep your devices in sync', feature: 'Encrypted sync', icon: 'lock-keyhole', body: 'Your subscriptions, playlists, history, and settings are encrypted before they sync to your devices.', image: { name: 'highlight-sync', width: 2560, height: 1600 } },
	{ title: 'Skip sponsored segments', feature: 'SponsorBlock side panel and channel exclusions', icon: 'skip-forward', body: 'Use SponsorBlock to skip sponsor segments and choose which categories to skip automatically.', image: { name: 'highlight-sponsorblock', width: 2880, height: 1800 } },
	{ title: 'Save videos for offline viewing', feature: 'Download support', icon: 'download', body: 'Download videos, audio, playlists, and subtitles, and manage them in one place.', image: { name: 'highlight-downloads', width: 2560, height: 1600 } },
	{ title: 'Browse in tabs', feature: 'Tab support', icon: 'panels-top-left', body: 'Keep videos and channels open in separate tabs while you browse.', image: { name: 'highlight-tabs', width: 2560, height: 1600 } },
	{ title: 'Keep watching while you browse', feature: 'Mini player and pinned player', icon: 'picture-in-picture-2', body: 'Keep a video playing in the mini player or a Picture-in-Picture window while you look for the next one.', image: { name: 'mini-player-overview', width: 2560, height: 1600 } },
	{ title: 'Choose playback settings by channel', feature: 'Per-channel playback settings', icon: 'sliders-horizontal', body: 'Remember the speed, quality, subtitles, and volume you prefer for individual channels.', image: { name: 'highlight-channel-settings', width: 2880, height: 1800 } },
	{ title: 'Follow creators beyond YouTube', feature: 'Follow channels on other platforms', icon: 'rss', body: 'Follow channels on Twitch, SoundCloud, PeerTube, Rumble, Odysee, Dailymotion, Bilibili, and Kick next to your YouTube subscriptions.', image: { name: 'follow-platforms-overview', width: 2400, height: 1500 } },
	{ title: 'Watch on your phone or tablet', feature: 'Mobile app support', icon: 'smartphone', body: 'Use the Android or experimental iOS/iPadOS app with background playback, offline downloads, and sync with your desktop.', image: { name: 'mobile-app-subscriptions', width: 824, height: 1720 } },
];
