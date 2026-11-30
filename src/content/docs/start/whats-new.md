---
title: What's new in 0.1.0-alpha.9
description: Revoice and Upscale a video take, a calmer Gallery with stacks, MiniMax H3 References on Magic, and an Assistant that drives the whole app and checks its work.
sidebar:
  label: What's new
  order: 6
---

0.1.0-alpha.9 is out, released on 30 November 2026 as a pre-release. Get it from
[GitHub releases](https://github.com/janishar/helmstudio/releases). On a Mac from 0.1.0-alpha.2 on, choose
**Check for updates…** in the app's menu. New installs: [Install and run](/start/install/).

## Revoice and Upscale

- **Revoice** finds a take's speakers and gives each a new voice: a character's, a library voice, any audio take, or
  keep. Timing is kept, so lips still match.
- **Upscale** makes a video bigger with SeedVR2 3B or 7B, to the canvas, 1080p or 2×, with its time and memory shown
  first. The sound is kept.
- Both from the Gallery, a Magic shot or a Timeline clip, as a new take. Mac only for now.
- **Draft, then upscale** on Magic makes a shot in one run in about half the time. Export can upscale small shots
  first.

See [Revoice and Upscale](/studio/revoice-upscale/).

## A calmer Gallery

- Versions stack under their take as one **×N** tile, with a **Versions** strip.
- Short names, with where and when each take was made.
- One **Filter** menu (From, Starred, Place), and sound as rows under **Audio**.
- The header stays put, and new takes appear without a reload.

See [Gallery](/studio/gallery/).

## Magic

- **MiniMax H3 References**: a shot made from pictures, frames, other shots, voices and dialogue lines. See
  [References](/studio/magic/#references).
- **A shot's own sound** shows and plays; **Detach sound** puts it on a Sound lane.
- **Turn off** any block or lane: kept in place, skipped in Play, runs, Send and Export.
- **Make views**: characters and props on a white background, and a **No reference** switch.

## The Assistant

- It can press every right-click item, toolbar button and shortcut, reads a screen's errors in full, and fixes a
  Create form's errors itself.
- It looks before it says done: **Checked**, **Doesn't match** or **Not checked by eye**.
- Short replies; full screen has **Compact** and **Relaxed**.
- **Always allow** on cards for changes you can undo.
- Auto mode does more: 40 takes and 120 GPU minutes an hour by default (was 8 and 30).
- **Your Claude subscription** can name your sessions and run your own pipeline steps. See
  [Hub](/studio/hub/#with-your-claude-subscription).
- The official MiniMax H3 and LTX prompt guides ship with their models.

## Elsewhere

- **Timeline**: **Turn off** and **Detach sound** on clips. See [Timeline](/studio/timeline/#sound-turn-off-revoice-and-upscale).
- **Create**: MiniMax H3 voice lines under 2 s are padded, no longer refused.
- **Mac app**: the VM's CPUs, memory and disk in **Settings…** (⌘,). See [Settings](/start/mac-app/#settings).
  Renaming in Magic works.
- **Fixes**: Play's sound when the app is opened at another host name, a card's play mark plays, long dialog titles,
  full-screen Expand on more text boxes, and the Assistant no longer hangs on "Trying the edits".
- The Assistant and [helm mcp](/mcp/tools/) can do all of the above.

## Known limits in 0.1.0-alpha.9

- Revoice and Upscale run on the Mac only for now.
- Revoice's separator (htdemucs) is not on Hugging Face: Models downloads the rest; on a fresh Mac, place htdemucs
  in the models folder by hand.
- Upscale's times and memory for 1080p, 2× and long takes are estimates that err high.
- The first Upscale downloads its runner once.
- The rest are as in 0.1.0-alpha.6: see its
  [release notes](https://github.com/janishar/helmstudio/releases/tag/v0.1.0-alpha.6).

## Earlier releases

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

Every change is in the [changelog](https://github.com/janishar/helmstudio/blob/v0.1.0-alpha.9/CHANGELOG.md).
