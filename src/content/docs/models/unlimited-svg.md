---
title: Unlimited-SVG
description: Redraws an image take as an editable SVG, for logos, icons, title art and diagrams.
sidebar:
  order: 15
---

Unlimited-SVG redraws an image as an SVG: shapes, paths and real text, few of them. Use it for logos, icons, title art,
text and diagrams; photos and painted art come out looser.

- **Media:** image in, SVG out (with a PNG poster)
- **Runtime:** native. Tested on a Mac; NVIDIA hosts are listed but not tested yet.
- **Download:** about 6.7 GB. Accept the licence before the download.
- **Memory:** about 15.5 GB at its peak.
- **Licence:** MIT License

## Workflow

| Workflow | Does |
|---|---|
| Image → SVG | Redraws an image take as an SVG take. |

It shows on an image take as **To SVG…**. See [Image to SVG](/studio/create/#image-to-svg).

## Settings

| Setting | Range | Default | What it does |
|---|---|---|---|
| Take | one image | none | The image to redraw. |
| Detail | Exact, Loose | Exact | **Exact** for logos and text: the same drawing every time. **Loose** for photos and art. |
| Length cap | 2,000 to 30,000 tokens | 30,000 | The most the drawing may write, at about 50 tokens a second. Past it the run fails as **Incomplete SVG**. |

## Used by

- [Code shots](/studio/code-shots/#vector): the **Vector** style animates an SVG take.
- The Assistant and `run_workflow` in [helm mcp](/mcp/tools/).
