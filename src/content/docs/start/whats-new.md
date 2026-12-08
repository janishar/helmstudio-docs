---
title: What's new in 0.1.0-alpha.11
description: "Code shots: short films an AI writes as code, rendered frame by frame. Export settings with presets, Gallery name stacks, and Magic's Send and Export."
sidebar:
  label: What's new
  order: 6
---

0.1.0-alpha.11 is out, released on 7 December 2026 as a pre-release. Get it from
[GitHub releases](https://github.com/janishar/helmstudio/releases). On a Mac from 0.1.0-alpha.2 on, choose
**Check for updates…** in the app's menu. New installs: [Install and run](/start/install/).

## Code shots

Videos drawn by code instead of a video model: titles, credits, maps, explainers and charts, in 16 styles. See
[Code shots](/studio/code-shots/).

- An AI writes the page, you check its stills (**Fix** or **Render**), then it renders frame by frame at any even
  size up to 4K, up to 60 fps and 20 minutes. In Create under **Video**.
- **16 styles**, from Cutline titles and Brushtale ink wash to 3D pop-up books, shadow puppets, pixel art and map
  journeys, plus **Free**: any look from the prompt, with an **Under** clip for overlays. A style browser with search
  and moving previews.
- **Your pictures and clips** as inputs: a photo's subject is restyled and animated, never drawn twice.
- **Sound**: **Off**, **Music** or **Music + effects**, made on your own hosts.
- **Edit** one line, or **Re-render** from its own code with no tokens: a new size, frame rate, length or text.
- **In Magic**: a Code shot on a shot block, with the scene, cast and Look in its brief. See
  [Code shots on Magic](/studio/magic/#code-shots).
- **Style packs are plugins**, turned on by an admin in **Hub › Plugins**.
- Any writer model: a provider, a local server or Your Claude subscription. Code shots and model shots join by stream
  copy at export.

## Export settings

The Timeline's **Export** is one screen. See [Export](/studio/timeline/#export).

- Presets: **Match sequence**, **YouTube 1080p**, **YouTube 4K**, **Reel 9:16** and **ProRes master**.
- Chips: **Video** (**H.264**, **H.265** or **ProRes 422 HQ**; **.mp4** or **.mov**), **Size**, **Frame rate**,
  **Quality**, **Audio**, **Range** (**Whole** or **In–out**) and **Runs on**.
- The plan groups its reasons in one line each, such as **139 shots 480 × 864 · canvas 720 × 1280**, with the shot
  numbers a click away.
- Exports up to 32 GB.

![The Export dialog: the first frame with the length, the output size, frame rate and estimated file size, five preset tiles with YouTube 4K picked, the settings cards, and the plan: Re-encode and three warnings](/screens/timeline-export.jpg)

## Magic: Send and Export

- **Send to Timeline** makes the board's sequence once. While the board is unchanged, it opens that sequence instead
  of making another.
- **Export** opens the Export dialog over the board, on its sequence (sent first if the board changed). See
  [Export](/studio/magic/#export).

## Elsewhere

- **Gallery**: takes with nearly the same name (**shot_01_v2**, **shot_01_final**) stack together, with
  **Stack names** next to **Stack**. See [Name stacks](/studio/gallery/#name-stacks).
- **Timeline**: audio clips can go on A2 and run past the picture's end (cut and faded at export). Empty slots are
  striped. **Browse gallery** offers sound too.
- **The Assistant** can delete takes, with a card; uses the **Code shots** skill; and shows **Cache 30d**, the
  model's 30-day cache rate. See [The Assistant](/studio/assistant/).
- **Providers**: an **OpenAI-compatible** preset under **Local** for any local server. See
  [Add a provider](/studio/settings/#add-a-provider).
- **Your Claude subscription** pays for each tool call once, so code shots spend far fewer tokens.
- **Vertical (9:16) media** keeps its shape in the Timeline, Magic, the Gallery and the pickers.
- **Dropdowns** open helmstudio's own menu, in the browser and the Mac app.
- **Fixed**: long exports no longer fail at the upload; a full-screen player seeks with ← and →; the Gallery's
  **Audio** tab no longer keeps a selected picture.
- The Assistant and [helm mcp](/mcp/tools/) can do all of the above.

## Known limits in 0.1.0-alpha.11

- Code shots render only on a Mac, not yet with the Windows and Linux `compose.yml`. 3D styles need a GPU host.
- Code shots: a one-line text (such as narration) gets the credits' role and name boxes; the prompt's **Sound:** line
  asks for music only, not effects.
- A local model server's memory stays held on its host even while the server is off.
- The Assistant takes only pictures as attachments.
- The rest are as in 0.1.0-alpha.10.

## Earlier releases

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
