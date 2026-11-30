---
title: SeedVR2 (Upscale)
description: The model behind Upscale. It makes a video take bigger in one step and copies its sound back unchanged.
sidebar:
  order: 13
---

SeedVR2 restores a video in one step at a bigger size. helmstudio uses it for [Upscale](/studio/revoice-upscale/#upscale)
and **Draft, then upscale** on Magic.

- **Media:** a video take in (up to 20 s), a bigger video out, sound copied back.
- **Runtime:** a Mac (Apple Silicon). Not tested on NVIDIA yet.
- **Licence:** the weights are under Apache 2.0; accept it before the download. The first Upscale also downloads
  ComfyUI (GPL-3.0, about 51 MB), which runs as a separate program.

## Variants

| Variant | Download | Notes |
|---|---|---|
| **SeedVR2 3B** | About 7.3 GB | The default. Sharpest on drawn art. A 5 s shot from 864 × 480 to 1280 × 736 takes about 4.7 min and 37 GB. |
| **SeedVR2 7B** | About 17 GB | Softer lines, more detail on real footage. The same shot takes about 5.5 min and 47 GB. Used only when you pick it. |

When a run doesn't fit the Mac's memory, it works in tiles (the 3B shot above: about 6.2 min and 26 GB). An Upscale
waits for a MiniMax H3 run on the same Mac.

## Used by

- **Upscale…** in the Gallery, on Magic and on the Timeline, and **Upscale them first** on Export. See
  [Revoice and Upscale](/studio/revoice-upscale/).
- `upscale` in [helm mcp](/mcp/tools/).
