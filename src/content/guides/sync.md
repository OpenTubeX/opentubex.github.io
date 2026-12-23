---
title: Sync between devices
description: Connect a sync server, pair another device, and choose what to synchronize.
order: 3.75
icon: lucide:refresh-cw
---

Sync shares selected library data between your OpenTubeX installations. [Export your library](/docs/importing/#back-up-your-library) before connecting devices or changing your setup. Sync can propagate changes and deletions; keep a separate backup.

See the [device sync comparison](/compare/).

## Choose a server

With servers that support enhanced privacy, such as the OpenTubeX server, sync is end-to-end encrypted. The app encrypts synced data on your device before uploading it, and only your devices hold the key. The server still receives account and connection metadata. Servers without enhanced privacy, such as LibreTube sync servers, show a warning and store synced data that their operator can read.

OpenTubeX uses its public sync server by default. You can also [self-host the sync server](https://github.com/OpenTubeX/sync-server).

Read the **Privacy policy for this server** link when available. The OpenTubeX [privacy policy](/privacy/#optional-features) explains what a sync operator can observe.

## Connect your first device

1. Open **Settings → Accounts & sync → Sync** (**Settings → Sync** in the web app) and turn on **Enable sync**.
2. Enter or select the **Sync server URL** and wait for the server check.
3. Choose the **Register** tab to create an account if the server allows registration, or the **Log in** tab for an existing account.
4. Enter your **Username** and account **Password**.
   - To register, choose **Register**. OpenTubeX shows a 12-word recovery phrase, which is your privacy passphrase. Write it down, then enter the words it asks for to confirm. Choose **Use custom passphrase instead** to pick your own.
   - To log in, also enter your recovery phrase or custom passphrase in **Privacy passphrase**, then choose **Log in**. The field is missing on servers without enhanced privacy, where the password is enough.
   - If the server offers single sign-on, you can choose **Log in with …** or **Register with …** instead of entering a username and password, and finish in your browser. Logging in this way still needs your recovery phrase or custom passphrase on servers with enhanced privacy.
5. Check the connection and privacy status, then review the categories described below. Use **Sync now** and wait for synchronization to finish before pairing another device.

<picture>
  <source data-shot-theme="dark" media="(prefers-color-scheme: dark)" srcset="/docs-images/sync-setup-dark.webp" type="image/webp" />
  <source data-shot-theme="light" media="(prefers-color-scheme: light)" srcset="/docs-images/sync-setup-light.webp" type="image/webp" />
  <img src="/docs-images/sync-setup-light.webp" alt="Sync settings with Enable sync, the Log in and Register tabs, Sync server URL, Username, and Password." width="1280" height="820" loading="lazy" decoding="async" />
</picture>

*Connect in Settings → Accounts & sync → Sync. The server address shown is an example, not a public sync service.*

Keep the recovery phrase or privacy passphrase somewhere private that you can recover independently of the app. Your account password authenticates you to the server; the privacy passphrase unlocks encrypted data. Changing the account password does not recover a lost privacy passphrase. If you lose the passphrase and no connected device retains the privacy key, the encrypted data cannot be recovered from the server.

## Choose what to sync

In **Settings → Accounts & sync → Sync**, review **Subscriptions**, **Playlists**, **History**, **Watch stats**, **Upcoming reminders**, **Notifications**, **Profiles**, **Open tabs and session**, and **Settings**. **Watch stats** syncs separately from **History**, and **Notifications** syncs which notifications you read, removed, or cleared. Settings sync does not transfer every device-specific preference or credential. To keep one setting different on this device, select the link icon next to it, labeled **Stop syncing this setting**. Select it again to resume syncing that setting.

Each device keeps its own open tab set by default, including devices of the same type. Enabling **Use one shared tab set across devices** makes the current device's tabs the shared set. Other devices replace their open tabs with that set when they sync; tabs from different devices are not combined.

<picture>
  <source data-shot-theme="dark" media="(prefers-color-scheme: dark)" srcset="/docs-images/sync-categories-dark.webp" type="image/webp" />
  <source data-shot-theme="light" media="(prefers-color-scheme: light)" srcset="/docs-images/sync-categories-light.webp" type="image/webp" />
  <img src="/docs-images/sync-categories-light.webp" alt="Sync settings for an example account with enhanced privacy enabled and separate library, Watch stats, and shared-tab controls." width="792" height="470" loading="lazy" decoding="async" />
</picture>

*Choose categories separately. This example account keeps automatic sync and shared tabs off.*

**Sync automatically** is on by default. Use **Sync now** to sync right away. If the app stops synchronization to prevent data loss, review the proposed deletions before allowing it to continue.

## Pair another device

Secure pairing transfers the encryption key from a device already connected to your sync account. It needs a sync server whose address starts with `https://` and that supports secure pairing. An `http://` address doesn't encrypt the connection to the server, so prefer a server with `https://`. On servers without secure pairing, sign in with your account password or **Log in with …** instead, plus your privacy passphrase if the server supports enhanced privacy.

1. On the new device, open **Settings → Accounts & sync → Sync**, enable sync, and select the same **Sync server URL** as the connected device.
2. Choose **Pair with an existing device**, enter a recognizable **Device name**, and choose **Create pairing code**.
3. On the already connected device, choose **Pair another device** and scan the new device's QR code. Alternatively, choose **Use text code instead** on the new device and **Enter code manually** on the connected device, then paste the code and choose **Check code**.
4. On the connected device, check the request and choose **Approve pairing**. Compare the verification codes on both devices. On the new device, choose **Codes match** only if they match.
5. Wait for pairing and sync to finish, then review the new device's sync categories and library.

<picture>
  <source data-shot-theme="dark" media="(prefers-color-scheme: dark)" srcset="/docs-images/sync-pair-device-dark.webp" type="image/webp" />
  <source data-shot-theme="light" media="(prefers-color-scheme: light)" srcset="/docs-images/sync-pair-device-light.webp" type="image/webp" />
  <img src="/docs-images/sync-pair-device-light.webp" alt="Pair with an existing device dialog with Living room laptop entered as the device name and a Create pairing code button." width="800" height="361" loading="lazy" decoding="async" />
</picture>

*Start on the new device: give it a recognizable name, then create its pairing code.*

If the connected device cannot scan a code, for example because it has no camera, start from the connected device instead. Choose **Pair another device**, then **Show pairing code**. On the new device, choose **Pair with an existing device** and **Use code from connected device**, and scan or paste that code. Then approve the request on the connected device as in step 4; pairing finishes on its own.

Pairing transfers account access and the privacy key without typing your account password or privacy passphrase on the new device. Show the pairing code only to your trusted device. It expires after two minutes; create a new code if it expires, and clear text codes from clipboard history afterward.

You can also sign in on the second device with the same server and account, plus your privacy passphrase if the server supports enhanced privacy. If pairing reports that it cannot verify the key, sync the existing device first and retry.

## Use sync across devices

- **Account activity** in **Settings → Accounts & sync → Sync** lists recent changes from your devices, such as a changed setting or a video added to a playlist.
- To continue a video elsewhere, choose **Open on another device** in its menu. Offline devices receive it when they reconnect, for up to 24 hours.
- With **Open tabs and session** on, **Tabs from other devices** in the Tab Organizer, or in the tab switcher on phones, lists the open tabs of your other devices. Choose **Open all tabs** to open a device's tabs here.

## Manage devices and your password

**Settings → Accounts & sync → Sync → Devices** lists every device with access to your account, with when it was last active. Use **Rename device** to change a name, or **Revoke access** to sign a lost or retired device out. Revoking a device also deletes its synced tab sets.

**Change password** changes your account password and signs out every other device; the current device stays connected. Sign the other devices in again or [pair them](#pair-another-device). This does not change your privacy passphrase.

A device that was signed out this way, or by **Revoke access**, keeps its privacy key, so signing it in to the same account again needs only the account password, or for single sign-on accounts, signing in with the provider. If you revoke a lost device, also change your account password, or your password at the provider, so the device cannot sign back in.

## Disconnect or remove the account

Use **Disconnect** to disconnect this installation. **Delete sync account** permanently removes the server account and its stored data, while leaving the current device's local OpenTubeX data in place. It asks for your account password, or for single sign-on accounts, opens your browser to confirm. Read the confirmation and keep your exports before deleting the account.
