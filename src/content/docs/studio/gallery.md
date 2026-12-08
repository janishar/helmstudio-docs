---
title: Gallery
description: Every take with the settings that made it. Find, stack, star, rename, upload, delete and reuse takes.
sidebar:
  order: 5
---

The Gallery holds every take you have made or uploaded. Each take keeps the settings and inputs that made it, so you
can repeat it or build on it. Every image, video or sound input in helmstudio is picked from here.

## Tiles

Each tile shows the take, a short name, and where and when it was made (such as **Toy shop board · 14:02**). Hover a
name for the full title. Marks at the bottom left say a take was **Upscaled**, **Edited** or **Revoiced**. Hover a
video or sound and press its play mark to play it in place.

The header stays at the top while you scroll. New takes show up by themselves.

![The Gallery: stacks marked ×N, short names with place and time, and a stack's details and versions in the side panel](/screens/gallery-stacks.jpg)

## Stacks

Versions of a take stack under it as one tile marked **×N**: its edits, upscales, revoices, views, and a run's other
seeds. Every take of one Magic panel or shot is one stack too. A video made from an image starts its own stack.

- Click a stack to select it. Press **Enter**, double-click, or click **×N** to open it; **Esc** goes back.
- The side panel's **Versions** strip shows the whole stack, oldest first.
- Right-click an opened version for **Make cover**. Right-click a stack for **Open stack**, **Star all**, **Add all to
  timeline** or **Delete N takes…**.
- The header has two stack buttons: **Stack** (versions, as above) and **Stack names** (below). One is on at a time;
  press the lit one to see every take on its own.

### Name stacks

**Stack names** (the tag button after **Stack**) stacks takes whose names nearly match, such as **shot_01**,
**shot_01_v2**, **shot_01 v3** and **shot_01_final**. It is on by default.

- Takes of one kind group when their names match without their endings: `_v2`, ` v3`, `_final`, ` - copy`, `copy 2`,
  `(1)`, `take 2` and the file extension. Spaces and case don't count, and a name is cut at its first ` · `.
- A plain number is part of the name: **IMG_0001** and **IMG_0002** stay apart.
- The tile shows the newest take, **×N** and the shared name. Open it as any stack.
- Right-click it for **Open stack** or **Names off**.

![Name stacks: shot_01 ×5 and shot_02 ×2 stacked by name, with Stack names on in the header](/screens/gallery-name-stacks.jpg)

## Find takes

- **Search** prompts, elements and models.
- **All**, **Images**, **Video** or **Audio**. With **Audio**, pick **Voice**, **Music** or **Sound** too.
- **Filter** opens **From** (Create, Magic, Pipelines, Timeline, Uploads), **Starred**, and **Place**: a project, board
  or batch, with its count. **Clear** turns them all off.
- Each filter on shows as a chip under the header; click it to clear it.
- Takes show newest first. Ask the [Assistant](/studio/assistant/) to sort by **Oldest**, **Starred first** or
  **Name**.

With **Audio**, takes are rows: play, name, length, place and time. **Space** plays the selected one. A voice or sound
tile in the mixed wall shows its words.

## Upload

Drop images or sounds (wav, mp3 or m4a) on the grid, or upload them from the Gallery picker wherever an input asks
for one. An upload becomes a take like any other.

## The side panel

Click a take to see it in the side panel:

- **Prompt**, then **Place**: a link to the board, project or batch it came from.
- **Made with**: the workflow, the host it ran on, its looks, LoRAs, size, seed, length and **Render time** (for
  example ⏱ 1:14).
- **Lineage**: **Made from** shows the takes it was built from, and **Used in** the takes built from it. Click one to
  open it.
- Open it **Full screen** (**F**), or double-click the take in the grid: an image opens full size, a video or sound
  plays. A single click only selects it.

Right-click a take for the same actions. Shift + right-click gives the browser's menu.

### What went in and Compare with original

**What went in** (first in a take's menu) shows the prompt sent and every picture, video and sound sent, in order,
each with its tag (such as **Picture 1**, **First** or **At 1.5 s**); a cut from a sheet is named, such as
**Mara · back view**. Then the model, LoRAs, size, seed, render time and **Made from**. Click an input to see it big.

![Made with: the prompt, the inputs with their tags, place, template, host, size, seed and render time](/screens/what-went-in.jpg)

**Compare with original** on an upscaled, revoiced or edited take shows a wipe: the original on the left, the new
take on the right, each with its size. Videos play together with one play button. It is also in the **Versions**
strip.

![Compare with original: the original and the upscaled take, with their sizes and a wipe](/screens/compare-original.jpg)

## Take actions

| Action | What it does |
|---|---|
| **Use in…** | Opens a workflow on Create with this take as its input: an image to edit or animate, a video to extend or retake, a sound to drive a video. |
| **Last frame in…** / **First frame in…** | For a video: makes an image of that frame and offers it to a workflow. |
| **Add to timeline** | Adds the take to the sequence you opened last, or to a new one. A sound goes on an audio track. |
| **Reuse settings** | Opens Create with this take's settings and shows the take on the stage. |
| **Star** / **Unstar** | Marks a take you want to find again. |
| **Rename** | Gives the take a title. |
| **Save as element** | Makes an element from an image take. See [Elements and Looks](/studio/elements-and-looks/). |
| **Save as look** | Makes a look from the take's prompt, LoRAs or the image itself. |
| **Save as pipeline** | Turns the take's lineage into a pipeline, one step per workflow. See [Pipelines](/studio/pipelines/). |
| **Revoice…** | Gives a video's or audio's speakers new voices. See [Revoice](/studio/revoice-upscale/#revoice). |
| **Upscale…** | Makes a video bigger. See [Upscale](/studio/revoice-upscale/#upscale). |
| **Edit** | Crops, trims, resizes and more, and saves the result as a new take. Shows while [Media tools](/plugins/media-tools/) is on. See [Edit a take](#edit-a-take). |
| **Export file** | Downloads the file. On an audio take, pick **MP3** (320 kbps) or **WAV** (16-bit). |
| **Delete** | Removes the take from the Gallery and Create. This cannot be undone. |

## Edit a take

With the [Media tools](/plugins/media-tools/) plugin on, a selected take has **Edit**:

- **Image**: **Crop** (**Free**, **16:9**, **9:16**, **1:1**, **4:3**), **Resize**, **Rotate**, **Flip**, **Extend**
  and **Convert**.
- **Video**: **Trim** on the trim bar, **Speed** (0.25× to 4×), **Mute**, **New sound** and **Frame as image**.
- **Audio**: **Trim** on the waveform, **Volume** (−30 to +20 dB) and **Join** (2 to 8 sounds in order).

![The Edit panel for an image, a video and a sound](/screens/gallery-edit.jpg)

**Save as new** puts the result next to the original as a new take, with **Undo** in the toast. The original never
changes. See [Media tools](/plugins/media-tools/) for every control.

## Work on several takes

Choose **Select**, then pick takes. You can **Star** them, **Delete** them, add them to the timeline in the
order you picked, or make an element from 1 to 4 images. Press **Done** to stop selecting.
