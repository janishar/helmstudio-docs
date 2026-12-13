---
title: Magic
description: Plan a short film from script to shots on one board (script, breakdown, Look book, sheets, storyboard panels, animatic), run each block, then export it or send it to the Timeline.
sidebar:
  order: 2
---

Magic is a board for making a short film: storyboard, shots, voice, music and sound in lanes on one timeline. Each block on a lane is one generation: a storyboard frame, a shot, a still, a
line, a music cue or a sound. You add blocks where they belong, run them, pick the takes you like, and play the
board. When it plays right, **Export** makes a video, and **Send to Timeline** opens it as a sequence to keep cutting.

![A Magic board: the top bar with size and Versions, the tools with Look, the Assets row, then Script, Storyboard, Shots, Music and Sound lanes, and the side panel](/screens/magic-board.jpg)

## The page

Magic is in the rail after **Create**. The board fills the page's height; its lanes scroll inside it.

- **Top bar**: the board's name (open it to switch boards, search them or make a new one), its size, frame rate and
  length (click it to change the [canvas](#change-the-size-or-frame-rate)), the **stage chip**, **Versions**, the
  **Undo** and **Redo** icons, and **Send ▾** (**Send to Timeline**, **Open in Timeline**, **Export**).
- **Stage chip**: the first stage not done, with its count, such as **Storyboard 0/5**. Click it for every stage:
  **Script**, **Breakdown**, **Look**, **Sheets**, **Storyboard**, **Animatic**, **Shots**. Done ones are ticked; one
  that can't start yet says why. Click a stage to open its page in the side panel.
- **Tools**: **Snap**, **Insert** or **Overwrite**, **Lane**, **Look** (the board's [Look book](#look-book), with its
  colours), the side panel toggle, **Play**, **Run N** with its estimate (such as **≈ 1:35**), **Stop** with the
  number of runs while anything is queued or running, then at the right the warnings icon and the zoom icon (zoom
  out, a slider, zoom in, the span in view, **Fit**).
- **Assets row**: the board's characters, props, places and freeform assets, above the ruler. Click one to light up
  where it is used; double-click to open it.
- **Lanes**: **Script** (always first), **Storyboard**, **Shots**, **Voice**, **Music**, **Sound**, and lanes you add
  and name yourself.
- **Side panel**: the selected block's inputs, model, length, joins, ties and effects, with **Open** and **Run**.
- **Player**: floats small at the bottom right of the window. Drag it, resize it or shrink it to a bar. While the side
  panel is open, **Float** and **Dock** move it between floating and the panel's top. Press **⛶** or **F** for full
  screen; **Esc** comes back.
- **Warnings**: a triangle icon with a count at the right of the tools when blocks need you. See
  [Blocks that need you](#blocks-that-need-you).

Each board opens at the zoom and scroll you left it at, in this browser.

To zoom, use ⌘ + the mouse wheel or pinch on a trackpad; it zooms at the pointer. Shift + the wheel scrolls across.
**Fit** (⇧Z) shows the whole board.

**Play** (or Space) plays the board from the playhead and turns into **Pause**. It plays the shots; where no shot
covers the time yet, it shows the storyboard.

Each board is yours alone. In the boards list, type to search (press **/** to start, **Esc** to clear); older boards
are found too.

At phone width the player sits on top, the lanes scroll sideways, and a tap opens a block.

## Make a board

1. Open the board's name and choose **New board**.
2. Give it a **Name**, or leave it empty: an untitled board names itself from its first prompt, as a Timeline
   sequence does. A short "named by …" note shows once beside the name. A name you type is kept.
3. Pick a **Size**: 16:9 1280 × 720, 16:9 1920 × 1080, 9:16 720 × 1280, 9:16 1080 × 1920, 1:1 1024 × 1024, or
   **Custom** (width and height in steps of 8).
4. Pick the **Frame rate**: 24, 25, 30, 50 or 60.
5. Press **Create**.

You can change the size and frame rate later. Sound is 48 kHz.

![New board: name, size, width and height, frame rate](/screens/magic-newboard.jpg)

### Change the size or frame rate

1. Click the size chip in the top bar (such as **848 × 480 · 24 fps**). **Canvas** opens.
2. Pick a **Size** preset, or **Custom**: a width or height you type moves to the nearest step of 8.
3. Set the **Frame rate**: any whole number from 1 to 120, with 24, 25 and 30 as quick picks.
4. Pick the **Fit** for a new shape: **Fit** (the whole picture, with black bars), **Center crop** (fills the
   canvas and cuts the edges, the default), **Fit width** or **Fit height**. It is greyed ("same shape") when only
   the frame rate changes.
5. Press **Apply**.

Under Fit, **Draft, then upscale** makes MiniMax H3 and LTX shots small and upscales them to the canvas in one run. See
[Draft, then upscale](/studio/revoice-upscale/#draft-then-upscale).

![Canvas: size presets, fps, the four Fit choices with Center crop picked, and Draft](/screens/magic-canvas.jpg)

It is one edit: the note has **Undo**, and History shows it. Every block keeps its place and length in seconds, so
voice, music and fades stay in step. If a block is too short for the new frame rate, Canvas says so and Apply stays
off. A big size shows a warning when shots may not fit a host's memory; Apply still works.

Shots made at the old size are not run again. They play and export fitted to the new canvas (scaled up when it is
bigger, so they look softer), and a take made at another frame rate is retimed. Such a block shows a grey badge with
the size it was made at, such as **848 × 480**. Its menu has **Run again at 1080 × 1920**, and
[Blocks that need you](#blocks-that-need-you) lists these blocks in grey with **Run again at the new size**.

## Add a block

1. Click a lane at a time, or right-click the lane and pick **Add Video**, **Add Voice** or another kind.
2. Pick the kind: **Video** (a shot), **Image** (a still), **Voice** (a line), **Dialogue** (two or more lines),
   **Music** (a cue), **Sound** (effects) or **Board frame** (a storyboard frame).
3. Pick the length: **5 s** (the default), **10 s** or **Custom**. In a gap, **Fill gap** fits it to the gap.
4. Pick **Insert** (the blocks after it move along) or **Overwrite** (it covers what is there).
5. Pick where it starts from, if it can: for example **Start from Shot 2 · last frame** or **Make from Frame 3**.
6. Press **Next**, fill the request, then press **Generate**. A **Dialogue** or **Board frame** goes in as a draft
   with **Add**; open it to fill it.

![Add at 0:11 on Storyboard: Frame, Copy, More kinds, Length, Insert and Add](/screens/magic-add.jpg)

To place a take you already have, press **From Gallery** in Add, or right-click a lane and choose **From Gallery**.
The take goes in at its own length.

Any kind can go on any lane. A lane's role only sets the kind Add picks first.

### Code shots

A shot can be drawn by code: titles, credits, maps or an explainer. In Add, pick **Video**, then **Code**; set its
style in the block's dialog. Its brief comes from the board: the scene, the panels, the cast and the Look. The block
is marked `</>`, and **Re-render…** costs no tokens. See [Code shots](/studio/code-shots/).

## The request

Every kind asks for the same few fields, whichever model makes it:

| Kind | Fields |
|---|---|
| Video | Model, Variant, Prompt, First frame, Last frame, Length, Size, Seed |
| Image | Model, Variant, Prompt, references, Size, Length on board |
| Voice | Model, Line, Voice, Length, Level |
| Dialogue | Model, and lines, each with a speaker and the words; Level |
| Music | Model, Style, Lyrics, Length, Key, BPM, Level |
| Sound | Model, From (a prompt or a shot's video), Prompt, Length, Seed, Loop, Level |

**Variant** sits beside Model: for example **Base** or **Turbo**. An fp8 variant shows only where a host has the GPU
for it, and a variant no host can run is greyed, with why. The estimate follows the variant you pick.

### References

Pick **MiniMax H3 References** as a shot's model to make it from references instead of a first and last frame:

- Up to 9 pictures (assets and frames), 3 videos (other shots' takes) and 3 sounds (voice, music or sound takes), 12
  in all. Videos and sounds are 2 to 15 s each, 15 s in all per kind. A sound needs a picture or a video with it.
- **+** adds one from **Assets**, **Blocks** or **Gallery**. Typing `@name` in the prompt adds that asset's picture.
- Each shows its tag, such as **Picture 1** or **Audio 1**; write the tag in the prompt. Drag to reorder.
- A character with a voice lists as **Tom · voice**, and a dialogue line as **Good morning · Tom**, to make the shot
  speak in that voice.
- Right-click a block or asset for **Use as reference in ›**, or a shot for **References ›**.

The grid shows the count, such as **From Frame 1 · 8 of 9**. Past a limit the count turns red and **Run** is greyed,
with the reason on it. Switching back to **MiniMax H3** keeps the references, unsent, with **Use References** to switch
again. It runs on **Turbo 4** (4 steps) by default, with the Turbo 4 Ref LoRA from [Models](/studio/models/);
**Advanced** reads **Turbo 4 · 4 steps**.

**Advanced** holds the model's own settings. A field the model can't use is greyed, with the reason: for example
MiniMax Music 3 has no Key or BPM. **Run on** in an open block picks the machine, as on Create; **Auto** is the
default.

The first model picked for a kind is Qwen Image on Turbo for images and frames, LTX-2.5 for video, Qwen3-TTS for
voice and MiniMax Music 3 for music. A sound made from a prompt starts on Stable Audio 3; a sound made from a shot's
video runs on MMAudio.

Shots are made at the board's size. Frames, stills and views are made at about 1K (long side 1024), in the board's
shape, unless a block sets its own size.

Each setting is a chip at the dialog's foot, showing its value: **Length**, **Size**, **Seed**, **Fit**, **Time**,
**Upscale**, **Sound**, **Look** and **Advanced**, as the kind has them. Click one for its popup; **Esc** closes it.
**Seed** can make several takes at once, such as **42 · 2**. **Run** shows the estimated GPU time, such as
**≈ 1:50**. There is no Save: the request saves when you press Run or close the dialog.

## Blocks, takes and status

Each block shows a preview and its status:

| Status | Means |
|---|---|
| **Draft** | No take yet. |
| **Running** | A run is going, with its progress. |
| **Done** | It has a take that matches its request. |
| **Out of date** | Its request changed after its take was made, or something it uses did: an asset it picks (its first view or its voice), the frame it was made from, or the shot it takes a frame from. Adding more views to an asset does not make blocks out of date. |
| **Failed** | Its last run failed, with the reason and **Retry**. |

Run an out-of-date block again to bring it up to date. Its older takes stay in its history.

Double-click a block, or choose **Open**. It all fits on one screen:

- **Top bar**: the kind, name, time and status, a chip for each tied block, then **Model**, **Variant** and **Run
  on**. A shot from a frame adds **Mode** and **Film | Sketch**.
- **Left**: the prompt, with the references under it and **+** to add one.
- **Right**: the take, with **Takes**, **History** and **Notes** (the Assistant reads notes too). History lists each
  run with its variant and seed, such as **Run 3 · Distilled · seed 46**, how long it took, and whether the Assistant
  ran it.
- **Foot**: the setting chips and **Run**.

Under the picture are the model and variant that made it, and the take's size and length, such as
"832 × 512 · 4.0 s". Click a take to show it, **Pin** the one the board should use, or **Compare** two side by side.
The full-screen button opens a take big.

![Shot 1 opened: From Lamp room, the prompt, the take with Takes and History, the setting chips and Run](/screens/magic-block.jpg)

### Stop a run

A running block's menu has **Stop** where **Run** was, and its dialog has **Stop** by the status. **Stop** in
the tools stops everything on the board, after you confirm. A queued run drops at once; a running one stops at its
next safe point. Takes already made stay.

### Level

Voice, music and sound blocks have a **Level**: a slider in decibels, from −60 to +12. In the block's menu,
**Louder** adds 3 dB, **Quieter** takes 3 dB off and **Reset level** goes back to 0. A block with a level shows a
badge such as **−6 dB**. Play, Export and Send to Timeline use it. Fades are next to it: see
[Fades, crossfades and ducking](#fades-crossfades-and-ducking).

### Picture and Time

A block can fit and time its take on its own, with the block's **Fit** and **Time** chips or its right-click menu.

- **Picture** (frame, image and video blocks; menu **Fit ›**): **Board default**, **Fit** (the whole picture, with
  bars), **Fill** (center crop), **Fit width** or **Fit height**.
- **Time** (video, voice, music and sound blocks; menu **Time ›**): **Trim / hold** (the take plays at its own speed,
  cut or held to the block), or **Slow or fast to fill**: the take is slowed down or sped up to fill the block, from
  0.25× to 4×. The line shows the rate, such as **0.8× to fill 5 s · take 2 is 4.0 s**. Resize the block to change
  it. Audio keeps its pitch.

A block with its own fit or speed shows a small mark at its bottom right (such as **Fill** or **0.8×**). With several
blocks selected, the menu sets them all in one edit. Play, Send to Timeline and Export use them. A block that would
need more than 4× (or less than 0.25×) plays at the limit and is listed in
[Blocks that need you](#blocks-that-need-you).

![A shot's Time chip: Trim / hold or Slow or fast to fill](/screens/magic-block-time.jpg)

### Slow-mo fill

A video shot made slower than 1× opens the **Slow-mo** popup, the same as on the [Timeline](/studio/timeline/#slow-mo-fill):
**Repeat frames**, **RIFE** (the default) or **GIMM-VFI** (**Best**), each with its time. Press **Fill**.

- It opens when you set **Time › Slow or fast to fill**, change its length, or drag the shot's edge. A plain edge drag
  past the take's end opens it too, with a first choice for the extra length: **Slow-mo** or **Black** (as before).
- A thin bar runs on the shot while it renders. Then it plays the fill.
- The original take stays on the shot. Fills are made from it as versions. Right-click › **Slow-mo ›** switches
  between **Original** and the versions, makes a new fill, or deletes one. **Delete unused…** removes the versions no
  shot uses; the one in use and the original stay.

### A shot's own sound

A shot whose take has sound shows it as a strip under the picture, and Play plays it. Right-click the strip for
**Sound ›**: **Mute sound**, **Louder**, **Quieter**, **Reset level** and **Detach sound**. The shot's dialog has the
same in its **Sound** chip.

**Detach sound** puts the sound on a Sound lane as its own block, tied to the shot, and mutes the shot. **Put sound
back** undoes it. **Revoice…** gives the voices new ones; see [Revoice](/studio/revoice-upscale/#revoice).

![A shot's Sound chip: on, at 0 dB, and Detach sound](/screens/magic-sound.jpg)

### Upscale

**Upscale…** in a shot's menu makes its take bigger, to the canvas by default. See
[Upscale](/studio/revoice-upscale/#upscale). To make shots small first and upscale them in one run, turn on **Draft,
then upscale** in [Canvas](#change-the-size-or-frame-rate).

### What went in

Right-click a block, a drawn panel or a take for **What went in**: the prompt sent, every picture, video and sound
sent with its tag (a sheet cut is named, such as **Mara · back view**), a song's lyrics, the model, LoRAs, size, seed
and render time. **Copy** copies the prompt or the lyrics, **Copy all** everything, and **Reuse settings** opens
Create with them.
Click an input to see it big; a cut shows the whole sheet with its box. A panel or shot with no take yet shows
**Model reads**: what it would send.

![Model reads for Shot 4: the prompt and the nine pictures it would send](/screens/model-reads.jpg)

![What went in for Shot 1: the prompt, the inputs with their tags, template, host, size, seed, render time and Made from](/screens/magic-what-went-in.jpg)

An upscaled or revoiced take also has **Compare with original**: a wipe between the two, playing together.

## Blocks that need you

When a block failed, is out of date or no longer fits, a warning icon with a count shows at the right of the tools:
amber, or red once any block failed. Nothing on the board moves.

Click it to open **To fix**. Each row has the block's picture, why it needs you and its fixes:

- A failed or out-of-date block: **Retry**, **Open** or **Run**, or a take to pin (**Pin newest**, **Pin take**,
  **Unpin**).
- A line that no longer fits its shot: **Speed up**, **Trim**, **Unlink** or **Keep**.
- A block that would need more than 4× to fill (or less than 0.25×): **Trim / hold** or **Open**.
- A shot made at another size or frame rate, in grey: **Run**, or **Run again at the new size** for all of them.
  These don't count in the amber warning; with only them the icon stays grey. Above your run limit it asks first.

Click a block's name to select it on the board; right-click it for the block's menu. **Run all N** runs every block
in the list that can run.

![To fix: six out-of-date frames, each with Run, and Run all 6](/screens/magic-warnings.jpg)

## Pre-production

A board follows a film's order. Each stage feeds the next:

1. **[Script](#script-and-breakdown)**: scenes on the Script lane.
2. **[Breakdown](#script-and-breakdown)**: each scene's cast, props and place.
3. **[Look book](#look-book)**: the film's style, colours and mood pictures.
4. **[Sheets](#sheets)**: one picture per character, prop and place.
5. **[Storyboard](#storyboard-panels)**: frames of timed panels.
6. **[Animatic](#animatic)**: play the panels with the sound.
7. **Shots**, made from the panels.

![A board in pre-production: the stage menu, the lanes, and the Sheets panel with Make 5 sheets](/screens/magic-preprod.jpg)

The [Assistant](#with-the-assistant) works the same order and looks at each stage before the next.

## Script and breakdown

The **Script** lane holds **scenes**, each over the frames it covers. Scenes never run and never go to the Timeline.

- **Import script…** (the lane's menu): paste a script or upload a `.txt` or `.fountain` file. Each heading (`INT.`,
  `EXT.`…) becomes a scene, about a minute a page.
- **Add scene**: click an empty spot on the lane.
- Open a scene to edit its **Heading** and **Script**. Dialogue reads `MARA: Not again.`

**Breakdown** is the scene's **Cast**, **Props** and **Place**: its assets. **Break down** asks the Assistant to find
them, add the missing ones and set them. **Make frames** puts one frame over the scene, a panel per action line.

![Scene 1: its heading and script, its cast and place, Edit and Make frames](/screens/magic-scene.jpg)

## Look book

The **Look** chip opens the board's Look, added to every picture and shot it runs:

- **Mood**: 1 to 6 pictures. One is the **Key** (click a picture to make it so); only the key is sent to a model.
- **Colours**: up to 5, each with a name, filled from the pictures. Edit them as you like.
- **Style**: words for medium, lens, light and grain, up to 400 characters, such as "35 mm film, low-key light, wet
  streets, soft grain".

**From Looks** copies a saved Look. A change puts every block it reaches out of date; **Run them** runs them again.

![The Look: no mood pictures yet, five colours, the style words, and Run them](/screens/magic-look.jpg)

![Mood pictures for a rainy night film](/screens/look-mood.jpg)

### A block's own Look

A frame, image or video block's **Look** is **Board** (the default), **Own** or **Off**. **Own** starts as a copy of
the board's, for a dream, a flashback or another time of day; it shows a dot in the block's header. A scene can have
its own Look too; it reaches the blocks under it.

## Assets and @ picks

Assets are the board's own characters, props, places and freeform things. They live in the **Assets row** and belong to this board.

- **+ Asset** makes one: a **Character**, **Prop**, **Place** or **Freeform**. **Import** copies a take or an Element from your Gallery into the board. Later changes in the
  Gallery don't reach the board.
- Open an asset: its sheet and pictures on the left (**↗** for full screen); on the right the **Boxes**, **Make
  sheet**, **Add a view**, **From Gallery**, **A file**, **Voice**, **Note** and **Used in**, with the blocks that use
  it lit on a small board.
- A character's voice is the voice its lines and dialogue speak in. The [Assistant](#with-the-assistant) can design
  one from the character's note.

Type `@` in a prompt to pick an asset or another block's picture, such as `@mara` or `@Shot 1 · last frame`. An
asset's handle has no spaces, such as `@red-umbrella`.

### Sheets

A sheet is one 2K picture of an asset in boxes: each box is one pose or view the film needs. It is drafted from the
asset's note and the scenes it is in. It is the asset's reference everywhere, never a shot's first or last frame.

| Layout | For | Boxes it starts with |
|---|---|---|
| **Tall** | people, robots, standing birds | Front, Left, Right, Back; Face, Face left, Face right |
| **Wide** | four-legged animals, dragons | Front, Side, Back, Head |
| **Flying** | fairies, birds in flight | Wings spread; Front, Back, Face |
| **Serpent** | snakes, long bodies | Full length; Head, Detail |
| **Tiny** | small creatures | Body, Scale; Side, Face |
| **Prop** | props | Front, Side, Back, Top; Close-up, Scale |
| **Place** | places | Wide, Reverse, Key area, Plan |

A character's layout follows its body; pick another under **Layout**. A scene adds boxes it needs, such as **Running,
side · Scene 2**, or **Clasp open** for a prop. With no scenes yet, a sheet comes out as the layout's boxes.

![@ezra's sheet: the turnaround, the Tall layout's 7 boxes, + Box, Redraft, Save as layout and Redraw sheet](/screens/sheet-layouts.jpg)

![The lighthouse's place sheet: Wide, Reverse, two scene boxes, Key area and Plan, then Redraw sheet](/screens/sheet-place.jpg)

1. Open the asset. The sheet sits on the left; click it or **↗** for full screen.
2. Check the **Boxes**. **+ Box** adds one (up to 12); **Redraft** drafts them again from the note and scenes.
3. For a prop or place, type its **Detail** if you like, such as "the brass clasp".
4. Press **Make sheet** (about 3 minutes on Qwen Image Turbo).

![Ezra's sheet on the Tall layout: Front, Left, Right and Back, three scene boxes and Face, Redraft, and the Voice tab](/screens/sheet-dynamic.jpg)

Click a box to set its **Name**, **Pose**, **Width** and **Height** (in fractions such as ½ or ⅓) and **Tags**
(front, side, back, close-up, face, main, or your own word). Right-click a box to **Edit** or **Remove** it.

**Save as layout** keeps the boxes under a name, as a chip for that kind; right-click it to **Rename** or **Delete**.

The sheet is cut on its drawn lines. When it comes out with the wrong count of boxes, it shows **Layout off**:
press **Redraw**. Until then, panels get the whole sheet.

A sheet made again uses the last one's main box as its reference, so the face stays. **Add a view** makes one named
picture beside it, such as "Front" for a first frame or "smiling". **No reference** makes the next one from its words
only. Characters stand in their natural pose: a person upright, a horse on all fours.

![Ezra's Tall sheet: four full-body views, three close-ups and two scene poses](/screens/sheet-character.jpg)

![The lantern's prop sheet: front, side, in a hand, unlit, and the flame close up](/screens/sheet-prop.jpg)

A panel sends the box its words name: "from behind" sends a character's back, "in profile" its side, "close-up"
its face; "reverse angle" a place's reverse; a word you tagged, such as "running", that box. Otherwise it sends the
main box. With a back or side view the face goes too, so it stays the same.

### Freeform assets

For what is not a person, prop or place, or for your own pictures. A freeform asset has no sheet and no voice.

1. **+ Asset**, pick **Freeform**, and write its **Prompt**.
2. **Make asset** makes one 2K picture in the board's shape (about 50 s).
3. **Add picture** makes another: a **Name**, such as "Reverse", and its **Prompt**. **From Gallery** or **A file**
   adds your own.

A panel sends one picture whole: the one its words name, else the first. Right-click a picture for **Make again**,
**Rename picture**, **Make it the first** or **Take off**.

![A freeform asset: its picture, Add picture with Name and Prompt, From Gallery and A file](/screens/asset-freeform.jpg)

## Storyboard panels

A frame on the Storyboard lane is a row of timed **panels**, about one per 1.5 s (at most 9). Each panel has an
**Action**, and if needed a **Line** and a **Camera**; a new Camera is a cut.

1. Open the frame. Pick **Film** or **Sketch**.
2. Write each panel's action, line and camera. **+ Panel** splits the picked one; drag or type its **Length**.
3. Press **Draw** (about 20 s a panel). **⟳** redraws one panel.

On the right: **Who and where** (the assets in it), **What happens**, the **Model**, the **Shot model**, the picked
panel's fields, and **Generate from board**. Click the big panel or **↗** for full screen; the arrow keys step through
the drawn panels.

Each panel draws only the assets its words name, from one cell of their sheets, with the Look.

![The Lamp room frame: the picked panel big, each panel's action and length, Who and where, and Draw 3](/screens/magic-panels.jpg)

| Film | Sketch |
|---|---|
| ![A Film panel: Mara on a train at night](/screens/panel-film.jpg) | ![The same panel as a pencil sketch](/screens/panel-sketch.jpg) |

**Film** works with every shot model; **Sketch** only with MiniMax H3 References.

### Animatic

**Animatic** (in the frame, or **Space** on a frame) plays the panels in time with the board's voice, music and sound,
the lines as captions. Nothing is rendered.

![The animatic in the player: a panel big, the panel strip, Film or Sketch, and the frames](/screens/magic-animatic.jpg)

### Shots from panels

**Generate from board** makes the shot under the frame. Its **Mode** picks the model:

- **References** (MiniMax H3 References, the default): the assets' sheets, every panel, and the Look's key, at most
  9 pictures. The prompt is timed from the panels.
- **First and last frame** (MiniMax H3): the first and last panels; the ones between become words.
- **Keyframes** (LTX-2.5): each Film panel at its time. When the frame is longer than the clip, the times scale to the clip
  (a 28 s frame on a 13.4 s clip: 0, 3.3, 6.6, 10 s), so no panel is dropped. The block dialog shows each panel's picture
  with its time on the clip.

![A shot made First and last from a frame: Panel 1 and Panel 4, panels 2–3 as words](/screens/magic-references.jpg)

A redrawn or retimed panel puts its shot out of date. Storyboard frames, scenes and assets never go to the Timeline.

## Voice, music and sound

**Ties.** A line or a music cue added under a shot is tied to it. Select the shot and what is tied to it lights up.
Move the shot and the tied blocks move with it. Right-click to **Tie to** another shot or **Unlink**. A tied line that
no longer fits its shot shows in the [warnings](#blocks-that-need-you).

![Shot 1 selected: its tied music cue and sound light up](/screens/magic-tied.jpg)

**Dialogue.** A Dialogue block has two or more lines, each with a speaker and the words. A speaker is a board asset
with a voice. Each line runs on its speaker's voice, and the lines play one after another. Change one line and only
that line runs again.

**Music.** Write the style and the lyrics, with section tags such as `[verse]` and `[chorus]`. Empty lyrics make an
instrumental. The song's sections show as markers on its block; click one to play from there.

**Sound.** Make a sound from a prompt, or from a shot's video, so it matches what is on screen. Right-click a shot
and choose **Make sound from video**: a sound is added under it on the Sound lane, tied to it, and runs. **Loop**
repeats a sound made from a prompt to fill its block.

## Joins and effects

Every join between two shots is a point with a chip. Click it, or right-click, to pick:

- **Cut**, **Dissolve**, **Fade** or **Wipe**, with a length.
- **Morph**: a short generated clip between the two shots, with its own takes and an optional prompt.

A lane can also fade in at its start and out at its end.

Effects are badges on a shot: **Grade** (temperature and contrast) and **Stabilize**. Click one to edit it. To slow
a shot down or speed it up, use its [Time](#picture-and-time); an older board's **Slow** badge still works.

## Fades, crossfades and ducking

**Fades.** Every voice, music and sound block has a fade in and a fade out, 0 to 10 s each. Select the block and drag
the handle at its top left or top right corner inward; a yellow readout shows the length, and the curve is drawn over
the waveform. The block dialog has **Fade in** and **Fade out** under Level. Or right-click the block and choose
**Fade in…** or **Fade out…** to type the seconds; **Remove fades** clears both.

![Music 1 selected: its fade handles and the fade curves over the waveform](/screens/magic-fades.jpg)

**Crossfades.** Right-click a music or sound block and choose **Crossfade into next** to blend it into the block after
it on its lane (2 s by default). The join shows a sky badge with its length; click it to pick 1 s, 2 s, 4 s, type a
length up to 10 s, or **Remove** it. A cue with a crossfade after it runs that much longer, so its sound plays on
under the next block's start. A take made before the crossfade has no extra sound, so it dips instead (each side fades
over half the length): the badge turns amber and a warning offers **Run again** or **Keep dip**. The
[warning list](#blocks-that-need-you) counts it too.

![A 2 s crossfade between two sounds, and its popup with 1 s, 2 s and 4 s](/screens/magic-crossfade.jpg)

**Duck music.** Music dips under voice, by 12 dB by default, and eases back over 0.3 s. It is on for a new board: the
switch and the amount (−6, −9, −12 or −18 dB, or typed) are in the board's panel when nothing is selected. The ducked
stretches are shaded on the music lane. Sound effects are not ducked.

![Duck music: the music lane shaded at −12 dB wherever a voice line plays](/screens/magic-ducking.jpg)

**Play**, **Export** and **Send to Timeline** use all of it. Send carries each block's fades onto its clip, a
crossfade onto the outgoing clip, and Duck music onto the new sequence.

## Move and edit

- Drag a block to move it. With **Snap** on, it snaps to the playhead and to other blocks.
- Drag the playhead by its line anywhere down the lanes, not only on the ruler.
- **Insert** moves the blocks after it along; **Overwrite** covers them. Hold **Alt** while dragging for Overwrite.
- Select several blocks to move, run or delete them together.
- **Split at playhead** (S), **Duplicate** (⌘D) and **Delete** (⌫) are in a block's right-click menu.
- **Undo** (⌘Z) and **Redo** (⇧⌘Z) step through your edits.
- **Turn off** (⇧E) a block or a lane to leave it out without deleting it. It stays greyed with an **Off** badge and is
  skipped in Play, runs, Send and Export; a shot plays black for its length. **Turn on** brings it back.

Everything on the board has a right-click menu: blocks of each kind, lane headers, the empty lane, assets and their
views, joins, ties, effects, snapshots and sends.

## Run and GPU time

Run one block with **Run**, everything up to a block with **Run up to here**, a lane with **Run
lane**, or every block that needs it with **Run N** in the tools. Each shows the GPU time first.

The estimate comes from your own recent runs of that model and variant, or from the model's own figures when you have
none. With neither, it says the time is unknown.

**Ask before runs over N GPU min** in the board's panel sets your limit (10 minutes by default; a limit you set yourself is kept). A run above it, or
with no estimate, asks first with the time, in a small popover on the button you pressed.

## Snapshots and history

**Versions** in the top bar opens one popover with three tabs:

- **Snapshots**: **Save now** keeps a named point to come back to. **Restore** makes a new revision, so nothing is
  lost. Right-click a snapshot to rename or delete it.
- **History**: the last 30 changes, by you, by the Assistant or by helmstudio, each with a summary and its age.
  **Restore** goes back to that one.
- **Sends**: see [Send to Timeline](#send-to-timeline).

## Export

**Send ▾ › Export** opens the Timeline's [Export dialog](/studio/timeline/#export) over the board, on the board's sequence: its
presets, chips, plan and progress. If the board changed since its last send, it is sent first; the button's line
follows (sending, baking). Your last preset is picked.
The dialog's **Upscale** card and **Save to** (Gallery or Download) work as on the Timeline.

## Send to Timeline

**Send ▾** in the top bar has **Send to Timeline**, **Open in Timeline** and **Export**:

- **Open in Timeline** opens the latest send's sequence. Nothing new is made.
- **Send to Timeline** opens the send dialog, which makes a **new sequence**, named like **The Last Tide · send 3**.

A send never changes an existing sequence, and the board stays as it is.

![Send to Timeline: the sequence name, 4 shots, 1 music, 3 sounds and 2 joins, a shot with no take, and Send](/screens/magic-send.jpg)

What goes:

- The first Shots lane goes on the picture track, each shot with its pinned take (or its latest).
- Voice, music and sound go on audio tracks at their level, linked to their shots when they are tied.
- The sequence gets the board's size, frame rate and fit, and each block's own fit and speed.
- **Cut** and **Dissolve** go as they are when they can. **Fade**, **Wipe** and effects are baked into short clips;
  a **Morph** is its own clip. The board's timing stays the same.
- A block with no take leaves a gap, with a warning. A fade on a voice, music or sound lane is not sent, with a
  warning: the Timeline has no sound fades.

The dialog shows what goes where and how long baking takes. Press **Send**; a note shows while it bakes, with **Open
in Timeline** when it is done.

The **Sends** tab in **Versions** lists every send with the board revision it came from. A row's menu has **Open in Timeline**, **Restore board
to rev N** and **Remove from list** (the sequence stays). You can keep up to 100 sequences; delete one on the
[Timeline](/studio/timeline/) to send again.

## With the Assistant

The Assistant plans and builds a board with you in the same order: a plan you approve first, then the script and
breakdown, the Look, the sheets, the voices, the panels, the animatic, the shots, the sound, a review, and the send. It checks the music and sound by their
measured facts and can listen to a take. Its changes are drawn on the board for you to **Apply** or **Discard**. See [The Assistant on a Magic board](/studio/assistant/#on-a-magic-board).
