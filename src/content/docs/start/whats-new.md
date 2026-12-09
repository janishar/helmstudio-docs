---
title: What's new in 0.1.0-alpha.14
description: "YuE2 songs up to about 12 minutes, turning a model off, and FLAC and larger audio uploads."
sidebar:
  label: What's new
  order: 6
---

0.1.0-alpha.14 is out, released on 9 December 2026 as a pre-release. Get it from
[GitHub releases](https://github.com/janishar/helmstudio/releases). On a Mac from 0.1.0-alpha.2 on, choose
**Check for updates…** in the app's menu. New installs: [Install and run](/start/install/).

## YuE2 songs

[YuE2](/models/yue2/) (YuE2-3B) is a third song model on Create, after MiniMax Music 3 and ACE-Step.

- Full songs with vocals, up to about 12 minutes, from a style and lyrics. The lyrics set the length.
- A **Plan** chip: **Full** (melody and chords), **Melody** or **Off**.
- **Edit score…** on a take: change the tempo, sections or the score, then **Render** a new version. See
  [Edit the score](/models/yue2/#edit-the-score).
- **YuE2 Cover**: a song in a new style, its melody read by SheetSage2 (the **Covers** add-on). Source and dev
  installs only. See [Cover a song](/models/yue2/#cover-a-song).
- **YuE2 Score** renders an edited score.
- In the [Mixer](/studio/mixer/#regenerate-part), **New take** and **Cover** on a YuE2 song run on YuE2.


## Song style as Tags or Text

A **Tags | Text** toggle on the style field. **Text** keeps line breaks, for long structured captions, and grows up to
8 lines so the composer fits the screen. See [Style as Tags or Text](/studio/create/#style-as-tags-or-text).

## Turn off a model

**Turn off** a model on the Models page or in its card's menu. Its workflows and presets leave Create, Magic, the
Mixer, the pickers, the Assistant and helm mcp until you turn it on again. In the Mixer, each Regenerate item greys
only when its own model is off. See [Turn a model off](/studio/models/#turn-a-model-off).

## Audio uploads

- Up to 300 MB (was 50 MB).
- **FLAC** is accepted.
- An Apple Lossless .m4a becomes a FLAC, so it plays in the browser.

See [Upload](/studio/gallery/#upload).

## Elsewhere

- **[MiniMax Music 3](/models/minimax-music3/#write-the-style)**: a guide to the maker's caption format (one voice kept
  by its label, a timeline line per lyric tag), and [songs over 5 minutes](/models/minimax-music3/#songs-over-5-minutes)
  as parts.
- **[helm mcp](/mcp/tools/)**: `get_score`, `render_score` and `edit_model` (turn a model off or on); `regenerate_part`
  takes `variant: yue2`; `upload` takes FLAC.
- **Fixes**: the Mac app's mlx and code runners start again (also in 0.1.0-alpha.13.1).

## Known limits in 0.1.0-alpha.14

- YuE2 is tested on a Mac only, not on NVIDIA. A song takes about 1.3 to 2 times its length on an M5 Pro; longer songs are slower.
- On a short window (about 650 px tall), the Create composer still scrolls a little.
- The Mixer's EQ has no 12 or 48 dB cut slopes yet.
- Image → SVG and the ACE-Step bases are tested on a Mac only, not on NVIDIA.
- Code shots render only on a Mac, not yet with the Windows and Linux `compose.yml`; 3D styles need a GPU host.
- The rest are as in 0.1.0-alpha.10.

## Earlier releases

- **0.1.0-alpha.13:** the [Mixer](/studio/mixer/), [Image → SVG](/studio/create/#image-to-svg), the
  [Vector](/studio/code-shots/#vector) code style, the ACE-Step 2B and XL bases, and video and any PDF for the
  [Assistant](/studio/assistant/#attach-takes-and-files). Its fix release, 0.1.0-alpha.13.1, starts the Mac app's mlx
  and code runners again.

- **0.1.0-alpha.12:** a redesigned studio, a **Star** on every take, files for the
  [Assistant](/studio/assistant/#attach-takes-and-files), and a new [Export](/studio/timeline/#export) dialog.

- **0.1.0-alpha.11:** [Code shots](/studio/code-shots/), videos an AI writes as code in 16 styles; Export settings
  with presets; Gallery [name stacks](/studio/gallery/#name-stacks); and Magic's **Send** and **Export**.
- **0.1.0-alpha.10:** Magic in a film's order: script, breakdown, [Look book](/studio/magic/#look-book),
  [sheets](/studio/magic/#sheets), [storyboard panels](/studio/magic/#storyboard-panels) and an animatic before any
  shot; **What went in** on every take; a one-screen block dialog; ACE-Step 1.5 XL sft; and 10-minute voice-overs.
- **0.1.0-alpha.9:** [Revoice and Upscale](/studio/revoice-upscale/), a calmer [Gallery](/studio/gallery/) with
  stacks and filters, MiniMax H3 [References](/studio/magic/#references) on Magic, a shot's own sound, **Turn off**
  for blocks, lanes and clips, and an Assistant that drives the whole app and checks its work.
- **0.1.0-alpha.8:** change a Magic board's or a sequence's size and frame rate after it is made
  ([Canvas](/studio/magic/#change-the-size-or-frame-rate), [Sequence settings](/studio/timeline/#sequence-settings)),
  each shot's own [Fit and Time](/studio/magic/#picture-and-time), takes show their size and length, and Magic
  remembers its zoom.
- **0.1.0-alpha.7:** a fix release: MiniMax H3 and ZONOS3 in the Mac app, and the Assistant no longer stops while
  other runs finish.
- **0.1.0-alpha.6:** [Magic](/studio/magic/) and its director [Assistant](/studio/assistant/#on-a-magic-board), an
  Assistant that [watches and listens](/studio/assistant/#watch-and-listen), audio fades, crossfades and ducking,
  music and sound effects on [Create](/studio/create/), several [model folders](/studio/models/#model-folders) per
  host, a one-panel rail, and clearer error states.
- **0.1.0-alpha.5:** a movable [Assistant](/studio/assistant/#move-it), setting popups and **All settings** on
  [Create](/studio/create/), **Clone** and self-named sequences on the [Timeline](/studio/timeline/), helmstudio's own
  right-click menus across the app, and host memory **Automatic** or **Custom** in [Settings › Hosts](/studio/settings/#hosts).
- **0.1.0-alpha.4:** Hub and System (now [Settings](/studio/settings/)) in the rail for admins, the
  [Assistant](/studio/assistant/) for everyone with a one-step setup, a default model for pipelines (**Hub › In
  pipelines**), your Claude subscription with no key to paste, and install on Windows and Linux with Docker (one
  `compose.yml` per release; Windows is untested).
- **0.1.0-alpha.3:** an optional plugin to use your own Claude plan on the Mac, off by default.
- **0.1.0-alpha.2:** a much stronger [Assistant](/studio/assistant/) (full screen or a small bar, `@` to hand it
  takes, it sees images, **Auto mode**, shot lists that stick), [plugins](/plugins/) with
  [Web search](/plugins/web-search/), [skills](/plugins/skills/) and [Media tools](/plugins/media-tools/), render
  times on every take, a faster Gallery, and a Mac app that updates itself.

Every change is in the [changelog](https://github.com/janishar/helmstudio/blob/v0.1.0-alpha.14/CHANGELOG.md).
