---
title: Choose a content provider
description: Understand metadata providers, stream extraction, fallback, and video proxying.
order: 7
icon: lucide:server
---

A content provider retrieves video and channel information. It is separate from your local subscription library and from the player that plays the media.

## Local API and Invidious

**Local API** retrieves information directly from YouTube using the extractor included with OpenTubeX. YouTube receives those requests. If a YouTube change breaks extraction, an app update may be needed.

**Invidious API** retrieves information through the Invidious server you select. That server contacts YouTube on your behalf and can observe your requests. Its availability depends on the operator and whether YouTube is blocking it.

Neither option requires you to transfer your local subscriptions to a YouTube account. Choosing Invidious alone does not guarantee that every connection avoids YouTube: video proxying, fallback, and other enabled features also matter.

## Change the provider

1. Open **Settings → Advanced → Providers**.
2. Find **Preferred API backend** under **Video and metadata providers**.
3. Choose **Local API**, **Invidious API**, or **Yattee Server**.
4. If choosing Invidious, review **Invidious instance** and select the server you intend to use. If choosing Yattee Server, enter your server's details as described in [Use your own Yattee server](/docs/yattee-server/).
5. Retry the same search or video to check the change.

In the web demo, **Local API** is only offered when the [OpenTubeX Local API extension](/docs/self-hosting/#use-the-local-api) is installed. Without it, OpenTubeX uses Invidious or Yattee Server, and fallback and **Trending** are unavailable.

<picture>
  <source data-shot-theme="dark" media="(prefers-color-scheme: dark)" srcset="/docs-images/providers-dark.webp" type="image/webp" />
  <source data-shot-theme="light" media="(prefers-color-scheme: light)" srcset="/docs-images/providers-light.webp" type="image/webp" />
  <img src="/docs-images/providers-light.webp" alt="Advanced settings showing Preferred API backend, fallback, stream extraction, and backup media server controls." width="1232" height="820" loading="lazy" decoding="async" />
</picture>

*Preferred API backend and fallback are in the Video and metadata providers section of Advanced settings.*

Use settings search if the controls are not immediately visible. Choose an instance you trust rather than pasting an unknown server address solely because it appears in an error workaround.

## Choose a stream extraction method

In **Settings → Advanced → Providers → Video and metadata providers**, find **Stream extraction method**. This chooses how the app obtains playable streams; **Preferred API backend** controls the provider used for video and channel information. A page loading successfully does not necessarily mean its media streams can be extracted.

<div class="stream-extraction-methods">

| Method | When to use it |
| --- | --- |
| Built-in | Use the app's included stream extraction. This is the default and works for most videos, live streams, and premieres. |
| yt-dlp | Use yt-dlp when built-in extraction fails, or to rewind the few live streams and premieres that built-in playback keeps at the live edge. It must be available, and videos may take longer to start. |

</div>

<picture>
  <source data-shot-theme="dark" media="(prefers-color-scheme: dark)" srcset="/docs-images/stream-extraction-dark.webp" type="image/webp" />
  <source data-shot-theme="light" media="(prefers-color-scheme: light)" srcset="/docs-images/stream-extraction-light.webp" type="image/webp" />
  <img src="/docs-images/stream-extraction-light.webp" alt="Stream extraction method menu offering Built-in and yt-dlp below the separate Preferred API backend control." width="728" height="361" loading="lazy" decoding="async" />
</picture>

*Stream extraction method selects how to obtain playable streams; Preferred API backend is a separate choice.*

With built-in extraction, **Built-in streams** chooses which YouTube streams to use: **Automatic** starts most videos faster and supports automatic quality, while **SABR only** always uses YouTube's web client, which starts slower and has no automatic quality.

The stream extraction method is not available in [OpenTubeX Lite](/docs/installing/#opentubex-lite) or the web demo, which have no yt-dlp.

On desktop and Android, configure or update yt-dlp under **Settings → Advanced → External software**. On Android, that section offers **Update yt-dlp** and yt-dlp cookies; desktop executable paths only apply on desktop.

**Automatically switch stream extraction methods** is on by default. If one method fails, OpenTubeX tries the other. To pick a method for a single video, select the **Change Media Formats** button below the video. If search and channel pages work but playback still fails, note which method you tried, try the other one, and retry the same public video. Record which method worked when reporting the problem. The method does not download a permanent offline copy; use [Downloads](/docs/downloads/) for that.

## Understand fallback

**Fallback to non-preferred backend on failure** allows the app to try another backend when the preferred backend fails. It is off by default. Fallback can improve availability, but it can also send requests to a service you were trying to avoid. When an Invidious or Yattee request falls back to YouTube directly, OpenTubeX warns that your IP address is exposed to YouTube.

Search settings for **fallback**, review the setting, and leave it off if you need to control which provider receives requests. **Trending** needs the Local API; with Invidious or Yattee Server, it only works when fallback is on. Record your original settings before troubleshooting so you can restore them afterward.

## Proxy video through Invidious

Search settings for **Proxy videos through Invidious** to review video proxying. It is only available while an Invidious instance is in use. When supported by the selected playback path, this sends video requests through the instance rather than directly to YouTube. Proxying can affect speed and availability.

Do not assume this switch controls external players or every playback engine. OpenTubeX's [privacy policy](/privacy/#services-the-app-contacts) describes exposure for local extraction, Invidious, and yt-dlp separately.

## When a provider stops working

Try another public video, check for an app update, and check whether the selected instance is reachable. With the Local API, if videos often buffer, try **Always use backup media server**, which streams from YouTube's backup server instead of the assigned one. If you change providers as a test, note whether search, channel pages, or playback improved; that distinction helps a [bug report](/docs/troubleshooting/#report-a-bug).
