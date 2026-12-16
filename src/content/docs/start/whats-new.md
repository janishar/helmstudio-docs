---
title: What's new in 0.1.0-alpha.18
description: "Record, stretch and sidechain in the Mixer, Add a machine from Hosts, Gallery by session, a Wave look for sounds."
sidebar:
  label: What's new
  order: 6
---

0.1.0-alpha.18 is out, released on 16 December 2026 as a pre-release. Get it from
[GitHub releases](https://github.com/janishar/helmstudio/releases). On a Mac from 0.1.0-alpha.2 on, choose
**Check for updates…** in the app's menu. New installs: [Install and run](/start/install/).

## Mixer: record, stretch, sidechain

- **Record** from a mic onto a track at the playhead, with a count-in, a level meter and **Monitor**.
- **Stretch and pitch** one clip: its length without its pitch, or its pitch without its length.
- **Sidechain**: a compressor's **Key** picks another track or group, so the kick ducks the bass.
- The Assistant and `helm mcp` can stretch and sidechain too.

See [Mixer](/studio/mixer/#record-from-a-mic).

## Add a machine

**Settings › Hosts › Add a machine** names a machine, makes its logins and shows one command to paste on it: an
NVIDIA PC (Linux, WSL2) or another Apple Silicon Mac. It links over an SSH tunnel or a direct TLS link (Tailscale or
the LAN). **Rename…** and **Remove…** are on each host. See [Add a machine](/start/hosts/#add-a-machine).

## Gallery by session

**View ▾ › Group › Session**: a heading per session with its name, place and count, newest first. See
[Gallery](/studio/gallery/#group-by-session).

## Waveform look

**Wave** (the default) or **Bars**, per device, in [Settings › Appearance](/studio/settings/#appearance). Create's
player and the full-screen viewer [zoom](/studio/create/#zoom-a-sound) (pinch, ⌘-scroll, − / +) and follow the
playhead.

## Assistant

- Fewer "broken answer" ends.
- It can open a mix in the Mixer.
- It starts a new session for an unrelated piece of work.

## Export

With **Save to Download** and an upscale, the upscales the export made are cleared after the download. A failed or
stopped export keeps them for a fast retry. See [Export](/studio/timeline/#export).

## Mac app

A big export's save survives a storage restart: storage uses less memory, and the save retries for about 2 minutes,
with a **Saving** line.

## Fixes

- **Magic**: a shot whose take is already the board's size no longer shows **Made at**. The Sample board saves.
- **Slow-mo**: **Delete unused** removes the versions a newer one replaced. A fill started outside the board's edit
  shows its waiting state on the shot and the Timeline clip.
- **Mixer**: **Record** no longer fails as **Mic blocked**. A keyed strip's title shows on its **Comp** chip only.
- **Timeline**: a move right after a trim keeps the trim.
- A crowded header keeps its page title.

## Known limits in 0.1.0-alpha.18

- The live preview clip while a video runs is not in yet.
- Add a machine: a second machine joined to the Mac app is not yet tried for real. No IPv6.
- Mixer: CPU use with many sidechained compressors is not measured. MIDI, virtual instruments and effect plugins are
  not in yet.
- The rest are as in 0.1.0-alpha.17.

## Earlier releases

- **0.1.0-alpha.17:** [MiniMax H3](/models/minimax-h3/) Base fp8 on NVIDIA keeps its SGLang server loaded between
  runs, the Turbo and Turbo 4 LoRAs run on it, and a 15 s shot runs instead of being refused.
- **0.1.0-alpha.16:** [Slow-mo fill](/studio/timeline/#slow-mo-fill) (RIFE, GIMM-VFI), Assistant
  [background runs](/studio/assistant/#background-runs), [ACE Music V1 Flash](/models/ace-music/), Export
  [upscale choices and Save to](/studio/timeline/#export), and [Settings › Storage](/studio/settings/#storage).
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

Every change is in the [changelog](https://github.com/janishar/helmstudio/blob/v0.1.0-alpha.18/CHANGELOG.md).
