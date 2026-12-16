---
title: Create
description: Generate an image, clip, voice line, song or sound with any workflow; every take is kept for reuse.
sidebar:
  order: 1
---

Create is the main screen. You pick a workflow, write a prompt and press **Generate**. Each result is a **take**: it
shows on the stage, joins the session's strip and lands in the [Gallery](/studio/gallery/).

## The screen

- **Top bar**: the session menu, the kind tabs, the workflow chip, the **Studio | Graph** switch, **All settings**
  (the sliders icon) and the memory chip.
- **Stage**: the take you are looking at, or the run in progress.
- **Takes strip**: this session's takes and runs.
- **Kind tabs**: one orb for each of Image, Video, Voice, Music and Sound. Hover an orb for its name.
- **Composer** (bottom): the prompt, the setting chips (model, **Run on**, size and so on), the seed count and
  **Generate**.
- **Inspector** (right): the **Preset** chips and the workflow's settings, grouped in sections. It is open by default;
  **All settings** in the top bar closes and opens it. While a take is on the stage it has two tabs, **Settings** and
  **Take**; **Take** is the take's panel, as in the [Gallery](/studio/gallery/#the-side-panel).

Each setting chip under the prompt (model · precision, **Run on**, size, length · fps, audio) opens a small popup for
just that setting, so a quick change needs no trip to the Inspector. Create offers only the variants that a host
online now has.

In a narrow window the row of input fields (for example First frame, Elements, Film, Camera and Lighting) wraps onto
more lines. The fields keep one width, as an even grid.

Before the first run, the stage gives way to a short "What will you make?" headline with the composer in the middle.

The kind's main text box (the prompt, Voice's script, Music's lyrics) takes the composer's free height. Every text box
on Create keeps one height and scrolls inside; **Expand** opens it big. That holds for the dialogue script, an
element's or look's text, and a take's Cover or Vary style too.

## Pick a workflow

A workflow is named after its model family, such as "Qwen Image" or "LTX-2.5". One workflow can do several tasks: Qwen
Image is text to image without references and an edit with them.

To pick one:

1. Click the **Image**, **Video**, **Voice**, **Music** or **Sound** orb in the top bar. The tabs filter which
   workflows you are offered.
2. Open the workflow chip beside them and pick one. **Templates** are the ones that ship; **Mine** are your own.
3. To pick a variant of the model (for example Base or Turbo, and its precision), open the model chip in the
   composer.

A workflow whose model is not on any machine shows **Not downloaded · Models**. An admin downloads it on the
[Models](/studio/models/) screen.

Your own workflows can be renamed, duplicated and deleted from the workflow chip. To change a template, duplicate it
first.

Switching workflow keeps your prompt, references, elements, looks, canvas and seed where they still fit.

Picture and sound keep separate texts. Image and video workflows share one prompt; audio workflows keep their own
script. Switching to an audio workflow brings back the last script, never the picture prompt, and switching back
brings back the prompt.

## Studio and Graph

The same workflow has two views:

- **Studio** is a form: the composer and the Inspector.
- **Graph** is the workflow's node canvas. Each node is a card with the same settings.

Switch with the **Studio | Graph** control or **⌘\\** (Ctrl+\\). Editing one edits the other.

## Presets

A preset is a named set of values the workflow offers, such as Draft, Turbo or Quality. Choose one from the
**Preset** chips at the top of the Inspector. A preset that cannot apply right now is greyed, with the reason.

Image and video start fast: Qwen Image opens on its **Turbo** variant, MiniMax H3 on its **Turbo** preset (the Turbo
LoRA at 8 steps) and LTX-2.5 on **Distilled**. Switch to Base, or a slower preset, for the final.

## Run on

**Run on** sits after the model chip. Choose:

- **Auto**: helmstudio picks a free machine that has the model's runtime, its weights and the memory. It prefers one
  that already has the model loaded.
- **A named machine**: the run goes there and never moves to another one.

A machine that cannot take the run is greyed, with the reason. Some variants run only on a Mac and some only on
NVIDIA. See [Hosts](/start/hosts/).

## Seeds

The seed setting decides the noise a run starts from. **-1** means random; the seed used is saved with the take. The
same seed and settings repeat a take.

To make several takes at once, raise the seed count beside **Generate** with **More seeds** and **Fewer seeds**.
Each seed is one run.

## Generate

Press **Generate** or **⌘+Enter** (Ctrl+Enter). The button shows the estimated time; hover it to see the planned
peak memory too. While a run is active the button reads **Add to queue**, and new runs wait their turn.

