---
title: Data and storage
description: Locate desktop and mobile app data, understand stored files, and clean up safely.
order: 9
icon: lucide:hard-drive
---

Use data exports to transfer your library between devices. Use the storage view when you need to locate the desktop profile or understand disk usage.

## Open the desktop profile directory

1. Open **Settings → Data & storage**.
2. Select **Storage**.
3. Choose **Open profile directory** to open the current profile folder in your file manager.

This is more reliable than assuming a fixed path: portable apps, sandboxed packages, and development builds can use different locations. Android and iOS use private application storage and do not offer the same desktop file-manager workflow.

## Default data locations

| Operating system or package | Data directory |
| --- | --- |
| Windows (Installer) | `%APPDATA%/OpenTubeX/` |
| Windows (Portable) | `OpenTubeX-data/` beside the executable |
| macOS | `~/Library/Application Support/OpenTubeX/` |
| Linux | `~/.config/OpenTubeX/`, or `$XDG_CONFIG_HOME/OpenTubeX/` if `XDG_CONFIG_HOME` is set |
| Linux (Flatpak) | `~/.var/app/org.opentubex.OpenTubeX/config/OpenTubeX/` |
| Linux (Snap) | `~/snap/opentubex/current/.config/OpenTubeX/` |
| Android | `/data/user/0/org.opentubex.app/` |
| iOS / iPadOS | `/var/mobile/Containers/Data/Application/<UUID>/Library/` |

The Android path shown is for the device's primary user; other users and work profiles have a different user number in place of `0`. Nightly uses `org.opentubex.app.nightly` in that path instead, and [Lite](/docs/installing/#opentubex-lite) builds add `.lite`, as in `org.opentubex.app.lite`. On iOS and iPadOS, `<UUID>` is the system-assigned identifier for this installation's app container. These mobile directories are not accessible through normal file managers. Use [data exports](/docs/importing/#back-up-your-library) to back up or transfer your library.

## Understand the desktop files

| File | Contents |
| --- | --- |
| `profiles.sqlite` | Profiles and subscriptions |
| `settings.sqlite` | Application preferences |
| `sync-snapshot.sqlite` | Your library as of the last sync, which the next sync compares changes against |
| `playlists.sqlite` | Local playlists and saved videos |
| `history.sqlite` | Watch history and saved progress |
| `watch-stats.sqlite` | Watch-time statistics |
| `tab-session.sqlite` | Saved tab sessions |
| `search-history.sqlite` | Saved searches |
| `subscription-cache.sqlite` | Cached subscription-feed entries |
| `feed-cache.sqlite` | Cached items of RSS feeds and channels on other platforms |
| `channel-index.sqlite` | Channel details, videos, playlists, and posts saved for offline use and searches |
| `live-reminders.sqlite` | Reminders for upcoming live streams and premieres |
| `recommendations.sqlite` | Data for local recommendations |
| `video-metadata-cache.sqlite` | Cached video details |
| `downloads.json` | Download list and records |
| `yt-dlp-playback-cache/` | Cached yt-dlp stream information |

Each database can have `-wal` and `-shm` files beside it that hold recent changes. Copy them together, and only while OpenTubeX is closed. A profile created by OpenTubeX 0.36.1 or earlier also had an earlier `.db` file for each of these. OpenTubeX imports it and deletes it the next time it starts, so your library isn't stored twice. Until then, an older version can still open it and shows your library as it was when it was imported. After that, an older version starts with an empty library. On desktop, items you add there are added back the next time you open the newer version, unless the newer library already has an item with the same ID. Changes to an existing item, such as a video added to the Favorites playlist, are not carried over.

Each OpenTubeX profile that [keeps its data separate](/docs/profiles/#keep-data-or-settings-separate) has its own history, watch statistics, recommendations, playlists, and search history databases, named `profile-<hex ID>-history.sqlite` and so on.

These are application data files, not downloaded video files. Downloads are saved in your configured **Download folder**. The profile folder may contain additional caches, session data, and files used by other features.

## Back up or move to another device

For normal transfers, use the [export and import actions](/docs/importing/#back-up-your-library). They let you choose what to transfer without copying device-specific settings indiscriminately.

The unified ZIP backup includes watch statistics, but individual category exports and the ZIP do not include saved tab sessions. A full desktop profile backup includes their database files along with the rest of the profile; it can also contain credentials and sync keys, so keep the whole backup private.

For regular backups without copying files by hand, turn on [scheduled backups](/docs/importing/#back-up-on-a-schedule), which save a ZIP backup to a folder you choose.

If you need a full desktop profile backup, close OpenTubeX before copying its profile directory to a private backup location. Copy downloaded media separately. Do not edit or replace live database files while the app is running.

## Free storage

1. Open **Settings → Data & storage → Storage** and review the categories and their descriptions.
2. Prefer clearing an entry under **Temporary data** when you only want to reclaim cached data.
3. Read the confirmation before clearing history or other library records.
4. To remove downloaded media, use the **Downloads** panel and review whether the action clears its list entry or removes the file. On desktop, you can move removed files to the trash or delete them permanently.

<picture>
  <source data-shot-theme="dark" media="(prefers-color-scheme: dark)" srcset="/docs-images/storage-dark.webp" type="image/webp" />
  <source data-shot-theme="light" media="(prefers-color-scheme: light)" srcset="/docs-images/storage-light.webp" type="image/webp" />
  <img src="/docs-images/storage-light.webp" alt="Storage tab with a disk-usage chart and separate cards for tracked downloaded media and download history records." width="1232" height="820" loading="lazy" decoding="async" />
</picture>

*The Storage tab separates downloaded media, records, and temporary data so you can choose what to clear.*

Cleared caches may need to be fetched again, which uses your connection. A cache is not a backup of your subscriptions, playlists, or history. See [Privacy and watch history](/docs/privacy/) for retention and deletion controls.
