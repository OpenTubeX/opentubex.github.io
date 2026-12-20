---
title: Importing and backing up data
description: Bring subscriptions and history with you, and save a copy of your library.
order: 3
icon: lucide:database-backup
---

## Find the import and export controls

1. Select the gear beside your profile icon to open Settings. In the web version, select your profile icon, then **All settings**.
2. Select **Data & storage**.
3. Open the **Data** tab. Choose **Export backup** or **Import backup** for one OpenTubeX ZIP (**Import backup** also takes a NewPipe backup ZIP), or **Import YouTube Takeout ZIP** for a downloaded YouTube archive. For an individual file, use the **Import** and **Export** buttons in the matching row under **Individual data**.

<picture>
  <source data-shot-theme="dark" media="(prefers-color-scheme: dark)" srcset="/docs-images/data-dark.webp" type="image/webp" />
  <source data-shot-theme="light" media="(prefers-color-scheme: light)" srcset="/docs-images/data-light.webp" type="image/webp" />
  <img src="/docs-images/data-light.webp" alt="Data settings with Complete backup and YouTube/Google Takeout tiles above a list of data types, each with Import and Export buttons." width="1280" height="820" loading="lazy" decoding="async" />
</picture>

*Desktop Data settings. Back up everything or import a YouTube Takeout ZIP at the top, or import and export one kind of data in the list below.*

## Import subscriptions

1. Export subscriptions from your previous app. For YouTube, request a YouTube data export through [Google Takeout](https://takeout.google.com/), including subscriptions.
2. In the **Subscriptions** row, select **Import** and choose the individual file. For Takeout, extract `subscriptions/subscriptions.csv` from the ZIP first, or use **Import YouTube Takeout ZIP** to select the archive, choose the categories to import, select **Preview changes**, then **Import selected data**.
3. Wait for the import result. Open **Subscriptions**, check the active profile, and refresh the feed.

Supported subscription formats include OpenTubeX / FreeTube **.db**, YouTube Takeout **.csv**, **.json**, or **.opml**, NewPipe **.json** or backup **.zip**, and LibreTube backup or FreeTube export **.json**. To sort channels into [groups](/docs/profiles/#use-subscription-groups), add a column after the channel title in a .csv file with group names separated by semicolons, or import an .opml file with folders. A JSON file must contain the expected export data; renaming a different file does not convert it.

### Get your subscriptions from YouTube

Follow the [Google Takeout walkthrough](/docs/google-takeout/) to export subscriptions, history, and playlists. It covers export selection, the JSON history format, and importing the ZIP directly.

### Move from another app

Export a subscription file from your previous app, then transfer it to the device running OpenTubeX. For OpenTubeX or FreeTube, keep the original .db file. Import the file with the steps above.

For NewPipe, select **Import backup** and choose its backup ZIP. OpenTubeX imports its subscriptions with their groups, watch history, playlists, and searches into the active profile, with the same preview as an OpenTubeX backup. A NewPipe subscriptions .json export also works in the **Subscriptions** row.

The [client comparison](/compare/) shows which data each client can import and export.

## Move from FreeTube

In FreeTube, open **Settings → Data** and export your subscriptions, history, playlists, and search history in FreeTube format. Each export is a .db file that you can import into OpenTubeX with the matching action.

You can also import the files from FreeTube's data folder directly. Select **Import** in each row and choose the file that matches it:

| OpenTubeX row | FreeTube file |
| --- | --- |
| **Subscriptions** | `profiles.db` |
| **History** | `history.db` |
| **Playlists** | `playlists.db` |
| **Search history** | `search-history.db` |

Do not choose `subscription-cache.db`. It only stores the videos and posts FreeTube last loaded for your subscription feed, not the channels you follow.

Quit FreeTube before you choose or copy these files. Until it quits, they can still contain channels and other entries you removed. Its data folder is in one of these locations:

| Operating system or package | FreeTube data folder |
| --- | --- |
| Windows | `%APPDATA%/FreeTube/` |
| macOS | `~/Library/Application Support/FreeTube/` |
| Linux | `~/.config/FreeTube/` |
| Linux (Flatpak) | `~/.var/app/io.freetubeapp.FreeTube/config/FreeTube/` |

## Import history or playlists

1. In the Data tab, select **Import** in the **History**, **Playlists**, or **Search history** row.
2. Select the matching exported file and wait for the result.
3. Open the corresponding library page to check the imported entries.

**History** accepts OpenTubeX / FreeTube .db, YouTube Takeout .json, LibreTube backup .json, Invidious .json, and NewPipe backup .zip. **Search history** accepts OpenTubeX / FreeTube .db, YouTube Takeout .json, NewPipe backup .zip, and LibreTube backup .json. **Playlists** accepts OpenTubeX / FreeTube .db, YouTube Takeout playlist .csv, Invidious .json, NewPipe backup .zip, LibreTube .json, and Piped .json files. You can select several Takeout playlist .csv files at once, or use **Import YouTube Takeout ZIP**.

If imported history has missing details or incorrect LIVE labels, use [Repair History](/docs/troubleshooting/#repair-imported-history).

## Back up your library

1. Open **Settings → Data & storage → Data** and select **Export backup**.
2. Choose the categories to include, select **Export selected data**, then save the ZIP file in a backup location you can find on your other device.
3. On that device, select **Import backup** and choose the ZIP. OpenTubeX offers only the categories the ZIP contains and previews how many items are new, already present, or skipped. Select the categories to import, then **Import selected data**.

The ZIP contains separate JSON files for the selected categories: profiles and subscriptions, playlists, watch history, search history, watch statistics, and transferable settings. It also includes the data of profiles that [keep their data separate](/docs/profiles/#keep-data-or-settings-separate) and the settings of profiles that keep their settings separate, and importing restores them into those profiles. All categories are selected by default. Importing merges the selected categories with data already on the device; records with matching IDs or dates are updated. You can still export or import individual categories from their rows under **Individual data**. While a profile that keeps its data separate is active, the subscriptions, history, playlists, and search history rows only use that profile's data.

The ZIP does not include open tab sessions or the entire application profile. Transferable settings omit device-specific options and sync credentials, such as proxy configuration, external-player paths, screenshot folders, and the sync privacy key. Configure sync separately on the other device using the [sync setup guide](/docs/sync/).

### Back up on a schedule

On desktop, **Scheduled backups** in **Settings → Data & storage → Data** saves a complete backup ZIP to a folder you choose. Select **Choose backup folder**, turn on **Enable scheduled backups**, and pick a **Backup frequency** of daily, weekly, or every 30 days, and how many backups to keep. Backups run while OpenTubeX is open; a missed backup runs at the next startup.

Exports contain your personal viewing data; store them privately. For a full desktop profile backup, follow [Back up or move to another device](/docs/storage/#back-up-or-move-to-another-device). Downloaded video and audio files are separate from these exports and the profile backup; copy those files separately if you need them.

## If an import fails

Check the file type against the supported formats above and make sure you selected the correct action. For YouTube Takeout ZIPs, check that the archive contains the selected data and that history was exported as JSON. Keep the original export unchanged. If an import reports skipped items, inspect the result before assuming everything transferred. See [Troubleshooting](/docs/troubleshooting/#imports-or-subscriptions-look-incomplete) for the next steps.
