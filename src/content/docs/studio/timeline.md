---
title: Timeline
description: Cut takes into a sequence, direct new shots and voice lines in place, re-render, and export an MP4.
sidebar:
  order: 6
---

The Timeline is where takes become a film. You arrange clips in a sequence, cut them, generate new shots and voice
lines where they belong, and export an MP4.

## Sequences

The sequence bar at the top shows the open sequence with its size, frame rate and length, the render time of its
shots in all (for example ⏱ 12:40), its cast and look defaults, undo and redo, **New sequence** and **Export**.

- **New sequence**: give it a name. Its width, height and frame rate come from the first clip; with no clip yet it is
  1280 × 720 at 24 fps. Sound is 48 kHz.
- **Sequence settings**: click the size chip in the sequence bar to change the size, frame rate and fit. See
  [Sequence settings](#sequence-settings).
- **Switch, rename, clone or delete**: open the sequence switcher (**Sequences**). **Clone** copies a sequence with
  all its clips, markers, cast and look; the copy uses the same takes, so nothing is rendered again. Deleting a sequence keeps its clips in
  the Gallery and cancels an unfinished export. Type in the dialog's search field to find a sequence, older ones
  too.
- **Names**: a sequence with no name is named from its shots' prompts, like Create's sessions. A name you type is
  kept.
- **Side panel**: the sliders button in the tracks tool bar opens and closes the panel on the right.
- **Defaults for new shots**: a sequence can carry a cast (elements) and a look. Every new shot starts with them.

Right-click a clip, a gap, a track, the ruler or a selection for its actions, with their shortcuts. Shift +
right-click gives the browser's menu.

### Sequence settings

The size chip (such as **1280 × 720 · 24 fps**) opens **Sequence settings**, the same dialog as Magic's
[Canvas](/studio/magic/#change-the-size-or-frame-rate):

- **Size**: a preset (16:9, 9:16 or 1:1) or **Custom**, in steps of 8.
- **Frame rate**: any whole number from 1 to 120, or 23.976, 29.97 and 59.94 typed.
- **Fit**: **Fit** (the whole picture with black bars, the default, as Export always did), **Center crop**, **Fit
  width** or **Fit height**.

Press **Apply**. It is one edit, with **Undo** in the note. Cuts keep their place in seconds, moved to the nearest
frame. A dissolve that no longer has enough of its clip to blend is made shorter, with a warning; a clip too short for
the new frame rate stops the change.

Clips made at another size or frame rate are fitted and retimed in the player and Export, not rendered again. A clip
a workflow made shows a grey badge with its size (such as **1280 × 720**), and its menu has **Re-render at 1080 ×
1920**. Uploads and imports have no badge.

![Sequence settings: a custom size in steps of 8, 23.976 fps, Fit width, and a dissolve made shorter](/screens/timeline-sequence-settings.jpg)

## Add clips

- In the Gallery, choose **Add to timeline** on a take, or on several selected takes in order. They go to the
  sequence you opened last.
- On the Timeline, choose **Add clips** and pick takes from the Gallery picker.

Images become clips with a duration you set. A clip whose take was deleted shows as offline and never breaks the
sequence.

## Tracks

- **V1** holds the picture.
- **A1** is V1's own sound, drawn under it, always in step with the picture.
- Extra audio tracks hold music, voice lines and other sounds.

The preview plays across cuts without rendering anything.

## Editing tools

Pick a tool from the tool row, or press its key. **Esc** goes back to Select.

| Tool | Key | What it does |
|---|---|---|
| **Select** | A | Drag a clip to reorder it (on V1) or move it (on an audio track). Drag an edge to trim with ripple. |
| **Trim** | T | Drag an edge to ripple trim. Drag the cut between two V1 clips to roll it. Drag the body to slip the clip inside its take; hold ⌥ to slide it between its neighbours. |
| **Blade** | B | Click to cut a clip. Hold ⇧ to cut every track. |
| **Range** | R | Drag to mark an in and an out. |
| **Overwrite** | P | Drag a clip over what is already there. |

While you slip, a source window shows the part of the take you are using.

Other edits:

- **S** splits at the playhead; **⌘B** blades at the playhead, **⇧⌘B** on every track.
- **Delete** removes a clip and closes the gap (ripple delete); **⇧Delete** lifts it and leaves a gap.
- **[** and **]** trim a frame; **⌥[** and **⌥]** trim to the playhead.
- **,** and **.** slip a frame; with ⌥ they roll, with ⇧ they slide.
- **I**, **O** and **X** mark in, out and the clip; **⌥X** clears the range.
- **⌘Z** and **⇧⌘Z** undo and redo.

Press **?** for the full shortcut sheet.

### Snapping

Drags snap to cuts, the playhead, the range's in and out, and markers. Press **N** to turn snapping on or off; hold
⌘ while dragging to invert it for that drag.

### Playing and moving

- **Space** plays and pauses. **J**, **K** and **L** play back, stop and play forward.
- **←** and **→** step one frame (with ⇧, one second). **↑** and **↓** jump to the previous or next cut.
- **Home** and **End** go to the start and end.
- **Hover scrub** (**⇧S**) shows the frame under the pointer.
- Drag the playhead by its line anywhere down the tracks, not only on the ruler.

### Zoom

Use **⌘=** and **⌘−**, the **−** and **+** buttons, or Ctrl+wheel or a trackpad pinch to zoom at the pointer. **Fit**
(**⇧Z**) fits the whole sequence.

### Linked clips

A sound clip on an audio track can be linked to a V1 clip; it shows a link mark. When V1 ripples, the linked clip
moves with it. Removing the V1 clip removes it, and cutting V1 cuts it too. Selecting either selects both; hold ⌥ and
click to select only one.

### Markers

Press **M** to add a marker at the playhead. Markers sit on the ruler, can have a name and a colour, and are snap
points. A sequence holds up to 200.

### The clip inspector

Select a clip to set its in and out, a dissolve (**Transition in**), its gain in dB and mute, or to **Replace with
another take**. An audio clip also has **Fade in** and **Fade out**. The line under its title names the take it comes
from and the take's render time (⏱). **What went in** (in the inspector and the clip's menu) shows what made it; an
upscaled or revoiced clip also has **Compare with original**.

A picture clip on V1 also has **Fit**: **Sequence** (the sequence's fit), **Fit**, **Fill** (center crop), **Fit
width** or **Fit height**. A video or audio clip has **Time**: **Trim**, or **Slow or fast to fill** with a
**Length** in seconds; the take is slowed down or sped up to fill it, from 0.25× to 4× (the line shows the rate, such
as **0.8× to fill 3.8 s**). Audio keeps its pitch. The right-click menu has the same choices under **Fit ›** and
**Speed ›**; an audio clip also has **Fill to the next clip**. A clip with its own fit or speed shows a small mark at
its bottom right.

![A clip's inspector: Fit set to Fill, and Slow or fast to fill at 0.8× to fill 5 s](/screens/timeline-clip-time.jpg)

### Sound, turn off, revoice and upscale

Right-click a clip on V1:

- **Detach sound** puts the clip's sound on an audio track, linked to it, and mutes the clip. **Put sound back**
  undoes it.
- **Turn off** (⇧E) leaves a clip in place, greyed with an **Off** badge. It plays black and silent for its length;
  nothing moves. **Turn on** brings it back. Works on audio clips too.
- **Revoice…** and **Upscale…** make a new take of the clip. When it is done, **Use on clip** in the note puts it on
  the clip, keeping its in and out; Undo takes it back. See [Revoice and Upscale](/studio/revoice-upscale/).

### Fades, crossfades and ducking

- **Fades.** Every audio clip has a fade in and a fade out, 0 to 10 s each. Drag the handle at the clip's top left or
  top right corner inward, type the seconds in the inspector, or right-click the clip: **Fade in…**, **Fade out…** and
  **Remove fades**.
- **Crossfades.** Right-click an audio clip and choose **Crossfade into next** to blend it into the clip touching its
  end on the same track. When the clip's take has sound past the cut, it is a true blend. When it has none, it dips
  (each side fades over half the length): the badge turns amber, with a hint to trim the clip shorter, or **Remove**.
- **Duck music.** In the sequence's panel (no clip selected), **Duck music** dips music under voice, by 12 dB by
  default. It is off for a new sequence; a sequence sent from a Magic board keeps the board's setting.

![An audio clip on the Timeline with fade handles, and the inspector's Fade in and Fade out](/screens/timeline-fades.jpg)

Playback and Export use all of it.

## Generate in place

Four things generate from the timeline. Each queues a normal run; while it works, the slot shows a placeholder with
progress, and the new take also lands in the Gallery.

**New shot.** At the playhead, in a gap, or from a selected clip, choose **New shot**. Create's composer opens docked
in the timeline, with the sequence's cast and look. Where the workflow has keyframes, you can start from the previous
clip's last frame or end on the next clip's first frame. Press **Generate shot**. Close it with the **×** or **Esc**.

**Take actions on a clip.** A video clip offers its take's actions under "Generate from this clip", such as Retake
over the marked range or Extend. Choose where the result goes: **Replace** (keeps the clip's in and out; nothing
moves), **Insert after** or **Insert before**.

**New line.** Choose **New line** to open the voice composer at the playhead. Write a **Voice-over** or a
**Dialogue** for the sequence's cast, then press **Generate line**. The line lands on an audio track at the playhead.

**Re-render.** Select clips (or none, for the whole sequence) and choose **Re-render**. Pick a preset, for example a
final quality one, or keep each clip's own settings. It runs as one batch, a step per clip with that clip's own
workflow, seed and inputs; each result becomes its slot's take.

## Export

1. Press **Export**. The plan shows first:
   - **Stream copy** when every clip matches the sequence's size, frame rate and codec and none is slowed or sped up.
     It is fast and loses nothing.
   - **Re-encode** otherwise, to H.264. On a Mac it uses VideoToolbox.
   - Each picture is fitted by its fit, and slowed or sped-up clips are retimed.
   - Shots smaller than the sequence show as a line such as **3 shots below canvas: 2, 4, 5**, with **Upscale them
     first** (on). The export upscales them, puts the new takes on their clips, then exports.
   - Sound is always re-encoded (AAC), so cuts stay in sync. Fades, crossfades and Duck music are applied.
2. Start the export. You can leave the screen: the export keeps going.
3. The MP4 lands in the Gallery as a take (**From Timeline**). Open it from the dialog when it is done.

With [Media tools](/plugins/media-tools/) on, you can trim or re-sound an export in the Gallery, and the Assistant can
look at its frames.

## Revisions

Every edit is saved as a revision; helmstudio keeps the last 100. Undo and redo walk through them. If the sequence
changed in another tab, the Timeline reloads and applies your edit to the new version.

Agents can list a sequence's revisions and restore an earlier one through [helm mcp](/mcp/tools/).
