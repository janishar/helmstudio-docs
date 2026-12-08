---
title: Revoice and Upscale
description: Revoice replaces the speakers' voices in a take with their timing kept; Upscale enlarges a video with SeedVR2. Each makes a new take. Mac only for now.
sidebar:
  order: 5.5
---

Revoice gives each speaker in a take a new voice. Upscale makes a video take bigger. Both work on a video take
(Revoice also on an audio take) from the Gallery, a Magic shot or a Timeline clip. Each
makes a **new take** next to the original; the original never changes. Both run on the Mac only for now.

## Revoice

Revoice finds the speakers in a take and gives each one a voice you pick. Timing stays exact, so lips still match.
The picture is copied as it is, and the background stays under the new voices.

![Revoice: the take, All, Dialogue and Background, a row per speaker with its voice, Speakers · Auto and Run](/screens/revoice.jpg)

1. Right-click the take and choose **Revoice…**:
   - **Gallery**: a video or audio take with sound.
   - **Magic**: a shot with sound, under **Sound ›**.
   - **Timeline**: a V1 clip with sound.
2. It finds the speakers by itself (about 6 s for a short shot). A take it has seen before opens at once.
3. Each speaker has a row: when they speak, a play button and a **Voice**. Pick one:
   - **Characters**: a character's saved voice. On Magic, speakers start on the voice of the character who has the
     line.
   - **Library voices**: any saved voice with a clip.
   - **Any take…**: a voice from an audio take or a video's sound, trimmed to 30 s at most.
   - **Keep as is** (the default outside Magic).
4. Set **Background** (−24 to +6 dB, 0 by default) if you want the music and sound under the voices louder or
   quieter.
5. Tick **I have the right to clone this voice** (shown when a speaker takes a voice from **Any take…**), then press
   **Run**. The footer shows the time estimate.

Play **All**, **Dialogue** or **Background** at the top to hear the parts it split. Sound it did not find as speech,
and places where two people speak at once, are kept as they were; **Give to ›** hands a piece of sound to a speaker.
Drag on a speaker's strip to mark a span by hand, or drag a span's edges. Wrong number of speakers? **Speakers ▾**
in the footer finds them again for 1 to 8.

The result shows the original and the new take as a wipe or side by side, with **Hear A** and **Hear B**, then
**Revoice again**, **Show in Gallery** and **Done**. The new take is named like
**Fox at dusk · revoiced** and has a Revoiced mark. On the Timeline, the note's **Use on clip** puts it on the clip
(Undo takes it back); on Magic it becomes the shot's new take.

Limits: up to 8 speakers and 10 minutes of take. Hindi and Hinglish lines work. Revoice asks first like any run above your
limit. It needs the **Revoice** models from [Models](/studio/models/); see [Revoice models](/models/revoice/). One of them,
htdemucs, is not on Hugging Face: Models downloads the rest, and on a fresh Mac you place htdemucs in the models
folder by hand.

## Upscale

Upscale makes a video take bigger with [SeedVR2](/models/seedvr2/). The shape stays, and the take's own sound is
copied back unchanged.

![Upscale: 1080p or 2×, SeedVR2 3B fits, 7B too big, Tiles · Auto and Upscale · ≈ 3 min](/screens/upscale.jpg)

1. Right-click the take and choose **Upscale…**: a video take in the Gallery, a Magic shot, or a V1 clip on the
   Timeline.
2. Pick the **Size**: **720p**, **1080p** (the default) or **2×** in the Gallery; **Canvas** (the default), **1080p**
   or **2×** on Magic and the Timeline. A size no bigger than the take is greyed.
3. Pick the **Model**: **SeedVR2 3B** (the default, sharpest on drawn art) or **SeedVR2 7B** (softer lines, more detail
   on real footage). Each shows its time, its memory and a bar against the memory budget, with **Fits** or **Too big**.
4. Press **Upscale**; the key shows the time.

The memory bar shows what the run needs against the Mac's budget. When it doesn't fit whole, it works in tiles by
itself (about 30% slower). When it doesn't fit even in tiles, pick a smaller size. **Tiles ▾** in the footer sets
**Auto**, **On** or **Off**.

An Upscale waits for a MiniMax H3 run on the same Mac and then starts. The result is a before-and-after wipe you
drag (or side by side), with the sizes and time, and **Again**, **Show** and **Done**. The take is already saved;
**Done** just closes.

![Upscale result: a wipe between original and upscaled, zoomed crops, Again, Show and Done](/screens/upscale-compare.jpg)

The new take is named like **Fox at dusk · 1280×736** and has an Upscaled mark.
On the Timeline, **Use on clip** in the note puts it on the clip.

Limits: takes up to 20 s, sides up to 2048. The first Upscale downloads its runner (about 51 MB) once. Times and
memory for 1080p, 2× and long takes are estimates that err high.

### Draft, then upscale

On Magic, a MiniMax H3 or LTX shot can be made small and then upscaled, in one **Run**: about 11 minutes a shot
instead of about 20 at 1280 × 736.

- **For the board**: the size chip opens **Canvas**; turn on **Draft, then upscale** and pick the **Draft size** and
  **Model**.
- **For one shot**: in the shot's dialog, **Draft, then upscale** is **Board's**, **On** or **Off**.

The shot shows **Draft**, then **Upscaling**, then the final take. The draft stays under **Compare takes**.

### Upscale before Export

When shots on a sequence are smaller than its size, Export shows them (such as **3 shots below canvas**; click it for
their numbers) with **Upscale them first**, on by default. The export then upscales those shots with SeedVR2 3B, puts
the new takes on their clips (one Undo), and exports. Magic's **Export** opens the same dialog.

## With the Assistant and helm mcp

The Assistant can find speakers, revoice, and upscale for you, and asks first like any run. Agents use `find_speakers`,
`revoice` and `upscale` in [helm mcp](/mcp/tools/).
