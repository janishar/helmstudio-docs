---
title: What's new in 0.1.0-alpha.10
description: "Magic in a film's order: script, breakdown, Look book, sheets in boxes, storyboard panels and an animatic before any shot. What went in on every take, and a one-screen block dialog."
sidebar:
  label: What's new
  order: 6
---

0.1.0-alpha.10 is out, released on 2 December 2026 as a pre-release. Get it from
[GitHub releases](https://github.com/janishar/helmstudio/releases). On a Mac from 0.1.0-alpha.2 on, choose
**Check for updates…** in the app's menu. New installs: [Install and run](/start/install/).

:::caution[Old Magic boards are removed]
Magic boards made before 0.1.0-alpha.10 are removed when it is installed. Their takes stay in the Gallery, with
their names and stacks.
:::

## Magic, in a film's order

- A strip over the board: **Script › Breakdown › Look › Sheets › Storyboard › Animatic › Shots**. See
  [Pre-production](/studio/magic/#pre-production).
- **Script lane**: import a script, and each scene's cast, props and place.
- **Look book**: mood pictures, colours and style words added to every picture and shot. A block can have its own.
- **Sheets**: one 2K picture per asset, in boxes drafted from its scenes: **Tall**, **Wide**, **Flying**,
  **Serpent**, **Tiny**, **Prop** and **Place**. Edit any box; **Save as layout** keeps yours. See
  [Sheets](/studio/magic/#sheets).
- **Freeform assets**: anything a sheet doesn't fit, or your own pictures. See
  [Freeform assets](/studio/magic/#freeform-assets).
- **Storyboard panels** in **Film** or **Sketch**, an **Animatic**, and shots made from the panels. A panel sends
  the view its words name, and keeps the face.
- The block dialog fits on one screen: settings are chips at its foot, and **Generate** is now **Run**.
- MiniMax H3 References runs on **Turbo 4** (4 steps) by default.

Gone, replaced by the above: Make views, a frame's single picture and its styles, and Rough cut.

## What went in, everywhere

- **What went in** on any take, panel or block shows the prompt and every input sent, with its tag. A panel not
  drawn yet shows **Model reads**.
- **Compare with original** on an upscaled, revoiced or edited take.
- In the Gallery, Create, Magic and the Timeline. See
  [the Gallery](/studio/gallery/#what-went-in-and-compare-with-original).

## Elsewhere

- **Gallery**: every take of one Magic panel or shot is one stack.
- **MiniMax H3**: picking a LoRA sets its steps. See [MiniMax H3](/models/minimax-h3/).
- **The Assistant** works a board in the film's order, drafts each sheet's boxes, and shows its model, thinking,
  context and cache on a chip. Long chats fold at 90%. See [On a Magic board](/studio/assistant/#on-a-magic-board).
- **Your Claude subscription** counts each prompt once, so its daily cap lasts longer.
- **Longer takes**: Listen hears up to 10 minutes of audio (a video stays at 2), [Revoice](/studio/revoice-upscale/)
  takes up to 10 minutes, and [Qwen3-TTS](/models/qwen3-tts/) and [ZONOS3](/models/zonos3/) speak up to about
  10 minutes (9,000 characters).
- **m4a** uploads work in every audio input.
- **MP3 or WAV**: every audio take's **Export file** asks which, in the Gallery, Create, Magic, the Timeline and batch
  review.
- **ACE-Step 1.5 XL sft**: a richer ACE-Step model for final takes, 50 steps with **Guidance**, about 2.5 times XL
  turbo's time. Music, Repaint, Cover and Extend all run on it. See [ACE-Step 1.5](/models/ace-step/).
- **Fixed**: studio starts on a fresh install with no plugins folder.
- The Assistant and [helm mcp](/mcp/tools/) can do all of the above.

## Known limits in 0.1.0-alpha.10

- MiniMax H3 References time estimates run 2 to 2.5 times low.
- Turbo 4 and ACE-Step XL sft have not been run on an NVIDIA GPU yet.
- A sheet's boxes can't be dragged yet; set their size in fractions.
- A sheet may come out with the wrong count of boxes: **Layout off**, then **Redraw**.
- A box isn't picked by time of day, and close-up camera words can lose to a full-body box.
- Listen on 10 minutes of audio and 10-minute voice-overs are not timed on the Mac yet.
- The rest are as in 0.1.0-alpha.9.

## Earlier releases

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
  right-click menus across the app, and host memory **Automatic** or **Custom** in [System](/studio/system/#hosts).
- **0.1.0-alpha.4:** [Hub](/studio/hub/) and [System](/studio/system/) in the rail for admins, the
  [Assistant](/studio/assistant/) for everyone with a one-step setup, a default model for pipelines (**Hub › In
  pipelines**), your Claude subscription with no key to paste, and install on Windows and Linux with Docker (one
  `compose.yml` per release; Windows is untested).
- **0.1.0-alpha.3:** an optional plugin to use your own Claude plan on the Mac, off by default.
- **0.1.0-alpha.2:** a much stronger [Assistant](/studio/assistant/) (full screen or a small bar, `@` to hand it
  takes, it sees images, **Auto mode**, shot lists that stick), [plugins](/plugins/) with
  [Web search](/plugins/web-search/), [skills](/plugins/skills/) and [Media tools](/plugins/media-tools/), render
  times on every take, a faster Gallery, and a Mac app that updates itself.

Every change is in the [changelog](https://github.com/janishar/helmstudio/blob/v0.1.0-alpha.10/CHANGELOG.md).
