---
title: Privacy and watch history
description: Choose what the app remembers and understand which services receive requests.
order: 8
icon: lucide:eye-off
---

OpenTubeX keeps its library on your device by default. It reduces reliance on the YouTube website, but it does not make network requests anonymous. For details, see the [privacy policy](/privacy/).

## Choose what to remember

1. Open **Settings → Privacy**.
2. Review **Remember watch history** and **Remember search history**.
3. Choose a **Save watched progress** mode if you want to resume videos where you left off. **Auto** saves while you watch, **Semi-auto** saves only when you pause or finish a video and adds a **Save Watched Progress** button below the player, and **Never** turns saving off. It is unavailable while watch history is off.

For viewing statistics, review **Enable watch statistics** in the same settings.

To watch without recording anything, use an incognito tab in the desktop or mobile app: choose **New Incognito Tab**, or **Open in an Incognito Tab** from a video's menu. Incognito tabs save no watch or search history, watch progress, or statistics, and are not synced.

<picture>
  <source data-shot-theme="dark" media="(prefers-color-scheme: dark)" srcset="/docs-images/privacy-dark.webp" type="image/webp" />
  <source data-shot-theme="light" media="(prefers-color-scheme: light)" srcset="/docs-images/privacy-light.webp" type="image/webp" />
  <img src="/docs-images/privacy-light.webp" alt="Privacy settings showing watch history, search history, and Save watched progress controls." width="1232" height="820" loading="lazy" decoding="async" />
</picture>

*Use the history toggles to choose what to remember and Save watched progress to control resume behavior.*

Turning off future recording is different from deleting existing entries. Use the relevant removal action when you also want to clear saved data.

## Limit history retention

Near the bottom of **Settings → Privacy**, under **Automatically delete history after (days)**, enter a number of days for **Watch history** and **Search history** separately, then select the check button to save. Leave a field blank to keep that history indefinitely. Each field appears only while that history is remembered.

Saving a retention period removes older entries immediately and continues applying the limit while the app is open. [Export history](/docs/importing/#back-up-your-library) first if you may want it later.

## Clear data

Open **Settings → Data & storage → Storage** and select **Remove watch history** or **Delete search history**, then read the confirmation. Clearing watch history is not the same as unsubscribing or removing playlists.

For storage and cache cleanup, see [Data and storage](/docs/storage/). Avoid clearing every category to troubleshoot a single playback problem.

## Understand network privacy

- Local extraction and downloads can contact YouTube directly. Playback and downloads from [external media links](/docs/playback/#play-a-link-from-another-site) also contact the selected site and its media services.
- With Invidious or a Yattee server, relevant requests go to the chosen instance; video proxying and fallback affect which other connections occur.
- SponsorBlock, DeArrow, and other add-ons contact their respective services when used.
- Sync is end-to-end encrypted. The app encrypts the selected data on your device before uploading it. See [Sync between devices](/docs/sync/) for setup and category selection.
- Signing in to a YouTube, Twitch, or Odysee account under **Settings → Accounts & sync** links your activity to that account. Options such as adding watched videos to YouTube history, showing the likes and dislikes you made in other YouTube apps, and earning Twitch channel points report what you watch; they are off by default.
- **Internet connectivity checks** sends small requests to a GrapheneOS-hosted service to check internet access. Review its toggle in Privacy settings.

A receiving service can observe your IP address and request details unless the relevant connection is routed through an intermediary. Profiles are not separate security identities: a separate profile keeps its own history and library, but anyone using the app can switch to it. See [Choose a content provider](/docs/providers/) for the provider settings, and the [list of services the app contacts](/privacy/#services-the-app-contacts) for service-specific details.

## Share a useful bug report privately

Before attaching a screenshot or log to a public issue, remove cookies, passwords, recovery information, and personal viewing data. Usually a public video URL, exact error, app version, and reproduction steps are more useful than an entire database.
