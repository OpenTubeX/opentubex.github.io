---
title: Import from Google Takeout
description: Import subscriptions, history, and playlists from a YouTube Takeout ZIP.
order: 3.5
icon: lucide:file-archive
---

Google Takeout exports your Google account data. OpenTubeX can import subscriptions, watch history, search history, and playlists directly from the ZIP; you do not need to sign in to Google inside OpenTubeX.

## Choose your YouTube data

1. Open [Google Takeout](https://takeout.google.com/?hl=en) in your browser and sign in to the account you use for YouTube. The link shows Takeout in English to match the steps below. OpenTubeX can import an export in any language.
2. Choose **Deselect all**, then select **YouTube and YouTube Music**.
3. Open **All YouTube data included**. Deselect everything in that dialog, then select **subscriptions**, **history**, and/or **playlists** for the data you want.
4. Confirm with **OK**.

Selecting only these categories keeps the export smaller. If you use more than one Google account, check which account is selected before exporting.

<img src="/docs-images/takeout/history.webp" alt="Google Takeout content-options dialog with history selected." width="431" height="451" loading="lazy" decoding="async" />

*Select history for watch and search history. You can also select subscriptions and playlists.*

The screenshots show the relevant controls, but are not captures of today's interface. Google may change the layout and labels.

## Choose JSON for history

1. In the **YouTube and YouTube Music** entry, open **Multiple formats**.
2. Change **History** to **JSON** and confirm with **OK**.
3. Select **Next step**.

<img src="/docs-images/takeout/json.webp" alt="Google Takeout format dialog with history set to JSON." width="553" height="319" loading="lazy" decoding="async" />

*Set history to JSON before requesting the export.*

<img src="/docs-images/takeout/youtube.webp" alt="Google Takeout YouTube entry showing JSON format, one data type selected, and the Next step button." width="689" height="409" loading="lazy" decoding="async" />

*After making your choices, the buttons may read JSON format and a count of selected types rather than Multiple formats and All YouTube data included. This example includes history only.*

This step matters for watch and search history. OpenTubeX expects a JSON history export, not Takeout's HTML version. Subscription exports use CSV. Renaming an HTML file to `.json` does not convert it.

## Create and download the export

1. Choose **Send download link via email**, **Export once**, and **.zip**.
2. Select **Create export**.
3. Wait for Google to prepare the archive. Use the download link when it is ready; Google may ask you to sign in again.
4. Download the ZIP. If Google splits the export into several archives, import each ZIP that contains YouTube data.

You do not need to upload the archive to another website. Creating an export does not delete your data from Google. [Google's export help](https://support.google.com/accounts/answer/3024190) covers delivery options and account-specific problems.

## Import the ZIP

1. In OpenTubeX, select the gear beside your profile icon (in the web version, your profile icon, then **All settings**), then **Data & storage → Data**.
2. Choose **Import YouTube Takeout ZIP** and select the downloaded ZIP.
3. OpenTubeX detects subscriptions, watch history, search history, and playlists in the archive. Uncheck anything you do not want to import, then choose **Preview changes** to see how many items are new, already present, or skipped.
4. Choose **Import selected data**.
5. Check the corresponding library pages. Refresh the subscription feed to fetch channel uploads.

<picture>
  <source data-shot-theme="dark" media="(prefers-color-scheme: dark)" srcset="/docs-images/takeout-selection-dark.webp" type="image/webp" />
  <source data-shot-theme="light" media="(prefers-color-scheme: light)" srcset="/docs-images/takeout-selection-light.webp" type="image/webp" />
  <img src="/docs-images/takeout-selection-light.webp" alt="Takeout ZIP import screen with checkboxes for detected subscriptions, history, search history, and playlists, a preview of new and existing items for each, and the Import selected data button." width="1280" height="820" loading="lazy" decoding="async" />
</picture>

<picture>
  <source data-shot-theme="dark" media="(prefers-color-scheme: dark)" srcset="/docs-images/data-dark.webp" type="image/webp" />
  <source data-shot-theme="light" media="(prefers-color-scheme: light)" srcset="/docs-images/data-light.webp" type="image/webp" />
  <img src="/docs-images/data-light.webp" alt="OpenTubeX Data settings showing the YouTube/Google Takeout tile with Import YouTube Takeout ZIP, and a list of data types with their own Import buttons." width="1280" height="820" loading="lazy" decoding="async" />
</picture>

*Choose Import YouTube Takeout ZIP to select the archive directly.*

## Import individual files

1. Extract the downloaded ZIP and open `Takeout/YouTube and YouTube Music/`. Exports in other languages use translated folder and file names, so select the translated equivalents of the paths in step 3.
2. In OpenTubeX, open **Settings → Data & storage → Data**.
3. Under **Individual data**, select **Import** in the **Subscriptions** row for `subscriptions/subscriptions.csv`, in the **History** row for `history/watch-history.json`, or in the **Search history** row for `history/search-history.json`.
4. Check the imported data and refresh the subscription feed.

For Takeout playlist CSVs, select **Import** in the **Playlists** row and select the files in `playlists/` together with `playlists.csv`, which keeps the playlists' original titles and descriptions. You can select several playlist files at once.

## If something is missing

- **Only HTML history files:** create another export with History set to JSON.
- **No supported YouTube data found:** check the account and the selected data categories. The ZIP importer recognizes YouTube data by its contents, so translated folder and file names do not affect it. The archive's `archive_browser.html` is an index, not importable data.
- **Older history is missing:** the export can only contain data Google still retains. Previously deleted activity may not be recoverable.
- **Imported history has missing details or incorrect LIVE labels:** use [Repair History](/docs/troubleshooting/#repair-imported-history) to fetch the available details without changing watched status or progress.
- **A channel is missing after import:** check the import result and your active [profile](/docs/profiles/). A removed channel or incomplete export may need investigation.
- **A playlist video shows only its ID:** Takeout's playlist CSV includes video IDs and timestamps, but no video titles or durations. Select **Repair Playlists** on the **Playlists** page to fetch the missing details without changing the playlist order.

Keep your original archive until you have checked the imported data. See [Importing and backing up data](/docs/importing/) for other supported formats.

## Sources and image credits

Takeout instructions are adapted from FreeTube's [subscription](https://docs.freetubeapp.io/usage/importing-subscriptions/) and [history](https://docs.freetubeapp.io/usage/importing-history/) guides ([MIT license](/docs-sources/freetube-license.txt)), with OpenTubeX-specific import steps. General export behavior is checked against [Google Account Help](https://support.google.com/accounts/answer/3024190).

The three Google Takeout UI screenshots are reproduced unchanged from [positron48's source images](https://github.com/positron48/youtube-history-analyzer/tree/master/images), published with [Positroid's September 2025 walkthrough](https://positroid.tech/en/post/youtube-history-analyzer). Google product visuals belong to Google and are shown for instructional purposes. See [Google's educational-use guidance](https://about.google/brand-resource-center/guidance/). OpenTubeX is not affiliated with Google.
