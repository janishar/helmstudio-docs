---
title: MCP tools
description: The 90 tools and two resources helm mcp offers, by group, with what each one does and whether it writes.
sidebar:
  order: 2
---

`helm mcp` offers 90 tools and two resources. **Read** tools never change anything. **Write** tools may ask first,
depending on your client. **Destructive** tools are marked so your client can ask before each call. See
[Use helmstudio from Claude](/mcp/) to set it up.

Inputs such as images and clips are passed as **take ids**. `upload` turns a local file into a take.

## Workflows and runs

| Tool | Kind | What it does |
|---|---|---|
| `list_workflows` | Read | The workflows you can run (templates and your own), with their params. |
| `get_workflow` | Read | One workflow and its node schemas: params, types, ranges and defaults. |
| `plan_run` | Read | What a run would cost before it starts: the host, its planned memory, or why it cannot run. |
| `run_workflow` | Write | Starts a run and returns at once. At most 4 of this server's runs wait or run at a time. `use` puts a take in the workflow's input (**Use in**), `again` repeats a take's settings (**Retry**), `preset` applies a Create preset, `count` queues 1 to 4 on consecutive seeds. |
| `wait_run` | Read | Waits for a run to end, up to 10 minutes, with progress. Returns its take ids; `out_dir` also saves the files; `format` saves audio as `mp3` or `wav`. |
| `cancel_run` | Write | Cancels a queued or running run. |
| `delete_run` | Destructive | Deletes a finished run. Its takes stay in the gallery. Cannot be undone. |
| `delete_session` | Destructive | Deletes a session with nothing running. Its takes stay. Cannot be undone. |
| `sessions` | Read | Your Create sessions, newest first; with a session id, its runs and takes. |
| `rename_session` | Write | Renames a Create session. |
| `get_run` | Read | One run: status, stage, error, the enhanced prompt and its takes. |
| `save_workflow` | Destructive | Saves a workflow variant: copies a template or yours, changes yours (title or graph, checked first), or deletes yours. |

## Machines and models

