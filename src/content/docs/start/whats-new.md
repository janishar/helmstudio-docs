---
title: What's new in 0.1.0-alpha.13
description: "The Mixer, Image → SVG, the Vector code style, and video and any PDF for the Assistant."
sidebar:
  label: What's new
  order: 6
---

0.1.0-alpha.13 is out, released on 9 December 2026 as a pre-release; get **0.1.0-alpha.13.1**, its fix release, from
[GitHub releases](https://github.com/janishar/helmstudio/releases). On a Mac from 0.1.0-alpha.2 on, choose
**Check for updates…** in the app's menu. New installs: [Install and run](/start/install/).

## Fixed in 0.1.0-alpha.13.1

- **Mac app**: the mlx and code runners stopped on start in 0.1.0-alpha.13 ("Step 4 failed"). Update and they start
  again.

## The Mixer

A multitrack mixer, in the rail after Magic. See [Mixer](/studio/mixer/).

- Channel strips with a live spectrum, **EQ**, **Comp**, **Dly** and **Lim**, pan, **S**, **M**, **A**, a fader and
  an LED meter.
- An 8-band parametric EQ on tracks, groups, returns and the master: drag the dots.
- Up to 4 FX buses (Reverb **Room**, **Hall** or **Plate**, Delay, Chorus) with pre- or post-fader sends, and up to 4
  groups (a group can feed a group).
- **Split stems**: 4 stems with htdemucs, or 6 with BS-Roformer-SW.
- **Regenerate part**: Repaint, Cover or New take on a range of a stem or song, kept as versions with A/B (**B**) and
  crossfades. **New part** adds an instrument that fits the song on a new track, on ACE-Step's 2B base or XL base.
- Add a track from the **+** row, turn a track off and on, and loop a clip (×2, ×4, ×8, **To end**).
- Automation of volume, pan, bus faders, sends and effect settings.
- Zoom, and the Inspector and console toggles (**I**, **C**).
- The master: loudness target, limiter, and A/B against the mastered mix or a reference.
- **Export** the mix or its stems, **Send to Timeline**, and **Send to Magic** (the mix or its stems as music blocks).

![The Mixer: six stem tracks with waveforms under the ruler, the console of channel strips with a Reverb bus, the master, and the Inspector on Vocals](/screens/mixer.jpg)

## Image → SVG

[Unlimited-SVG](/models/unlimited-svg/) redraws a logo, icon or title art as an editable SVG.

- The **Image → SVG** template on Create, and **To SVG…** on image takes. See
  [Image to SVG](/studio/create/#image-to-svg).
- The SVG view: **Preview**, **Code** and **Original**, with **Copy SVG** and **Download** (SVG or PNG).
- Code shots' new **Vector** style animates an SVG on the beat: **Draw**, **Assemble**, **Morph** or **Pop**, with **Keep**, **Mono** or **Palette** colours. See
  [Vector](/studio/code-shots/#vector).

## The Assistant attaches video and any PDF

- Video: MP4, MOV, WebM or M4V, up to 10 minutes. It goes with its facts.
- A long PDF is cut at a page with a note; a scanned one sends its first 4 pages as pictures.

See [Attach takes and files](/studio/assistant/#attach-takes-and-files).

## Elsewhere

- **ACE-Step 1.5**: **2B base** and **XL base** for songs, Repaint, Cover, Extend and **New part**: the most varied takes. See
  [ACE-Step 1.5](/models/ace-step/).
- **Code shots**: single-line texts, such as narration, get one box per line. Only Cutline's credits keep **Role** and
  **Name**.
- **[helm mcp](/mcp/tools/)**: the Mixer's tools (`create_mix`, `edit_mix`, `split_stems`, `regenerate_part`,
  `render_mix` and more); `add_to_library`, `edit_library_item`, `frame_take`, `mux_take`, `edit_take` (in place of
  `star_take`), `save_workflow`, `upload_lora`, `edit_lora`, `sessions`, `get_run`, `hosts`, `models` and
  `read_model_guide`. `design_voice` and `save_voice` work without a board; `upload` takes video.
- The Assistant runs workflows, and deletes sessions and runs with a card.
- **Fixes**: waveforms and playback load on `127.0.0.1` as on `localhost`. A Qwen3-TTS voice-design take no longer runs past its line or distorts. Magic's side panel shows 4 lines
  of a long prompt, then **More**. **Add from Gallery** shows at most 5 takes a row. A long error in a dialog wraps. The Mac
  app's menu opens over a full-screen app.
- The Assistant and helm mcp can do all of the above.

## Known limits in 0.1.0-alpha.13

- Image → SVG and the ACE-Step bases are tested on a Mac only, not on NVIDIA.
- The Mixer's EQ has no 12 or 48 dB cut slopes yet.
- Code shots render only on a Mac, not yet with the Windows and Linux `compose.yml`; 3D styles need a GPU host.
- The rest are as in 0.1.0-alpha.10.

## Earlier releases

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

Every change is in the [changelog](https://github.com/janishar/helmstudio/blob/v0.1.0-alpha.13/CHANGELOG.md).
