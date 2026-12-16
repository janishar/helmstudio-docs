---
title: Mixer
description: Mix audio takes as tracks with channel strips, EQ, effects, FX buses and groups; record from a mic, stretch and pitch a clip, sidechain, split songs into stems, make a part again, and export the mix or its stems.
sidebar:
  order: 2.3
---

The Mixer is a multitrack mixer for your audio takes: songs, stems, voice and sound. Each track has a channel strip
with effects, sends and a fader. Split a song into stems, make part of it again with ACE-Step or YuE2, then export the mix or
send it to the Timeline or Magic.

![The Mixer: a song in two parts drawn in the Wave look under the ruler and sections, their channel strips and a Reverb bus, the master at −35 LUFS, and the Inspector on Part 1 with its effects and Reverb send](/screens/mixer.jpg)

## The page

The Mixer is in the rail after **Magic**.

- **Header**: the mix's name (open it for your mixes and **New mix**; right-click it for the mix's menu), its length,
  the **Inspector** and **Console** toggles, **Versions**, the **Undo** and **Redo** icons, and **Export ▾**.
- **Tracks**: a lane per track under the ruler and the song's sections. Each lane head has the track's name, **M**,
  **S** and **R** (arm to record). The **+** row below the last lane adds a track; so does a right-click on the empty area.
- **Console** (bottom): a channel strip per track, then the groups, then the FX buses, and the **Master** at the
  right. The **+** after the strips opens **Add**.
