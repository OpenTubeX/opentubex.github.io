---
title: Extra Features
description: Extra features available in OpenTubeX.
---

## Playback

<!--
icon: circle-play
summary: Control how videos, audio and captions play.
-->

### Per-channel playback settings

<!-- summary: Remember speed, quality, captions and volume for each channel. -->

Manage and automatically apply playback speed, video quality, subtitles, and
volume for individual channels, including channels on Twitch, SoundCloud,
PeerTube, Rumble and Odysee. Playback speeds can be saved automatically when
you change them through the player options, or you can leave automatic saving
off and use the dedicated button below the player to save the current speed for
that channel manually. One switch in the Channel settings tab of
Subscription settings turns all channel playback settings off without deleting
them, and the same tab imports speeds saved by the Youtube Speed By Channel
userscript.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/channel-playback-speed-button-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/channel-playback-speed-button-light.webp">
  <img width="700" height="293" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Save channel setting menu under a video, with options to save the channel's playback speed, video quality, subtitles state and volume" src="/features/images/channel-playback-speed-button-dark.webp">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/channel-playback-settings-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/channel-playback-settings-light.webp">
  <img width="579" height="420" style="max-width: min(100%, 579px); height: auto;" loading="lazy" decoding="async" alt="Playback per channel settings with channel playback settings and automatic saving of speed and volume turned on" src="/features/images/channel-playback-settings-dark.webp">
</picture>

### Music player and Music Mode

<!-- summary: Play music with its artwork and a visualizer, always from the start at 1×. -->

YouTube Music audio tracks and audio-only formats use a dedicated artwork
player with an optional animated audio visualizer.

Enable the Music Mode control in Player settings, then turn it on from the
player menu. New videos in that tab start from the beginning at 1×, regardless
of saved progress or your usual speed. A headphone badge marks the active mode.
The mode resets when you restart the app. Video cards mark music videos with a
music note, and music videos opened from lists, the queue or autoplay start at
normal speed.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/music-player-visualizer-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/music-player-visualizer-light.webp">
  <img width="700" height="394" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Music player with the track's artwork, title and artist over an audio visualizer" src="/features/images/music-player-visualizer-dark.webp">
</picture>

### Audio-only listening

<!-- summary: Hide the picture, or play only audio in the background to save data and battery. -->

Turn on **Hide Video** under Player controls in Player settings to black out
the picture from the player menu while the video keeps playing. On phones and
tablets, **Switch to audio formats in the background** plays audio only while
the app is in the background or the screen is off, which saves data and
battery; Picture-in-Picture keeps the video. Playlists can be set to always
play audio only.

### Play media from other sites

<!-- summary: Paste a link from another site to play it in the app with yt-dlp. -->

Paste a compatible video or audio link from another site to play it in a Watch
tab through yt-dlp. These videos get the same side panels as YouTube videos,
including chapters, transcripts and live chat, and keep playing in the mini
player when you leave them. They appear in your watch history and under
Continue Watching on Home, and their watch progress syncs between your devices.
Twitch live streams can be rewound to the start of the broadcast when the
channel keeps its videos. Watching media from other sites counts toward your
watch statistics.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/external-media-side-panels-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/external-media-side-panels-light.webp">
  <img width="676" height="420" style="max-width: min(100%, 676px); height: auto;" loading="lazy" decoding="async" alt="Watch page playing media from another site with chapters, transcript and chat replay panels beside the player" src="/features/images/external-media-side-panels-dark.webp">
</picture>

### Preload upcoming videos and playlists

<!-- summary: Prepare upcoming videos ahead of time so they start faster. -->

Preload upcoming yt-dlp videos from the watch queue, playlist or
recommendations, or prepare an entire playlist before watching. Choose how
many upcoming videos to prepare, or none to turn preloading off.
Preloading prepares stream URLs to reduce playback delays; use Downloads to
save videos for offline playback.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/preload-playlist-menu-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/preload-playlist-menu-light.webp">
  <img width="700" height="415" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Playlist page with its More menu preloading all videos and the preload progress notification" src="/features/images/preload-playlist-menu-dark.webp">
</picture>

### Chapters

<!-- summary: Follow chapters on the seek bar and in a resizable list, and loop one. -->

Hover over the seek bar to see chapter tooltips, and follow along in a
chapters list in the sidebar. Drag its handle to resize the panel. The list
stays where you scroll it, and **Sync to video time** brings it back to the
current chapter. Each chapter has a loop button that repeats it until you
press it again. YouTube's auto-generated chapters are shown with a note.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/chapters-panel-loop-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/chapters-panel-loop-light.webp">
  <img width="412" height="289" style="max-width: min(100%, 412px); height: auto;" loading="lazy" decoding="async" alt="Chapters side panel with the loop button turned on for one chapter" src="/features/images/chapters-panel-loop-dark.webp">
</picture>

### Most-replayed moments

<!-- summary: See YouTube's popularity graph and peak previews on the seek bar. -->

Hover over the seekbar to see YouTube's popularity graph when available.
Peak previews identify the most-replayed moments alongside chapter and
SponsorBlock labels. Hide the graph in Focus settings if you prefer a simpler
timeline.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/most-replayed-graph-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/most-replayed-graph-light.webp">
  <img width="700" height="123" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Most-replayed graph above the seek bar on hover, with a Most replayed tooltip" src="/features/images/most-replayed-graph-dark.webp">
</picture>

### Seek bar filmstrip and precise seeking

<!-- summary: See a strip of frames while you drag, and seek precisely in long videos. -->

Drag the seek bar to see a strip of frames around where you'll land. On long
videos, pull up past the middle of the strip to seek precisely: the marker
stays in place while the frames scroll at a finer scale. A hint fills as you
pull up, dragging back down returns to normal seeking, and <kbd>Esc</kbd>
cancels the drag. Fullscreen swipe-to-seek shows the same preview. Turn off
**Seek bar filmstrip** in Player settings to see a single thumbnail
instead.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/seek-filmstrip-precise-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/seek-filmstrip-precise-light.webp">
  <img width="700" height="166" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Seek bar drag pulled up onto a strip of frames, with the Precise seeking hint at the marker" src="/features/images/seek-filmstrip-precise-dark.webp">
</picture>

### Transcript panel

<!-- summary: Read along with a video's transcript in a side panel. -->

Follow a video's transcript in a dedicated panel.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/transcript-panel-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/transcript-panel-light.webp">
  <img width="333" height="420" style="max-width: min(100%, 333px); height: auto;" loading="lazy" decoding="async" alt="Transcript panel with timestamped lines and the current line highlighted" src="/features/images/transcript-panel-dark.webp">
</picture>

### Caption style and timing

<!-- summary: Style captions, and shift them when they show up too early or late. -->

Style captions from the Style page in the player's captions menu: font,
colors, opacity, size, edge style and position. Font size and background
opacity have sliders, and the caption settings show color swatches and
preview each option on a sample caption. Captions grow and shrink with the
player, so they cover the same share of the video in a window, in fullscreen
and in the mini player.

If captions appear too early or late, open **Adjust timing** in the Captions
menu to shift them by a chosen number of seconds. Changes apply immediately to
the current video; opening another video resets the offset.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/caption-style-menu-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/caption-style-menu-light.webp">
  <img width="700" height="394" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Caption Style page in the player menu next to large yellow captions" src="/features/images/caption-style-menu-dark.webp">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/user-attachments/assets/b0c31f98-4ddd-4d3f-beab-76eec5e9765c">
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/user-attachments/assets/182741c5-00d3-4da4-8744-5ebc5cbde1dd">
  <img width="389" height="269" style="max-width: min(100%, 389px); height: auto;" loading="lazy" decoding="async" alt="Per-video caption timing controls with Earlier, Later, and Reset" src="https://github.com/user-attachments/assets/b0c31f98-4ddd-4d3f-beab-76eec5e9765c">
</picture>

### Caption translation and secondary captions

<!-- summary: Translate captions, show two tracks at once, or load your own file. -->

Choose a preferred caption language, and translate captions into any language
offered by YouTube or on your device. Show a second caption track alongside the
main captions, for example to read a translation and the original language
together. The
auto-translation you pick in the player is kept for later videos. You can also
load a local SRT or WebVTT file for the current video from the captions menu.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/caption-secondary-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/caption-secondary-light.webp">
  <img width="700" height="394" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Korean secondary captions at the top of the player and English captions at the bottom" src="/features/images/caption-secondary-dark.webp">
</picture>

<img width="401" height="144" style="max-width: min(100%, 401px); height: auto;" loading="lazy" decoding="async" src="https://github.com/user-attachments/assets/b16b0a5a-342a-4f38-9027-514b03ee7e6f" alt="Captions menu with a loaded local subtitle file and the Load subtitle file action">

### Translations and original languages

<!-- summary: Keep original titles, play dubs, and translate comments and chat, also on your device. -->

Turn on **Prefer untranslated video text** to keep original titles and
descriptions instead of YouTube's translations. Its **Entire app** option also
restores original channel names in search results, and channel names and
descriptions on channel pages. Set **Untranslated languages** to **Languages
you read** to keep YouTube's translations of videos in other languages, and
turn on **Dub videos in languages you don't read** in Player settings to play a
dub in one you read. With the Local API, **Content language** chooses the
language of YouTube's translations.

Translate comments, video and channel descriptions, community posts and live
chat messages in other languages into the app language with a button, or
automatically. Choose which of them to translate in the Translation section of
General settings. Set **Translation service** to **On this device** to
translate with Mozilla's language models, so no text leaves your device. Each
language's model downloads the first time you translate it yourself, and
**Download language models** can also download models for automatic
translations, or ask first. Your own Twitch
chat messages can be sent in the stream's language, and you can edit the
translation before sending it.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/user-attachments/assets/fde70fa0-e223-4077-b521-3fecf9f9e3e5">
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/user-attachments/assets/15ebaccb-d789-4dec-ac4d-084372b0e0f4">
  <img width="700" height="279" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Community post translated into English with a Show original button" src="https://github.com/user-attachments/assets/fde70fa0-e223-4077-b521-3fecf9f9e3e5">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/translations-original-channel-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/translations-original-channel-light.webp">
  <img width="700" height="284" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Channel page showing its original German name and description in the English interface, with a Translate to English button" src="/features/images/translations-original-channel-dark.webp">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/user-attachments/assets/b5033924-3df7-4b12-a310-0755fcc8bd1e">
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/user-attachments/assets/d2ce4eed-b227-4e36-8bda-29b5731170a3">
  <img width="378" height="300" style="max-width: min(100%, 378px); height: auto;" loading="lazy" decoding="async" alt="Live chat with German and Japanese messages translated into English below them" src="https://github.com/user-attachments/assets/b5033924-3df7-4b12-a310-0755fcc8bd1e">
</picture>

### Auto Picture-in-Picture

<!-- summary: Move playback into a floating window when you switch away. -->

Automatically enter Picture-in-Picture when you switch tabs, minimize the app,
or switch windows. On desktop, the Picture-in-Picture window reopens where you
left it and at the same size, even after a restart. On Linux, this needs KDE
Plasma.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/auto-picture-in-picture-settings-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/auto-picture-in-picture-settings-light.webp">
  <img width="700" height="196" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Automatically enter Picture-in-Picture setting with minimizing the window and losing focus selected" src="/features/images/auto-picture-in-picture-settings-dark.webp">
</picture>

### Cast to Google Cast, FCast and DLNA devices

<!-- summary: Cast to TVs and speakers and control playback like a remote. -->

Google Cast and FCast casting are supported on Android and desktop, and DLNA
casting on Android, desktop and iOS/iPadOS. Choose the protocols under **Cast
To** in Player settings, then choose a device from the cast button
in the player. On desktop, devices from every enabled protocol appear in one
list; on phones, each protocol has its own submenu. While casting, the menu
becomes a remote with seek and volume sliders, playback buttons, and subtitle
choices. FCast receivers don't get subtitles. Stop casting to return to
playback in OpenTubeX.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/user-attachments/assets/b8379383-2737-4f33-a4a2-1f7aad5d696e">
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/user-attachments/assets/e0bfca57-dd14-461f-a28f-a7427602f293">
  <img width="328" height="300" style="max-width: min(100%, 328px); height: auto;" loading="lazy" decoding="async" alt="Cast menu with remote controls while casting" src="https://github.com/user-attachments/assets/b8379383-2737-4f33-a4a2-1f7aad5d696e">
</picture>

### Mini player and pinned player

<!-- summary: Keep watching in a mini player while you browse other pages and tabs. -->

Keep watching when you scroll down a video page, leave the Watch page, or
switch to another tab. When there's room, such as on phones in portrait or on
vertical monitors, scrolling down pins the full-size player to the top;
otherwise the video shrinks into the mini player. To stop playback when you
leave a video instead, turn off **Keep playing after leaving a video** in
Player settings. Use the mini player's controls to return to the source tab
or hide the player without interrupting playback. On desktop, the mini player
has previous and next buttons and a progress bar you can drag to seek, and
double-clicking it returns to the full player.

On mobile, the bottom player includes playback progress, play/pause, 10-second
seeking, and previous/next controls when available. Drag the progress line to
seek, tap or swipe up to reopen the video, swipe sideways to play the next or
previous video, or swipe down to close the player. Choose which buttons each
mini player shows, and in which order, in the **Mini player** tab of
**Customize interface**. With fewer buttons, the bottom player fits in one row.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/mini-player-desktop-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/mini-player-desktop-light.webp">
  <img width="586" height="330" style="max-width: min(100%, 586px); height: auto;" loading="lazy" decoding="async" alt="Desktop mini player with its seek bar, volume, play, Picture-in-Picture and close controls, floating over the History page" src="/features/images/mini-player-desktop-dark.webp">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/pinned-player-phone-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/pinned-player-phone-light.webp">
  <img width="308" height="420" style="max-width: min(100%, 308px); height: auto;" loading="lazy" decoding="async" alt="Watch page at phone width with the player pinned below the top bar while the videos below scroll" src="/features/images/pinned-player-phone-dark.webp">
