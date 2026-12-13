---
title: Skills
description: Skills are guides the Assistant reads for a task, such as making a short film. The built-in skills, and how to add your own.
sidebar:
  order: 4
---

A skill is a plugin of kind **Skill**: a guide the [Assistant](/studio/assistant/) reads for a task, with an
order of work, templates and suggested settings. A skill is text only. It never runs anything itself; the Assistant
still works through its own tools and asks as it always does.

## Built-in skills

| Skill | Call it with | Teaches |
|---|---|---|
| **Cinematic filmmaker** | `@cinematic-filmmaker` | A short film that looks live action, end to end: script and shot list, character sheets saved as elements with voices, places and a look, a keyframe then a video per shot, dialogue and sound, and the edit on the Timeline to an MP4. |
| **Animator** | `@animator` | A cartoon film end to end: script and shot list, character model sheets, elements and voices, keyframes, animation in one held style, dialogue, the Timeline edit and MP4 export. |
| **Code shots** | `@code-shots` | [Code shots](/studio/code-shots/): when one beats a model, picking a style or **Free**, the prompt, overlays on a clip, stills, sound, cost, fixes and re-renders, and Code blocks on Magic. |
| **Long songs** | `@long-songs` | One song longer than one run, from your own words, unchanged: the lyrics split into parts at section breaks, one style and seed for all, a short voice test you OK, the parts on [YuE2](/models/yue2/) or MiniMax Music 3, then joined and matched in the [Mixer](/studio/mixer/). |
| **Music video** | `@music-video` | A music video end to end on a [Magic](/studio/magic/) board: a song (made or brought), read for its sections, scenes on those sections, breakdown, Look and sheets, frames and panels (checked, at most two redraw rounds), one LTX Keyframes shot per frame, [slow-mo fill](/studio/timeline/#slow-mo-fill), then Send and Export with upscale **Fast** for anime. On by default. |
| **Magic director** | (by itself on Magic) | Planning and running a [Magic](/studio/magic/) board: a plan you approve first, then the assets and their views, the characters' voices, frames, shots, sound, a review and the send. Always on: the Assistant reads it on every Magic board. |

Each comes with extra files the Assistant can read when it needs them, such as a shot list template, a character
sheet guide and an edit checklist.

## Turn a skill on

Skills are off until an admin turns them on, like every plugin. Two are exceptions: the Magic director is always on, and its switch in **Settings › Assistant** shows on and greyed; **Music video** starts on, and an admin may turn it off.

1. Open **Settings › Assistant**.
2. Under **Skills**, turn the skill on.

To see when a skill is used, its files and how many recipes it has, click it in **Settings › Plugins**. Its status there
reads **On**.

Once on, every user's Assistant can use it.

## Use a skill

- **Call it**: type `@` in the Assistant's chat. Skills are listed first in the picker. Pick one, or type its name,
  such as `@animator`. The Assistant reads it before it answers.
- **Let it choose**: when your ask fits a skill that is on, the Assistant reads it by itself.

The chat shows a line such as **Using skill: Animator**. Tap it to see the skill.

### Recipes

A skill can suggest settings as recipes, for example "Keyframe draft, Turbo" or "LTX final shot, 1344 x 768, 4 s".
helmstudio checks each recipe against the workflows you have; one that doesn't fit is skipped, and the side panel
says why (for example "2 · 1 skipped: …").

## Add your own

You can add a skill without updating helmstudio:

1. Make a folder named after the skill, with a `plugin.json` and a `SKILL.md` (see
   [Write a plugin](/plugins/writing-a-plugin/#a-skill)).
2. Drop the folder, or a `.zip` of it, into `~/.helm/plugins/`.
3. It appears in **Settings › Plugins** within a few seconds, **Off**. Press **Rescan** if you don't want to wait.
4. Turn it on in **Settings › Assistant**.

**Your copy wins.** A skill of yours with the same name as a built-in one is used instead of it. If your copy is
broken or needs a newer helmstudio, the built-in one stays in use and its row says why, for example "Your copy is
broken: …; using built in."

### Limits

| | Limit |
|---|---|
| Files | `plugin.json`, `SKILL.md` and up to 15 more `.md`, `.txt` or `.json` files, each under 64 KB, with plain names |
| `.zip` | At most 5 MB, 64 entries and 2 MB unpacked. Plain relative paths only: no `..`, no absolute paths, no links. |
| Format | This helmstudio reads skill `"format": 1`. A higher one is listed as **Needs a newer helmstudio**. |

A skill that breaks these rules is listed as **Can't be read** and nothing in it is used. A skill that is on and
then breaks stays on, and is used again once it reads well.
