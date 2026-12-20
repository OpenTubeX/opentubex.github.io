---
title: Host the web app yourself
description: Run the OpenTubeX web app with or without its own Invidious server, and open it in any browser.
order: 7.6
icon: lucide:container
---

The OpenTubeX web app is the same app as the [web demo](/demo/), and you can run it on your own server with Podman or Docker. The setup includes an [Invidious](https://invidious.io/) server, so searches, channel pages, and thumbnails load through your server instead of from YouTube or a public Invidious instance. Videos also load through it while [**Proxy videos through Invidious**](/docs/providers/#proxy-video-through-invidious) is on. With that setting off, the browser loads videos directly from YouTube.

Your library stays in each browser, as in the web demo. The server does not store subscriptions, history, or playlists. To share them between browsers and devices, [sync them](/docs/sync/).

## Before you start

You need a computer that runs [Podman](https://podman.io/) or Docker. On Linux, use Podman. It runs the server without root access, while anyone who can run Docker commands can gain root access to the computer. `podman compose` also needs [podman-compose](https://github.com/containers/podman-compose) or Docker Compose installed. If Docker Compose is installed, `podman compose` runs it, and Docker Compose connects to Podman through a socket. On Linux, turn the socket on with `systemctl --user enable --now podman.socket`.

This guide uses `podman compose`. With Docker, type `docker compose` instead in every command.

Browsers only store the library on HTTPS addresses and on `localhost`. On a plain `http://` address, OpenTubeX can't open the library and doesn't work. To use it from other devices, give the server an HTTPS address as described in [Open it from other devices](#open-it-from-other-devices).

## Start the server

1. Create a folder for the server and download the Compose file into it:

   ```sh
   mkdir opentubex && cd opentubex
   curl -O https://raw.githubusercontent.com/OpenTubeX/OpenTubeX/development/docker/compose.yaml
   ```

2. Create a `.env` file next to it with two different random keys. Invidious uses them to sign its data and to talk to the part of the server that loads videos:

   ```sh
   echo "INVIDIOUS_HMAC_KEY=$(openssl rand -hex 8)" >> .env
   echo "INVIDIOUS_COMPANION_KEY=$(openssl rand -hex 8)" >> .env
   ```

3. Start it:

   ```sh
   podman compose up -d
   ```

4. Open `http://localhost:8080` in a browser on the same computer.

The server needs about a minute after the first start before videos play. Until then, pages load but videos show an error.

On Linux, Podman can stop the server when you log out, and it doesn't start the server again after a reboot. To keep it running and start it when the computer boots, run:

```sh
systemctl --user enable podman-restart.service
loginctl enable-linger
```

To use a different port, add `OPENTUBEX_PORT=8081` to `.env` and run `podman compose up -d` again. Browsers keep a separate library for each address, including its port, so [back up your library](/docs/importing/#find-the-import-and-export-controls) or [sync it](/docs/sync/) before you switch to another port or address.

## Open it from other devices

By default, the server only accepts connections from the computer it runs on. To reach it from other devices, turn on its HTTPS port or put an HTTPS service in front of its port. The HTTPS service examples use port 8080. If you changed `OPENTUBEX_PORT`, use that port instead:

- **The built-in HTTPS port** needs no other service. In the Compose file, remove the `#` in front of the `"${OPENTUBEX_HTTPS_PORT:-8443}:443"` line, run `podman compose up -d` again, and open `https://<server address>:8443` on any device in your network. The server uses a self-signed certificate, so browsers show a warning that you accept once. To use a different port, add `OPENTUBEX_HTTPS_PORT` to `.env`.
- **[Tailscale](https://tailscale.com/)** keeps the server private to your own devices. Run `tailscale serve --bg 8080` on the server, then open the `https://….ts.net` address it prints on any device in your tailnet.
- **[Cloudflare Tunnel](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/)** gives the server a public address without opening ports. Point a tunnel at `http://localhost:8080`, and protect the address with [Cloudflare Access](https://developers.cloudflare.com/cloudflare-one/access-controls/policies/) so that only you can use it.
- **A reverse proxy** such as [Caddy](https://caddyserver.com/) works with your own domain. Caddy obtains a certificate on its own:

  ```caddyfile
  opentubex.example.com {
  	reverse_proxy localhost:8080
  }
  ```

Anyone who can reach the address can use your server. With a public address, limit access with Cloudflare Access, your reverse proxy's authentication, or a firewall, so that strangers can't use your server's connection to YouTube.

## Update

Download the latest images and restart:

```sh
podman compose pull
podman compose up -d
```

The `latest` image follows stable releases. To try nightly builds, change `ghcr.io/opentubex/opentubex-web:latest` in `compose.yaml` to `ghcr.io/opentubex/opentubex-web:nightly`.

## Use the Local API

Browsers don't let web pages read YouTube's responses, so the web app has no Local API on its own. The [OpenTubeX Local API extension](https://github.com/OpenTubeX/OpenTubeX/tree/development/browser-extension) lets it request YouTube directly from your browser, as the desktop and mobile apps do. Each browser that opens the web app needs the extension:

1. [Download the extension](https://github.com/OpenTubeX/OpenTubeX/releases/latest/download/opentubex-local-api-extension.zip) and install it as its [README](https://github.com/OpenTubeX/OpenTubeX/tree/development/browser-extension#install) describes. It isn't in the browser add-on stores yet.
2. Open the extension's options and add the address you open OpenTubeX at: `http://localhost` on the server computer, or its `https://` address.
3. Reload OpenTubeX.
4. If you picked Invidious or a Yattee server as **Preferred API backend** earlier, OpenTubeX keeps using it. Change it to **Local API** in the **Video and metadata providers** settings.

OpenTubeX then uses the Local API, and falls back to your Invidious server when **Fallback to non-preferred backend on failure** is on. YouTube receives these requests from your browser's IP address, not your server's.

## Run it without Invidious

With the extension in every browser you use, the server doesn't need Invidious. Download the smaller Compose file instead of `compose.yaml`, and start it:

```sh
mkdir opentubex && cd opentubex
curl -O https://raw.githubusercontent.com/OpenTubeX/OpenTubeX/development/docker/compose.without-invidious.yaml
podman compose -f compose.without-invidious.yaml up -d
```

It needs no `.env` keys. Browsers without the extension use public Invidious instances instead, as in the web demo. Add `-f compose.without-invidious.yaml` to the other `podman compose` commands in this guide too, such as when you change the port or [update](#update).

## Open YouTube links in the web app

A redirect extension such as [Redirector](https://github.com/einaregilsson/Redirector) can open YouTube links in the web app, both on `opentubex.org/app/` and on your own server. The web app's addresses differ from YouTube's, so each kind of link needs its own rule. Add these rules with the pattern type **Regular Expression**. On your own server, replace `https://opentubex.org/app/` with its address, such as `https://opentubex.example.com/`.

- **Videos**
  - Pattern: `^https?://(?:www\.|m\.|music\.)?youtube\.com/watch\?(?:.*&)?v=([\w-]{11}).*`
  - Redirect to: `https://opentubex.org/app/#/watch/$1`
- **Shorts, live streams, embedded videos, and `youtu.be` links**
  - Pattern: `^https?://(?:(?:www\.|m\.)?youtube\.com/(?:shorts|live|embed)|youtu\.be)/([\w-]{11}).*`
  - Redirect to: `https://opentubex.org/app/#/watch/$1`
- **Playlists**
  - Pattern: `^https?://(?:www\.|m\.|music\.)?youtube\.com/playlist\?(?:.*&)?list=([^&#]+).*`
  - Redirect to: `https://opentubex.org/app/#/playlist/$1`
- **Channels by ID**
  - Pattern: `^https?://(?:www\.|m\.|music\.)?youtube\.com/channel/([^/?#]+).*`
  - Redirect to: `https://opentubex.org/app/#/channel/$1`
- **Channels by handle or name**
  - Pattern: `^https?://(?:www\.|m\.|music\.)?youtube\.com/(@[^/?#]+|c/[^/?#]+|user/[^/?#]+).*`
  - Redirect to: `https://opentubex.org/app/#/channel/resolve?url=https://www.youtube.com/$1`

Videos open at the start, even when the link has a start time.

## Limitations

Without the extension, the web app has no Local API, as in the web demo. It can't fall back to YouTube when Invidious fails, and features that need the Local API are missing. [Choose a content provider](/docs/providers/) explains what each provider supports.

YouTube sometimes blocks Invidious servers that make many requests. If videos stop playing for everyone, restarting the server with `podman compose restart` can help. The [Invidious documentation](https://docs.invidious.io/youtube-errors-explained/) explains common YouTube errors.