</picture>

<img width="240" height="450" style="max-width: min(100%, 240px); height: auto;" loading="lazy" decoding="async" alt="Three layouts of the mobile mini player bar, top to bottom: two rows with the title and playback buttons, one row with the title and play/pause, and one row with playback buttons and no title" src="https://github.com/user-attachments/assets/7cb54938-70f1-482b-97f8-b2132f164080">

### YouTube end-screen annotations

<!-- summary: Show a video's end-screen elements inside the player. -->

Show YouTube end-screen annotations inside the player.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/end-screen-annotations-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/end-screen-annotations-light.webp">
  <img width="700" height="394" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Video, playlist and channel end-screen elements inside the player near the end of a video" src="/features/images/end-screen-annotations-dark.webp">
</picture>

### Autoplay preview and end-screen recommendations

<!-- summary: See what plays next, or pick from recommendations when a video ends. -->

See the next video and its countdown directly on the player before autoplay
starts it. When autoplay is off, finished videos show a darkened poster with up
to six recommended videos if recommendations are enabled and **Hide end-screen
recommendations** is off in Focus settings.

In playlists and the watch queue, turn on **Show Up Next before videos end** in
Player settings to get a card with the next video as soon as the end screen or
outro begins.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/autoplay-countdown-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/autoplay-countdown-light.webp">
  <img width="469" height="420" style="max-width: min(100%, 469px); height: auto;" loading="lazy" decoding="async" alt="Up next countdown with the next video, and Cancel and Play now buttons" src="/features/images/autoplay-countdown-dark.webp">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/end-screen-recommendations-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/end-screen-recommendations-light.webp">
  <img width="700" height="394" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Six recommended videos over the darkened player after a video ends" src="/features/images/end-screen-recommendations-dark.webp">
</picture>

<img width="533" height="300" style="max-width: min(100%, 533px); height: auto;" loading="lazy" decoding="async" alt="Up Next card in the player during a playlist video's end screen" src="https://github.com/user-attachments/assets/958afefc-6788-42f5-85e8-188ecd467f19">

### Playback speed controls

<!--
summary: Change speed from a quick bar, hold to speed up, or toggle 1× with G.
aliases: playback-rate-aware-seeking-and-timestamps
-->

Add an optional, fully customizable quick playback speed bar to the regular and
YouTube-style Shorts players. Hold <kbd>Space</kbd> or the left mouse button
over the player to speed up temporarily, and choose the multiplier with **Hold
to speed up** in Player settings, up to 4×. Press <kbd>G</kbd> to toggle
between 1× and your last used speed.

Seek steps for the arrow keys and <kbd>J</kbd>/<kbd>L</kbd> can grow with the playback rate, and timestamps can show the time adjusted for the current speed.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/playback-speed-bar-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/playback-speed-bar-light.webp">
  <img width="472" height="82" style="max-width: min(100%, 472px); height: auto;" loading="lazy" decoding="async" alt="Quick playback speed bar in the player controls with 1.5x selected" src="/features/images/playback-speed-bar-dark.webp">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/hold-to-speed-up-select-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/hold-to-speed-up-select-light.webp">
  <img width="629" height="420" style="max-width: min(100%, 629px); height: auto;" loading="lazy" decoding="async" alt="Hold to speed up setting with its multiplier list open and 2x selected" src="/features/images/hold-to-speed-up-select-dark.webp">
</picture>

### Skip silence

<!--
summary: Jump over the silent parts of a video.
platforms: Desktop, Android, Web
-->

Jump over detected silent parts of a video. Enable this behavior in Player
settings, and choose whether new tabs start with it enabled. Not available on
iOS.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/skip-silence-menu-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/skip-silence-menu-light.webp">
  <img width="572" height="288" style="max-width: min(100%, 572px); height: auto;" loading="lazy" decoding="async" alt="Player menu with Skip silence turned on" src="/features/images/skip-silence-menu-dark.webp">
</picture>

### A-B repeat

<!-- summary: Loop the part of a video between two markers. -->

Repeat a selected part of a video with draggable markers, player-menu controls,
and configurable keyboard shortcuts.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/ab-repeat-menu-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/ab-repeat-menu-light.webp">
  <img width="700" height="153" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Player menu with the A-B repeat actions above the A and B markers on the seek bar" src="/features/images/ab-repeat-menu-dark.webp">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/ab-repeat-loop-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/ab-repeat-loop-light.webp">
  <img width="700" height="64" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Seek bar highlighting the looped section between the A and B markers" src="/features/images/ab-repeat-loop-dark.webp">
</picture>

### Volume boost, mono audio and loudness normalization

<!--
summary: Make quiet videos louder, even out loud ones, or play mono audio.
platforms: Desktop, Android, Web
-->

Make quiet videos louder with up to 200% volume. Turn on **Volume Boost** under
Player controls in Player settings, then pick a level from the player menu
with its slider or presets. The boost applies to the current tab and resets in
new tabs.

On desktop and Android, **Normalize loudness** turns down videos loaded with
the Local API that are louder than most, so the volume doesn't jump between
videos. **Mono audio** plays both audio channels in both ears, for videos
whose sound only comes out of one side. Turn it on under Player controls in
Player settings, then switch it from the player menu. Like the boost, it
applies to the current tab. These options are not available on iOS.

<img width="401" height="210" style="max-width: min(100%, 401px); height: auto;" loading="lazy" decoding="async" src="https://github.com/user-attachments/assets/a0096e9a-6dcb-4bc2-8f07-b47f0e7986de" alt="Mono Audio turned on in the player menu">

### Seek history

<!-- summary: Jump back to where you were after a mistaken seek. -->

Turn on **Remember where you skipped from** in Player settings to get back
to where you were after a mistaken seek. The player menu lists the positions
you jumped away from with their chapter and how long ago you left them, and
<kbd>Ctrl</kbd> + <kbd>Z</kbd> and <kbd>Ctrl</kbd> + <kbd>Shift</kbd> +
<kbd>Z</kbd> step back and forward through them.

<img width="400" height="209" style="max-width: min(100%, 400px); height: auto;" loading="lazy" decoding="async" src="https://github.com/user-attachments/assets/6d24dbc2-9380-48b2-b104-712ce8ccfe08" alt="Seek history menu listing earlier positions with their chapter names and how long ago each was left">

### Timestamp notes

<!-- summary: Write notes and set markers at moments in a video, then export them. -->

Turn on **Enable timestamp notes** in Player settings. Notes and markers work
in videos that aren't live. Press <kbd>N</kbd> or choose **Take Timestamp
Note** in the player menu to pause and write a note that links to the current
moment. Press <kbd>Shift</kbd>+<kbd>M</kbd> or choose **Add Marker** in the
player menu to save the moment without pausing and add a note to it later. The
seek bar shows the notes and markers of the video you're watching.

The **Notes** page in the side navigation, under **More** on phones, collects
your notes and markers by video. Search and edit them there, and jump back to a
note's moment. Select notes to copy them as Markdown, save them to a file, or on
desktop add them to an Obsidian vault, where the notes of each video are
collected in one note.

<picture>
  <source data-shot-theme="dark" media="(prefers-color-scheme: dark)" srcset="https://github.com/user-attachments/assets/12e1fc4a-769c-4159-975b-b4f96d73ccc1">
  <source data-shot-theme="light" media="(prefers-color-scheme: light)" srcset="https://github.com/user-attachments/assets/1e3a7d15-d6f0-4dd5-8e05-10073513f5f8">
  <img width="700" height="491" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="The Notes page with the notes and a marker of a video, and actions to copy, save, add to Obsidian or delete the selected notes" src="https://github.com/user-attachments/assets/12e1fc4a-769c-4159-975b-b4f96d73ccc1">
</picture>

### Rewind on Resume

<!-- summary: Rewind a few seconds when you resume a paused video. -->

Set **Rewind on resume** in Player settings to jump back a few seconds when you
resume a paused video, so you don't lose track of what was happening. A
minimum pause length keeps short pauses from rewinding.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/rewind-on-resume-settings-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/rewind-on-resume-settings-light.webp">
  <img width="700" height="220" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Rewind on resume and Minimum pause before rewinding sliders in Player settings" src="/features/images/rewind-on-resume-settings-dark.webp">
</picture>

### Sleep timer

<!-- summary: Stop playback after a set time or at the end of a chapter or video. -->

Stop playback after a chosen duration of up to two hours, when the current
chapter ends, or when the current video ends.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/sleep-timer-menu-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/sleep-timer-menu-light.webp">
  <img width="572" height="343" style="max-width: min(100%, 572px); height: auto;" loading="lazy" decoding="async" alt="Sleep timer menu with a duration slider, presets, End of video and End of current chapter" src="/features/images/sleep-timer-menu-dark.webp">
</picture>

### YouTube-style Shorts

<!-- summary: Swipe through Shorts in a vertical player, or keep the regular grid. -->

Choose between a YouTube-style Shorts layout and player or the regular video
grid and player. Shorts follow your finger during vertical swipes, keep
recent videos buffered at their playback positions, and preload upcoming
streams for faster navigation. Turn on **Autoplay next Short** in Player
settings to play the next Short when one ends instead of looping it.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/shorts-grid-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/shorts-grid-light.webp">
  <img width="700" height="308" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Shorts tab of the subscriptions with Shorts in a portrait grid" src="/features/images/shorts-grid-dark.webp">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/shorts-player-desktop-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/shorts-player-desktop-light.webp">
  <img width="700" height="364" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="YouTube-style Shorts player with the channel and title, an action rail and up and down buttons" src="/features/images/shorts-player-desktop-dark.webp">
</picture>

### Live streams, premieres, and chat replay

<!--
summary: Watch with live chat or chat replay, rewind live streams, and catch premieres as they start.
aliases: rewind-live-streams-and-premieres
-->

Automatically refresh upcoming premieres, view comments during premieres, and
use chat replay. Video lists and metadata tell premieres apart from live
streams. Live chat also supports optional timestamps, top or all messages, and
a full-screen dock. Click a chatter's handle to open their channel.

