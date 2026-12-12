---
title: YuE2
description: Long songs with vocals, up to about 12 minutes, from a style and lyrics; a score you can edit, and covers in a new style.
sidebar:
  order: 8.5
---

YuE2-3B writes a whole song, vocals included, from a style in words and lyrics with section tags. It first plans the
melody and chords as a score, then sings the song. Songs run up to about 12 minutes. You can edit a take's score and
render it again, or cover another song in a new style.

- **Media:** music, 48 kHz stereo
- **Runtime:** PyTorch. Tested on a Mac; NVIDIA hosts are listed but not tested yet.
- **Licence:** CC BY-NC 4.0; creators may sell the songs they make (accept it before the download)

## Workflows

| Workflow | Does |
|---|---|
| YuE2 | A song from a style and lyrics, or an instrumental. |
| YuE2 Cover | Another song's melody, sung in a new style. Source and dev installs only; not in the Mac app. |
| YuE2 Score | Renders an edited score as a new take. Run it with **Edit score…** on a take. |

YuE2 has no Repaint or Extend of its own: on a YuE2 take, those run on [ACE-Step 1.5](/models/ace-step/), as on any
song. See [Change a song](/studio/create/#change-a-song).

## Variants and add-ons

| Download | Does |
|---|---|
| YuE2-3B | The model and its decoder, about 7.3 GB. |
| Covers (add-on) | SheetSage2, which reads a song's melody for YuE2 Cover. About 2.8 GB. CC BY-NC 4.0. |

## Speed and memory

On a Mac (M5 Pro), a song takes about 1.3 to 2 times its length; longer songs are slower. Memory grows with the song's
length, up to about 21 GB. Generate shows the time and memory before you run.

## Settings

| Setting | Range | Default | What it does |
|---|---|---|---|
| Lyrics | up to 4000 characters | empty | The words, with each section tag on its own line: `[verse]`, `[chorus]`, `[bridge]`, `[intro]`, `[outro]`. The lyrics set the song's length: about 12 sung lines a minute. |
| Instrumental | on or off | off | No words: the planned melody moves to an instrument. Needs a Plan. Not always voice-free: listen. |
| Length | Auto, or 0:30 to 12:20, step 10 s | Auto | The longest the song may run; it is cut there. **Auto**: the lyrics set it, up to about 12 minutes. Set it to stop a song that runs on past its words. Words blur past about 6:30. |
| Plan | Full, Melody, Off | Full | **Full** plans melody and chords, **Melody** the melody only, **Off** no score (faster, nothing to edit later). |
| Guidance | Auto, or 1 to 1.5 | Auto | Under **Advanced**. Higher follows the style more closely; not a sure gain. |
| Seed | -1 or a number | -1 | -1 is random. |

There is no BPM, key or reference song. Say the tempo and the voice in the style, such as "English, warm
piano pop, expressive female voice, acoustic piano, light drums, 88 BPM".

A **Length** shorter than the words cuts the song there; the take is kept.

Lyrics too long for the model stop the run at once: "Lyrics too long for YuE2".

## Edit the score

A take made with Plan **Full** or **Melody**, and every cover, keeps its score.

1. Right-click the take › **Edit score…**, or the **Score** fold in the Gallery's take panel. Without a score it is greyed,
   **No score**.
2. Edit the score (ABC text). **Sections** jumps to a section; **Tempo** sets the tempo; **Plan** is **Full** or
   **Melody**.
3. Press **Render**. It shows the estimate first, such as **≈ 1:20**.

The new take is a version of the old one, made with its style, lyrics and seed. The whole song is sung again, so the
singing outside your edit changes too. A bad bar stops it at once with a short reason, such as "Bar 12: 5 beats".
Keep the two voices, Vocal and Ins. A section you move or cut needs the same change in the lyrics.

## Cover a song

YuE2 Cover reads a song's melody with SheetSage2, then YuE2 sings it in your style. It needs the **Covers** add-on.

1. Right-click a YuE2 or MiniMax Music 3 take › **Cover…**, or pick **YuE2 Cover** on Create and add a **Source**
   song (up to 6:00).
2. Write the new style. The lyrics fill in from the source take when it has them; use its words in its order, or new
   words with the same syllables. Empty lyrics make an instrumental cover.
3. Pick the **Plan**: **Melody** (the default) keeps the tune and lets the style choose the chords; **Full** keeps
   the chords too.
4. Press **Generate**.

A cover keeps the melody, not the singer or the sound.

## In the Mixer and Magic

- In the [Mixer](/studio/mixer/#regenerate-part), **New take** on a YuE2 song runs YuE2 again with a new seed, and
  **Cover** offers YuE2. Whole clip only.
- In [Magic](/studio/magic/), YuE2 is a model for music blocks. Length is greyed: the lyrics set it.

## Notes

- Sung words have more errors than MiniMax Music 3's. Check the words of each take; rewrite the lyrics or try another
  seed rather than raising Guidance.
- The style guides the singer; it does not fix one. There is no voice reference.
- Later lyrics missing: the plan ran out. Shorten the lyrics.
- A take that ends at its Length, or near 12:20, was cut there.
- The same style, lyrics, Plan, Guidance and seed on the same machine give the same song.
