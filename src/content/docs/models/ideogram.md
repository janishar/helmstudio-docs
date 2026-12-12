---
title: Ideogram 4.6
description: Stills with exact text in the picture, edits with up to 8 references, a colour palette and a caption editor with layout boxes.
sidebar:
  order: 2.5
---

Ideogram 4.6 Dev makes stills from text and edits or combines up to 8 reference images. It is strong at text inside
the picture and at layout: a caption can place each element in its own box.

- **Media:** images
- **Runtime:** PyTorch. Tested on a Mac; NVIDIA hosts are listed but not tested yet.
- **Workflow:** Ideogram 4.6. Without references it is text to image; with any reference it is an edit.
- **Licence:** Ideogram 4.6 Non-Commercial. Commercial use only while your yearly revenue is under US$1M; offering
  the model to others through an API needs Ideogram's written agreement. You accept it before the download.

## Variants and add-ons

| Download | Does |
|---|---|
| Dev | The model, about 35 GB. Gated on Hugging Face: the host that downloads it needs a Hugging Face access token. |
| Magic prompt (add-on) | Ideogram's own prompt rewriter, for **Enhance**. About 2.9 GB. Runs on your machine. |
| TurboTime (add-on) | A community LoRA for 8 and 4 steps. About 0.9 GB. |

**Precision** is `int8` (default, about 17 GB a run, made at load) or `bf16` (about 26 GB).

## Settings

| Setting | Range | Default | What it does |
|---|---|---|---|
| Size | Auto, fixed | 1024 × 1024 | Auto with references: image 1's own size. Up to 4096 × 4096 pixels and 6:1. |
| References | 0 to 8 images | none | Images to edit or combine, in order. Any reference makes the run an edit. |
| Snapback | on, off | on | Edits only. Puts back the pixels the edit did not change, from image 1. Turn it off for restyles. |
| Palette | up to 16 colours | none | The colours the image is drawn in. Text to image only. |
| Steps | 12, 8, 4 | 12 | 12 is the official preset. 8 and 4 are Turbo: they need the TurboTime add-on. |
| Decode | Chunked, Full, Tiled | Chunked | Chunked: Full's pixels, far less memory. Full: about 58 GB at 2K, not above 2K. Tiled: least memory, a slight colour shift between tiles. |
| No enhance | on, off | on | Turn it off to let the Magic prompt rewrite your prompt as a caption. |
| Caption | a JSON caption | none | Used instead of the prompt. See [Caption editor](#caption-editor). |
| Seed | -1 or a number | -1 | -1 is random. |

There is no CFG, negative prompt, LoRA rows, transparency or Looks.

### Sizes

The **Size** chip has **Auto**, the aspects **1:1**, **3:2**, **2:3**, **16:9**, **9:16**, **21:9**, **4:1** and
**6:1**, and the tiers **1K**, **2K**, **4K** and **8K** (the long side). The chip reads, for example, **16:9 · 4K**.
A tier over 4096 × 4096 pixels is greyed; 8K works only from 4:1. You can also type the width and height.

## Text in the picture

Put the words in double quotes, exactly as they should read:

```text
A neon sign over a night café that reads "OPEN LATE", rain on the window.
```

## References

Add up to 8 images. In the prompt, name them `image 1`, `image 2` and so on, in order:

```text
Put the hat from image 2 on the fox in image 1.
```

- An edit keeps image 1's size.
- Each side must be at least 256 px.
- More references are slower: about 1.5 minutes with one, 5 with eight.
- The palette is hidden with references: it does nothing on an edit. Name a colour change in the prompt instead.

![Ideogram 4.6 · Edit · 2 references: the take, the two references listed in the side panel with Snapback on, and the prompt "Put the woman in image 1 in the alley from image 2"](/screens/ideogram-edit.jpg)

## Palette

Under **Colour** in the Inspector. Up to 16 swatches.

- **+** opens the system colour picker.
- **From image** adds the main colours of the take on the stage.
- Hover a swatch for its hex and **×**; right-click it for **Copy hex** and **Remove**.

## Enhance

Turn **No enhance** off to let Ideogram's **Magic prompt** add-on rewrite your prompt as a JSON caption first. It runs
on your machine and adds 1 to 4 minutes. What it wrote shows under the stage; **Edit** opens it in the caption editor.

A set caption greys **No enhance** on, with **Caption set**: the caption is already what Enhance would write.
**Reset** the caption to use Enhance again.

## Caption editor

A caption is Ideogram's own JSON prompt. It is used instead of your prompt; the take still keeps your prompt.

Open it from the **Caption** card in the Inspector. The card reads **Plain**, or a count such as **4 elements**;
**Reset** clears it. The editor takes the Inspector's column:

- **Fields** or **JSON**: switch views. JSON goes back to Fields only when it reads as a caption.
- The foot shows **Valid** or the first problem, and the tokens (at most 2048).
- **Cancel** closes it; **Run** runs with the caption.

![The Caption editor on Fields: numbered layout boxes over the image, the Summary, Style, Look, Light and Camera, three palette swatches, four elements (two Text, two Object), Valid 612 / 2048 and Run](/screens/ideogram-caption.jpg)

### Text to image

- **Background** and **Summary**.
- **Style**: the medium (Photograph, Illustration, Painting, 3D render, Graphic design), **Look**, **Light**, and
  **Camera** or **Art style**.
- **Palette**: the same colours as the Inspector's **Colour**. **From image** works here too.
- **Elements**: **+ Object** and **+ Text**. Each row has its type, its **Description** and, for text, the words
  exactly. Right-click a row, or **⋯**, for its menu.

**Layout boxes.** While the editor is open, the stage shows each element's box:

- Drag on empty space to draw a box: it becomes the selected row's box, or a new **Object** row.
- Drag a box to move it; drag a corner to resize it.
- Right-click a box for **Edit**, **Duplicate** and **Delete**.

An element with no box shows **No box**.

### Edits

With references, the caption is a list of instructions:

- **Summary**: how the result relates to the references.
- **Change**, **Keep**, **Style change** and **Style keep**: lists of lines, each added with **+ Add**.
- Each line names its image, such as "the woman from image 1". Type `@` to pick a reference.

## Memory and speed

On a Mac (M5 Pro, 64 GB, `int8`, 1024 × 1024):

- Text to image: about 75 s, 17 to 19 GB.
- An edit with one reference: about 1.5 minutes.
- 8 steps: about 57 s. 4 steps: about 40 s.
- The text encoder and the image model load one after the other, never together.

Draft at 1K on 4 steps, then make the final at 12 steps or a larger size.

## Elsewhere

- **Use in › Edit · Ideogram 4.6** on an image take puts it in as image 1.
- In [Magic](/studio/magic/), Ideogram 4.6 is a model for image blocks.
- The [Assistant](/studio/assistant/) and [helm mcp](/mcp/tools/) run it, captions and palettes included.
