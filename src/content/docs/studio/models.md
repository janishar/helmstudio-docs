---
title: Models
description: See every model family, its variants and add-ons, and which machine and folder has them; download weights per machine; keep your LoRAs.
sidebar:
  order: 7
---

The **Models** screen has two tabs, **Models** and **LoRAs**, with search, a **Host** picker and, for admins, a
**Downloads** chip while a download runs. Everyone can see both. Only admins download or delete
model weights.

For what each model is good at and its settings, see the [model pages](/models/).

## Families, variants and add-ons

- A **family** is one model, such as Qwen Image 2.1 or LTX-2.5. Each family's workflows are named after it on Create.
- A **variant** is one set of weights for a family. For example: **Base** (full quality), **Turbo** (fewer steps,
  much faster), **Distilled** (LTX: about 10 times faster than Dev), and fp8 or int8 community weights (smaller,
  NVIDIA only). A variant that runs on only one kind of machine says so, such as **Mac only**.
- **Optional add-ons** are extra downloads listed under a family, such as prompt enhancers, Turbo LoRAs and LTX's
  Detailer. A setting that needs a missing add-on is greyed on Create, with the reason.

## Which machine has them

Select a variant to see its folder, its parts and their sizes, and its state on each host:

- **present**: the weights are on that machine.
- **missing**: they are not.
- **partial**: some parts are there.
- **hash mismatch**: a file does not match; download it again.
- **not connected**: the only copy is in a folder that is not there now, such as an unplugged drive. It can't run
  until the drive is back. See [Model folders](#model-folders).
- A download in progress shows its progress.

The **Host** picker (**All hosts**) shows one machine at a time. Runs go only to a machine that has the weights; see
[Run on](/studio/create/#run-on).

## Model folders

A host can keep models in more than one folder, for example a folder on the Mac and an external drive. When a host
has more than one, the header shows a **Folders** chip for it. Its menu lists each folder with its free space and a
**Downloads** tag on the folder new downloads go to.

- A host chip shows which folder its copy is in, and **also on …** when another folder has a second copy.
- Select a variant: **Copies on** the host, in the side panel, lists each copy, the one **used** and any **spare**.

### Which copy is used

The list is a priority order. When a model is in more than one folder, the host loads it from the first folder in
the list that has a complete copy. When that folder is missing or its drive is unplugged, it loads from the next one
that has it, with no prompt. A model whose only copy is on an unplugged drive shows **not connected**, not missing.

Parts that two variants share are found in any folder of the list, so a variant on a drive can still load a shared
part from the Mac.

### Edit the list (admins)

1. Open the **Folders** chip and choose **Edit…**.
2. Drag the folders into the order you want, or use a folder's entry in the chip's menu: **Move up** and **Move
   down**.
3. Pick the folder downloads go to with its **Downloads** choice (or **Use for downloads** in its menu). The order
   and the downloads folder are separate.
4. To add a folder, type its path as the host sees it (absolute, or starting with `~/`) and press **Add**, or press
   **Browse…** in the Mac app. The host checks that it exists; the downloads folder must also be writable.
5. Press **Save**. The host looks through its folders again.

A host takes up to 8 folders. **Remove** (✕, or **Remove…** in its menu) takes a folder off the list only; its files stay on disk. The last
folder can't be removed. In the Mac app, a folder's menu also has **Open in Finder**, and a model's menu **Show in
Finder**.

When the downloads folder is unplugged, downloads go to the next connected folder in the list.

On Windows and Linux with Docker, a runner in a container sees only the folders mounted into it. A folder that is
not mounted shows as not connected.

## Turn a model off

Turn off a model you don't use, so its workflows and presets leave your lists. Anyone can do it; it is yours only.

- Select a variant and switch **On** off in the side panel, or right-click its card (or **⋯**) › **Turn off**.
- An off model shows **Off**, and moves to the end of the list. The **Off** chip in the header (with a count) shows
  only the off ones.
- Turning it off also frees its memory on the machines. Its weights, takes and saved work stay.
- **Turn on** (or the **On** switch) brings it back.

![The Models page: the YuE2-3B card (yue2-cc-by-nc, bf16, 7.3 GB, mac) with its Covers add-on (SheetSage2, 2.8 GB), and the card's ⋯ menu open with Open, Turn off, Licence, Show in Finder, Download… and Delete…](/screens/models-off.jpg)

While a model is off:

- Create, the Mixer's Regenerate, the pickers, the Assistant and [helm mcp](/mcp/tools/#machines-and-models) leave it
  out.
- **Retry** or **Reuse settings** on one of its takes says so, such as **ACE-Step is off**, with **Turn on**.
- A [Magic](/studio/magic/) block on it stays, with its model chip greyed **Off**. It waits under **To fix**, in its own
  **Off** group with **Turn on**, and is never in a Run all.
- In the [Mixer](/studio/mixer/#regenerate-part), each Regenerate item greys when its own model is off, such as
  **ACE-Step is off** or **YuE2 is off**.

## Download a model (admins)

1. Select the variant, or an add-on.
2. Choose **Download** in the side panel (or **Download…** in the variant's right-click menu).
3. Check where it goes (the host, and **Folder** when the host has more than one), its size and the free space, and
   read the licence text. The downloads folder is picked first; an unplugged folder is greyed.
4. Tick **Accept licence**. Some licences are non-commercial: read them.
5. Press **Download**. It runs on that machine, and the list shows its progress.

Each machine downloads its own copy. To put a model on a second machine, download it again with that machine chosen.

Some weights are gated on Hugging Face (LTX-2.5, for example). The dialog says so; the machine then needs a Hugging
Face token. See [Hosts](/start/hosts/).

To free disk space, choose **Delete…**. When the model is in more than one folder of that host, pick which
copy to delete, or **Both**. Each copy shows the space it gives back and the free space after; the copy in use is
marked. A copy that is loaded or used by a run can't be deleted until it is free; the spare copy can always go.

## The LoRA library

A LoRA is a small add-on file that teaches a model a style or a subject. The **LoRAs** tab holds them:

- **Yours**: LoRAs you uploaded. Choose **Upload .safetensors** to add one; progress shows on its tile. You can
  rename and delete your own. Each person can keep at most 50 LoRAs and 20 GB, 2 GB per file.
- **Shared**: LoRA files already on the machines' disks. An admin deletes one from one machine at a time.

Select a LoRA to see its details, including its licence.

### Use a LoRA

On Create, families that take LoRAs have a LoRA section in the Inspector. Choose **Add LoRA** and pick one; LoRAs
that do not fit the family are greyed, with the reason.

- A workflow takes at most **8** LoRA rows.
- Each row has a **strength** from **0 to 2**.
- Drag rows to reorder them, or use Alt+arrow keys.
