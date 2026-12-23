---
title: Troubleshooting and bug reports
description: Work through common problems and give the maintainer the details they need.
order: 6
icon: lucide:bug
---

## A video will not play

1. Try a second public video. If only one fails, it may be removed, private, region-restricted, or otherwise unavailable. For age-restricted or members-only videos, see [below](#age-restricted-or-members-only-videos).
2. Check your connection and restart OpenTubeX.
3. [Update the app](/docs/installing/#update-without-starting-over). YouTube changes can break extraction in older versions.
4. If you changed playback or provider settings, review them under **Player** and **Advanced**. Try returning the affected option to its default and retry the same video.
5. Check [existing issues](https://github.com/OpenTubeX/OpenTubeX/issues) for the same error before opening a report.

For buffering, try a lower quality in the player. With the Local API, **Always use backup media server** in **Settings → Advanced → Providers** can help when YouTube's assigned server is slow. If you use a proxy or an alternative provider, check whether the problem also happens without that configuration. Note which setting made a difference.

If search and channel pages work but videos fail, OpenTubeX already tries the other [stream extraction method](/docs/providers/#choose-a-stream-extraction-method) by default (not in OpenTubeX Lite or the web app). The error message also offers **Retry with built-in extraction** or **Retry with yt-dlp extraction**. Include the failing method in your report. To keep a recovery error on screen instead of a brief notification, turn on **Settings → Player → Playback → Pause after playback errors**.

If the error says YouTube has blocked your IP address, switch to a different VPN or proxy, or try another [provider](/docs/providers/). If you are signed in to a YouTube account with the Local API, you can also choose **Retry with YouTube account**.

### Age-restricted or members-only videos

Age-restricted videos need an age-verified Google account. With the Local API, sign in under **Settings → Accounts & sync → YouTube account**, then choose **Retry with YouTube account** on the video, or turn on **Automatically play blocked videos with this account** to skip that step.

Members-only videos need a Google account with an active membership to the channel. For them, or as an alternative for age-restricted videos on desktop and Android (not OpenTubeX Lite), configure cookies under **Settings → Advanced → External software → yt-dlp cookies**, then choose **Try with configured cookies** on the video. Using yt-dlp with a Google account can lead to restrictions on that account.

## Imports or subscriptions look incomplete

1. Check the active profile and try **All Channels**. A separate profile keeps its channels and imports to itself, so switch to it if you use one.
2. Review feed filters and refresh the subscription feed.
3. For an import, check the success or skipped-item message and confirm that you used a [supported format](/docs/importing/).
4. Keep the original export so you can retry or investigate missing entries.

An imported channel list does not instantly contain every video. Refreshing the feed needs a working connection. Do not clear your data as a first troubleshooting step.

## Repair imported history

If imported history entries have missing titles, channels, or publication dates, incorrect durations, or incorrect LIVE labels:

1. Open **History** and choose **Repair History**. On narrow screens, the button reads **Repair**.
2. Review the description, then choose **Start repair**.
3. Keep a working internet connection and let the repair run. Large histories can take time; failed requests are retried automatically.
4. Check the repaired and failed counts, then review the affected entries.

<picture>
  <source data-shot-theme="dark" media="(prefers-color-scheme: dark)" srcset="/docs-images/history-repair-dark.webp" type="image/webp" />
  <source data-shot-theme="light" media="(prefers-color-scheme: light)" srcset="/docs-images/history-repair-light.webp" type="image/webp" />
  <img src="/docs-images/history-repair-light.webp" alt="Repair History dialog explaining which details are checked, that watch progress stays unchanged, and the Start repair action." width="520" height="408" loading="lazy" decoding="async" />
</picture>

*Review what Repair History changes, then select Start repair.*

Repair fetches video details while preserving watch progress and watched status. Deleted or private videos may remain incomplete. It cannot recover watch events that were absent from your export. Keep the original export while investigating missing data.

## Downloads fail or saved files are missing

Check the chosen download folder, storage permission, and free space. Moving or deleting a saved file outside OpenTubeX can make its list entry unavailable. On desktop, a download error mentioning external tools may require updating the managed tools. Follow the [download troubleshooting steps](/docs/downloads/#manage-a-failed-download).

## Android background playback stops

1. Confirm that playback works with the app in the foreground.
2. In OpenTubeX, check that **Settings → Player → Playback → Continue playback when the screen is locked** is on.
3. Open Android's app information for OpenTubeX and review its battery/background usage settings. Allow background activity if Android has restricted it; names vary by device.
4. Check notification permission if media controls are missing.
5. Test again with the screen locked and note whether the problem happens on Wi-Fi, mobile data, or both.

Include your Android version and device model in a report. Desktop and Android behavior may differ.

## The app will not open after installation

Check that the package matches your processor and meets the requirements on the [Downloads page](/downloads/). Extract portable archives before running them. On Linux, check the executable permission for an AppImage. On macOS, review the first-launch instructions in the [installation guide](/docs/installing/#macos).

Before reinstalling or clearing storage, [export your data](/docs/importing/#back-up-your-library) if the app still opens. Clearing application data can remove your local library and settings.

## Report a bug

1. Search the [OpenTubeX issue tracker](https://github.com/OpenTubeX/OpenTubeX/issues) for your error or symptoms.
2. If no existing issue matches, select **New issue** and use the bug-report template.
3. Include the OpenTubeX version, operating system/version, installation method, processor architecture, primary API, stream extraction method, and whether you use a regular release or nightly build. For mobile apps, include the device model.
4. Write numbered steps that reproduce the problem, what you expected, and what happened instead. Include the affected video URL if it is public and relevant.
5. Copy the exact error text and attach a screenshot or short recording if it explains the problem. Mention any settings changes or workarounds you tested.
6. For problems that are hard to describe, turn on **Settings → Advanced → Troubleshooting → Diagnostics → Enable diagnostic logging**, reproduce the problem, then choose **Copy report** or **Save report** and attach it.

Diagnostic logs stay in memory until you copy or save them, and turning logging off deletes them. Reports leave out cookies, tokens, IP addresses, and URL parameters, but can include IDs of videos you played. Check a report before you share it.

Remove personal information from screenshots and logs. Do not attach cookies, passwords, sync recovery information, or your full viewing database to a public issue.

For help using the app, you can also ask in the [Matrix community](https://matrix.opentubex.org) or [Fluxer community](https://fluxer.opentubex.org).