- **Inspector** (right): the selected track, clip or bus. It shows once something is selected.
- **Transport**: **Play**, **Record**, **To the start**, the time, and the zoom (zoom out, zoom in, the span in view, **Fit**),
  as on the [Timeline](/studio/timeline/#zoom).

| Key | Does |
|---|---|
| Space | Play or pause |
| **R** | Record, or stop recording |
| **I** | Show or hide the Inspector |
| **C** | Show or hide the console |
| **S** | Split the selected clip at the playhead |
| **B** | Play the other version of a clip (A/B) |
| ⌘G | New group |
| ⌘Z, ⇧⌘Z | Undo, redo |
| ⌘= , ⌘−, ⇧Z | Zoom in, zoom out, Fit |
| ⌫ | Delete the selection |
| Esc | Clear the range |

Off the Mac, use Ctrl in place of ⌘.

## Make a mix

1. Open the mix's name and choose **New mix**.
2. On the empty mix, pick **Add from Gallery**, **From Create** or **Split stems**.

A new mix names itself from its first take. **Rename** in the mix's menu changes it.

To add more, press **+** (or right-click the tracks area) and open **Track ›**: **Add from Gallery**, **From
Create**, **Split stems** or **Empty track**. A mix holds up to 16 tracks.

## Clips

- Drag a clip to move it, also onto another track. Drag its ends to trim it.
- **Snap**: a dragged clip, a trimmed edge and a range snap to the playhead and to the starts and ends of clips on any
  track. The magnet in the toolbar turns it on or off. Hold ⌘ to skip it for one drag.
- Right-click a clip: **Split at playhead**, **Fade ›**, **Duplicate**, **Loop ›**, **Stretch and pitch…**,
  **Stretch ›**, **Regenerate part ›**, **Versions ›**, **Show in Gallery** and **Delete**.
- Hover a clip for its name and length.

### Loop a clip

- Right-click › **Loop** › **×2**, **×4**, **×8** or **To end** (up to the mix's end or the next clip).
- Or select the clip and drag its **↻** handle right. It repeats in whole copies.

Each repeat is its own clip. A choice with no room is greyed with the reason, such as **Next clip in the way**. One
**Undo** takes the loop back.

## Record from a mic

Record onto a track at the playhead while the mix plays.

1. Click **R** on a lane head to arm its track (one at a time). Its menu also has **Arm to record**. With nothing armed, **Record** adds a **Mic** track and
   arms it.
2. Put the playhead where recording starts.
3. Press **Record** (or **R**). A count-in plays first, then it records.
4. Press **R** or Space to stop.

The recording lands as a clip where it started, as a lossless WAV take. It is named after the track, such as
**Guitar 1**. If a clip is in the way, it goes on a new track under it. A recording stops by itself at 10 minutes.

- The armed track's Inspector has **Input** (the mic), a level meter, **Count-in** (**Off**, **1 bar**, **2 bars**)
  and **Monitor** (hear the input through the track).
- Right-click **Record** for **Input ›**, **Count-in ›**, **Click** (a metronome while recording) and **Offset…**
  (−300 to 300 ms, per mic, to line the clip up).
- Space or Esc during the count-in cancels it; nothing is written.
- While it saves, the clip shows **Saving N%**. If it fails, **Not saved** with **Retry** and **Download WAV**.

| Note | What to do |
|---|---|
| **Mic blocked** | Allow the mic in the browser, then **Try again**. |
| **Mic off in System Settings** | In the Mac app: **Open**, and allow helmstudio. |
| **No mic** | Connect a mic. |
| **Needs HTTPS** | Open helmstudio over HTTPS or on localhost. |

![The Mixer recording a Guitar track: its R armed and a 0:14 clip growing at the playhead, and the Inspector's Input with MacBook Pro Mic, the level meter, Count-in 1 bar and Monitor](/screens/mixer-extras.jpg)

## Stretch and pitch a clip

Change a clip's length without its pitch, or its pitch without its length.

1. Right-click a clip › **Stretch and pitch…** (or use the Inspector's row).
2. Set **Length** (50 to 200%) and **Pitch** (−12 to +12 st). The popup shows the length before and after.
3. **Formants** keeps a voice natural. It is on by default for vocals and voice.
4. Press **Apply**. ↺ resets.

Or hold ⌥ (Alt) and drag a clip's edge: the length follows, the pitch stays.

- The stretch renders in the background. Until it is done, the clip shows **Stretch N%** with **×** to stop, and plays
  the original. Export says **Still stretching** until it is done.
- Done, the clip shows a badge such as **120% · +2 st**. A failed one says **Stretch failed**; right-click › **Retry**.
- **Stretch ›** lists **Original** and the versions made from the take. **Delete unused…** removes the versions no
  clip plays; the original stays.

## Channel strips

Each strip, top to bottom:

- **Screen**: the track's name and a live spectrum.
- **Effects**: an LED row each for **EQ**, **Comp**, **Dly** and **Lim**, with the value. Click one to open it;
  right-click for **Bypass**, **Copy**, **Paste** and **Reset**.
- **Sends**: an LED row per FX bus, with its level. Click to turn the send on or off.
- **Pan** knob, and **→ Group** when the track feeds a group.
- **S** (solo), **M** (mute), **A** (automation lane).
- **Fader** with an LED meter, and the level in dB.

Double-click a knob or fader to reset it.

Right-click a strip: **Rename**, **Colour ›**, **Duplicate**, **Output ›**, **Send to ›**, **Split stems**,
**Regenerate part ›**, **Show in Gallery**, **Turn off** and **Delete**. A track turned off stays in place, silent in
play, export and send, and its solo is ignored. **Turn on** brings it back.

## Effects

Each effect opens in a popup with an on switch and a reset icon.

| Effect | Settings |
|---|---|
| **EQ** | 8-band parametric. Each band: **Bell**, **Low shelf**, **High shelf**, **Low cut**, **High cut** or **Notch**, with **Freq**, **Gain** (±18 dB) and Q. |
| **Comp** | **Thresh**, **Ratio**, **Makeup**, **Key** (sidechain), and the presets **Gentle**, **Vocal** and **Punch**. |
| **Delay** | **Time** (1/4, 1/8, 1/8., 1/16), **Feedback**, **Mix**, **Ping-pong** and **Tempo** (BPM). |
| **Limiter** | **Ceiling** and **Release**. |

![A track's EQ: the curve with eight numbered band dots, the band tiles, and the Freq, Gain and Q knobs](/screens/mixer-eq.jpg)

In the EQ:

- Drag a band's dot: left and right sets the frequency, up and down the gain.
- The mouse wheel on a dot sets its Q.
- Arrow keys move the selected band; Shift moves it further.
- Double-click a dot to reset its band.
- **Low cut** and **High cut** have a **12** or **48 dB** per octave slope. 48 is steeper. It plays and renders the
  same.
- On a cut or notch band, a vertical drag sets Q. On any band, ⌥-drag sets Q.

Groups, FX buses and the master have an EQ too.

### Sidechain

A compressor's **Key** picks what drives it: **Itself** (the default), another track, or a group. Key the bass's
compressor to the kick, and the kick ducks the bass.

- The key listens before the source's fader, so a quiet kick still ducks fully.
- A strip can't key itself, and a key that makes a loop is greyed (**Loop**).
- The strip's **Comp** row shows the key's name (hover: **Comp ← Kick**).
- Deleting the source takes the key off.

## FX buses and sends

An FX bus is a shared effect that tracks send to. A mix has up to 4.

1. Press **+** and pick **Reverb bus**, **Delay bus** or **Chorus bus**.
2. On a track's strip, click the bus's send row to turn the send on.
3. Set its level with the send knob in the Inspector's **Sends**, and **Pre** or **Post** (before or after the
   fader).

| Bus | Settings |
|---|---|
| Reverb | **Room**, **Hall** or **Plate**, with **Size** and **Mix** |
| Delay | **Time** (1/4, 1/8, 1/8.), **Feedback**, **Ping-pong** |
| Chorus | **Rate**, **Depth** |

An FX bus strip shows its effect, its EQ, how many tracks send to it, **M**, **A** and its fader. Right-click it for
**Rename**, **Colour ›**, **Effect ›**, **Mute**, **Automation**, **Turn off** and **Delete bus**. Right-click a send
for **Post-fader**, **Pre-fader**, **Automation** and **Turn off**.

![An FX bus: the Reverb bus strip on Room, the master, and the Inspector with Reverb, Delay or Chorus, Room, Hall or Plate, Size, Mix, and the return's Volume and EQ](/screens/mixer-buses.jpg)

## Groups

A group sums tracks into one strip, with its own effects, sends and fader. A mix has up to 4. A group can feed
another group; a route that makes a loop is refused.

- Press **+** › **Group** (⌘G), or select tracks and pick **Group selected**.
- Send a track to a group with **Output ›** on its strip, or in the Inspector.
- The group's strip has a **GROUP** tag. Its Inspector lists its **Tracks**; click one to take it out.

Right-click a group for **Rename**, **Colour ›**, **Select tracks**, **Output ›**, **Mute**, **Solo**,
**Automation**, **Turn off**, **Ungroup** and **Delete bus**.

## Split stems

Split a song into stems, each a new take on its own track.

1. Pick **Split stems** (on the empty mix, in **+** › **Track ›**, or on a track's strip).
2. Pick the take, or **Change** it.
3. Pick the **Model**: **htdemucs** (4 stems: vocals, drums, bass, other) or **BS-Roformer-SW** (6: vocals, drums,
   bass, guitar, piano, other; cleaner, slower).
4. Turn off the stems you don't want.
5. Press **Split**.

The footer shows the progress. A model that is not downloaded says so, with a link to [Models](/studio/models/).

![Split stems: the song, the six stem toggles with icons, the Model card on BS-Roformer-SW, and Split](/screens/mixer-stems.jpg)

## Regenerate part

Make part of a music clip again with [ACE-Step](/models/ace-step/), or a whole YuE2 song with
[YuE2](/models/yue2/). The result is placed as a new version of the clip; the rest of the mix stays.

1. Hold ⌥ (Alt) and drag on a clip to draw a range (3 to 90 s). Drag its edges to change it. ⌥-click a section to use
   that section.
2. Press **Regenerate** beside the range, or right-click a clip › **Regenerate part ›**.
3. Pick the mode:
   - **Repaint**: makes the range again in the song's style, or in the style you write.
   - **Cover**: the clip in a new style. **Keep** sets how close it stays.
   - **New take**: the whole clip again.
   - **New part**: see below.
4. Set the chips: **Snap** (beat or 0.1 s), the **Model** (**XL turbo**, **XL sft** or **2B turbo**), and **1 take**
   or **2 takes**. On a stem, **Via** picks **Song, then split**, **Stem only** or **Lego**.
5. Press the mode's key. The footer shows the estimate first, such as **≈ 1:20**.

On a YuE2 song:

- **New take** runs YuE2 again with the song's settings and a new seed. The clip is cut to the new take when it is
  shorter.
- **Cover** lists **YuE2** in **Model**, with a **Plan** chip: **Melody** (the default) or **Full**. Not in the Mac
  app.
- YuE2 takes the whole clip only: on a range it is greyed, **whole song**. **Repaint** and **New part** run on
  ACE-Step.

Each item greys when its own model is [turned off](/studio/models/#turn-a-model-off), with the reason, such as
**ACE-Step is off**, **YuE2 is off** or, on **Song, then split**, **Stems is off**. **Regenerate part** itself greys only when every item is off.

While it runs, the range shows its step and percent, such as **Repaint 42%**, with **×** to stop. The header says
**Regenerated** or **Regenerate failed** when it ends.

![Regenerate part on a 90-second range of Part 1: Repaint picked, Snap, the style box, the XL turbo and 1 take chips, the estimate and Repaint](/screens/mixer-regenerate.jpg)

### Versions

A regenerated clip keeps every version. In the Inspector's **Versions**:

- **A · Original** and **B · Take n** switch at once while it plays. **B** on the keyboard does the same.
- Press a version to hear it; **✓** uses it in the mix.

Right-click the clip › **Versions ›** to pick one, or **Back to original**.

A regenerated range becomes its own clip, with a short crossfade at each edge (drawn as **✕**).

### New part

**New part** makes a new instrument that fits the song over the range, on a new track. It uses ACE-Step's Lego.

1. Draw a range on a music clip.
2. Press **+** › **New part**, or pick **New part** in Regenerate.
3. Pick the **Part** (such as Strings, Guitar or Synth) and describe its sound.
4. Pick the **Model**: **2B base** (the default) or **XL base** (richer, a little slower).
5. Press **New part**.

On a stem, **Via › Lego** makes that stem's part again the same way. It is not offered for **Other**.

## Automation

Press **A** on a strip to open its lane under the track.

- Click the lane to add a point; drag a point to move it.
- The lane's chip picks what it moves: **Volume**, **Pan**, **Delay**, or a send's level. An FX bus's lane moves its
  volume or its effect's settings.
- Right-click a point for **Delete point**; right-click the lane for **Clear lane** and **Hide lane**.

## Master

The master strip has the fader, the loudness in **LUFS**, a spectrum, the true peak (**TP**), **EQ**, **Limiter**,
**Reference ▾** and the loudness target.

- **Target**: **−14 LUFS**, **−16 LUFS**, **−9 LUFS** or **As mixed**.
- **Limiter**: on or off.
- **A Mix** and **B Master** compare the plain mix with the mastered one.
- **Reference ▾**: pick a **Take** or **Upload** a song to match. **Amount** sets how much; **Hear** plays the
  reference.

Right-click the master for **Reset**, **Target ›**, **Limiter off** and **Compare Mix · Master**.

## Export and send

**Export** opens the Export dialog. **Export ▾** also lists **Send to Timeline**, **Send stems to Timeline** and **Send
to Magic**.

| Preset | Makes |
|---|---|
| **Mix WAV** | The mix, 16-bit WAV |
| **Mix MP3** | The mix, 320 kb/s MP3 |
| **Stems ZIP** | A WAV per track, in a ZIP |
| **Master −14** | The mastered mix at −14 LUFS |

Below the presets: **Format**, **Range** (the whole mix, or a looped section), **Loudness** and **Runs on**.

- **Send to Timeline**: the **Mix** to a **New sequence** or one you have, or the **Stems** to a new sequence, each
  on its own audio track.
- **Send to Magic**: **Mix** or **Stems**, to a board (or **New board**) as music blocks from 0:00. Stems get a lane
  each.

**Versions** in the header lists the mix's history: who changed what, and when. **Restore** brings back a
revision as a new one.

## With the Assistant

The [Assistant](/studio/assistant/) can do everything on this page but record: "Lower the drums 3 dB", "Master to
−14", "split this song", "add a reverb bus and send the vocals to it", "slow the bass clip to 90%", "duck the bass
with the kick". It can also open another mix. Each change shows as a card with **Apply**; a regenerate
shows its estimate first.

Over [helm mcp](/mcp/tools/#mixer), the same tools work from an agent outside the app.
