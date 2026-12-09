---
title: Use your own Yattee server
description: Run yattee-server and connect OpenTubeX to it for search, channels, and playback.
order: 7.5
icon: lucide:server-cog
---

[Yattee Server](https://github.com/yattee/yattee-server) is a self-hosted server that loads YouTube data with YouTube's internal API and yt-dlp. With **Yattee Server** as the preferred API backend, OpenTubeX sends searches, channel and playlist pages, comments, and video requests to your server instead of to YouTube or a public Invidious instance. The server can also relay the video and audio streams.

Thumbnails still load directly from YouTube. [Choose a content provider](/docs/providers/) explains how the backend, fallback, and proxying settings work together.

## Before you start

You need a computer that runs Docker and that your devices can reach.

Use an HTTPS address if you watch on Android, which cannot play videos from a server on `http://`. A domain with a reverse proxy works, as does a private network that provides HTTPS certificates, such as Tailscale. The desktop app can also connect to `http://` addresses, and the iOS app can on your local network.

## Start the server

Create a `docker-compose.yml` file with a username and a long password of your choice:

```yaml
services:
  yattee-server:
    image: yattee/yattee-server:latest
    container_name: yattee-server
    ports:
      - "8085:8085"
    environment:
      ADMIN_USERNAME: alex
      ADMIN_PASSWORD: replace-with-a-long-password
      CORS_ORIGINS: https://localhost,capacitor://localhost
    volumes:
      - data:/app/data
      - downloads:/downloads
    restart: unless-stopped

volumes:
  data:
  downloads:
```

Start it with `docker compose up -d`.

`ADMIN_USERNAME` and `ADMIN_PASSWORD` create an admin account when the server starts. Once an account exists, the server asks for a username and password on every request. You can add accounts for other people in the admin panel.

`CORS_ORIGINS` lets the Android and iOS apps load video streams from the server. The desktop app does not need it. To use the server from the [web demo](/demo/), add `https://opentubex.org` to the list.

To check that the server runs, open `http://localhost:8085/admin` in a browser on the server computer and sign in. From other devices, use the HTTPS address from the next section, so that the password is not sent unencrypted. The [yattee-server configuration reference](https://github.com/yattee/yattee-server/blob/main/docs/configuration.md) lists the other options.

## Add HTTPS

Put a reverse proxy in front of the server that handles HTTPS and forwards requests to port 8085. The proxy must pass on the original `Host` header and set `X-Forwarded-Proto`, because the server builds the stream URLs it returns from them.

[Caddy](https://caddyserver.com/) does both by default and obtains a certificate for the domain. A `Caddyfile` for it:

```caddyfile
yattee.example.com {
	reverse_proxy localhost:8085
}
```

With nginx, add these lines to the `location` block of an HTTPS server:

```nginx
proxy_pass http://127.0.0.1:8085;
proxy_set_header Host $host;
proxy_set_header X-Forwarded-Proto $scheme;
```

If the reverse proxy runs on the same computer, change the port mapping to `"127.0.0.1:8085:8085"` so that other devices can only reach the server through HTTPS.

## Connect OpenTubeX

1. Open **Settings → Advanced → Providers**.
2. Under **Video and metadata providers**, set **Preferred API backend** to **Yattee Server**.
3. Enter the **Yattee server URL**, such as `https://yattee.example.com`, and the **Username** and **Password** of an account on the server.
4. Choose **Test connection**. OpenTubeX reports **Connected to Yattee Server** and the server's version.
5. Search for a video and play it.

<picture>
  <source data-shot-theme="dark" media="(prefers-color-scheme: dark)" srcset="/docs-images/yattee-server-dark.webp" type="image/webp" />
  <source data-shot-theme="light" media="(prefers-color-scheme: light)" srcset="/docs-images/yattee-server-light.webp" type="image/webp" />
  <img src="/docs-images/yattee-server-light.webp" alt="Yattee server settings with the server URL, username and password fields, and a successful connection test." width="752" height="318" loading="lazy" decoding="async" />
</picture>

*The server address shown is an example.*

The **Preferred API backend** choice, server URL, username, password, and proxy setting stay on the device. OpenTubeX does not export or sync them, so set them up again on each device.

If the connection test fails, it names the problem, such as a wrong password or, on Android and iOS, a missing `CORS_ORIGINS` entry. Correct it and test again.

## Proxy videos through the server

**Proxy videos through the Yattee server** is on by default. The server then relays the video and audio streams, and the player does not connect to YouTube.

Turn it off only if the server uses the same internet connection as your device. YouTube serves a stream only to the IP address that requested it, so playback fails when the server is elsewhere.

## Limitations

Yattee servers do not provide community posts, hashtag pages, Trending, or live chat. Comments and channel tabs cannot be sorted, and search feature filters such as HD or subtitles are hidden. Channel pages only have the Videos, Shorts, Live, Playlists, and About tabs, and searching a channel shows only the first page of results. With **Fallback to non-preferred backend on failure** turned on, OpenTubeX loads posts, hashtag pages, Trending, and live chat with the local API, which connects to YouTube directly. With fallback turned off, Trending disappears from the navigation, and the other pages show a message instead. The web app has no fallback setting unless the [Local API extension](/docs/self-hosting/#use-the-local-api) is installed.

yattee-server 1.0.10 and earlier do not relay live streams. With those versions, live streams only play with proxying turned off, and only if the server uses the same internet connection as your device.
