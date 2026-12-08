---
title: Code shots
description: "Videos drawn by code: a model writes a web page and your Mac renders it frame by frame. Exact text, maps, titles, credits, explainers and animated SVGs in 17 styles; re-renders use no tokens."
sidebar:
  order: 2.5
---

A code shot is a video drawn by code, not by a video model. A writer model (the Assistant's model by default) writes a
small web page that draws each frame, then your Mac renders it frame by frame into a video take. Text is sharp and
spelled exactly, and the same page always renders the same video.

Rendering runs on a Mac for now: Windows and Linux hosts can't render code shots yet. 3D styles need a GPU host.

![Create with Code: the Cutline style card and quick thumbs, its options and Text, the Logo and Music inputs, and the prompt](/screens/code-shots-create.jpg)

## When to use one

| Use a code shot for | Use a video model (LTX, MiniMax H3) for |
|---|---|
| Titles, credits, chapter cards | Real people and faces |
| Maps and routes | Natural motion |
| Charts, diagrams, explainers | Photoreal light |
| Lyrics and quotes as moving text | Live action |
| A styled scene: paper, ink, woodcut, pixel art, low-poly, space | |
| Fillers between shots, overlays on a clip | |

## Make one

1. In [Create](/studio/create/), click the **Video** orb in the top bar, then open the workflow chip and pick **Code**.
2. Pick a **Style** in the Inspector (below).
3. Fill the style's **Options** and **Text**, and add its inputs.
4. Write the prompt.
5. Set **Size**, **fps** and **Length** on the chips, and **Sound** and **Stills first** in the Inspector's options.
6. Press **Generate**. The key shows the time and tokens first, such as **≈ 3 min · 90k tokens**.

While it works, the steps show **Writing**, **Preview**, **Fixing** and **Rendering**, with tokens so far and the time
left. **Stop** ends it.

- **Size**: 1920 × 1080 (the default), 1080 × 1920, 1080 × 1080, 1280 × 720, 3840 × 2160, 2160 × 3840, or
  **Custom** (any even size, 320 to 3840 a side, up to 3840 × 2160 pixels).
- **fps**: 24, 25, 30 or 60.
- **Length**: 2 s to 20 min (10 s by default).
- **Advanced**: **Writer** (another model; it must call tools, and should see pictures) and **Seed**.

Code shots render on a Mac host. With none up, the key says **No render runner**.

## Pick a style

The **Style** card shows the chosen style; the quick thumbs beside it are the chosen one, then your recent ones.
**All 17** (or the card) opens the style browser: search, **2D** or **3D**, **Recent**, then each pack. Hover a tile to
play its loop; click or press Enter to use it. Right-click a style for **Use** and **Open guide** (admins also get
**Pack ›**).

![The style browser: Search styles, All, 2D and 3D, Recent, then the helmstudio pack's tiles with their 2D or 3D tag](/screens/code-shots-styles.jpg)

A style is a look, not a template. Its sample scene only shows the look; the writer builds what you ask in it.

![The 16 built-in styles, each with its thumbnail, 2D or 3D tag and what it is for](/screens/code-shots-gallery.jpg)

| Style | Looks like | Use it for |
|---|---|---|
| **Cutline** | Bold paper titles with a colour bar | Titles, openings, end credits |
| **Brushtale** | Ink wash on rice paper | Legend, prologue, flashback |
| **Hand Crank** | Tinted silent film with title cards | Silent-film scenes, newsreel |
| **Foldstage** (3D) | A pop-up paper book | Storybook scenes |
| **Tabletop** (3D) | A painted toy town from above | A town or place, how it works |
| **Lampshade** | Shadow puppets on a lit screen | Myth, folk tale, prologue |
| **Leadlight** | Stained glass | Legend, chapter cards |
| **Gougework** | Woodcut, one or two inks | Folk tale, war, protest |
| **Blackout** (3D) | Black-and-white noir | Crime, night monologue |
| **Facetland** (3D) | Low-poly landscape flythrough | Landscape, journey |
| **Deepfield** (3D) | Space, planets, nebulae | Sci-fi, cosmos, dream |
| **Eightfold** | Pixel art | Game worlds, nostalgia |
| **Routeworn** | A hand-drawn map with a route | Travel, history, chase |
| **Chalkline** | Chalk, glass or white board | Explainer, lesson |
| **Wordbeat** | Moving words on the beat | Lyrics, quotes, speech |
| **Vector** | Your SVG drawn on, assembled, morphed or popped | Logos, icons, title type |
| **Free** | Whatever the prompt asks | Fillers, overlays, anything no style fits |

3D styles need the Mac's GPU, and **Stills first** is on for them by default. Free is the fallback: pick a style when
one fits.

## Write the prompt

- Say what the viewer sees and when: the subject, the beats in order, the mood, where the text sits. "The title fades
  in at the middle; the pen draws the route, a pin drops at each stop."
- **Names count as typed.** Places, people and titles you name may appear on screen (Routeworn labels "Japan" and
  "India" from "a trip from Japan to India"). The writer never invents a name, credit, brand or logo.
- Words that must appear exactly go in the style's **Text** rows (title, credits, lines, stops). A list such as
  Brushtale's **Narration** has a box per line, with **Add line** and **×**. Only Cutline's **Credits** have a
  **Role** and a **Name** per line (**Add credit**).
- Ask plainly to break a style's default: "on a real map of Asia", "in red tones", "in colour".
- **Sound:** a line such as `Sound: slow piano, rain` sets the music in place of the style's own.
- **Effects:** with **Music + effects**, a line such as `Effects: gull: a seagull cry, waves: waves on sand` adds
  sound effects, placed as cues (up to 6 with the style's own).
- One shot, one idea. A long piece works better as several shots.

Real logos, real people's likenesses and copies of a known film, game or artist's look are refused.

## Inputs

Each style lists its own inputs as tiles; pick a take for each.

- **Photo**, **Picture**, **Hero**, **Backdrop**, **Set**: the picture is the subject. The writer restyles and animates
  it, never draws a second copy.
- **Logo** and **Music** (Cutline, Wordbeat): your logo, or a track to cut to.
- **SVG** (Vector): an SVG take, such as one from [Image → SVG](/studio/create/#image-to-svg). An SVG take given to
  any style goes in as its `.svg`, so the writer can draw, cut, morph and recolour it.
- **Free** takes **Under** (a video) and **Image 1** to **Image 3**.

**Under** is an overlay: the clip plays under the page, and the page draws on top (lower thirds, titles, arrows,
captions). The shot takes the clip's length (Length rounds down to its whole seconds), and the clip's own sound is
kept. Say where on screen and when.

## Vector

**Vector** animates an SVG: a logo, an icon or title art.

- **Motion**: **Draw** (strokes draw on, then fills), **Assemble** (parts fly in by group), **Morph** (shapes grow
  into the parts) or **Pop** (groups pop on the beat).
- **Colour**: **Keep** (the SVG's own colours), **Mono** (one ink) or **Palette** (**Paper**, **Night** or
  **Blueprint**).
- **Tempo** (bpm) and **Size**.
- With no SVG, the **Title** is drawn as vector type.
- A picture (PNG, JPEG, WebP) works too, as one part.

## Stills first, then Fix

With **Stills first** on, the run stops at six stills before it renders, so you can check the look.

- **Render** draws the film (0 tokens).
- Type one line, such as "Logo bigger, hold each name a beat longer", and press **Fix**. It shows its token guess. Up
  to 3 fixes, then only **Render**.

It is on by default for 3D styles and shots over 20 s; the toggle changes it per shot.

## Music and effects

The **Sound** option (first in the Inspector's options): **Off**, **Music**, or **Music + effects**. Music comes from ACE-Step and effects from Stable
Audio, timed to the page's cues and mixed under the shot. Each style has its own music line; a `Sound:` line in the
prompt replaces it. Over an **Under** clip, the music plays at half under the clip's sound.

## Cost

Two parts, both on the key before you start:

- **Tokens** to write the page: a 10 s shot is about 50k to 150k. Each shot has a budget (300k up to 60 s, rising to
  1M at 20 min); past it the run stops with **Token budget spent** and keeps its page for **Fix**.
- **Render time** on the Mac: seconds for 10 s at 1080p, minutes for long or 4K shots. Over 10 min of render, the key
  shows the render, such as **render ≈ 1 h 35 min · 600k tokens**.

Tokens count toward the Assistant's daily caps. Re-rendering costs 0 tokens.

## Edit or re-render

A code take has the **Code** mark. On Create, **Made with** in the Inspector is one line (style, tokens, render time,
host) with a **⋯** menu. In the [Gallery](/studio/gallery/), **Made with** shows the style and version, writer, tokens,
render time and size, with **Edit…** and **Code** (downloads the page).

![A code take in Create: the Brushtale style, Options, Text, Advanced, Made with and the run steps](/screens/code-shots-done.jpg)

Right-click a code take in Create, the Gallery or the Timeline:

- **Edit code shot…**: one **Change** line for the writer, plus new options, text, size, fps, length or sound. Tokens again.
- **Re-render…**: the same dialog without Change. New options, text, size, fps, length or sound, **0 tokens**.
- **Download code**: the page and its files.

![Edit code shot: Change, Options, Size, fps, Length, Sound and Re-render · 0 tokens](/screens/code-shots-edit.jpg)

The new take stacks on the old one. A failed render's **Retry** keeps the parts already drawn.

## On a Magic board

A Code shot is a video block whose model is **Code**: titles, credits, maps and explainer inserts between model shots.
Add it with **Add › Video › Code**, or switch a shot's model to **Code**.

![A Magic board with Code shots: a title card and a map insert on Shots, B-roll Code shots Writing, Rendering 3/8, Out of date and Failed, and the side panel waiting at its stills](/screens/code-shots-magic-board.jpg)

- **The brief** comes from the board: the scene above the block, its frame's panels as timed beats, the cast and
  props, and the Look (words and colours). **Brief** in the dialog shows what the writer reads. Write the block's
  prompt as the shot's own idea.
- The block's **Length** and **Size** are used (any even size). **Stills first** is off on boards unless you turn it
  on.
- Inputs are `@` picks: an asset's picture or a block's take.

![The Code block dialog: the Routeworn style, Text, prompt, Brief, the takes, and Writer, Length, Size, Options, Stills first and Run](/screens/code-shots-magic-dialog.jpg)

The block's badge shows **Writing**, **Stills · waiting**, **Rendering 3/8**, **Out of date · re-render**, **Failed**
or **Done**. At the stills, the dialog has the change line, **Fix**, **Stop** and **Render**.

![Waiting at the stills: Routeworn, five stills under the picked one, the change line, Fix, Stop and Render at 0 tokens](/screens/code-shots-magic-stills.jpg)

The block's menu: **Render** and **Fix…** at the stills, **Retry** when failed, **Re-render**, **Change…** (a line for
the writer on the shown take), **Style** and **Download code**.

Run again with only options, text, length or size changed and it re-renders for 0 tokens. A new prompt, scene or style
writes again. Many Code blocks share a few writers at once (about 4 with Your Claude subscription, 8 otherwise); the
**Run** card says how many wait.

## With the Assistant

Ask in a sentence: "make a 10 s title card for North Pier in Cutline", "add a lower third over this clip". The built-in
**Code shots** skill teaches it when a code shot beats a video model, how to pick a style or Free, write the prompt,
use Under, stills, sound, cost, edits and Magic's Code blocks. An admin turns it on in
[Settings › Assistant](/studio/settings/#assistant) under **Skills**; see [Skills](/plugins/skills/).

It shows the cost first, and asks before a run above your limit.

## helm mcp

The same tools for an agent outside the app (see [the tools](/mcp/tools/#code-shots)):

| Tool | What it does |
|---|---|
| `code_styles` | The styles that are on, and your recent ones. |
| `code_style_guide` | One style's guide: what it draws, its options, how to prompt it. |
| `make_code_shot` | Makes a code shot; `plan: true` returns the cost only. |
| `code_shot_go` | At the stills: `render`, or `fix` with a note. `retry` a failed render. |
| `edit_code_shot` | A new take: with `change` the writer edits; without it, a 0-token re-render. On a board, give `board_id` and `block`. |

## Make your own style pack

A style pack is a [plugin](/plugins/) of kind `code-styles`. Only admins add packs.

1. Make a folder with a `plugin.json` and a `styles/<name>/` folder per style.
2. In each style folder: `GUIDE.md` (the writer's guide), `index.html` and its `.js` (a starter page that already
   draws), `thumb.webp` (16:9, 480 px), and optionally `loop.webp` (a 3 s loop the picker plays), `fonts/` and
   `assets/`.
3. Drop the folder or a `.zip` into `~/.helm/plugins/`, press **Rescan** in [Settings › Plugins](/studio/settings/#plugins), and turn it on.

`plugin.json` has the usual [plugin fields](/plugins/writing-a-plugin/), plus `kind: "code-styles"`, `format: 1`,
`licence` and `styles` (up to 24). Each style has:

| Field | What it is |
|---|---|
| `name`, `title` | Its folder name and the name people see. |
| `dim` | `2d` or `3d`. |
| `for` | What it is for, one line. |
| `options` | Up to 12 settings: enum, int, float or bool, with `label`, `default`, `min`, `max`. |
| `inputs` | Up to 6: `name`, `label`, `accepts` (`image`, `audio` or `video`). |
| `texts` | Up to 6: `name`, `label`, `max` characters, and `rows` for a list (a box per line). `credits: true` makes each line a role and a name. |
| `tokens` | A first guess of tokens to write: `in` and `out`. |
| `sound` | Optional: `music` (a prompt) and `effects` (cue name → prompt). |

A pack holds static files only; nothing in it runs outside the render page. Limits: 25 MB a zip, 400 files, 60 MB
unpacked. The page draws with `render(t)`: the same `t` always draws the same picture. Copy a built-in style's folder
as a start.
