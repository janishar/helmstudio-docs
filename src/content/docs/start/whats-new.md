---
title: What's new in 0.1.0-alpha.15
description: "Ideogram 4.6, int8 weights on disk for MiniMax H3 and LTX-2.5, and a Length cap for YuE2."
sidebar:
  label: What's new
  order: 6
---

0.1.0-alpha.15 is out, released on 12 December 2026 as a pre-release. Get it from
[GitHub releases](https://github.com/janishar/helmstudio/releases). On a Mac from 0.1.0-alpha.2 on, choose
**Check for updates…** in the app's menu. New installs: [Install and run](/start/install/).

## Ideogram 4.6

[Ideogram 4.6](/models/ideogram/) Dev is a new image model, strong at text in the picture.

- Text to image, and edits with up to 8 references, in one workflow.
- A colour **Palette**, up to 16 swatches, with **From image**.
- A [caption editor](/models/ideogram/#caption-editor) (**Fields** or **JSON**) with layout boxes on the stage and,
  for edits, instruction lists.
- **Steps** 12, or Turbo 8 or 4 (the TurboTime add-on).
- Sizes up to 4K and 6:1.
- **Use in › Edit · Ideogram 4.6**, [Magic](/studio/magic/), the [Assistant](/studio/assistant/) and
  [helm mcp](/mcp/tools/).
- A set caption greys **No enhance** on (**Caption set**); **Reset** the caption to use Enhance.

See [Ideogram on Create](/studio/create/#ideogram).

## int8 weights on disk

- [MiniMax H3](/models/minimax-h3/) and [MiniMax H3 Image](/models/minimax-h3-image/) have a **Base · int8**
  variant, the default on a Mac: about half the disk and much faster loads. It downloads from helmstudio's Hugging
  Face repos.
- **Base** of both now downloads from the official repos. Shared parts are linked, not fetched twice.
- [LTX-2.5](/models/ltx/#int8-files-on-disk) reads `int8` files on a Mac when they are on disk.

## YuE2 Length

[YuE2](/models/yue2/) has a **Length** cap per song: the Length chip, `helm run` and `helm mcp`. A song stops with its
words and can stay under the length where words blur.

## Long songs

A [Long songs](/plugins/skills/) skill, off until turned on. The Assistant makes a song longer than one run from your
own words: split into parts, one style and seed, a voice test, then the parts joined and matched in the
[Mixer](/studio/mixer/).

## Fixes

- **Mixer**: Regenerate runs on the latest mix instead of refusing "mix changed since you opened it". Export shows its
  progress and can't start twice.
- **Create**: YuE2 shows once in the Music model list. One failed or stopped run shows its tile alone; **N failed ·
  Clear** shows from 2.
- **Magic**: an asset sheet made by the Assistant or helm mcp keeps its model, size, boxes and detail.
- **Ideogram**: Enhance no longer fails. In the caption editor the fields grow and expand, **All settings** and the
  tabs work while it is open, the colour wheel adds one swatch, and **Run** is full size.

## Known limits in 0.1.0-alpha.15

- The first real downloads of MiniMax H3 and MiniMax H3 Image, Base and Base · int8, were not tried before the
  release.
- Long songs is built but was not tried end to end.
- Ideogram 4.6 is tested on a Mac only. It quantises to `int8` at load; there are no `int8` files on disk for it.
- The rest are as in 0.1.0-alpha.14.

## Earlier releases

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

Every change is in the [changelog](https://github.com/janishar/helmstudio/blob/v0.1.0-alpha.15/CHANGELOG.md).
