---
title: What's new in 0.1.0-alpha.17
description: "MiniMax H3 Base fp8 on NVIDIA: SGLang stays loaded between runs, Turbo 4, clearer errors."
sidebar:
  label: What's new
  order: 6
---

0.1.0-alpha.17 is out, released on 14 December 2026 as a pre-release. Get it from
[GitHub releases](https://github.com/janishar/helmstudio/releases). On a Mac from 0.1.0-alpha.2 on, choose
**Check for updates…** in the app's menu. New installs: [Install and run](/start/install/).

## MiniMax H3 on NVIDIA

- **Base fp8** keeps its SGLang server loaded between runs of the same model and LoRA: no restart before each shot.
  The Hosts card shows it as a resident component; progress counts the run's own steps.
- **Turbo** and **Turbo 4** LoRAs run on Base fp8 (Turbo 4: References, 4 steps).
- A shot is no longer slowed by unloading the model it is about to use.
- A 15 s shot runs at 345 frames, SGLang's longest, instead of being refused.
- A missing model file or a missing torch install is named at once.

See [MiniMax H3](/models/minimax-h3/).

# Earlier: 0.1.0-alpha.16

Released on 13 December 2026.

## Slow-mo fill

Slow a video clip down and a popup asks how to fill the new frames: **Repeat frames**, **RIFE** (the default) or
**GIMM-VFI** (**Best**). A bar runs on the clip while it renders. The original take stays; fills are versions you can
switch between or delete (**Delete unused…**). A plain edge drag past the take's end opens the same popup. See
[Timeline](/studio/timeline/#slow-mo-fill) and [Magic](/studio/magic/#slow-mo-fill).

## Assistant background runs

**Stop** frees the [Assistant](/studio/assistant/#background-runs) at once and the run goes on. A wait past 20 s moves
to the background. A result card shows when it ends; in Auto the Assistant carries on, otherwise press **Continue**.

## ACE Music V1 Flash

[ACE Music V1 Flash](/models/ace-music/) is a new song model and Create's default: songs up to 10 minutes with a score,
**Cover**, **Retake** and score edits. On a Mac. ACE-Step 1.5 stays for the Mixer, a take's **Cover…** and Repaint,
Extend and Lego.

## Export

- An **Upscale** card with **Auto**, **Off**, **Fast**, **Sharp**, **Natural** (Mac only) and **Best** (SeedVR2), each
  with its time.
- **Save to**: **Gallery** or **Download**. Download keeps no take.

See [Export](/studio/timeline/#export).

## Models

- **[LTX-2.5](/models/ltx/#int8-files-on-disk)**: the Mac download fetches `int8` files from helmstudio's Hugging Face
  repo. The `bf16` files are an optional add-on; **Quality** and **Low memory** are greyed without them. Long clips
  decode in tiles, so a 13.4 s clip at 960 × 512 is no longer refused.
- **[MiniMax H3 Image](/models/minimax-h3-image/#memory-and-speed)**: references shrink to fit memory, never below
  1024 pixels.

## Storage

[Settings › Storage](/studio/settings/#storage) shows how much disk models, takes, the database and caches use.

## Mixer

- [EQ](/studio/mixer/): **12** or **48 dB** cut slopes, and Q by drag.
- **Snap**: clips and their edges snap to the playhead and to other clips.

## Music video skill

A [Music video](/plugins/skills/) skill, on by default. The Assistant makes a music video from a song on a Magic board.

## Fixes

- **Magic**: a shot's reference strip shows each frame panel's own picture. Keyframes times scale to the clip. The shot
  dialog's takes show 5 a row.
- **Timeline**: snap reaches 8 px, as the Mixer's.
- **Slow-mo fill**: never blends across a hard cut inside a take; the nearer real frame repeats there.
- **Magic and Timeline**: the player no longer goes black and jumps on a slowed shot.

## Known limits in 0.1.0-alpha.16

- ACE Music V1 Flash is tested on a Mac only.
- Slow-mo fill is tested on a Mac only. GIMM-VFI takes minutes for a few seconds of video.
- Assistant background runs were not tried end to end on a real project before the release.
- Natural upscale is Mac only. Fast, Sharp and Best are untested on NVIDIA.
- The rest are as in 0.1.0-alpha.15.

## Earlier releases

- **0.1.0-alpha.15:** [Ideogram 4.6](/models/ideogram/), `int8` weights on disk for MiniMax H3, MiniMax H3 Image and
  LTX-2.5, a [YuE2](/models/yue2/) Length cap, and the [Long songs](/plugins/skills/) skill.
- **0.1.0-alpha.14:** [YuE2](/models/yue2/) songs up to about 12 minutes with an editable score and covers, song
  style as [Tags or Text](/studio/create/#style-as-tags-or-text), [turning a model off](/studio/models/#turn-a-model-off),
  and FLAC and 300 MB [audio uploads](/studio/gallery/#upload).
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

Every change is in the [changelog](https://github.com/janishar/helmstudio/blob/v0.1.0-alpha.16/CHANGELOG.md).