The button tells you when something stops a run, for example **Not downloaded**, **Pick a voice**, or a count of
problems to fix in the Inspector. A run too large for every machine fails at once with the reason.

While a run works, the run strip under the stage shows each step with its progress and the time left. To stop it,
press **Stop**.

Some workflows rewrite your prompt first (an enhancer). What it wrote shows in a card under the stage. The take still
keeps your own prompt.

## Sessions

A session is a project on Create: your prompts and their takes.

- **Names**: a new session names itself from its first prompt when your admin has set a model for it in [Settings › Assistant](/studio/settings/#session-names). A short
  "named by …" note appears once under the title.
- **Open or start one**: open the session menu (the title chip) and pick a session, or choose **New session**.
- **Find one**: type in the menu's search field (press **/** on Create to open it, **Esc** to clear). Every word must
  match, in any order. Older sessions are found too, under **From older sessions**; **Load older** shows more.
- **Rename**: in the session menu, choose **Rename**, type the title and press **Save**.
- **Delete**: in the session menu, choose **Delete**. Its runs go; its takes stay in the Gallery. You cannot delete a
  session while one of its runs is going: stop it first.

## Takes

Click a take in the strip to show it on the stage. The label at the top shows its render time, the time from the
start of the run to the file, for example **Take · ⏱ 1:14**.

On the stage you can:

- **Star** it (a star also marks it in the strip).
- **Compare** it with another take (a wipe between two takes, or a grid of seeds).
- **Explain run**: see the settings after defaults, the preset, what each element or look added, the model and the
  planned memory.
- **What went in** (the take's menu): the prompt, a song's lyrics (each with a Copy button) and every input sent,
  with its tag. **Compare with original** on an upscaled, revoiced or edited take. See
  [the Gallery](/studio/gallery/#what-went-in-and-compare-with-original).
- Open it **Full screen** (**F**). Esc closes it; the arrow keys step through the takes.

**Use in ›** at the head of the strip puts the take into another workflow's input: an image to edit or animate, a
video to extend or retake, a sound to drive a video. A video take also offers its **Last frame in…** and **First
frame in…**. **Add to timeline** and **Extend** sit beside it.

Right-click a take in the strip (or use **⋯** in the **Take** tab) for its menu: **Show**, **Full screen**,
**Compare**, **Reuse settings**, **Extend**, **What went in**, **Explain run**, **Use in ›**, **Add to timeline**,
**Star** and **Delete**. **Reuse settings** fills the form with the take's settings, a song's lyrics included.
**Delete** removes the take from the Gallery and Create and cannot be undone. A failed or stopped run has a small ✕. One
shows as its tile alone; from 2, the **N failed · Clear** chip at the start of the strip removes all of them at once.

The **Take** tab also has **Star**, **Rename** and **Download**. **Save as…** (element, look, pipeline) is in the
[Gallery](/studio/gallery/)'s menu.

## Image to SVG

**Image → SVG** redraws an image take as an SVG: shapes, paths and real text you can edit. It runs
[Unlimited-SVG](/models/unlimited-svg/).

1. Click the **Image** orb and pick the **Image → SVG** template, or choose **To SVG…** on an image take (in its
   menu here or in the [Gallery](/studio/gallery/#take-actions)).
2. Put the image in the **Take** input.
3. Set **Detail**: **Exact** for logos, text and diagrams (the same drawing every time), **Loose** for photos and art.
4. Press **Generate**.

While it draws, the run's tile shows its tokens. A drawing past its **Length cap** fails as **Incomplete SVG**: try
**Loose**, or crop the image.

An SVG take has an **SVG** badge. **Full screen** (**F**) opens its view:

- **Preview**, **Code** (the SVG text) and **Original** (the image it was drawn from).
- **Copy SVG** and **Download ›** **SVG** or **PNG**.

Use an SVG take in a [code shot](/studio/code-shots/#vector) to animate it.

## References

Workflows that take images (and, for MiniMax H3, videos and sounds) have a references list in the Inspector.

- Add a reference from the Gallery picker, or upload one by picking a file, dropping it or pasting it. An upload
  becomes a Gallery take first.
- Drag to reorder, or use Alt+arrow keys.
- Each reference shows how the prompt names it, such as `<image1>`.
- A MiniMax H3 sound under 2 s is padded with silence to 2 s.
- Each model's own prompt lines name the references, the same on Create, in batches, pipelines and Magic.

How many references a family takes, and what they do, is on each [model page](/models/).

## Ideogram

[Ideogram 4.6](/models/ideogram/) is an image workflow for exact text in the picture, set layouts and palettes. Click
the **Image** orb and pick **Ideogram 4.6**.

![Create on Ideogram 4.6: a neon night alley take at 1024 × 1024, the steps Magic prompt, Ideogram 4.6 and render, the prompt with No enhance off and Auto · 1:1, and the Canvas, Colour and Quality settings](/screens/create-ideogram.jpg)

- **References**: up to 8. Any reference makes the run an edit; the prompt names them `image 1`, `image 2`. An edit
  keeps image 1's size. **Use in › Edit · Ideogram 4.6** on an image take starts one.
- **Palette**: under **Colour** in the Inspector, up to 16 swatches. **+** opens the colour picker; **From image**
  adds the take's main colours. Text to image only: it hides with references.
- **Size**: aspects up to **6:1** and tiers up to **4K**, such as **16:9 · 4K**.
- **Steps**: **12**, or **8** and **4** with the TurboTime add-on.
- **Caption**: the card in the Inspector opens the caption editor: **Fields** or **JSON**, element rows with layout
  boxes on the stage, or an edit's instruction lists. See [Caption editor](/models/ideogram/#caption-editor).
- **No enhance**: turn it off to let Ideogram's Magic prompt write the caption. A set caption greys it, with
  **Caption set**; **Reset** the caption to use Enhance.

## Voices

Audio workflows speak in a voice. Click the **Voice** tile to open the voice picker. It has two tabs:

- **Presets**: voices that come with the models. Play one to hear it. They are read-only.
- **Mine**: voices you cloned or designed. You can rename and delete them.

Voices that do not fit the open workflow are greyed, with the reason.

### Design a voice

With Qwen3-TTS:

1. In the voice picker, choose **Design a voice**.
2. Describe the voice in words, for example "Male, about 60, low and warm, slow, a slight rasp".
3. Type a line to hear it say, and press **Hear it**. Each try may sound a little different.
4. Give it a name. The voice is kept under **Mine**.

### Clone a voice from a clip

With ZONOS3:

1. In the voice picker, choose **Clone from a clip**, or use **Save as voice** on an audio take.
2. Pick a take or upload a clip.
3. Drag over the waveform to choose 3 to 30 seconds of one clear speaker, with no music.
4. Name the voice and press **Hear it** to hear a line in it.
5. Tick **I have the right to use this voice**, then press **Save voice**.

The part you cloned is kept with the voice, so deleting the take later does not break it.

Some audio workflows have a **Voice-over | Dialogue** switch. In a dialogue, each script line starts with an
element's `@name`, and the line is spoken in that character's voice. See [Elements and Looks](/studio/elements-and-looks/).

## Music

Choose **Music** to make a song or an instrumental from a style and lyrics. Four models are in the model chip:

- **ACE Music** (V1 Flash) is the default. It makes songs up to 10 minutes with sung lyrics and a score you can edit,
  about 90 s for a 3-minute song on a Mac. It has **Cover** and **Retake**. See [ACE Music V1 Flash](/models/ace-music/).
- **MiniMax Music 3** sounds best, It sounds best, with sung lyrics, but is slow: about 5 seconds of work for each
  second of song on a Mac. It has no BPM, key, reference song or editing.
- **ACE-Step 1.5**, **2B turbo** or **XL turbo**, is fast (about 16 s for 30 s of song on a Mac) and can set BPM, key
  and time, borrow the sound of a reference song, and edit songs. **XL sft** sounds richer and takes about 2.5 times
  as long: use it for the final take. **2B base** and **XL base** give the most varied takes, at about XL sft's
  time; XL base sounds richer.
- **YuE2-3B** makes long songs, up to about 12 minutes, with a score you can edit. The lyrics set the length;
  **Length** caps it.

Generate shows the time before you run. See [ACE Music V1 Flash](/models/ace-music/), [MiniMax Music 3](/models/minimax-music3/),
[ACE-Step 1.5](/models/ace-step/) and [YuE2](/models/yue2/).

To make a song:

1. Write the **style**: genre, mood, voice, instruments and tempo, such as "warm lo-fi pop, Rhodes piano, soft female
   vocal".
2. Write the **Lyrics**, with a section tag on its own line before each part: `[intro]`, `[verse]`, `[chorus]`,
   `[bridge]`, `[outro]`. The tag chips insert one at the cursor. Long lyrics scroll; **Expand** opens them big.
3. Or turn on **Instrumental** for no vocals. Empty lyrics make an instrumental too.
4. Set **Length**, or leave it on **Auto**. With ACE-Step, the **BPM · key** chip sets tempo, key and time, and
   **Vocal language** the language sung. With YuE2, the **Plan** chip picks **Full**, **Melody** or **Off**.
5. Press **Generate**.

A chip the picked model can't use stays in place, greyed, with the reason on hover.

![Create in Music on YuE2: a 6:35 song take drawn in the Wave look, the steps Compose, Synth, Decode and Saving above two takes; below, Seed Random, Style with the Tags | Text toggle on Tags, the Lyrics box with its section tag chips and the Instrumental switch, the chips YuE2-3B, Auto and Plan: Full, and Generate reading ≈ 0:58 per 30 s · 21.3 GB; the right panel shows Plan Full, Seed Random, Length and Guidance on Auto, and the output, memory and speed](/screens/create-yue2.jpg)

On ACE-Step, a planner runs first: it rewrites the style and picks the values left on Auto. What it picked shows in
the settings. To keep your style as written, turn on **No rewrite** under **Advanced**; the length is then 30 s
unless you set it.

An ACE-Step song with tagged lyrics shows its sections over the waveform on the stage. Click one to play from there.

### Zoom a sound

A sound's player on the stage, and in the full-screen viewer, zooms in:

- Pinch, or ⌘ + scroll (Ctrl + scroll off the Mac), zooms about the pointer.
- **−**, **+** and **Fit** (⌘−, ⌘=, ⇧Z while the player has focus) zoom about the playhead. **Fit**
  shows once zoomed in.
- Zoomed in, the view follows the playhead. Scroll sideways to look elsewhere.

**Wave** or **Bars** is set in [Settings › Appearance](/studio/settings/#appearance).

### Style as Tags or Text

The style field has a **Tags | Text** toggle.

- **Tags**: a short, comma-separated style.
- **Text**: a box that keeps line breaks, for a long caption such as [MiniMax Music 3](/models/minimax-music3/#write-the-style)'s.
  It grows up to 8 lines, then scrolls; **Expand** opens it big.

A style with a line break, or over 300 characters, opens in **Text**. **Tags** is greyed while the text has a line
break (**Line breaks**). The style takes up to 4000 characters.

### Change a song

ACE-Step's edits work on any music take, MiniMax Music 3's and YuE2's too. They are on the strip and in a take's
right-click menu:

- **Repaint**: drag across the waveform, or click a section, to make that part again. The rest stays.
- **Cover**: the same song in a new style. **Keep the song** sets how close it stays to the melody and words.
- **Extend**: add seconds at the **End** or the **Start**, in the same style. New lyrics are optional.

On a YuE2 or MiniMax Music 3 take, **Cover…** opens [YuE2 Cover](/models/yue2/#cover-a-song) where it is offered
(source and dev installs), and ACE-Step's Cover elsewhere.

On an ACE Music take, **Retake…** keeps its start and writes the rest again, and **Edit score…** opens its score to
render a new take or download as ABC, MIDI or MusicXML. **Cover…** and the [Mixer](/studio/mixer/)'s edits stay on
ACE-Step 1.5 and YuE2. See [ACE Music V1 Flash](/models/ace-music/).

On a YuE2 take, **Edit score…** opens its score to change and render again. See
[Edit the score](/models/yue2/#edit-the-score).

Each edit makes a new take beside the old one.

## Sound effects

Choose **Sound** for effects and ambiences. Two models are in the model chip:

- **Stable Audio 3 Small-SFX** makes sound from words, fast.
- **MMAudio** makes sound from words, or matches a sound to a video.

From words, Generate makes 4 variations at once (up to 8), shown as a grid on the stage. Each plays on its own; click
one to keep it in the strip, or press **Keep all**. The others stay in the Gallery.

See [Stable Audio 3](/models/stable-audio-3/) and [MMAudio](/models/mmaudio/).

With Stable Audio 3:

- **From a sound** starts from an audio take instead of noise; **Change** sets how far it may move from it.
- On a sound take, **Repaint** makes a part again, **Vary** makes a new sound from it, and **Extend** adds seconds
  at the end or the start.

### Sound for a video

1. Pick **MMAudio**, or press **Match a video** on Stable Audio 3, which switches to MMAudio.
2. Pick a video take from the Gallery picker, or drop a video file.
3. A prompt is optional; it steers what is heard. **Avoid** says what should not be heard.
4. Leave **Length** on Auto to cover the whole video, then press **Generate**.

One run gives two takes: the **sound**, and the **video with that sound**. The video you picked is not changed. The
stage has a tab for each.

On a sound take made earlier, **Save with the video** makes the video with that sound. On the video take, **Sound
only** opens the sound alone.

### In the Gallery

The [Gallery](/studio/gallery/)'s filters are **Voice**, **Music** and **Sound**. A music take shows as an album
cover; a sound or voice take as an orb.
