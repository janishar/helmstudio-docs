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
name for the full title. Marks at the bottom left say a take was **Upscaled**, **Edited** or **Revoiced**. An SVG
take has an **SVG** badge. Hover a video or sound and press its play mark to play it in place.

The header stays at the top while you scroll: the title, **Search**, **All | Images | Video | Audio**, **Filter**,
**View ▾**, **Upload**, **Select** and the count of takes shown. New takes show up by themselves.

![The Gallery: stacks marked ×N, short names with place and time, and a stack's details and versions in the side panel](/screens/gallery-stacks.jpg)

## Stacks

Versions of a take stack under it as one tile marked **×N**: its edits, upscales, revoices, views, and a run's other
seeds. Every take of one Magic panel or shot is one stack too. A video made from an image starts its own stack.

- Click a stack to select it. Press **Enter**, double-click, or click **×N** to open it; **Esc** goes back.
- The side panel's **Versions** strip shows the whole stack, oldest first.
- Right-click an opened version for **Make cover**. Right-click a stack for **Open stack**, **Star all**, **Add all to
  timeline** or **Delete N takes…**.
- **View ▾ › Group** picks one of **None**, **Similar** (versions, as above), **Name** and **Session** (below).
  **None** shows every take on its own.

### Name stacks

**Group › Name** stacks takes whose names nearly match, such as **shot_01**, **shot_01_v2**, **shot_01 v3** and
**shot_01_final**. It is on by default.

- Takes of one kind group when their names match without their endings: `_v2`, ` v3`, `_final`, ` - copy`, `copy 2`,
  `(1)`, `take 2` and the file extension. Spaces and case don't count, and a name is cut at its first ` · `.
- A plain number is part of the name: **IMG_0001** and **IMG_0002** stay apart.
- The tile shows the newest take, **×N** and the shared name. Open it as any stack.
- Right-click it for **Open stack** or **Names off**.

![The Gallery's View menu: Group None, Similar or Name, and Sort](/screens/gallery-name-stacks.jpg)

### Group by session

**View ▾ › Group › Session** puts the takes under a heading per session, newest first. It is off by default and
remembered.

- Each heading has the session's name, its place (**Create** or **Magic**) and its count. It stays at the top while
  you scroll its takes.
- Click a heading to collapse or expand it.
- Takes from no session come last, under **No session**.
- Right-click a heading for **Open project** (or **Open board**, **Open batch**), **Rename…**, **Collapse** or
  **Expand**, **Collapse all**, **Select all N** and **Delete session…**. Rename and Delete are on Create sessions;
  a deleted session's takes stay, under **No session**.

![The Gallery grouped by session: Making-of narration and Jungle song from Create, I Learned to Fly from Magic, and No session, each with its count and takes](/screens/gallery-sessions.jpg)

## Find takes

- **Search** prompts, elements and models.
- **Kind**: **All**, **Images**, **Video** or **Audio**. With **Audio** on, its **▾** picks **Voice**, **Music** or
  **Sound**.
- **Filter** opens **From** (**Any**, **Create**, **Magic**, **Pipelines**, **Timeline**, **Uploads**), a **Starred**
  switch, and **Place**: a project, board or batch, searched, with its count. **Clear** turns them all off. The
  button shows how many filters are on.
- Each filter on shows as a chip under the header; click it to clear it.
- **View ▾ › Sort**: **Newest** (the default), **Oldest**, **Longest**, **Starred** or **Name**.

With **Audio**, takes are rows: play, name, length, place and time. **Space** plays the selected one. A voice or sound
tile in the mixed wall shows its words.

## Upload

Drop images or sounds on the grid, press **Upload**, or upload from the Gallery picker wherever an input asks for
one. An upload becomes a take like any other.

- Images: PNG, JPEG or WebP, up to 50 MB.
- Sounds: WAV, MP3, M4A or FLAC, up to 300 MB and 10 minutes. An Apple Lossless .m4a becomes a FLAC, so it plays in
  the browser.

## The side panel

Click a take to see it in the side panel:

- Its name and a line of facts, then **Use in ›**, **Reuse settings** and **Add to timeline**.
- Icons: **Star**, **Rename**, **Download** and **⋯** (the rest of the take's menu).
- **Made with** (a fold, with a Copy button for the prompt): the prompt, the inputs, **Place** (a link to the board,
  project or batch it came from), the template, host, looks, LoRAs, size, seed, **Render time** (for example ⏱ 1:14)
  and length.
- **Lyrics** (a music take, with a Copy button): the lyrics it was made with.
- **Lineage**: **Made from** shows the takes it was built from, and **Used in** the takes built from it. Click one to
  open it.
- **Versions**: the take's stack.
- Open it **Full screen** (**F**), or double-click the take in the grid: an image opens full size, a video or sound
  plays. A single click only selects it.

Right-click a take for its menu. Shift + right-click gives the browser's menu. Keys on the grid: the arrow keys
move, **Space** shows an image full screen or plays a video or sound, **S** stars, **Backspace** deletes and **⌘A**
selects every take shown.

### What went in and Compare with original

**What went in** (in a take's menu) shows the prompt sent and every picture, video and sound sent, in order,
each with its tag (such as **Picture 1**, **First** or **At 1.5 s**); a cut from a sheet is named, such as
**Mara · back view**. A song also shows its **Lyrics**. The prompt and the lyrics each have a Copy button; **Copy
all** at the foot copies the name, prompt, lyrics and inputs, and **Reuse settings** sits beside it. Then the model,
LoRAs, size, seed, render time and **Made from**. Click an input to see it big.

![Made with: the prompt, the inputs with their tags, place, template, host, size, seed and render time](/screens/what-went-in.jpg)

**Compare with original** on an upscaled, revoiced or edited take shows a wipe: the original on the left, the new
take on the right, each with its size. Videos play together with one play button. It is also in the **Versions**
strip.

![Compare: Original 1280×720 and Upscaled 2560×1440 with a wipe, Side by side, Hear A and Hear B](/screens/compare-original.jpg)

## Take actions

| Action | What it does |
|---|---|
| **Play** | Plays a video or sound. |
| **Full screen** | Shows an image, or a video, full screen. On an SVG take, opens its **Preview**, **Code** and **Original**. |
| **Reuse settings** | Opens Create with this take's settings, a song's lyrics included, and shows the take on the stage. |
| **What went in** / **Compare with original** | See above. |
| **Edit** | Crops, trims, resizes and more, and saves the result as a new take. Shows while [Media tools](/plugins/media-tools/) is on. See [Edit a take](#edit-a-take). |
| **Revoice…** | Gives a video's or audio's speakers new voices. See [Revoice](/studio/revoice-upscale/#revoice). |
| **Upscale…** | Makes a video bigger. See [Upscale](/studio/revoice-upscale/#upscale). |
| **To SVG…** | Redraws an image as an SVG take. See [Image to SVG](/studio/create/#image-to-svg). |
| **Copy SVG** | On an SVG take: copies its SVG text. |
| **Use in ›** | Opens a workflow on Create with this take as its input: an image to edit or animate, a video to extend or retake, a sound to drive a video. On a video it also lists **Last frame in…** and **First frame in…**: an image of that frame, offered to a workflow. |
| **Add to timeline ›** | Adds the take to a sequence (the one opened last is first) or to a **New sequence**. A sound goes on an audio track. |
| **Star** / **Unstar** | Marks a take you want to find again. |
| **Rename** | Gives the take a title. |
| **Save as… ›** | **Element** makes an element from an image take. See [Elements and Looks](/studio/elements-and-looks/). **Look** makes a look from the take's prompt, LoRAs or the image itself. **Pipeline** turns the take's lineage into a pipeline, one step per workflow. See [Pipelines](/studio/pipelines/). |
| **Download** | Saves the file. On an audio take, pick **MP3** (320 kbps) or **WAV** (16-bit); on an SVG take, **SVG** or **PNG**. |
| **Delete** | Removes the take from the Gallery and Create. A toast offers **Undo** for a few seconds; after that it cannot be undone. |

## Edit a take

With the [Media tools](/plugins/media-tools/) plugin on, a selected take has **Edit**:

- **Image**: **Crop** (**Free**, **16:9**, **9:16**, **1:1**, **4:3**), **Resize**, **Rotate**, **Flip**, **Extend**
  and **Convert**.
- **Video**: **Trim** on the trim bar, **Speed** (0.25× to 4×), **Mute**, **New sound** and **Frame as image**.
- **Audio**: **Trim** on the waveform, **Volume** (−30 to +20 dB) and **Join** (2 to 8 sounds in order).

![Edit for an image: crop at 16:9, Resize, Rotate, Flip, Extend, Convert, Changes and Save as new](/screens/gallery-edit.jpg)

**Save as new** puts the result next to the original as a new take, with **Undo** in the toast. The original never
changes. See [Media tools](/plugins/media-tools/) for every control.

## Work on several takes

Choose **Select**, then pick takes. A bar at the bottom shows how many are selected, with **Star**, **Add to
timeline** (in the order you picked), **Save as element** (1 to 4 images), **Done** and **Delete**. Press **Done** to
stop selecting.
