---
title: ACE Music V1 Flash
description: Songs up to 10 minutes from a description and lyrics, with a score you can edit, Cover and Retake. Create's default song model.
sidebar:
  order: 8.4
---

ACE Music V1 Flash writes a whole song, vocals included, from a description and lyrics. It plans the song, writes its
score, then plays it. Songs run up to 10 minutes. On Create it is the default song model, shown as **ACE Music**.

- **Media:** music, 48 kHz stereo
- **Runtime:** MLX on a Mac (BF16). NVIDIA is listed but not tested yet.
- **Licence:** ACE Music v1 Flash Community License. You see it before the download.

## Workflows

| Workflow | Does |
|---|---|
| ACE Music | A song or an instrumental from a description and lyrics. |
| ACE Music Cover | Another song in a new style. See [Cover](#cover). |
| ACE Music Retake | Keeps the start of an ACE Music take and writes the rest again. See [Retake](#retake). |
| ACE Music Score | Renders an edited score as a new take. Run it with **Edit score…** on a take. |

## Download

One download: the model, about 13.7 GB. Put it on a drive from [Models](/studio/models/).

## Speed and memory

On a Mac (M5 Pro), a 3-minute song takes about 90 seconds and about 19 GB. Generate shows the time and memory before
you run.

## Settings

| Setting | Range | Default | What it does |
|---|---|---|---|
| Description | text | | Genre, voice, instruments, mood and production. About 30 to 600 characters works well. |
| Lyrics | text | empty | The words, with a section tag on its own line, such as `[verse]` or `[chorus]`. |
| Instrumental | on or off | off | No words. Empty lyrics make an instrumental too. |
| Length | Auto, or 30 s to 10:00 | Auto | **Auto** sets it from the lyrics, at least 30 s. |
| BPM, Key, Time | optional | Auto | Tempo, key such as "F# minor", and time signature. |
| Score first | on or off | on | Writes the score before the music. Gives a score you can edit and fewer wrong words. |
| Sampling | Auto or Custom | Auto | Under **Advanced**. Custom sets the temperature of Plan, Score and Music. |
| Seed | -1 or a number | -1 | -1 is random. |

Description and lyrics together can be up to 4,096 characters. Over that, Generate is greyed.

## Retake

Retake keeps the start of an ACE Music take and writes the rest again, as a new take.

1. Right-click an ACE Music take › **Retake…**, or open Retake on Create.
2. Set **Keep up to**: a time (drag the cut on the waveform), or **Bars** (greyed **No score** without a score).
3. Press **Generate**.

Retake works on ACE Music takes only.

## Cover

Cover sings another song in a new style.

1. On Create, pick **ACE Music Cover** and add a **Source** song (up to 10:00).
2. Write the new description. Lyrics fill in from the source when it has them.
3. Press **Generate**.

On an ACE Music take, the cover uses its own score. For any other song, the melody is read by SheetSage2 (the
**Covers** add-on), on source and dev installs only. In the Mac app, Cover takes ACE Music songs only; other sources
are greyed (**ACE Music songs only**).

## Edit the score

A take made with Score first keeps its score.

1. Right-click the take › **Edit score…**. Without a score it is greyed.
2. Edit the score (ABC text). Set a **Seed**, or leave it empty for random.
3. **Download** the score as ABC, MIDI or MusicXML, or press **Render**.

Render makes a new take beside the old one. A bad bar stops it at once with a short reason.

## In the Mixer and Magic

ACE Music works on Create. The [Mixer](/studio/mixer/), a take's **Cover…** and Repaint, Extend and Lego stay on
[ACE-Step 1.5](/models/ace-step/) and [YuE2](/models/yue2/). In [Magic](/studio/magic/), ACE Music is a model for
music blocks.
