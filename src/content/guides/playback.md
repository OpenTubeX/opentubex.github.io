---
title: Playback and settings
description: Control playback, captions, autoplay, and the options you use most.
order: 4
icon: lucide:circle-play
---

## Use the player

1. Open a video. Move the pointer over the player, or tap it on a phone, to reveal controls.
2. Use play/pause, the seek bar, and volume to control playback.
3. Open the player's settings menu to change quality or playback speed. Available qualities depend on the video and playback engine.
4. Use the captions control to select a subtitle track when one is available.
5. Use fullscreen for a larger view. Picture-in-Picture keeps a floating player visible while you work elsewhere.

Some controls move into the player's overflow menu when space is limited. A few live streams and premieres, and all of them in the web demo, play at the live edge without seeking. To rewind those, choose [yt-dlp as the stream extraction method](/docs/providers/#choose-a-stream-extraction-method); seeking is available when YouTube provides a rewindable stream, and the available window may not cover the full broadcast. OpenTubeX Lite and the web demo have no yt-dlp.

## Play a link from another site

1. Paste the full media page URL into OpenTubeX's search field and submit it.
2. OpenTubeX uses yt-dlp to extract the media. On desktop, allow any required managed tool download to finish; tool settings are under **Settings → Advanced → External software**.
3. Use the player controls as usual. Details, chapters, captions, and formats depend on what the source provides.

Support depends on yt-dlp and the site; some links require authentication or are unavailable, and DRM-protected media is unsupported. Playing links from other sites needs yt-dlp, so it does not work in [OpenTubeX Lite](/docs/installing/#opentubex-lite) or the web demo. Opening a link contacts that site and its media services. See [Downloads](/docs/downloads/#download-from-another-site) to save supported media offline.

## Set your playback defaults

1. Open **Settings → Player**.
2. Adjust default quality, **Default playback speed**, or autoplay options to suit your connection and viewing preferences.
3. If you use subtitles, set your preferred caption language and appearance in the **Captions** tab.
4. Open another video to check your defaults.

<picture>
  <source data-shot-theme="dark" media="(prefers-color-scheme: dark)" srcset="/docs-images/player-dark.webp" type="image/webp" />
  <source data-shot-theme="light" media="(prefers-color-scheme: light)" srcset="/docs-images/player-light.webp" type="image/webp" />
  <img src="/docs-images/player-light.webp" alt="Player settings on the Playback tab showing data saver, default quality, media format, subtitle, and Ambient Mode preferences." width="1232" height="820" loading="lazy" decoding="async" />
</picture>

*Desktop Player settings. Player controls change the current video; settings let you choose defaults.*

**Start videos automatically**, **Autoplay recommended videos**, and **Autoplay playlist videos** control different behaviors. Turn off the ones you do not want.

Per-channel settings in **Settings → Subscriptions → Channel settings** can override your default playback speed, quality, subtitles, and volume for a channel, so check those if one channel behaves differently.

## Find and customize keyboard shortcuts

On desktop, open **Keyboard Shortcuts** from the profile menu to see the current bindings. Select a shortcut and press a new combination to change it. This is also the place to check the bindings for play/pause, seeking, captions, fullscreen, and Picture-in-Picture.

Shortcuts can be customized, so the displayed bindings are the source of truth. When typing in search or another text field, move focus back to the player before using playback keys.

## Choose appearance and content settings

- **Appearance:** choose a theme and adjust layout and thumbnails.
- **Subscriptions:** adjust feed refresh and display options.
- **Add-ons:** configure SponsorBlock and other optional services. Choose which SponsorBlock categories should be skipped automatically.
- **Privacy:** review viewing privacy options.
- **Data & storage:** [import or export your library](/docs/importing/) and inspect storage usage.
- **Accounts & sync:** [connect and pair your devices](/docs/sync/), end-to-end encrypted on servers that support it, and sign in to a YouTube account. In the web demo, this section is **Sync** and has no YouTube account sign-in. Keep your recovery phrase or privacy passphrase private and make a backup before changing your setup.

See the [SponsorBlock guide](/docs/sponsorblock/) for skip behaviors and [Privacy and watch history](/docs/privacy/) for recording controls.

Use settings search when you know an option's name but not its category. The [Features page](/extra-features/) explains additional options such as transcripts and per-channel playback settings.

## Mobile and Linux differences

On Android and iOS/iPadOS, tap to show player controls. Background playback can continue when you switch apps. To keep playing after the screen locks, leave **Settings → Player → Playback → Continue playback when the screen is locked** on; turn it off to pause when the app is no longer visible. Android's media notification provides playback controls; on iOS/iPadOS, use the lock-screen or Control Center media controls. When you leave the app while a video plays, it enters Picture-in-Picture; turn off **Settings → Player → Viewing → Automatically enter Picture-in-Picture** to keep playing in the background without the floating player. If Android playback stops after the screen locks, see [background playback troubleshooting](/docs/troubleshooting/#android-background-playback-stops).

On Linux Wayland, the automatic Picture-in-Picture trigger for minimizing the window only works on KDE Plasma. On other Wayland desktops, use **When the window loses focus or is switched away** instead. Desktop window and external-player options do not all apply to the mobile apps.
