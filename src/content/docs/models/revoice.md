---
title: Revoice models
description: The models behind Revoice. They split the dialogue from the background, find who speaks when, and change each voice while keeping its timing.
sidebar:
  order: 14
---

Revoice uses three models together, downloaded as one **Revoice** pack on [Models](/studio/models/):

| Model | Does | Licence |
|---|---|---|
| **htdemucs** | Splits the dialogue from the background. | MIT |
| **DiariZen** | Finds who speaks when. | CC BY-NC 4.0 (non-commercial use only) |
| **Seed-VC v2** | Changes each voice, keeping its timing. | GPL-3.0 (code); runs as a separate program |

- **Download:** about 4.3 GB in all. Accept the licences before the download. The first Revoice also fetches
  Seed-VC's code once.
- **Runtime:** a Mac (Apple Silicon), about 4.5 to 7 GB of memory. Not tested on NVIDIA yet.
- **Takes:** up to 10 minutes and 8 speakers.

## Known limit

Revoice's separator (htdemucs) is not on Hugging Face: Models downloads the rest; on a fresh Mac, place htdemucs in the models folder by hand. Until then Revoice shows as partly downloaded.

## Used by

- **Revoice…** in the Gallery, on Magic and on the Timeline. See [Revoice](/studio/revoice-upscale/#revoice).
- `find_speakers` and `revoice` in [helm mcp](/mcp/tools/).
