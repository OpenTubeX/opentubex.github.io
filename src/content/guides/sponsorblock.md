---
title: SponsorBlock and other add-ons
description: Choose which segments to skip and configure optional metadata services.
order: 5.5
icon: lucide:skip-forward
---

SponsorBlock uses community-contributed segment timings to identify sponsors and other sections inside videos. Coverage depends on contributions: an unmarked segment cannot be skipped automatically.

## Enable SponsorBlock

1. Open **Settings → Add-ons**.
2. Find **SponsorBlock** and turn on **Enable SponsorBlock**.
3. Select **Segment categories** and review each category's skip option rather than assuming they all behave the same.
4. Open a video with known segments and check the seek bar.

<picture>
  <source data-shot-theme="dark" media="(prefers-color-scheme: dark)" srcset="/docs-images/sponsorblock-dark.webp" type="image/webp" />
  <source data-shot-theme="light" media="(prefers-color-scheme: light)" srcset="/docs-images/sponsorblock-light.webp" type="image/webp" />
  <img src="/docs-images/sponsorblock-light.webp" alt="SponsorBlock Segment categories page with separate Skip option menus for Sponsor, Unpaid/Self Promotion, and other categories." width="1232" height="820" loading="lazy" decoding="async" />
</picture>

*Enable SponsorBlock, then choose each category’s Skip option. Categories can use different behaviors.*

## Choose a skip behavior

| Option | What it does |
| --- | --- |
| Auto skip | Skips segments in that category automatically. |
| Prompt to skip | Offers a choice when a segment is reached. |
| Show in seek bar | Marks the segment without automatically skipping it. |
| Do nothing | Ignores the category: no skipping and no seek bar marks. |

Choose different behaviors for categories such as sponsorships and intros. **Show notice after a segment is skipped** controls the notification; it does not enable or disable skipping itself.

To never skip segments for a channel, select **Whitelist channel** in a video's SponsorBlock panel, or add the channel's ID (starting with `UC`) under **Excluded channels**. Both edit the same list. The ID must match exactly.

## Review a video's segments

To see the segments found for the current video, select **Open SponsorBlock info**, the SponsorBlock button below the video or in the player. From this panel you can:

- Skip or mute a segment on demand.
- **Upvote** or **Downvote** a segment when **Enable SponsorBlock submission** is on.
- Turn **Automatically skip segments** off for the current video only.
- **Whitelist channel** to stop auto-skipping for that channel's videos. This adds the channel to **Excluded channels**.

## If the wrong part is skipped

1. Check which category is responsible.
2. For a one-off, open the player's SponsorBlock panel and turn off automatic skipping for that video. If the segment's timing or category is wrong and you have turned on submission, **Downvote** it there; votes affect the shared SponsorBlock data. Otherwise, change the category to **Prompt to skip** or **Show in seek bar** while investigating.
3. Retry the affected section. If needed, temporarily disable SponsorBlock to compare playback.

Segment timing comes from contributors and can be inaccurate. When reporting an OpenTubeX problem, include the public video URL, segment time, category, and chosen behavior.

## Contributions and identity

**Enable SponsorBlock submission** is separate from enabling playback skipping. Review it under **Advanced options** if you want to contribute. Turning it on lets you mark segments in the player and submit them, and vote on segments. It also shows **Private user ID (optional)**, where you can paste the private ID from the SponsorBlock browser extension. Keep that ID private; it is not something to include in a bug report. Leaving it empty lets the app use its generated ID.

## Other add-ons

In **Settings → Add-ons**, review **Use DeArrow video titles**, **Use DeArrow for thumbnails**, and **Enable Return YouTube Dislike** if you want alternative titles, thumbnails, or dislike information. These are optional services and their results may differ from YouTube's own display.

Two more add-ons are there as well:

- **AiSList:** **Hide channels that post low-effort AI videos** hides AI slop channels on a community-maintained blocklist from search, trending, and recommendations, and labels videos from channels on its warnlist. It only applies to results loaded with the Local API.
- **Voice-over translation**, on desktop and Android, plays a machine-translated voice-over through the unofficial Yandex service when you request it. It is off by default.

Enabling an add-on makes requests to its service. The [privacy policy](/privacy/#services-the-app-contacts) describes what each service can observe. An add-on outage does not necessarily mean the video provider itself is unavailable.