| Tool | Kind | What it does |
|---|---|---|
| `hosts` | Read | The machines: up, busy, memory, and how many runs wait on each. |
| `manage_hosts` | Destructive | Admins: `add` a machine (returns its one-time join command; no key), `rename` a host's label, or `remove` a machine added in the app (its logins stop at once). See [Add a machine](/start/hosts/#add-a-machine). |
| `storage` | Read | Disk use: your takes by kind. For an admin, also each host's disks, models, caches, the app and the database. |
| `clear_caches` | Destructive | Admins: clears a host's caches (LoRA copies, download leftovers). Never models. |
| `models` | Read | The models: variants, add-ons, licences, which machine has each downloaded, and which you turned off. |
| `edit_model` | Write | Turns a whole model off for you (hidden where you pick, runs refused, freed from the machines' memory) or on again. Weights, takes and saved work stay. |
| `read_model_guide` | Read | A model family's whole guide (good and weak at, settings, pitfalls) and its recipes, to write prompts from. |

## Takes and library

| Tool | Kind | What it does |
|---|---|---|
| `search_takes` | Read | Searches your gallery: words in the title, prompt, @elements, workflow or model. `stack_id` lists a stack's versions; `place` keeps one project, board or batch; `group: name` lists [name stacks](/studio/gallery/#name-stacks) and `name_key` one's takes; `group: session` lists takes [by session](/studio/gallery/#group-by-session), newest session first. |
| `list_places` | Read | Where your takes were made (Create projects, Magic boards, batches), with counts. |
| `get_take` | Read | One take with a small thumbnail the agent can see (a video as a 12-frame picture), what was made from it, where it can be used, and the decisions about it. A video or audio take has its facts: length, loudness, peak, silence at the ends, an abrupt end and scene cuts. |
| `listen` | Write | Asks the local listen model one question about a video or audio take's sound and picture, with a transcript. Says which model answered. See [Qwen Omni](/models/qwen-omni/). |
| `find_speakers` | Read | Finds the speakers in a video or audio take: who speaks when, other sound and overlaps. Use before `revoice`. |
| `revoice` | Write | Gives a take's speakers new voices, timing kept, as a new take. See [Revoice](/studio/revoice-upscale/#revoice). |
| `upscale` | Write | Makes a video take bigger with SeedVR2 as a new take. `plan: true` returns the time and memory only. See [Upscale](/studio/revoice-upscale/#upscale). |
| `edit_take` | Write | Renames a take, or stars or unstars it, as the menus' **Rename** and **Star** do. |
| `frame_take` | Write | A video take's first or last frame as an image take, to chain keyframes. |
| `mux_take` | Write | Saves an audio take with a video take: a new video take with that sound, cut or padded to the video. |
| `get_score` | Read | A [YuE2](/models/yue2/#edit-the-score) take's score (ABC), with its plan, sections and tempo. |
| `render_score` | Write | Renders an edited YuE2 score as a new take, a version of the old one, with its style, lyrics and seed. Keep the voices Vocal and Ins. Returns the run (`wait_run`). |
| `upload` | Write | Uploads a local PNG, JPEG or WebP image, a WAV, MP3, M4A or FLAC sound (an Apple Lossless M4A becomes a FLAC), or an H.264 MP4 video (up to 2 GB), up to 10 minutes, as a take, to use as an input. |
| `delete_take` | Destructive | Deletes a take from your gallery. Cannot be undone. With an original, `unused_fills` deletes its slow-mo fill versions nothing plays; with a source, `unused_stretches` its Mixer stretch versions no clip plays. |
| `list_library` | Read | Your elements, looks, voices and LoRAs. With a pipeline id, that pipeline's memory. |
| `add_to_library` | Write | Adds an element (`@handle`) from 1 to 4 image takes, a look (words, images, LoRAs, or a take's settings), or a voice cloned from 3 to 30 s of a take (`consent: true`). |
| `edit_library_item` | Destructive | Changes a library item's name, notes, handle, pictures, or a character's voice; `delete: true` deletes it. Cannot be undone. |
| `upload_lora` | Write | Uploads a local `.safetensors` LoRA (up to 2 GB) as yours. It is checked before it is ready. |
| `edit_lora` | Destructive | Renames one of your LoRAs, or deletes it. Cannot be undone. |

## Code shots

Videos drawn by code: titles, credits, maps, diagrams, fillers and overlays. See [Code shots](/studio/code-shots/).

| Tool | Kind | What it does |
|---|---|---|
| `code_styles` | Read | The styles that are on, in the picker's order: each one's pack, what it is for, 2D or 3D, options, inputs and texts, and your recent styles. |
| `code_style_guide` | Read | One style's guide: what it draws, its options and how to prompt it. |
| `make_code_shot` | Write | Makes a code shot from a style (or `free`), a `prompt`, and the style's `options`, `texts` and `inputs`; `width`, `height` (any even size up to 3840 × 2160), `fps`, `length_s` and `sound` (`off`, `music`, `music_effects`). `stills_first` stops at the stills; `plan: true` returns the cost only. |
| `code_shot_go` | Write | Answers a code shot waiting at its stills: `render`, or `fix` with a one-line `note` (up to 3 times). `retry` draws a failed render again. |
| `edit_code_shot` | Write | A new take of a code shot: `change` (one line for the writer) and new options, texts, size, fps, length or sound. With no `change` it only re-renders, with no tokens. On a Magic board, give `board_id`, `block` and `change`. |

## Batches

| Tool | Kind | What it does |
|---|---|---|
| `start_batch` | Write | Runs one workflow or one of your pipelines over rows (lines, a table or a grid). Returns at once. |
| `batch_status` | Read | Your batches; with a batch id, its rows, review and director chat; with a row, its steps and decisions. |
| `review_batch` | Read | The rows waiting at a review gate or a Suggest judge, with their candidate takes and the judge's suggestion. |
| `pick` | Write | Answers the gate a row waits at: keep some takes, or reject them all. A note on a judge becomes an example in its memory. |
| `batch_chat` | Write | Says something to a pipeline batch's director. It answers in the chat. |
| `batch_control` | Write | Pauses, resumes or runs a batch again, or retries one row (a failed row, or any row from one of its steps). |
| `stop_batch` | Destructive | Stops a batch: cancels what it hasn't finished. Finished rows and their takes stay. |

## Timeline

| Tool | Kind | What it does |
|---|---|---|
| `list_timelines` | Read | Your sequences. |
| `manage_timeline` | Write | Renames a sequence, or duplicates it (clips, sound and markers; nothing renders again). |
| `delete_timeline` | Destructive | Deletes a sequence. Its takes stay in the gallery; unfinished exports are cancelled. |
| `show_timeline` | Read | One sequence for an agent: its revision, tracks, every clip flat (ids, times in seconds and frames), and its exports. |
| `timeline_frame` | Read | The picture at a time, as an image. |
| `try_timeline_edit` | Read | Tries edits without saving: the result it would have, or the op that fails and why. |
| `edit_timeline` | Destructive | Applies edits (split, trim, move, remove, lift, replace, set, add, insert and more) in order, all or nothing, as one undo step. `set` takes a clip's fades, crossfade, `fit` and `speed`; `canvas` changes the sequence's size, frame rate and fit; `off` turns a clip off; `ducking` sets Duck music; an asset of kind `freeform` has no sheet or voice. |
| `timeline_revisions` | Read | A sequence's history (the last 100 revisions: who, via what, which ops), or one revision. |
| `restore_timeline` | Destructive | Brings back a kept revision as a new one. |
| `add_to_timeline` | Write | Appends takes in order (V1, or A2 to A9 for sound). Without a timeline id, makes a new sequence. |
| `export_timeline` | Write | Exports the current revision as a video take. `settings` takes a preset (`match`, `youtube_1080p`, `youtube_4k`, `reel` for a 9:16 sequence, `prores_master`) and any field to change: `video`, `container` (`mp4` or `mov`), `size`, `fps`, `quality`, `audio`, `range`, `name`. See [Export](/studio/timeline/#export). `out` waits and saves the file; `plan_only` returns only the plan. `upscale` upscales shots smaller than the sequence first. `save: download` (with `out`) keeps no take, and clears the upscales it made. |

### Editing a sequence

1. `show_timeline` for the clip ids and the revision.
2. `try_timeline_edit` to check the ops.
3. `edit_timeline` with the same ops and the same `base_revision`.

If someone else changed the sequence in between, the edit is refused with the new revision number: read it again and
plan again. Put several ops in one call; the last 100 revisions are kept. `restore_timeline` goes back.

## Magic boards

The same board tools the in-app [Assistant](/studio/assistant/#on-a-magic-board) has. Over MCP there is no card: a
write does what it says when it is called, and your client's own ask is the Yes.

| Tool | Kind | What it does |
|---|---|---|
| `list_boards` | Read | Your [Magic](/studio/magic/) boards, newest first; `q` finds them by name. |
| `show_board` | Read | One board for an agent: its revision, lanes, every block with its request, status, takes and level, the assets with their sheets, views and voices, the Look, the scenes, each frame's panels, and the estimate for what is not done. `blocks` or `lane` reads just those blocks in full. |
| `magic_kinds` | Read | Each kind's models: the fields each fills, the ones greyed and why, and its Advanced settings. Also your saved sheet layouts (`sheet_layouts`). |
| `try_board_edit` | Read | Tries edits without saving: the diff and warnings, or the edit that fails and why. |
| `plan_board` | Read | What running blocks would cost: GPU seconds per block, lane and in all, the machine and the run order. |
| `board_frame` | Read | What each lane shows at a time: the block, its take and the second into it. |
| `create_board` | Write | A new empty board, with its name, size and frame rate. |
| `run_blocks` | Write | Runs named blocks, a lane's, every block not done, or a frame's `panels`. It plans first and answers the plan with the runs. |
| `cancel_runs` | Write | Stops a board's runs still going: of named blocks, a lane, named runs, or all. A queued run drops at once, a running one at its next safe point. |
| `make_views` | Write | With no `views`, the asset's sheet: one 2K picture, first on its sheet. Named `views` ("Front", "smiling") make single 1K pictures beside it. `detail` names a prop's or place's key part; `reference: false` makes them from their words only. `layout` (tall, wide, flying, serpent, tiny, prop, place), `saved_layout` or `spec` (up to 12 boxes, each with a name, tags, pose and size in fractions) sets the sheet's boxes. For a freeform asset, `prompts` gives each picture's words, one per view. |
| `design_voice` | Write | Designs a voice from words and starts one run saying a line: a character's on a board, or a library voice with a `name` and no board. |
| `save_voice` | Write | Keeps the take you picked as that voice's clip; on a board it also sets it on the asset. Needs `consent: true`: you have the right to use this voice. |
| `send_to_timeline` | Write | The board as a new sequence; the answer says what went and what it bakes. A board unchanged since its last send answers that send (`reused`), and nothing new is made. |
| `edit_board` | Destructive | Applies edits in order, all or nothing, as one undo step. A block's `gain_db` sets its level, `fade_in` and `fade_out` its fades; a `crossfade` join blends two sound blocks; a block's `fit` and `speed` set how its take fits and fills; `canvas` changes the board's size, frame rate and fit (and Draft, then upscale); `off` turns a block or lane off; `mute` and `detach` set a shot's own sound; `request.refs` sets MiniMax H3 References; `look_book` sets the board's Look; scenes go on the Script lane; a frame's `request.panels` sets its panels; `ducking` sets Duck music. |
| `restore_board` | Destructive | Brings back a kept revision as a new one. |

### Building a board

1. `create_board`, then `show_board` for its ids and revision.
2. `try_board_edit`, then `edit_board` with the same edits and the same `base_revision`.
3. `plan_board` to see the cost, then `run_blocks`. Over MCP nothing asks before a run, so plan first.
4. `send_to_timeline` when it plays right.

Runs add their takes to the board as they finish. An edit made on an older revision still applies when only new
takes came in since; if anything else changed, it is refused with the new revision number: read the board again.

## Mixer

The same tools the [Mixer](/studio/mixer/)'s Assistant has. Over MCP there is no card: a write does what it says when
it is called.

| Tool | Kind | What it does |
|---|---|---|
| `list_mixes` | Read | Your mixes, newest first; `q` finds them by name. |
| `show_mix` | Read | One mix: its revision, tracks and clips (a clip's stretch), strips, effects (a compressor's key), sends, automation, buses, master, sections, versions, running regenerates and stretches (running, ready or failed). |
| `mix_frame` | Read | A mix at a time: the section, each track's clip, level, pan, output and sends, each bus's level, and the estimated loudness. |
| `create_mix` | Write | A new mix: empty, or a track per audio take. |
| `split_stems` | Write | Splits an audio take into stems, each a new take: htdemucs (vocals, drums, bass, other) or `bs-roformer-sw` (adds guitar and piano). |
| `try_mix_edit` | Read | Tries edits without saving: the diff and warnings, or the edit that fails and why. |
| `edit_mix` | Destructive | Applies edits (tracks, clips, strips, effects, buses, groups, sends, automation, master), all or nothing, as one undo step. A clip's `stretch` sets its length (`ratio` 0.5 to 2) and pitch (`semitones` −12 to 12); a compressor's `key` sidechains it to a track or group. |
| `regenerate_part` | Write | Makes part of a clip again (repaint a 3 to 90 s range, cover, new take; a stem via the song, the stem or Lego), or `new_part`: a new instrument on a new track. `variant` picks the model: `yue2` for a cover or new take of a whole song, with `plan` `melody` or `full` for a cover; a new take on a YuE2 song uses YuE2 without it. `wait: true` waits for the end. |
| `render_mix` | Write | Renders the mix, the master, the stems (a ZIP) or a take per track. `out` waits and saves the file. |
| `send_mix_to_timeline` | Write | Each track rendered through its strip, then a new sequence with each on its own audio track (up to 8). |
| `mix_revisions` | Read | A mix's history: the last 100 revisions. |
| `restore_mix` | Destructive | Brings back a kept revision as a new one. |
| `rename_mix` | Write | Renames a mix. |
| `delete_mix` | Destructive | Deletes a mix and its history. Its takes stay in the gallery. Cannot be undone. |

To send a mix to Magic, `render_mix`, then `edit_board` adds each take as a music block.

## Resources

| Resource | What it holds |
|---|---|
| `helm://take/{id}` | A take: its metadata and thumbnail |
| `helm://workflow/{id}` | A workflow and its params, as JSON |
