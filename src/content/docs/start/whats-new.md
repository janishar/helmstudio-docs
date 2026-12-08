---
title: What's new in 0.1.0-alpha.12
description: "A redesigned studio, a star on every take, files for the Assistant, and a new Export dialog."
sidebar:
  label: What's new
  order: 6
---

0.1.0-alpha.12 is out, released on 8 December 2026 as a pre-release. Get it from
[GitHub releases](https://github.com/janishar/helmstudio/releases). On a Mac from 0.1.0-alpha.2 on, choose
**Check for updates…** in the app's menu. New installs: [Install and run](/start/install/).

## A redesigned studio

Every screen is rebuilt to one design system: the rail, buttons, dialogs, menus and cards, and Create, Gallery, Magic,
Timeline, Pipelines, Settings, Models and the Assistant.

- **Create**: the kinds are icons, and the page never scrolls.
- **Settings**: Hub and System are now one [Settings](/studio/settings/), in three groups: **You**, **AI** and
  **Studio**. Pages are at most 960 px wide, with icons in the left panel.
- The rail answers a click at once.

## Star anywhere

A star on every take, clip, block and picker tile, and **Star** in every right-click menu. The Gallery's **Starred**
filter and sort find them.

## The Assistant attaches files

- Pictures, audio, text files (txt, md, csv, json, srt, fountain…) and the text of PDFs. Not video yet. See
  [Attach takes and files](/studio/assistant/#attach-takes-and-files).
- A provider's limit says why, such as **Claude limit reached · resets 4:30**.
- A 200k-token window by default, and each screen sends only its own tools.
- The floating Assistant's height drags.

## Export dialog

The Timeline's [Export](/studio/timeline/#export) is redesigned:

- A preview strip: the first frame, length, size, frame rate and estimated file size.
- Presets as tiles, settings as cards, and the plan's warnings as chips.
- Big exports finish: the upload no longer encodes again.

![The Export dialog: the first frame with the length, the output size, frame rate and estimated file size, five preset tiles with YouTube 4K picked, the settings cards, and the plan: Re-encode and three warnings](/screens/timeline-export.jpg)

## Elsewhere

- **Code shots**: an `Effects:` line adds sound effects, such as a gull or waves, placed as cues. See
  [Write the prompt](/studio/code-shots/#write-the-prompt). Cached prompt tokens count a tenth against the budget. A
  code take names its prompt in **What went in**.
- **Magic**: **Play** shows the transitions as **Send** makes them (wipe, fade through black, morph). The player
  floats while the side panel stays open.
- **Create**: audio and video inputs are named as such. **What went in** shows a song's lyrics, with **Copy**.
- **Upscale** shows each model's peak memory against the host's budget.
- **Local LLM servers** hold their memory only while they run.
- **Mac app**: the studio runs over https with HTTP/2. **Connect Claude Code** in Settings adds helmstudio's MCP
  server to Claude Code, signed in from the app.
- **[helm mcp](/mcp/tools/)**: `upload` takes sound (WAV, MP3, M4A), and new tools `batch_control`, `stop_batch`,
  `manage_timeline`, `delete_timeline` and `star_take`.
- The Assistant and helm mcp can do all of the above.

## Known limits in 0.1.0-alpha.12

- The Assistant can't attach video yet.
- Code shots: a one-line text (such as narration) gets the credits' role and name boxes. They render only on a Mac,
  not yet with the Windows and Linux `compose.yml`; 3D styles need a GPU host.
- After updating, restart Your Claude subscription: in the Mac app's menu bar (the **h** icon), choose **Restart
  runners**; from source, run `make runners`. Then check that [Settings › Plugins](/studio/settings/) shows it
  **Running**.
- The rest are as in 0.1.0-alpha.10.

## Earlier releases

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

Every change is in the [changelog](https://github.com/janishar/helmstudio/blob/v0.1.0-alpha.11/CHANGELOG.md).