The built-in [stream extraction
method](/docs/providers/#choose-a-stream-extraction-method) plays live streams
and premieres in up to 4K and can rewind them, including streams with live
captions, except in the web demo. A few streams still play at the live edge
without seeking. To rewind those, use **yt-dlp** when YouTube provides a
rewindable stream. OpenTubeX Lite and the web demo have no yt-dlp. Streams with
DVR disabled cannot be rewound.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/live-chat-options-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/live-chat-options-light.webp">
  <img width="326" height="420" style="max-width: min(100%, 326px); height: auto;" loading="lazy" decoding="async" alt="Live chat with timestamps and its settings menu showing the Top chat and All messages filter" src="/features/images/live-chat-options-dark.webp">
</picture>

### Voice-over translation

<!--
summary: Listen to supported videos with a translated voice-over.
platforms: Desktop, Android
-->

Translate supported videos through the unofficial Yandex API with synchronized
voice-over audio and separate translated and original volume controls. Turn it
on in Add-ons settings first; it is off by default. Available on desktop and
Android.

<video controls preload="metadata" src="https://github.com/user-attachments/assets/0df65773-8f13-4c5e-90d6-2db9106dea98"></video>

### Interactive 360° videos

<!-- summary: Look around in 360° videos by dragging. -->

Watch supported 360° videos in an interactive panorama. Drag inside the player
to look around; clicking still plays or pauses the video.

### Mobile player gestures

<!--
summary: Swipe and tap to seek, skip chapters and change brightness or volume.
platforms: Android, iOS
-->

Turn on **Swipe left or right to seek in fullscreen** in Player settings to
seek with horizontal swipes, with a target-time display and frame previews when
available. It is off by default. The swipe-to-seek preview can be turned off
while keeping the seek-bar feedback, and another switch turns off double-tapping
the sides of the video to skip. In fullscreen, brightness, volume and playback
speed swipes show only their indicator, without revealing the player controls.
Double-tap with two
fingers to skip to the next chapter or back to the start of the current one.
Rotating your phone can enter fullscreen automatically; Android also offers an
option to ignore the system rotation lock for this behavior. On Android, lock
the touch controls from the player menu so stray touches don't pause, seek or
close the video, then hold the unlock button to use them again.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/mobile-seek-swipe-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/mobile-seek-swipe-light.webp">
  <img width="700" height="323" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Sideways swipe in fullscreen on a phone showing the target time and storyboard frames above the seek bar" src="/features/images/mobile-seek-swipe-dark.webp">
</picture>

### Video zoom, rotation and mirroring

<!-- summary: Zoom into, rotate or mirror the picture. -->

Zoom into videos from the player menu with a slider or presets. Press
<kbd>Z</kbd> to zoom in, <kbd>Shift</kbd> + <kbd>Z</kbd> to zoom out, or hold
<kbd>Shift</kbd> and drag to pan the visible area.

Turn on **Rotate Video** and **Mirror video** under Player controls in Player
settings to add them to the player menu. Rotate videos recorded sideways or
upside down, also with <kbd>Shift</kbd> + <kbd>R</kbd> and <kbd>Shift</kbd> +
<kbd>L</kbd>, or mirror the picture to follow dance, workout and instrument
tutorials.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/video-zoom-menu-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/video-zoom-menu-light.webp">
  <img width="700" height="394" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Video zoomed to 150% with the Zoom menu showing its slider and presets" src="/features/images/video-zoom-menu-dark.webp">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/video-rotation-menu-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/video-rotation-menu-light.webp">
  <img width="700" height="394" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Video turned 90° right with the Rotate Video menu open" src="/features/images/video-rotation-menu-dark.webp">
</picture>

### Video codec and quality preferences

<!-- summary: Pick AV1, VP9 or H.264, and limit quality on mobile data. -->

Choose a preferred video codec in Advanced settings. Its tooltip explains how
AV1, VP9 and H.264 differ in data use, battery use and available resolutions.
When a video is available in several codecs, switch between them in the header
of the resolution menu. **Auto** prefers codecs your device can decode in
hardware.

On Android, set **Quality limit on metered networks** in Player settings so
videos start at a lower quality on mobile data and other metered networks. You
can still choose a higher quality in the player.

<img width="401" height="143" style="max-width: min(100%, 401px); height: auto;" loading="lazy" decoding="async" src="https://github.com/user-attachments/assets/b90b6a45-676a-45fd-b0ce-c2a98415d690" alt="Resolution menu with an AV1, VP9 and H.264 switcher in its header">

### Data saver and buffering presets

<!-- summary: Use less data with one setting, or fine-tune buffering. -->

**Data saver** in Player settings lowers video quality, thumbnail size and
buffering with one choice, always or only on metered networks.

To fine-tune buffering, choose how much video loads ahead, how much stays
loaded for rewinding, and how much must load before playback starts in the
Buffering section of Player settings. Pick the Data saver, Default or Smooth
playback preset or adjust the sliders, each with a note on its trade-off
between data use, memory and start-up delay. Changes apply to the video that is
already playing.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/user-attachments/assets/785b9841-e787-49f0-87bc-57bba0be5ec6">
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/user-attachments/assets/b44efe25-581d-4ab5-9334-01d98257ba0b">
  <img width="700" height="93" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Data saver setting in Player settings" src="https://github.com/user-attachments/assets/785b9841-e787-49f0-87bc-57bba0be5ec6">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/user-attachments/assets/b8e1aaa1-644c-41f5-832f-52a2a25a4521">
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/user-attachments/assets/be836c99-b6a1-4bf7-a838-a64cdedbb55d">
  <img width="700" height="244" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Buffering settings with a preset dropdown and sliders for Buffer Ahead, Rewind Buffer and Buffer Before Playing" src="https://github.com/user-attachments/assets/b8e1aaa1-644c-41f5-832f-52a2a25a4521">
</picture>

## Subscriptions and library

<!--
icon: library
summary: Follow channels anywhere, and keep your history, playlists and comments organized.
-->

### Return YouTube Dislike support

<!-- summary: See dislike counts from Return YouTube Dislike. -->

Show dislike count using [Return YouTube Dislike](https://returnyoutubedislike.com/).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/return-youtube-dislike-watch-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/return-youtube-dislike-watch-light.webp">
  <img width="700" height="148" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Watch page title area with like and dislike counts and the ratio bar from Return YouTube Dislike" src="/features/images/return-youtube-dislike-watch-dark.webp">
</picture>

### Follow channels on other platforms

<!-- summary: Follow Twitch, SoundCloud, PeerTube and more next to your YouTube subscriptions. -->

Follow channels on Twitch, SoundCloud, PeerTube, Rumble, Odysee, Dailymotion,
Bilibili and Kick, and conferences on media.ccc.de, without an account. Their
uploads and live streams appear in a Platforms tab on the Subscriptions page and
in the New feed, and search covers these platforms. Their channels open in the
app, and so do playlists from SoundCloud, PeerTube, Odysee, Dailymotion and
Bilibili. The Channels page lists followed channels next to your YouTube
subscriptions; paste a channel's address into its search field to follow it.
You can get a notification when a Twitch or Kick channel goes live. Following
other platforms needs yt-dlp, so the web app and OpenTubeX Lite stay
YouTube-only.

Choose the platforms you use in the new-user tutorial or with **Platforms you
use** in General settings. The others disappear from search, the Channels page
and the navigation, and the channels you follow on them come back when you turn
them on again.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/follow-platforms-feed-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/follow-platforms-feed-light.webp">
  <img width="604" height="420" style="max-width: min(100%, 604px); height: auto;" loading="lazy" decoding="async" alt="Platforms tab of the Subscriptions page with live streams and new videos from followed Twitch and PeerTube channels" src="/features/images/follow-platforms-feed-dark.webp">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/user-attachments/assets/5b882b3e-816a-4b22-92ff-33f65b0f02ff">
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/user-attachments/assets/bb0939cb-4d45-4dae-88b1-cbe60799fccc">
  <img width="563" height="300" style="max-width: min(100%, 563px); height: auto;" loading="lazy" decoding="async" alt="Dailymotion channel page with its videos and a Follow button" src="https://github.com/user-attachments/assets/5b882b3e-816a-4b22-92ff-33f65b0f02ff">
</picture>

### Twitch page, chat and sign-in

<!-- summary: Browse Twitch, watch without its ads, and chat with emotes. -->

The Twitch page in the navigation lists the most watched categories and live
streams, searches Twitch, and shows which channels you follow are live. Category
pages list live streams, videos and clips, which you can sort and filter by
language and tag. Twitch
live streams play without Twitch's ads, and Twitch videos show their chapters,
muted parts and expiry date.

Sign in to Twitch in **Accounts & sync** settings to chat, keep the channels you
follow in sync, earn channel points and spend them on rewards, keep your watch
streaks, and watch in qualities Twitch only offers signed-in viewers, such as
1440p. Chat can show badges and emotes from Twitch, BetterTTV, FrankerFaceZ and
7TV, with an emote picker for your messages. Signed in, chat starts with the
recent messages and highlights the ones meant for you, and you can reply, open
reply threads, and pick people to mention after typing @, emotes after `:` and
commands after `/`. Chat also shows subscriptions, gifts, raids, cheers and
announcements, and a viewer's name opens their profile and recent messages.
Live streams show their title, uptime, category and viewers. Streams that
several channels stream together name all of them, and chats that several
streams share show which channel each message was sent in. Available on desktop
and in the mobile apps.

On desktop, turn on **Play live streams automatically** in the options of a
followed channel's Following button to play its live streams silently in a
background tab while OpenTubeX runs, also from the tray, so your account keeps
its watch streaks.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/user-attachments/assets/27d3b744-253d-4d04-8191-82585835bde6">
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/user-attachments/assets/19040dc1-a456-4835-94f3-d83b8fbd3f51">
  <img width="468" height="300" style="max-width: min(100%, 468px); height: auto;" loading="lazy" decoding="async" alt="The Twitch page with its search box and the most watched categories" src="https://github.com/user-attachments/assets/27d3b744-253d-4d04-8191-82585835bde6">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/user-attachments/assets/08be85b6-c496-4e06-9b58-c9d7f573b49d">
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/user-attachments/assets/ce61c8bb-19b4-4e8e-939d-8969185191d1">
  <img width="332" height="300" style="max-width: min(100%, 332px); height: auto;" loading="lazy" decoding="async" alt="Twitch chat showing emotes in messages, with the emote picker open above the message box" src="https://github.com/user-attachments/assets/08be85b6-c496-4e06-9b58-c9d7f573b49d">
</picture>

### RSS feeds and podcasts

<!-- summary: Follow RSS feeds and podcasts, and play their episodes in the app. -->

Follow creators anywhere else through RSS and Atom feeds in an optional RSS tab
on the Subscriptions page. Turn it on in Subscription settings. To add a feed
from [RSSHub](https://docs.rsshub.app/), pick an instance, a service and a
username instead of writing the address yourself. Find podcasts in the Apple
Podcasts directory, and import or export your feeds as OPML. Feeds refresh
automatically and together with your subscriptions, new items appear in the New
feed, and your feeds and seen marks sync between your devices. Pick a single
feed from the filter in the RSS tab's header to see only its items. The feed
manager searches, sorts, renames and reorders your feeds, removes several at
once, and has a bell for each feed that notifies you about its new items. Feeds
also appear on the Channels page.

Play episodes with their title, cover, chapters and show notes, add them to the
watch queue or a playlist, mark them as watched, download them, or copy their
link from their context menu. Downloaded episodes play without a connection and
can be removed once you've listened to them.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/rss-feed-tab-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/rss-feed-tab-light.webp">
  <img width="700" height="246" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="RSS tab on the Subscriptions page with feed items, watch progress and the creators' avatars" src="/features/images/rss-feed-tab-dark.webp">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/rss-podcast-search-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/rss-podcast-search-light.webp">
  <img width="579" height="420" style="max-width: min(100%, 579px); height: auto;" loading="lazy" decoding="async" alt="Find a podcast dialog listing podcast search results with Follow buttons" src="/features/images/rss-podcast-search-dark.webp">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/user-attachments/assets/467ccb78-5aaa-4536-8c27-2e7ef1f31265">
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/user-attachments/assets/29b0add3-4a77-4d37-b259-b7deae63e3c3">
  <img width="330" height="300" style="max-width: min(100%, 330px); height: auto;" loading="lazy" decoding="async" alt="Dialog for adding a Twitch feed from RSSHub" src="https://github.com/user-attachments/assets/467ccb78-5aaa-4536-8c27-2e7ef1f31265">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/user-attachments/assets/f7aa6c59-3337-4adb-b3fd-e8f242c048bf">
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/user-attachments/assets/8901de6a-b289-4ac3-a92e-83103a5539d7">
  <img width="421" height="300" style="max-width: min(100%, 421px); height: auto;" loading="lazy" decoding="async" alt="RSS feed manager with search, sorting, a selected feed, notification bells and drag handles" src="https://github.com/user-attachments/assets/f7aa6c59-3337-4adb-b3fd-e8f242c048bf">
</picture>

### Per-channel subscription feed controls

<!-- summary: Choose which feeds each channel appears in, and how many videos a day. -->

Choose whether each channel appears in Videos, Shorts, Live and Posts, set a
daily video limit, and enable members-only videos when playback cookies are
configured. Members-only videos only appear for channels where you enabled
them, including on channel pages, in search and in recommendations. Batch-edit
channel preferences in Subscription settings, add subscribed channels directly
to Saved channel settings, or hide a channel's content type from the feed menu.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/subscription-channel-settings-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/subscription-channel-settings-light.webp">
  <img width="593" height="378" style="max-width: min(100%, 593px); height: auto;" loading="lazy" decoding="async" alt="A channel's subscription settings with feed types, notification types, a videos per day limit and the members-only switch" src="/features/images/subscription-channel-settings-dark.webp">
</picture>

### Subscription groups

<!-- summary: Sort channels into groups and filter your feeds by group. -->

Sort subscribed channels into groups, such as Music or Gaming, and select a
group in the Subscriptions header to filter every feed tab. Give each group an
icon or any emoji, shown beside its name in the group tabs and the subscribe
button's group list. Manage groups from the Channels page or a channel's
subscription settings, or add a channel to a group right after subscribing, and
turn off **Show channels in All** to keep a group's channels out of the All
feed. The Channels page's list view shows each channel's groups and last
upload, and adds several channels to a group, changes their subscription
settings or unsubscribes from them at once. Subscription imports can sort
channels into groups from CSV group names or OPML folders. Channels can be
sorted by name or arranged in a custom order with drag and drop or the arrow
keys, and the side navigation follows the same order. Groups and the channel
order sync with your settings.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/subscription-groups-tabs-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/subscription-groups-tabs-light.webp">
  <img width="700" height="241" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Subscriptions page with group tabs, with the selected Music group showing only its channels' videos" src="/features/images/subscription-groups-tabs-dark.webp">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/user-attachments/assets/d4505bfa-68e3-452d-8e15-601bb075afab">
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/user-attachments/assets/ab4ba151-6a38-4620-8303-14efc917118a">
  <img width="643" height="300" style="max-width: min(100%, 643px); height: auto;" loading="lazy" decoding="async" alt="Channels list view with groups, last uploads and two selected channels" src="https://github.com/user-attachments/assets/d4505bfa-68e3-452d-8e15-601bb075afab">
</picture>

### Subscription feed refresh

<!-- summary: Refresh feeds on a schedule or in the background, and deal with channels that fail. -->

Refresh subscriptions automatically on a schedule, see new videos right away
while the rest loads, and cancel a refresh at any time. Press and hold
Subscriptions in the navigation, or assign a keyboard shortcut, to refresh the
feed in the background from any page, and choose feeds such as Videos and Live
to refresh together. Channels that fail are retried after the others. Channels
that still could not be refreshed, including in background refreshes, appear
once each in a box above the feeds, where you can open them, unsubscribe from
channels that no longer exist, retry the others, or hide the errors of a
channel you want to keep. The experimental **Faster subscription
refresh** setting skips reloading channels without new uploads; in exchange,
their view counts and other details update less often.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/subscription-refresh-errors-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/subscription-refresh-errors-light.webp">
  <img width="700" height="232" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Box above the feed listing channels that could not be refreshed, with Unsubscribe, Retry and Hide errors actions" src="/features/images/subscription-refresh-errors-dark.webp">
</picture>

### New subscription content

<!-- summary: Collect everything you haven't seen yet in a New feed. -->

Show indicators for newly fetched content and optionally collect it in a
separate New feed, including new items from RSS feeds and other platforms.
Choose which content types it shows, sort it with the oldest content first, or
switch its categories between tabs and combined sections. Mark everything as
seen from the button beside the title. **Show collaborations from other
channels** in Subscription settings also lists videos your channels made
together with a channel that uploaded them.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/OpenTubeX/media/releases/download/attachments/20260827T200027Z-new-feed-tabbed-dark-dark-8c5a594149.png">
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/OpenTubeX/media/releases/download/attachments/20260827T200027Z-new-feed-tabbed-light-light-e57a70f649.png">
  <img width="700" height="109" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Tabbed New subscriptions feed" src="https://github.com/OpenTubeX/media/releases/download/attachments/20260827T200027Z-new-feed-tabbed-dark-dark-8c5a594149.png">
</picture>

### Upload, live stream, and premiere notifications

<!--
summary: Get notified when channels upload, go live or start a premiere.
platforms: Desktop, Android
-->

Turn on the bell in a channel's subscribe button to get a notification when
the channel uploads a video, short, live stream or post. Choose which types
notify you from the subscribe button's settings, or for many channels at once
in Subscription settings. OpenTubeX checks for new uploads when subscriptions
refresh, including background refreshes. Upload notifications are available on
desktop and Android.

You can also get a notification when a scheduled live stream or premiere
starts.

While you use OpenTubeX, notifications appear inside the app. While it runs in
the background, they arrive as system notifications. The bell in the top bar
lists past notifications with an unread count, including finished downloads,
available updates and sync problems. Open one in a new tab or mark it as read.
Notifications you read, remove or clear sync between your devices. Under
Notifications in General settings, System and in-app is the default. Choose
In-app only to never show system notifications, with the bell keeping the ones
you missed, System only to always use system notifications without that list,
or Off to turn notifications off. You can also hide routine notifications that
only confirm an action.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/notifications-list-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/notifications-list-light.webp">
  <img width="306" height="420" style="max-width: min(100%, 306px); height: auto;" loading="lazy" decoding="async" alt="Notifications list with a new video, a scheduled stream starting, a finished download and a new post" src="/features/images/notifications-list-dark.webp">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/upload-notifications-popover-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/upload-notifications-popover-light.webp">
  <img width="400" height="420" style="max-width: min(100%, 400px); height: auto;" loading="lazy" decoding="async" alt="Subscribe button popover choosing which upload types send notifications" src="/features/images/upload-notifications-popover-dark.webp">
</picture>

### Removed videos

<!--
summary: Notice when a channel deletes, privates or unlists a video.
platforms: Desktop
-->

On desktop, turn on **Track removed videos** in Subscription settings to notice
when a subscribed channel deletes, privates or unlists a video your feeds
showed, including older ones. OpenTubeX notifies you and lists the video with
its saved title and thumbnail on the Removed Videos page. You can turn tracking
off for single channels.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/user-attachments/assets/d79d0d6d-26f8-48b1-a61d-45a975f4ea64">
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/user-attachments/assets/44c25b2e-2fd7-4f59-8ba1-3b5f74cc809d">
  <img width="700" height="241" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Removed Videos page listing a private, a deleted, and an unlisted video" src="https://github.com/user-attachments/assets/d79d0d6d-26f8-48b1-a61d-45a975f4ea64">
</picture>

### Saved channels and inactive channels

<!-- summary: Keep channel pages available offline, and find channels that went quiet. -->

Turn on **Save channel data** in the Advanced section of Subscription settings
to keep the YouTube channels, playlists and feeds you load on your device. When
a channel can't load, for example offline, its page shows the saved copy, and
the command palette finds videos from your subscribed channels. Another switch
saves all subscribed channels slowly in the background. On every channel page,
sort search results by date and search the channel's playlists and posts.

The Channels page can sort channels by their last upload and show only the ones
without uploads for a chosen time, including channels on other platforms and
RSS feeds. An optional notification tells you when they go quiet.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/user-attachments/assets/fa5ec29f-0a50-401e-bf8e-c57afdca5b01">
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/user-attachments/assets/65d1a5ad-17c2-40b2-9163-0bf036c33200">
  <img width="506" height="300" style="max-width: min(100%, 506px); height: auto;" loading="lazy" decoding="async" alt="Channel page showing its saved copy with a Retry button" src="https://github.com/user-attachments/assets/fa5ec29f-0a50-401e-bf8e-c57afdca5b01">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/user-attachments/assets/8f03880f-f45f-44b2-a1af-319b63c36692">
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/user-attachments/assets/f087ea25-f27c-4321-bbb0-b0be5f2c1150">
  <img width="700" height="279" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Channel list sorted by last upload with an activity filter" src="https://github.com/user-attachments/assets/8f03880f-f45f-44b2-a1af-319b63c36692">
</picture>

### Watch history

<!--
summary: Filter your history by date and channel, choose when a video counts as watched, and clear old entries.
aliases: history-retention-and-cleanup
-->

Find watched videos by date range or channel alongside text search. Filters
apply across your history, including entries on other pages. Collapse the
filter controls without losing your selections, or return to History with
your search, filters, and page restored. The **Delete** button removes entries
older than a chosen age or your entire history.

Choose how much of a video must play before it counts as watched; set the
threshold to 0% to mark videos as watched immediately. Turn on **Show watch
dates** in Appearance settings to see when you last watched each watched
video. Channel pages have a **Hide Watched** switch for videos, Shorts
and live streams.

In Privacy settings, remove watch history and saved searches automatically after a set number of days.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/history-filters-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/history-filters-light.webp">
  <img width="700" height="287" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="History page with date range and channel filters and the matching videos" src="/features/images/history-filters-dark.webp">
</picture>

### Watch time statistics

<!-- summary: See how much you watch per day, channel and group. -->

Explore your viewing activity with daily and weekly watch-time charts, and see
how much time you spend on each channel and subscription group, with videos
watched and completion rates, from the last 7 days to all time. When
statistics sync is enabled, choose a device or **All devices** above the charts.
The combined view adds each device's recorded watch time. To reset or adjust
imported watch time, select the current device. If reconnecting created a
duplicate device, **Replace old device** previews the combined history and lets
you choose how to handle overlapping daily totals.

See [sync setup](/docs/sync/#choose-what-to-sync) to choose what to synchronize.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/OpenTubeX/media/releases/download/attachments/20261130T122120Z-stats-breakdown-note-dark-dark-8eda1c2353.png">
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/OpenTubeX/media/releases/download/attachments/20261130T122120Z-stats-breakdown-note-light-light-81ce1b0343.png">
  <img width="541" height="300" style="max-width: min(100%, 541px); height: auto;" loading="lazy" decoding="async" alt="Watch time by channel on the Stats page" src="https://github.com/OpenTubeX/media/releases/download/attachments/20261130T122120Z-stats-breakdown-note-dark-dark-8eda1c2353.png">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/user-attachments/assets/e0d2162c-99e9-4ddb-8073-9f6a283dcd9b">
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/user-attachments/assets/11d21c44-1838-4af2-b41a-e5894f1c387f">
  <img width="800" height="450" style="max-width: min(100%, 800px); height: auto;" alt="Watch time statistics with a device switcher" src="https://github.com/user-attachments/assets/e0d2162c-99e9-4ddb-8073-9f6a283dcd9b">
</picture>

### Additional video metadata

<!-- summary: See labels, collaborators, tags, credited songs and more about a video. -->

See more context about a video, including AI-generated content labels,
paid-promotion disclosures, collaborators, categories, games, tags, relative
publication dates, comment counts, age restrictions, and unlisted status.
Verified and official artist badges mark channels across the app. The watch
page lists the songs credited in a video and shows YouTube's information
panels, such as topic context and public broadcaster notices, with their
sources. Channel avatars can also be shown beside channel names in video and
playlist results.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/video-metadata-music-info-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/video-metadata-music-info-light.webp">
  <img width="700" height="384" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Watch page with an information panel citing its source, above the songs credited in the video" src="/features/images/video-metadata-music-info-dark.webp">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/video-metadata-watch-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/video-metadata-watch-light.webp">
  <img width="700" height="355" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Watch page with the video category, a verified channel badge and video tags in the description" src="/features/images/video-metadata-watch-dark.webp">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/search-channel-avatars-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/search-channel-avatars-light.webp">
  <img width="700" height="361" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Search results with channel avatars beside the channel names" src="/features/images/search-channel-avatars-dark.webp">
</picture>

### Playlist browsing and saved YouTube playlists

<!-- summary: Search and sort YouTube playlists, bookmark them, or copy them into your own. -->

Choose an independent Grid or List view for playlist pages and switch it from
Quick settings. Search within YouTube playlists, with results from every page
of the playlist, and sort them by duration, title, author or publish date. Save
YouTube playlists as read-only bookmarks in Your Playlists; they sort by when
their channel last updated them, and one button refreshes them all. Copy
complete YouTube playlists into editable local playlists, then append missing
videos from the source while preserving local order and additions. Copying
keeps running in the background after you leave the playlist.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/playlist-search-list-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/playlist-search-list-light.webp">
  <img width="700" height="415" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="YouTube playlist page in List view with the playlist search filtering the videos, sorted by title" src="/features/images/playlist-search-list-dark.webp">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/playlist-saved-youtube-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/playlist-saved-youtube-light.webp">
  <img width="700" height="377" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="A saved YouTube playlist with the Save button pressed and the playlist search filtering its videos" src="/features/images/playlist-saved-youtube-dark.webp">
</picture>

### Playlist customization

<!--
summary: Give playlists thumbnails, groups and pins, their own playback options, and clean out unavailable videos.
aliases: playlist-playback-controls, unavailable-playlist-videos
-->

Choose an image for a local playlist's thumbnail, replace it later, or restore
the default. Custom thumbnails appear in playlist cards, headers, Home, and
playlist selection menus. They stay in backups and sync between your devices.

In **Edit Playlist Info**, choose whether new videos go to the top or bottom
of that playlist's custom order, shuffle the playlist by default, play it as
audio only, or remove each video from the playlist once you've watched it, at
the playlist's own watched threshold if you like. These options sync to your
other devices.

Sort playlists into groups and switch the Playlists page between all
playlists, one group, or the ones in no group. Pin playlists to the top of the
Playlists page from their context menu, or arrange Your Playlists in a custom
order with drag and drop. Reorder playlists and their videos with the arrow
keys. Each playlist remembers its own sort order, and encrypted sync carries it
to your other devices.

Reorder or remove playlist items during playback, and each playlist remembers
whether it plays in reverse. On desktop, videos in the watch page playlist have
a one-tap Remove button on their thumbnails. Optionally skip known unavailable
videos while playing a playlist, or scan an editable local playlist for
confirmed unavailable entries and choose whether to remove them. Videos that
could not be checked are kept.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/playlist-groups-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/playlist-groups-light.webp">
  <img width="700" height="223" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Playlists page with group tabs and the Courses group showing playlists with custom thumbnails" src="/features/images/playlist-groups-dark.webp">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/playlist-edit-info-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/playlist-edit-info-light.webp">
  <img width="700" height="227" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Edit Playlist Info with per-playlist switches, a custom playlist thumbnail and the quick-bookmark icon picker" src="/features/images/playlist-edit-info-dark.webp">
</picture>

### Comment tools

<!-- summary: Translate, search, pin and follow comments, and see them at their moment in the video. -->

Render nested reply threads, show when comments were edited, reload comments,
or copy a comment's direct YouTube link. Translate comments and replies into
the app language, search loaded comments, filter comments from the creator,
and pin comments locally. The **Timed** sort shows comments about a moment in
the video as playback reaches it. On mobile, preview the first five loaded
comments with author avatars below the video, then tap to open the full
discussion. GIF attachments in comments and replies animate while hovered, or
on their own with **Autoplay GIFs in comments** in General settings.

Watch any comment for replies with the bell button next to it, also without a
YouTube account. Comments you post are watched automatically, and you get a
notification when the creator hearts one of them or when it reaches 1, 10, 100
or more likes. The watched comments are listed in General settings.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/comment-translation-replies-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/comment-translation-replies-light.webp">
  <img width="465" height="420" style="max-width: min(100%, 465px); height: auto;" loading="lazy" decoding="async" alt="A translated comment with a Show original button above its reply thread" src="/features/images/comment-translation-replies-dark.webp">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/comment-search-personal-pin-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/comment-search-personal-pin-light.webp">
  <img width="548" height="420" style="max-width: min(100%, 548px); height: auto;" loading="lazy" decoding="async" alt="Comment search with highlighted matches, a comment pinned by you and the creator's pinned comment" src="/features/images/comment-search-personal-pin-dark.webp">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/comment-tools-phone-preview-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/comment-tools-phone-preview-light.webp">
  <img width="388" height="140" style="max-width: min(100%, 388px); height: auto;" loading="lazy" decoding="async" alt="Comment preview below a video on a phone with a commenter's avatar, name, comment and position dots" src="/features/images/comment-tools-phone-preview-dark.webp">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/comment-tools-watched-comments-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/comment-tools-watched-comments-light.webp">
  <img width="700" height="313" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Watched comments list with a comment by another viewer and a reply of your own" src="/features/images/comment-tools-watched-comments-dark.webp">
</picture>

### Watch queue

<!-- summary: Queue videos, reorder them, and save the queue as a playlist. -->

Queue videos from their three-dot menus, then manage and drag to reorder them
in a side panel on the watch page. Queued videos show their length, views and
upload date, and a menu moves or removes them. Save the queue to a new or
existing playlist, or add a whole playlist to the end of the queue from its
page. RSS feed episodes and media from other sites can join the queue too, and
so can downloaded videos and audio for offline playback on desktop and
Android. Pending videos return in their saved order after
restarting OpenTubeX, including downloaded entries.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/watch-queue-panel-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/watch-queue-panel-light.webp">
  <img width="366" height="420" style="max-width: min(100%, 366px); height: auto;" loading="lazy" decoding="async" alt="Queue panel on the watch page with three queued videos and drag handles" src="/features/images/watch-queue-panel-dark.webp">
</picture>

### Inline add-to-playlist

<!-- summary: Save videos to playlists from a popover, or with a single key. -->

Choose playlists from an inline popover, and personalize the quick-bookmark
playlist with an icon, emoji, or cropped image. On phones, the playlist picker
opens as a bottom sheet. While watching, press <kbd>B</kbd> to add the
video to the quick-bookmark playlist or remove it, or <kbd>Shift</kbd> +
<kbd>S</kbd> to save it to a playlist.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/inline-add-to-playlist-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/inline-add-to-playlist-light.webp">
  <img width="494" height="420" style="max-width: min(100%, 494px); height: auto;" loading="lazy" decoding="async" alt="Save to popover opened from a video card, marking the playlists that already hold the video" src="/features/images/inline-add-to-playlist-dark.webp">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/quick-bookmark-icon-picker-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/quick-bookmark-icon-picker-light.webp">
  <img width="566" height="242" style="max-width: min(100%, 566px); height: auto;" loading="lazy" decoding="async" alt="Quick bookmark icon picker with built-in icons, emoji, a custom emoji field and an image chooser" src="/features/images/quick-bookmark-icon-picker-dark.webp">
</picture>

## Focus and wellbeing

<!--
icon: leaf
summary: Watch on your own terms, with limits, filters and fewer distractions.
-->

### Digital Wellbeing

<!-- summary: Set daily limits, break and bedtime reminders, and grayscale. -->

The Digital wellbeing tab in Focus settings sets daily limits for watch time
and Shorts, which can pause playback or only start videos that fit in the time
left, reminds you to take breaks, and has a bedtime reminder that can
silence upload notifications, and can be skipped for one night. Grayscale
mode shows the app in shades of gray, always or only during bedtime, and can
apply to videos and images only so the interface keeps its colors, optionally
leaving downloaded videos in color.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/digital-wellbeing-settings-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/digital-wellbeing-settings-light.webp">
  <img width="500" height="420" style="max-width: min(100%, 500px); height: auto;" loading="lazy" decoding="async" alt="Focus settings on the Digital wellbeing tab with grayscale, a daily watch limit, a break reminder and the bedtime reminder" src="/features/images/digital-wellbeing-settings-dark.webp">
</picture>

### Hide distractions

<!-- summary: Hide recommendations, comments, counts and Shorts in one step. -->

Set **Hide distractions** in Focus settings to Light to hide recommendations,
or to Strict to also hide comments, live chat, view, like and subscriber
counts, and Shorts. The Distraction free tab shows each hidden item as a chip,
grouped by page, so you can fine-tune the selection. You can also hide videos
you've already watched from search results and recommendations, which autoplay
then skips, hide search results with fewer views than a minimum you choose,
and hide the video title in full window and full screen. To hide a single video
from search results and recommendations, choose **Hide Video** in its menu; the
Distraction free tab lists hidden videos so you can show them again.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/user-attachments/assets/bf1bc75a-88e4-4392-9ea2-a5a104bd225a">
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/user-attachments/assets/87c3f263-02dc-48bf-aab5-2b375ea4b955">
  <img width="700" height="93" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Hide distractions setting in Focus" src="https://github.com/user-attachments/assets/bf1bc75a-88e4-4392-9ea2-a5a104bd225a">
</picture>

### Channel and phrase block lists

<!-- summary: Hide or blur videos from channels, and with words, you block. -->

Hide channels directly from channel-link context menus, or filter content with
saved channel and phrase block lists in Focus settings. Blocked videos,
playlists, channels and posts can be blurred instead of hidden; click one to
show it. To pause both lists without deleting your entries, set **Blocked
items** to Show in settings or in an optional Quick settings control.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/block-lists-blurred-result-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/block-lists-blurred-result-light.webp">
  <img width="700" height="237" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Search results with a blocked video blurred and a Show blocked item button" src="/features/images/block-lists-blurred-result-dark.webp">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/user-attachments/assets/643d3a34-cca3-4391-9fe9-6ed765d57a4e">
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/user-attachments/assets/88550d92-e7f5-4601-88cb-80f000c44eb9">
  <img width="632" height="441" style="max-width: min(100%, 632px); height: auto;" loading="lazy" decoding="async" alt="Blocked Items select above saved channel and phrase lists" src="https://github.com/user-attachments/assets/643d3a34-cca3-4391-9fe9-6ed765d57a4e">
</picture>

### Hide AI slop channels

<!-- summary: Hide channels that post low-effort AI videos. -->

Turn on **Hide channels that post low-effort AI videos** in Add-ons settings to
use the community-maintained [AiSList](https://github.com/Override92/AiSList).
OpenTubeX hides listed channels from search results, trending, Home
recommendations and watch-page recommendations. Videos from channels that
likely post AI-generated content stay visible with a **Possibly AI-generated**
tag. Subscriptions and channel pages stay unfiltered.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/hide-ai-slop-channels-results-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/hide-ai-slop-channels-results-light.webp">
  <img width="700" height="275" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Search results with one video tagged Possibly AI-generated" src="/features/images/hide-ai-slop-channels-results-dark.webp">
</picture>

### Video descriptions and AI summaries

<!-- summary: Choose whether descriptions and summaries are hidden, collapsed or expanded. -->

Choose whether video descriptions are hidden, collapsed, or expanded, in Focus
settings or Quick settings. Summaries supplied by YouTube can likewise be
hidden, collapsed, or expanded below descriptions. Summaries are hidden by
default, and the same preference applies to Shorts. **AI summaries on video
cards** shows a video's summary from its context menu or when you hover over
its card.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/video-description-ai-summary-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/video-description-ai-summary-light.webp">
  <img width="700" height="189" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="A collapsed video description with Show more, and a collapsed AI-generated video summary below it" src="/features/images/video-description-ai-summary-dark.webp">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/user-attachments/assets/8e60f47b-cefa-4132-aa4a-229d3355c909">
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/user-attachments/assets/102bcd13-2419-4582-a3d6-b116ba59c517">
  <img width="694" height="300" style="max-width: min(100%, 694px); height: auto;" loading="lazy" decoding="async" alt="AI summary popup beside a hovered video card" src="https://github.com/user-attachments/assets/8e60f47b-cefa-4132-aa4a-229d3355c909">
</picture>

## Navigation and controls

<!--
icon: compass
summary: Get around quickly with tabs, shortcuts and search.
-->

### Command palette

<!-- summary: Find actions, settings and videos from your library with Ctrl+K. -->

Press <kbd>Ctrl</kbd> / <kbd>Cmd</kbd> + <kbd>K</kbd> to search app actions,
settings, and individual videos from your history, playlists, downloads, and
watch queue, and with **Save channel data** on, from your subscribed channels.
Video results show their source and open the matching playlist, download, or
queue entry. This library search stays on your device.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/command-palette-local-videos-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/command-palette-local-videos-light.webp">
  <img width="690" height="355" style="max-width: min(100%, 690px); height: auto;" loading="lazy" decoding="async" alt="Command palette listing a video from history, a playlist and downloads, with keyboard hints below" src="/features/images/command-palette-local-videos-dark.webp">
</picture>

### Tab support

<!-- summary: Browse in tabs that you can pin, group, color and move between windows. -->

Place browser-style tabs at the top, bottom, left, or right of the window. Pin,
color, preview, duplicate, unload, group, select, reorder, and move tabs between
windows. A searchable organizer provides bulk actions and recently closed tab
history. Choose an icon for a tab group in the organizer. Internal links support
browser-style middle-click, Ctrl/Cmd-click, and Shift-click behavior.
Incognito tabs keep the videos you watch and the searches you make out of your
history and recommendations, and are never restored or synced.

On desktop, <kbd>Ctrl</kbd> + middle-click unloads a tab without closing it.
Quick <kbd>Ctrl</kbd> + <kbd>Tab</kbd> presses switch tabs immediately; hold
<kbd>Ctrl</kbd> to open the tab switcher. Choose a loading bar or classic dot
for loading tabs, the height of vertical tabs, and whether closing the last tab
also closes the window in the Tabs tab of General settings.

On desktop and Android, background tabs stay loaded until memory runs low, then
the least recently used ones unload automatically and keep their back and
forward history. Adjust or turn this off in the Tabs tab of General settings. A
badge marks automatically unloaded tabs.

On phones, swipe across the header to switch tabs or pull it down to open the
organizer. The phone tab switcher has search, recently closed tabs, and markers
for pinned, playing and unloaded tabs. Tab previews and channel avatars stay
available after a restart and offline; clear them in Storage settings.

In the desktop and mobile apps, turn off **Enable tabs** in the Tabs tab of
General settings to keep a single page: the tab bar hides, and links open in
the current page. The other tabs come back when you turn tabs on again. The
mobile apps keep them only until they restart.

The [client comparison](/compare/) shows how other clients keep videos open.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/highlight-tabs-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/highlight-tabs-light.webp">
  <img width="672" height="420" style="max-width: min(100%, 672px); height: auto;" loading="lazy" decoding="async" alt="Vertical tabs on the left with a pinned tab, colored tab groups with icons and a playing tab next to the Subscriptions feed" src="/features/images/highlight-tabs-dark.webp">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/tabs-desktop-tab-bar-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/tabs-desktop-tab-bar-light.webp">
  <img width="674" height="42" style="max-width: min(100%, 674px); height: auto;" loading="lazy" decoding="async" alt="Desktop tab bar with a pinned tab, a playing tab, a green tab group and the new-tab button" src="/features/images/tabs-desktop-tab-bar-dark.webp">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/tabs-phone-switcher-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/tabs-phone-switcher-light.webp">
  <img width="222" height="420" style="max-width: min(100%, 222px); height: auto;" loading="lazy" decoding="async" alt="Phone tab organizer with tab search, pinned and playing markers, and buttons for incognito, recently closed tabs and a new tab" src="/features/images/tabs-phone-switcher-dark.webp">
</picture>

### Video card shortcuts

<!-- summary: Swipe video cards for quick actions, or move through them with the keyboard. -->

On phones, choose separate left and right swipe actions for video cards in
Appearance settings. Shortcuts include queueing, playlists, bookmarks, watch
history, downloads, copying links, and sharing. Both gestures are off by
default. Swipe again to undo queue, Play Next, watched and download actions.
Swipe actions also work in Downloads, and the Bookmark swipe removes a video
from the bookmark playlist. On desktop, choose an extra action button to show
on video thumbnails.

With the keyboard, the arrow keys move between items in feeds and result lists
once one has focus. <kbd>M</kbd> marks a new item as seen, or toggles watched
on an item already seen.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/video-card-swipe-action-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/video-card-swipe-action-light.webp">
  <img width="379" height="214" style="max-width: min(100%, 379px); height: auto;" loading="lazy" decoding="async" alt="Video card on a phone swiped sideways to reveal its Add to Queue action" src="/features/images/video-card-swipe-action-dark.webp">
</picture>

### Customizable keyboard shortcuts

<!-- summary: Change any keyboard shortcut, and search them by action or key. -->

Choose the keyboard shortcuts used throughout the app. Search by action,
section, or key combination to find the shortcut you want to change. Press
<kbd>/</kbd> to focus the search bar, and <kbd>Ctrl</kbd> / <kbd>Cmd</kbd> +
<kbd>F</kbd> to find text on the current page.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/keyboard-shortcuts-search-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/keyboard-shortcuts-search-light.webp">
  <img width="700" height="347" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Keyboard Shortcuts settings searched for seek, listing playback shortcuts with their keys" src="/features/images/keyboard-shortcuts-search-dark.webp">
</picture>

### Gamepad controls

<!-- summary: Navigate the app and control playback with a gamepad. -->

Navigate pages, menus and settings, adjust sliders, and go back with a
standard gamepad. Focus the video to play and pause it with A and seek with the
D-pad, and scroll with the right stick. The current control receives
theme-aware focus feedback.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/gamepad-navigation-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/gamepad-navigation-light.webp">
  <img width="252" height="222" style="max-width: min(100%, 252px); height: auto;" loading="lazy" decoding="async" alt="Gamepad focus feedback in Settings" src="/features/images/gamepad-navigation-dark.webp">
</picture>

### Search history, link previews and filters

<!-- summary: Preview pasted links, revisit searches and save filter presets. -->

Paste a video link into the search bar to see its thumbnail, title, channel,
and length before you open it; channel links and handles show the channel's
avatar and name. Paste several video links, even mixed with other text, to add
them all to the queue or a playlist, or open each in a new tab. Links are not
sent to the search suggestion service. Revisit searches with their filters
restored, and use filter chips when searching within a channel. Save the same
search query with different filters as separate presets, and changing the
filters on a results page searches again.
Use the arrow beside a recent search or online suggestion to fill the search
box for editing without submitting it. When YouTube corrects a misspelled
query, the results say so and link to a search for what you typed.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/search-link-preview-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/search-link-preview-light.webp">
  <img width="440" height="135" style="max-width: min(100%, 440px); height: auto;" loading="lazy" decoding="async" alt="Search bar with a pasted video link and a preview of the video's thumbnail, title, channel and length" src="/features/images/search-link-preview-dark.webp">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/OpenTubeX/media/releases/download/attachments/20260901T182410Z-search-history-dark-dark-a2e6328d63.png">
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/OpenTubeX/media/releases/download/attachments/20260901T182410Z-search-history-light-light-c1e3d5c3bc.png">
  <img width="440" height="119" style="max-width: min(100%, 440px); max-height: 119px;" alt="Search history entries for the same query with distinct saved filters" src="https://github.com/OpenTubeX/media/releases/download/attachments/20260901T182410Z-search-history-dark-dark-a2e6328d63.png">
</picture>

### Settings window and search

<!-- summary: Find any setting by its name or by what it does. -->

Open settings in a draggable, resizable window with integrated subpages and
search across every category. Search also finds settings by what they do or by
words like "ads" and "dark mode", related settings link to each other, and
technical options fold away under Advanced options. Reopening settings
returns to the subpage you were using, including after unlocking protected
settings. Settings that differ from their defaults are highlighted with a
reset button, and the player menu highlights the Playback speed, Zoom, Volume
Boost and Theater Mode tiles while they are changed.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/general-settings-tabs-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/general-settings-tabs-light.webp">
  <img width="451" height="300" style="max-width: min(100%, 451px); height: auto;" loading="lazy" decoding="async" alt="General settings with Behavior, Tabs, Notifications, and Language and region tabs" src="/features/images/general-settings-tabs-dark.webp">
</picture>

<img width="401" height="144" style="max-width: min(100%, 401px); height: auto;" loading="lazy" decoding="async" src="https://github.com/user-attachments/assets/9d73c335-f03d-4ea3-b06f-47a25cbfc602" alt="Player menu with the Playback speed tile highlighted at 1.5x">

### Desktop tray, taskbar and app icon

<!--
summary: Control playback from the tray and taskbar, and pick an app icon.
platforms: Desktop
-->

Use the system tray to show or hide OpenTubeX and control previous, play or
pause, and next. Choose separately whether minimizing or closing the window
sends it to the tray. On Linux Wayland, minimizing to the tray is only
available on KDE Plasma. A monochrome tray icon turns white or black to match
your taskbar, menu bar or panel, and tray menu actions use icons from your
selected icon pack. Pick the app icon from the same palettes; it also shows on
the Picture-in-Picture window and, on Windows, on pinned taskbar and Start
menu shortcuts.

On Windows, hovering the taskbar button shows previous, rewind, play or pause,
forward, and next buttons for the playing video.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/user-attachments/assets/46d641f2-f74f-4840-9089-8e1d3f37a2a8">
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/user-attachments/assets/04c56964-24e4-4222-9798-d98a048959d7">
  <img width="700" height="100" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Tray icon picker with the Monochrome option selected" src="https://github.com/user-attachments/assets/46d641f2-f74f-4840-9089-8e1d3f37a2a8">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/user-attachments/assets/742aab75-cc01-470d-839d-de17d08bfc7c">
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/user-attachments/assets/d28c46e1-122a-405d-a0d2-ce5fb1ef7e39">
  <img width="320" height="265" style="max-width: min(100%, 320px); height: auto;" loading="lazy" decoding="async" alt="Tray menu icons for window and playback actions" src="https://github.com/user-attachments/assets/742aab75-cc01-470d-839d-de17d08bfc7c">
</picture>

<img width="298" height="300" style="max-width: min(100%, 298px); height: auto;" loading="lazy" decoding="async" src="https://github.com/user-attachments/assets/9c73979b-4a65-481e-a038-18e4c37bc415" alt="Taskbar thumbnail with Previous, Rewind 10 seconds, Play, Forward 10 seconds, and Next buttons">

## Appearance

<!--
icon: palette
summary: Make the app look and feel the way you like.
-->

### Themes and colors

<!-- summary: Pick a built-in theme and accent color, or follow your system's colors. -->

Tally Light and Tally Dark, which match this website, are the default themes,
with a red accent color you can change. Material Light, Dark and Black offer
coordinated interface colors with a preset or custom accent, your desktop's
accent color, or Android wallpaper colors on supported devices. Pick themes on
one page that previews each of them: choose System default, Light or Dark,
then the light and dark themes, with the color and accent settings alongside.
The interface follows Material 3 Expressive, with rounder shapes, tinted
buttons and springy motion.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/user-attachments/assets/69e746fc-c660-489f-b9ac-081c72d63fbb">
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/user-attachments/assets/85ecc293-72ee-4916-b2b2-9235438f43d1">
  <img width="458" height="300" style="max-width: min(100%, 458px); height: auto;" loading="lazy" decoding="async" alt="Theme and colors page with System default, Light and Dark tiles, color selects, and theme previews" src="https://github.com/user-attachments/assets/69e746fc-c660-489f-b9ac-081c72d63fbb">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/OpenTubeX/media/releases/download/attachments/20261104T083945Z-loader-dark-dark-a656c03a43.webp">
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/OpenTubeX/media/releases/download/attachments/20261104T083945Z-loader-light-light-1dae66ec32.webp">
  <img width="480" height="224" style="max-width: min(100%, 480px); height: auto;" loading="lazy" decoding="async" alt="Loading indicator morphing between Material 3 Expressive shapes" src="https://github.com/OpenTubeX/media/releases/download/attachments/20261104T083945Z-loader-dark-dark-a656c03a43.webp">
</picture>

### Custom themes

<!-- summary: Create, share and install your own themes. -->

Create, import, export, edit, and share custom themes. Use transparent colors,
backdrop blur, custom interaction and text-selection colors, and independent
light and dark themes when following the system setting. Import themes
directly from the clipboard, or browse community screenshots and install,
apply or update themes inside the app. Customize the color and opacity of
watched-thumbnail overlays and the background of thumbnail badges with a live
preview in the custom theme editor.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/custom-theme-editor-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/custom-theme-editor-light.webp">
  <img width="624" height="420" style="max-width: min(100%, 624px); height: auto;" loading="lazy" decoding="async" alt="Custom theme creator with base theme, main and secondary colors, and a grid of editable colors" src="/features/images/custom-theme-editor-dark.webp">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/custom-themes-discover-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/custom-themes-discover-light.webp">
  <img width="700" height="356" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Discover themes with community theme cards and Install and apply buttons" src="/features/images/custom-themes-discover-dark.webp">
</picture>

### Ambient Mode

<!-- summary: Surround the player with a glow in the video's colors. -->

Add an ambient glow around the player based on the current video, and choose
its strength with a slider in Player settings. **Expanded Ambient Mode** spreads
the glow across the whole window, where it shows through the navigation and the
cards around the player.

![Ambient Mode](https://github.com/user-attachments/assets/3d14f6a5-0ded-4247-9a89-ba71e005b2c3)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/expanded-ambient-mode-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/expanded-ambient-mode-light.webp">
  <img width="398" height="300" style="max-width: min(100%, 398px); height: auto;" loading="lazy" decoding="async" alt="Watch page with the video's glow showing through the navigation and the video details" src="/features/images/expanded-ambient-mode-dark.webp">
</picture>

### Customizable Home page

<!-- summary: Arrange Home's shelves, and get recommendations ranked on your device. -->

Resume videos and review recent subscriptions, queues, playlists, downloads,
reminders, and weekly watch activity from configurable Home shelves. Drag
sections in Customize Home to reorder them. Enable personalized
recommendations for unwatched videos, ranked locally from viewing activity,
saved videos and feedback. Choose Familiar, Balanced or Explore discovery,
hide music, videos you already saved to a playlist or channels you subscribe
to, and reset learned feedback at any time. Up Next can also leave out saved
videos and subscribed channels from the menu beside its title. Recommended for
you and YouTube recommendations each have their own tab on Home and show a row
or their whole feed in the overview. A Distraction free setting hides the
reason and feedback buttons under each recommendation.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/customizable-home-shelves-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/customizable-home-shelves-light.webp">
  <img width="560" height="710" style="max-width: min(100%, 560px); height: auto;" loading="lazy" decoding="async" alt="Home page with Continue watching, New since last visit, Watch queue, Recent playlists, Recent downloads, Upcoming reminders and Watch statistics shelves" src="/features/images/customizable-home-shelves-dark.webp">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/customizable-home-recommendations-discovery-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/customizable-home-recommendations-discovery-light.webp">
  <img width="657" height="420" style="max-width: min(100%, 657px); height: auto;" loading="lazy" decoding="async" alt="Recommended for you with the Discovery menu open, offering Familiar, Balanced and Explore" src="/features/images/customizable-home-recommendations-discovery-dark.webp">
</picture>

### Grid layout, title lines and thumbnail sizes

<!-- summary: Choose columns, view types, title lines and thumbnail sizes. -->

Choose how many columns video and playlist grids show, or keep **Auto** to fit
them to the window. The **Full width** view type shows one video per row, and
the Playlist layout setting also applies on phones. Subscriptions, History,
Playlists, Search and the other video pages can each have their own view type
under **Layouts per page**. Limit titles in lists and grids to one, two or
three lines, or show them in full. Choose thumbnail sizes independently for
general video browsing and playlist pages, and use **Data saver thumbnails**
always or only on metered networks to reduce image data usage.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/grid-layout-columns-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/grid-layout-columns-light.webp">
  <img width="700" height="182" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Four-column video grid with titles limited to two lines" src="/features/images/grid-layout-columns-dark.webp">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/grid-layout-full-width-phone-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/grid-layout-full-width-phone-light.webp">
  <img width="240" height="420" style="max-width: min(100%, 240px); height: auto;" loading="lazy" decoding="async" alt="Subscriptions feed on a phone with the Full width view type, one video per row" src="/features/images/grid-layout-full-width-phone-dark.webp">
</picture>

### Animated thumbnail previews

<!-- summary: Preview videos by hovering over their thumbnails. -->

Preview videos by hovering over their thumbnails. Set **Thumbnail previews** in
Appearance settings to **Play videos** to play the video itself, muted and
without adding it to your watch history, or turn the previews off.

![Animated thumbnail preview](https://github.com/user-attachments/assets/90d4871b-0add-446e-b4a0-d1461b6d9ca9)

### Full-screen docks

<!-- summary: Open chat, comments, chapters and more next to the video in fullscreen. -->

Open video information, comments, playlists, chapters, live chat, the watch
queue, or Up Next recommendations in rearrangeable full-screen docks. Drag a
dock's edge to make it wider or narrower; the width is remembered, and
double-clicking the edge restores the default. Choose and reorder fullscreen
action buttons in **Customize player** in Player settings, including an
optional shortcut to the download dialog, and choose which player elements stay
visible while playback is paused in Player settings. In portrait on phones,
panels open as full-width bottom sheets that you can drag.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/fullscreen-docks-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/fullscreen-docks-light.webp">
  <img width="672" height="420" style="max-width: min(100%, 672px); height: auto;" loading="lazy" decoding="async" alt="Fullscreen player with the Video information and Chapters docks open beside the video" src="/features/images/fullscreen-docks-dark.webp">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/fullscreen-actions-customizer-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/fullscreen-actions-customizer-light.webp">
  <img width="410" height="300" style="max-width: min(100%, 410px); max-height: 300px;" loading="lazy" decoding="async" alt="Fullscreen action customizer" src="/features/images/fullscreen-actions-customizer-dark.webp">
</picture>

### Customize interface

<!--
summary: Rearrange the navigation, pin playlists and channels, and customize Quick settings and player controls.
aliases: pinned-playlists-and-channels
-->

Customize navigation and Quick settings in the Navigation tab of Appearance
settings, and player controls and fullscreen actions with **Customize player**
in Player settings, with a live preview for each. Add, remove and reorder
navigation destinations for the desktop sidebar and mobile bottom bar. Put each
player control on the control bar, in the player menu, or nowhere, and reorder
the player menu. Reorder the tabs of the Subscriptions page with **Customize
subscription tabs** in Subscription settings.

Pin playlists and channels to the side navigation to open them from any page,
including from a channel's context menu, and drag them into a new order. On
phones, pinned items appear in the More menu.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/user-attachments/assets/87ad1b56-d6b5-479b-8157-057524f2ef2c">
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/user-attachments/assets/662c76b3-0572-42b4-bc54-0f2374888a17">
  <img width="596" height="300" style="max-width: min(100%, 596px); height: auto;" loading="lazy" decoding="async" alt="Control bar tab in Customize player with the Control bar and Player menu sections and the player preview" src="https://github.com/user-attachments/assets/87ad1b56-d6b5-479b-8157-057524f2ef2c">
</picture>

On mobile, keep the bar visible while scrolling, let it float above the page as
a compact, rounded bar, and show labels for all destinations, only the current
page, or none. You can also keep the phone search bar visible in the header and
add back and forward buttons to it. The mobile More menu and context menus
open as bottom sheets; drag their handles down or tap outside to dismiss them.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/customize-navigation-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/customize-navigation-light.webp">
  <img width="512" height="420" style="max-width: min(100%, 512px); height: auto;" loading="lazy" decoding="async" alt="Customize navigation with a reorderable list of sidebar items next to a live preview" src="/features/images/customize-navigation-dark.webp">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/user-attachments/assets/b43212f8-8626-4312-9a1f-95deb3749ea9">
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/user-attachments/assets/8635c38c-b280-4cf3-9c2a-ab82359dd22b">
  <img width="400" height="300" style="max-width: min(100%, 400px); height: auto;" loading="lazy" decoding="async" alt="Floating bottom navigation bar above a list of videos" src="https://github.com/user-attachments/assets/b43212f8-8626-4312-9a1f-95deb3749ea9">
</picture>

### Interface preferences

<!--
summary: Change the font, text size, spacing, icons and animations, and use a custom title bar.
aliases: custom-title-bar
-->

Choose the app font from ten bundled fonts, including the default Geist, Inter,
Roboto, Google Sans and the serif Libron, or search the fonts installed on your
system. **Font size** makes text larger or smaller without zooming the rest of
the interface, and **Spacing** makes lists, menus, the side bar and Settings
more compact or more spacious. Choose whether links are underlined always,
never, or only on hover, and select date and time formats independently of the
app language.

Adjust mouse-wheel and touchpad scroll speed from 25% to 300%, how rounded
interface elements are, and whether overlay scrollbars hide automatically.
Follow your system's reduced-motion preference or turn UI animations on or off,
and only dim the page behind dialogs instead of blurring it, which is lighter on
less powerful devices. Switch between the Material Symbols and Remix Icon packs throughout
the interface.

On desktop, turn on **Use custom title bar** in Layout settings to replace the
system title bar with the tab bar, or with the top navigation when tabs are
elsewhere. Window controls follow the style of Windows, macOS, Plasma or GNOME.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/font-size-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/font-size-light.webp">
  <img width="700" height="252" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Font Size setting at 150% in the Theme settings" src="/features/images/font-size-dark.webp">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/OpenTubeX/media/releases/download/attachments/20261122T112532Z-ui-density-dark-dark-5fc579bc2e.png">
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/OpenTubeX/media/releases/download/attachments/20261122T112532Z-ui-density-light-light-dcc18dbf7a.png">
  <img width="700" height="262" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="History page with Compact density on the left and Comfortable density on the right" src="https://github.com/OpenTubeX/media/releases/download/attachments/20261122T112532Z-ui-density-dark-dark-5fc579bc2e.png">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/interface-date-time-format-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/interface-date-time-format-light.webp">
  <img width="700" height="156" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Date format and Time format settings" src="/features/images/interface-date-time-format-dark.webp">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/OpenTubeX/media/releases/download/attachments/20261025T070602Z-title-bar-dark-dark-f4f597e002.png">
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/OpenTubeX/media/releases/download/attachments/20261025T070602Z-title-bar-light-light-9ebfeaa6d4.png">
  <img width="700" height="64" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Tab bar in place of the system title bar with Plasma-style window controls" src="https://github.com/OpenTubeX/media/releases/download/attachments/20261025T070602Z-title-bar-dark-dark-f4f597e002.png">
</picture>

### Quick settings and profile icons

<!-- summary: Change common settings and switch profiles from the top bar. -->

Access profiles and common preferences from the top bar. Personalize profiles
with built-in icons, emoji, or interactively cropped images. Profile management
has separate customization and subscription tabs, and you can search a
profile's channels. Choose which Quick settings controls appear, including
playback speed, watch history, autoplay, audio-only playback, DeArrow,
translations, privacy preferences, Focus toggles, reduced motion, font size,
and light/dark theme selection. The defaults focus on settings you change often
rather than ones you set once. Controls stay grouped by category; drag to
reorder categories or controls within each group.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/quick-settings-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/quick-settings-light.webp">
  <img width="225" height="420" style="max-width: min(100%, 225px); height: auto;" loading="lazy" decoding="async" alt="Quick settings popover with appearance, playback, content and privacy settings" src="/features/images/quick-settings-dark.webp">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/profile-icon-editor-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/profile-icon-editor-light.webp">
  <img width="700" height="395" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Profile editor with built-in icons, emoji, a custom emoji field, image and initial options, and a live preview" src="/features/images/profile-icon-editor-dark.webp">
</picture>

## SponsorBlock

<!--
icon: skip-forward
summary: Skip sponsors and other segments that the community has marked.
-->

### SponsorBlock side panel and channel exclusions

<!-- summary: See a video's segments in a panel, and stop skipping for chosen channels. -->

Open a side panel with segment details, a temporary auto-skip toggle, and an
option to exclude the current channel from automatic skips. Excluded channels
keep their segments visible on the seekbar. Add channels from a video or
manage the list in SponsorBlock settings.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/sponsorblock-panel-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/sponsorblock-panel-light.webp">
  <img width="427" height="420" style="max-width: min(100%, 427px); height: auto;" loading="lazy" decoding="async" alt="SponsorBlock side panel listing color-coded segments with the automatic skip switch and the Whitelist channel button" src="/features/images/sponsorblock-panel-dark.webp">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/sponsorblock-excluded-channels-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/sponsorblock-excluded-channels-light.webp">
  <img width="700" height="317" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Excluded channels in SponsorBlock settings with three excluded channels" src="/features/images/sponsorblock-excluded-channels-dark.webp">
</picture>

### SponsorBlock enhancements

<!-- summary: See segment chapters, highlights and colors, and unskip with one click. -->

Display SponsorBlock community-contributed chapters, including Highlight and
Hook/Greetings segments, full-video labels and mute segments in the player.
Hover over a seekbar segment to see its category label, and choose a color for
each segment category from palettes such as Catppuccin or Dracula. Tooltips let
you unskip a segment to replay it, skip it again, or decide before a segment is
skipped.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/sponsorblock-seek-bar-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/sponsorblock-seek-bar-light.webp">
  <img width="700" height="131" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Seek bar with colored SponsorBlock segments and a tooltip naming the hovered segment" src="/features/images/sponsorblock-seek-bar-dark.webp">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/sponsorblock-skip-notice-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/sponsorblock-skip-notice-light.webp">
  <img width="700" height="150" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Sponsor Skipped notice above the player controls with an Unskip button" src="/features/images/sponsorblock-skip-notice-dark.webp">
</picture>

### SponsorBlock submission

<!-- summary: Submit and correct segments right from the player. -->

Submit SponsorBlock segments, including mute segments, directly from the
player and review your submissions, contributed skips, and time saved. Correct
an existing segment from the info panel or a skipped notice: vote for a
different category, or copy and downvote the segment to edit its timings
before submitting a replacement. Press <kbd>;</kbd> to start or end a segment
and <kbd>'</kbd> to open the submission menu. You can change both shortcuts.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/sponsorblock-submission-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/sponsorblock-submission-light.webp">
  <img width="373" height="420" style="max-width: min(100%, 373px); height: auto;" loading="lazy" decoding="async" alt="SponsorBlock panel with your contribution stats and a segment being changed to another category with Submit category vote and Copy and downvote" src="/features/images/sponsorblock-submission-dark.webp">
</picture>

## Accounts, privacy and data

<!--
icon: lock-keyhole
summary: Sync privately, keep your data, and stay in control of it.
-->

### Encrypted sync

<!-- summary: Sync your library and settings between devices with end-to-end encryption. -->

Synchronize subscriptions, RSS feeds, channels you follow on other platforms,
playlists, watch and search history, pinned comments, saved channel settings,
profiles, tabs, notifications, and settings with end-to-end encryption. New
accounts get a random 12-word recovery phrase as their privacy passphrase, so
your data is protected by a passphrase nobody can guess. Self-hosted sync
servers can offer single sign-on through an OIDC provider
such as Authelia.

Sync sends changes as they happen, and the Android app keeps syncing in the
background, even after you close it. Account activity shows
which device added, removed, or changed items, and **Open on another device**
sends a video to another device from video cards or tab context menus. On
desktop, send several selected video tabs together. Clear the account activity
list on this device while keeping newer activity and other devices' lists.
Upcoming live-stream and premiere reminders
can also sync across desktop and mobile when notifications are allowed on the
receiving device.

**Watch stats** sync is enabled by default in **Accounts & sync** settings;
turn it off to keep statistics on this device. **Search history** sync stays
off until you turn it on. Add another device by scanning a QR code or entering
a text code without typing the account password or privacy passphrase on it.
Either device can show the code, so a connected computer without a camera can
still add a phone. Follow [Sync between
devices](/docs/sync/) for setup, pairing, and recovery limitations.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/highlight-sync-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/highlight-sync-light.webp">
  <img width="672" height="420" style="max-width: min(100%, 672px); height: auto;" loading="lazy" decoding="async" alt="Accounts and sync settings connected to a sync server, with the sync switches, account actions and the list of devices" src="/features/images/highlight-sync-dark.webp">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/user-attachments/assets/3ddee31f-b82d-4755-b2ee-821da774095b">
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/user-attachments/assets/5ab5391f-cde8-44db-abe4-901e24afadc2">
  <img width="568" height="300" style="max-width: min(100%, 568px); height: auto;" loading="lazy" decoding="async" alt="Account activity describing changes made on another device" src="https://github.com/user-attachments/assets/3ddee31f-b82d-4755-b2ee-821da774095b">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/encrypted-sync-pairing-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/encrypted-sync-pairing-light.webp">
  <img width="516" height="420" style="max-width: min(100%, 516px); height: auto;" loading="lazy" decoding="async" alt="Pair with an existing device dialog with a pairing QR code, a text code option and the code's expiry time" src="/features/images/encrypted-sync-pairing-dark.webp">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/user-attachments/assets/5e16e924-3f7d-4229-b738-cee4d9bcfe09">
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/user-attachments/assets/b9120e8c-49c4-401d-ade3-624e8577a3cf">
  <img width="594" height="300" style="max-width: min(100%, 594px); height: auto;" loading="lazy" decoding="async" alt="Sync settings with a Log in with Authelia button" src="https://github.com/user-attachments/assets/5e16e924-3f7d-4229-b738-cee4d9bcfe09">
</picture>

### Optional YouTube account

<!-- summary: Sign in to comment, like and sync with YouTube, or never sign in at all. -->

Sign in with a YouTube account in **Accounts & sync** settings to comment,
reply, and edit or delete your own comments, with @mention suggestions, switch
between your account's channels, and see your YouTube recommendations on Home.
Comment on posts, vote in polls, answer quizzes, and like or dislike videos,
posts, and comments. OpenTubeX remembers what you liked and voted for, and by
default only shows the likes you made in OpenTubeX. Separate switches can keep your
subscriptions and playlists in sync with YouTube in both directions, including
Watch later and Liked videos, add watched videos to your YouTube history, show
the likes and dislikes you made in other YouTube apps, and notify you about
replies to comments you posted in OpenTubeX. Each sign-in
starts with all of them off. You can also import your YouTube watch history.

Videos YouTube blocks for signed-out viewers, for example with an IP block or a
"not a bot" check, can play with your account: choose **Retry with YouTube
account** on the error, or turn on **Automatically play blocked videos with
this account**. Searches that YouTube age-restricts can be retried with your
account too.

You approve the sign-in on Google's website, so OpenTubeX never sees your
password, and the sign-in stays on the device without being synced or backed
up. Where a system keychain is available, it encrypts the sign-in, like your
sync, proxy and server credentials. Google can restrict or ban accounts that
use unofficial apps, but no account is known to have been banned just for using
a third-party YouTube app. If losing your account would be a serious problem
for you, consider signing in with a separate one. Available on desktop and in
the mobile apps.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/youtube-account-comments-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/youtube-account-comments-light.webp">
  <img width="700" height="307" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Comments while signed in, with the account avatar beside the Add a comment box" src="/features/images/youtube-account-comments-dark.webp">
</picture>

### Profiles with separate data or settings

<!-- summary: Give each profile its own data, its own settings, or both. -->

Profiles can keep their data, their settings, or both separate. With separate
data, a profile has its own subscriptions, watch and search history,
playlists, watch statistics and queue. With separate settings, changes only
apply to that profile, so a car profile can hide comments and live chat while
sharing your subscriptions.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/user-attachments/assets/0e322ee9-6374-4c60-8b1f-2f272f4e2aed">
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/user-attachments/assets/7bbfcbe6-d40a-4219-b416-640c9dad49e7">
  <img width="456" height="300" style="max-width: min(100%, 456px); height: auto;" loading="lazy" decoding="async" alt="Creating a profile with Keep data separate and Keep settings separate" src="https://github.com/user-attachments/assets/0e322ee9-6374-4c60-8b1f-2f272f4e2aed">
</picture>

### IP block recovery script

<!--
summary: Run a script and reload the video when YouTube blocks your IP.
platforms: Desktop
-->

On desktop, set a script to run when YouTube blocks your IP. OpenTubeX waits for the script to finish, then reloads the video.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/ip-block-recovery-script-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/ip-block-recovery-script-light.webp">
  <img width="700" height="182" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="IP block recovery script setting in Advanced settings with a script path and buttons to clear or choose it" src="/features/images/ip-block-recovery-script-dark.webp">
</picture>

### Use your own Yattee server

<!-- summary: Load videos, channels and comments from your own Yattee server. -->

Connect your own [Yattee server](/docs/yattee-server/) in Advanced settings to
load videos, channels, search results and comments from it. You can also
stream videos through the server.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/yattee-server-test-connection-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/yattee-server-test-connection-light.webp">
  <img width="700" height="350" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Yattee server settings with the server address, sign-in fields and a successful connection test" src="/features/images/yattee-server-test-connection-dark.webp">
</picture>

### Authenticated playback

<!-- summary: Play age-restricted and members-only videos with your cookies. -->

Retry age-restricted and members-only videos through yt-dlp with cookies from
a browser or file. Configured cookies can also request account-only formats
for any video. Choose whether yt-dlp uses them for playback, downloads, and
subtitles, which include transcripts and automatic caption translations.
On desktop and Android, age-restricted or empty Local API searches can
be retried with your configured yt-dlp cookies when family-friendly search is
off. Android uses your saved YouTube session.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/user-attachments/assets/c9e6b26c-1986-4f74-b1b3-575763682b4b">
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/user-attachments/assets/ddb917d5-071f-4541-85d1-2d374eb3e217">
  <img width="700" height="136" style="max-width: min(100%, 700px); max-height: 136px;" loading="lazy" decoding="async" alt="Empty search with an age-restriction hint and cookie retry" src="https://github.com/user-attachments/assets/c9e6b26c-1986-4f74-b1b3-575763682b4b">
</picture>

<img width="600" height="352" style="max-width: min(100%, 600px); height: auto;" loading="lazy" decoding="async" alt="Age-restriction error in the player with a Try with configured cookies button" src="/features/images/authenticated-playback-age-restricted.webp">

### Local metadata history

<!-- summary: Keep track of how video titles, thumbnails and descriptions change. -->

Optionally keep a local history of video titles, thumbnails, and descriptions,
then review how they changed over time.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/metadata-history-dialog-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/metadata-history-dialog-light.webp">
  <img width="700" height="350" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Metadata history dialog with a video's earlier titles, thumbnails and descriptions and when each was recorded" src="/features/images/metadata-history-dialog-dark.webp">
</picture>

### Import from YouTube Takeout and other apps

<!--
summary: Bring your data over from YouTube Takeout, NewPipe, LibreTube, Piped and Invidious.
aliases: repair-playlist-metadata
-->

Import subscriptions, watch history, search history, and playlists directly
from a YouTube Takeout ZIP. Select the categories you want to bring in without
extracting the archive or importing each file separately. Before confirming,
preview new, existing, and skipped records and see which data will merge or be
replaced. Playlist titles and descriptions are preserved without Takeout's
export-file suffixes. Exports in any language are recognized.

The playlist import in Data settings also accepts several Takeout playlist CSVs at once. Pick
`playlists.csv` with them to keep their original titles and descriptions.

Import a NewPipe backup ZIP in one go, subscriptions, history, playlists and
searches from [LibreTube](https://github.com/libre-tube/LibreTube), playlists
from Piped, and history and playlists from Invidious. **Repair** on the
History and Playlists pages then loads missing video details.

Repair keeps playlist order, existing details and watch progress, shows its
progress, can be cancelled, and can use your configured yt-dlp cookies.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/user-attachments/assets/a5a5c086-5aa1-4b85-b4f7-b21a502713e1">
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/user-attachments/assets/642db563-a423-4d80-b1d8-4445ea0626c0">
  <img width="319" height="300" style="max-width: min(100%, 319px); height: auto;" loading="lazy" decoding="async" alt="Preview record counts and merge or replacement effects before importing selected backup or Takeout data" src="https://github.com/user-attachments/assets/a5a5c086-5aa1-4b85-b4f7-b21a502713e1">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/user-attachments/assets/b8eb6ba1-f713-497a-a47c-8a977b6f4a1f">
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/user-attachments/assets/61facc94-f4ab-48c4-a307-1e6d7f7d4019">
  <img width="290" height="300" style="max-width: min(100%, 290px); height: auto;" loading="lazy" decoding="async" alt="Repair Playlists dialog with individual selection, Select all, and optional configured cookies" src="https://github.com/user-attachments/assets/b8eb6ba1-f713-497a-a47c-8a977b6f4a1f">
</picture>

### Complete ZIP backup

<!-- summary: Back up everything in one ZIP file, also on a schedule. -->

Export profiles, playlists, watch and search history, watch statistics, and
transferable settings in one ZIP file. Choose which categories to export or
restore. Before importing, preview record counts and each category's merge or
replacement behavior. On desktop, schedule complete backups to a chosen folder
and limit how many are kept. Storage settings show how much space OpenTubeX
uses and clean individual caches or saved data.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/zip-backup-export-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/zip-backup-export-light.webp">
  <img width="282" height="420" style="max-width: min(100%, 282px); height: auto;" loading="lazy" decoding="async" alt="Backup export with category checkboxes and an Export selected data button" src="/features/images/zip-backup-export-dark.webp">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/zip-backup-scheduled-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/zip-backup-scheduled-light.webp">
  <img width="700" height="312" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Scheduled backups settings with a backup folder, a weekly schedule and the number of backups to keep" src="/features/images/zip-backup-scheduled-dark.webp">
</picture>

## Downloads

<!--
icon: download
summary: Save videos, audio and playlists to watch offline.
-->

### Download support

<!-- summary: Download videos, audio, playlists and subtitles in the quality you choose. -->

Use yt-dlp for reliable playback and advanced video, audio, and playlist
downloads. Download subtitles separately as SRT, VTT, ASS, or LRC files, and
manage active and completed downloads from a dedicated page. On desktop and
mobile, paste an individual supported media URL from another site into
Downloads or use the download action on its Watch page. The Download buttons
and the Download entry in context menus list your download templates, with the
last used one marked, to start a download right away. Choose which videos of a
playlist to download, and follow each running video's progress. Downloaded
videos show a badge on their thumbnails and play from the saved file instead of
streaming. On phones and tablets, share downloaded files with other apps.

The download dialog lists the resolutions, audio tracks and subtitle languages
a video actually has, with an estimated file size for each resolution and audio
format. Pick several audio tracks to get them in one file, each labeled with its
language. Turn on **Remove downloads after watching** in Downloads settings to
clean up video and audio downloads you've watched.

Save a video's thumbnail from its menu or the watch page, named with a pattern
you choose in Downloads settings.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/downloads-page-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/downloads-page-light.webp">
  <img width="644" height="420" style="max-width: min(100%, 644px); height: auto;" loading="lazy" decoding="async" alt="Downloads page with two downloads in progress and two finished downloads" src="/features/images/downloads-page-dark.webp">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/downloads-add-url-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/downloads-add-url-light.webp">
  <img width="452" height="225" style="max-width: min(100%, 452px); height: auto;" loading="lazy" decoding="async" alt="Add download dialog with a video address from another site" src="/features/images/downloads-add-url-dark.webp">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/download-dialog-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/download-dialog-light.webp">
  <img width="700" height="285" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Download dialog listing a video's resolutions with their estimated sizes next to the audio tracks picker" src="/features/images/download-dialog-dark.webp">
</picture>

### Offline playback queue

<!--
summary: Queue downloaded videos and watch them without a connection.
platforms: Desktop, Android
-->

On desktop and Android, add downloaded videos or audio to the watch queue and
play them in order without an internet connection. Available files from a
downloaded playlist are added in playlist order. iOS downloads use a separate
native player and do not support this queue action. On Android, queued
downloads continue while the phone is locked, including when automatic video
startup is disabled.

When the connection drops, the watch page switches Up Next to **Available
offline**, with saved thumbnails to help you choose another download.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/offline-playback-queue-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/offline-playback-queue-light.webp">
  <img width="700" height="394" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Watch page playing a downloaded video offline, with an Available offline list of other downloads" src="/features/images/offline-playback-queue-dark.webp">
</picture>

### Automatic downloads and download queue

<!-- summary: Download new uploads automatically, and limit what the queue uses. -->

Automatically download new uploads from selected channels with per-channel
templates and filters. A persistent queue provides concurrency and bandwidth
limits, and <kbd>Ctrl</kbd> / <kbd>Cmd</kbd> + <kbd>J</kbd> opens Downloads.
Automatic downloads can wait until the device is charging, or on Android until
it is on an unmetered network, and can save the thumbnails of new uploads with
or without the videos.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/automatic-downloads-channel-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/automatic-downloads-channel-light.webp">
  <img width="610" height="420" style="max-width: min(100%, 610px); height: auto;" loading="lazy" decoding="async" alt="Automatic download settings for a channel with its template, video types and filters" src="/features/images/automatic-downloads-channel-dark.webp">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/download-queue-limits-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/download-queue-limits-light.webp">
  <img width="700" height="159" style="max-width: min(100%, 700px); height: auto;" loading="lazy" decoding="async" alt="Download queue settings with the number of concurrent downloads and a bandwidth limit" src="/features/images/download-queue-limits-dark.webp">
</picture>

## Platforms

<!--
icon: monitor-smartphone
summary: Use OpenTubeX on your computer, phone, tablet or TV, or in the browser.
-->

### Mobile app support

<!-- summary: Android and iOS apps with background playback, downloads and sync. -->

Mobile apps for phones and tablets, with background playback, offline
downloads, touch controls and sync with desktop devices. Android builds and
experimental iOS/iPadOS builds are available. Lite Android APKs of about
16 MiB leave out downloads and other yt-dlp features for devices with little
storage. Long-press a video and choose **Play in Background** to listen to it
in the mini player while you keep browsing. On Android, swiping back slides
the page away and returns to the previous page at the same spot without
loading it again. Haptic feedback can follow Android's touch feedback setting
or be turned off. An optional Android app lock asks for your fingerprint, face
or screen lock when you return to OpenTubeX. On Android, the update prompt
installs new versions inside the app, or opens F-Droid or Obtainium if you
installed OpenTubeX from there.

<div class="feature-media-row">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/mobile-app-subscriptions-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/mobile-app-subscriptions-light.webp">
  <img width="201" height="420" style="max-width: min(100%, 201px); height: auto;" loading="lazy" decoding="async" alt="Phone layout with the Subscriptions feed and the bottom navigation bar" src="/features/images/mobile-app-subscriptions-dark.webp">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/features/images/mobile-app-mini-player-dark.webp">
  <source media="(prefers-color-scheme: light)" srcset="/features/images/mobile-app-mini-player-light.webp">
  <img width="201" height="420" style="max-width: min(100%, 201px); height: auto;" loading="lazy" decoding="async" alt="Phone layout with the mini player above the bottom navigation bar" src="/features/images/mobile-app-mini-player-dark.webp">
</picture>

</div>

### TV apps

<!-- summary: A layout made for the remote on Android TV, Google TV and Apple TV. -->

OpenTubeX runs on Android TV and Google TV with a layout made for the remote: a
navigation rail, rows of large cards, and fullscreen playback with what plays
next. Holding the center button opens menus. TV boxes that run regular
Android switch to this layout once you press the remote's arrow keys. An
experimental Apple TV app pairs with a device that already syncs to bring over
your subscriptions, history and playlists, then browses, searches and plays
videos with captions.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/user-attachments/assets/3810984b-9107-4463-8a36-23f1b95cacb8">
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/user-attachments/assets/a333f24c-83c9-4138-810f-eb031b869bfd">
  <img width="533" height="300" style="max-width: min(100%, 533px); height: auto;" loading="lazy" decoding="async" alt="The TV layout's navigation rail beside the subscription feed" src="https://github.com/user-attachments/assets/3810984b-9107-4463-8a36-23f1b95cacb8">
</picture>

### Home screen widgets

<!--
summary: Resume videos, see your watch time and play downloads from widgets.
platforms: Android, iOS
-->

Add **Continue watching**, **Watch time**, **Recent downloads** and **Quick
access** widgets on Android and iOS. Continue watching resumes your latest
unfinished videos where you left off, Watch time shows your last 7 days of
watching, Recent downloads plays downloads offline, and Quick access opens up
to four pages you choose. The widgets make no network requests of their own.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/user-attachments/assets/d5311e11-fba0-4cb4-9d20-a98f7efea0a6">
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/user-attachments/assets/57414b4b-5b1d-444e-a2a8-6d549b2df8db">
  <img width="300" height="300" style="max-width: min(100%, 300px); height: auto;" loading="lazy" decoding="async" alt="Watch time, Recent downloads and Quick access home screen widgets" src="https://github.com/user-attachments/assets/d5311e11-fba0-4cb4-9d20-a98f7efea0a6">
</picture>

### Experimental iPhone and iPad app

<!-- summary: Use OpenTubeX on iPhone and iPad, with on-device playback and downloads. -->

Use OpenTubeX on iOS and iPadOS 17.4 or later with touch controls, background
playback, and on-device yt-dlp playback and downloads. Bundled FFmpeg supports
download templates, audio conversion, clipping, metadata, and artwork.
Experimental builds are available as unsigned IPAs that you sign and sideload
with an Apple Account.

<img width="169" height="300" style="max-width: min(100%, 169px); max-height: 300px;" src="/features/images/ios-iphone-playback.webp" alt="OpenTubeX Watch page playing a video on iPhone">

### Share menu actions

<!--
summary: Save, queue or download videos right from the system share menu.
platforms: Android, iOS
-->

Save videos to Favorites or a playlist, add them to the queue, or download them
right from the system share menu on Android and iOS. Android does it without
opening the app; on iOS, saves and queue additions finish the next time you
open OpenTubeX. Sharing a link to OpenTubeX itself on Android lets you choose
what to do with it. Shared links from other sites open with yt-dlp, and full
builds can open video links from sites such as Instagram, TikTok and Reddit
directly in the app.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://github.com/user-attachments/assets/4866c6d2-e78d-4963-b90a-806459e47df5">
  <source media="(prefers-color-scheme: light)" srcset="https://github.com/user-attachments/assets/5d48c447-b0c4-44a1-8f1b-49953c88cee2">
  <img width="244" height="300" style="max-width: min(100%, 244px); max-height: 300px;" loading="lazy" decoding="async" alt="Quick actions for a YouTube link shared to OpenTubeX on Android" src="https://github.com/user-attachments/assets/4866c6d2-e78d-4963-b90a-806459e47df5">
</picture>

<img width="360" height="300" style="max-width: min(100%, 360px); height: auto;" loading="lazy" decoding="async" src="https://github.com/user-attachments/assets/4b6ae74c-509f-499f-a52a-ff91ebd3f4e7" alt="OpenTubeX entries in the Android share menu">

### Web app you can host yourself

<!-- summary: Try OpenTubeX in your browser, or host the web app yourself. -->

Try OpenTubeX in the browser with the [web demo](/demo/), or
[host the web app yourself](/docs/self-hosting/) with Podman or Docker, with
its own Invidious server or without one. The OpenTubeX Local API browser
extension lets the web app, including the web demo, load videos straight from
YouTube. Your library stays in each browser. Downloads need the installed app.
