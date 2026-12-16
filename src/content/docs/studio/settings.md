---
title: Settings
description: Your account, theme, memory and storage; for admins, the Assistant, AI in pipelines, model providers, plugins, users, hosts and API keys.
sidebar:
  order: 8
---

Open **Settings** from the foot of the rail. A left panel lists its sections in three groups:

| Group | Sections | Who sees it |
|---|---|---|
| **You** | **Account**, **Appearance**, **Memory**, **Storage** | Everyone |
| **AI** | **Assistant**, **In pipelines**, **Providers**, **Plugins** | Admins |
| **Studio** | **Users**, **Hosts**, **API keys** | Admins |

Each section shows its count; **Assistant** shows a dot when it is on. Editors open as dialogs. The
[Assistant](/studio/assistant/) can open any section, but never changes your own settings for you.

## You

### Account

Your **Name**, **Email** and **Roles**. Only the admin can change them, in [Users](#users). **Sign out** sits under
the card.

### Password

1. In **Account**, press **Change…** by **Password**.
2. Enter your **Current** password.
3. Enter the **New** one: at least 10 characters, and not a common password.
4. Enter it again under **Confirm**.
5. Press **Change**.

Changing it signs you out everywhere else.

### Appearance

Pick one of seven themes. It applies at once and is saved on this device.

- **Forest ink** (the default)
- **Deep ocean**
- **Aubergine dusk**
- **Espresso**
- **Oxblood**
- **Indigo night**
- **Parchment** (light)

Each card is painted in its own theme, so you can see it before you choose.

**Waveform · this device** picks how sounds are drawn: **Wave** (the default) or **Bars**. It applies at once in
Create's player, the full-screen viewer, the Timeline and the Mixer. See
[Zoom a sound](/studio/create/#zoom-a-sound).

![Settings › Appearance: the theme cards, then Waveform · this device with Wave picked and Bars](/screens/waveform-look.jpg)

### Memory

What the Assistant keeps about you: only yours, the same list as in its drawer. See
[Chats and memory](/studio/assistant/#chats-and-memory).

### Storage

How much disk helmstudio uses.

- **Everyone** sees their own takes by kind (video, image, audio, thumbnails), with counts and sizes. A kind opens the
  Gallery filtered to it.
- **Admins** also see each host's disks (helmstudio's share of each, the rest, free space) and one bar by kind:
  **Models**, **Takes & media**, **Database**, **Caches** and **App**. **Models** opens to the biggest models (a model
  linked from another drive is tagged with the drive) and the folders no model owns. A drive that is not plugged in
  shows its last known size.
- **Measure** reads the disks again. It also runs when the last read is over an hour old.
- **Clear caches** (admins) removes downloaded leftovers and LoRA copies after you confirm.

Nothing is deleted on this screen. To free space, delete models on [Models](/studio/models/) and takes in the Gallery.

## AI

### Assistant

The Assistant's settings, for every user. The header shows its state (**On**, **Off** or **Not set up**) and the
**Assistant on** switch, which turns it on or off for everyone.

![Settings › Assistant: the model, the tools and skills with their switches, Auto mode caps, Context and cache hits](/screens/admin-agents.jpg)

#### Set it up

Until the Assistant is set up, the setup dialog opens by itself. It is one flow:

1. **Who answers**: pick a card, such as **Your Claude subscription**, DeepSeek, Anthropic, OpenAI, a **Local server**
   or a provider already saved in Providers. Remote ones are greyed while the deployment's remote switch is off.
2. **Key**: for a remote provider, paste its API key. It is checked with the provider, saved on the server and never
   shown again. A saved provider or a local server needs none.
3. **Model**: pick one of its models, then **Save**.

When it is saved, the Assistant is on and its drawer opens. To change it later, press **Change** on **Model**.

#### What you can set

| Card | What it holds |
|---|---|
| **Model** | Who answers and which model, with what it sends out. **Thinking** is set per model in [Providers](#providers). |
| **Tools** | The Assistant tools from plugins, such as Web search and Media tools, each with its switch. For Web search, **Search with** picks the free search or a search provider from Providers. |
| **Skills** | The skills from plugins, each with its switch. |
| **Auto mode** | The caps (see below). |
| **Context** | **Chat window** for the chosen model, and **Cache hits** per model over the last 30 days. |

**Change**, **Set up** or **Edit** opens a card's editor as a dialog; **Cancel**, **Save** or **Esc** closes it. A
tool's or skill's **⋯** menu has **Turn off** (or **Turn on**) and **Open in Plugins**.

Tools and skills are turned on and off only here. [Plugins](#plugins) adds and removes them.

**Chat window** is the model's real limit, in tokens; each model keeps its own. Past 90% the oldest half of a chat
folds once into a short summary, so plans and decisions stay. A smaller window costs less per answer.

**Cache hits** lists each model with its **Calls** and the share of prompt tokens the provider read from its cache.
Hits cost less. See [Long chats](/studio/assistant/#long-chats).

#### Caps per user

| Cap | What it limits |
|---|---|
| **Takes** (per hour) | Takes [Auto mode](/studio/assistant/#auto-mode) may start without asking (default 40). |
| **GPU min** (per hour) | GPU minutes Auto mode may use without asking (default 120). |
| **Calls a day** | Calls to the Assistant's model. |
| **Tokens a day** | Tokens the Assistant's model uses. |
| **Look at an hour** | Takes it may look at with Look at. |
| **Messages a minute** | Messages a user sends. |

Auto mode still asks before deletes, overwrites and anything sent off the machine.

### In pipelines

The AI work done without a chat: a pipeline's write, decide, agent and judge steps, and naming sessions. Two cards,
**Pipeline steps** and **Session names**, show each job's model and what it sends. Press **Edit**, or use the
**⋯** menu (**Edit…**, **Turn off**, **Open in Providers**).

![Settings › In pipelines: Pipeline steps, Session names, and the Claude subscription switches](/screens/hub-pipelines.jpg)

#### Default model

**Pipeline steps** sets the model a write, decide or agent step uses when its **Runs on** is **Auto**:

- **Local LLM**: Qwen3.8 27B on your own hosts. It uses the GPU queue and sends nothing out. This is the default.
- **Provider model**: a model from Providers shared with everyone. A remote one sends the step's text out; Submit
  lists it in what leaves the machine.
- **Same as Assistant**: follows the Assistant's model when it changes.

A step that names its own model keeps it. A judge on Auto always keeps its family's vision model, since it looks at
thumbnails. If the chosen default can no longer be used (disabled, deleted, or remote models turned off), Auto falls
back to the Local LLM. Your Claude subscription is not offered as the default, as pipelines run for every account;
each user can turn it on for their own steps (see below).

#### Session names

Who names a new session from its first prompt:

- **Off**: titles stay as they are.
- **Local LLM**: Qwen3.8 27B on your own hosts. It uses the GPU queue and sends nothing out. Greyed while no host
  has it.
- **Provider model**: an enabled model provider. A remote one sends the prompt out.

#### With your Claude subscription

When the Assistant runs on **Your Claude subscription** (Mac only), this card has two switches, off by default:

- **Name my sessions**: your new sessions are named through your subscription.
- **Run my pipeline steps**: the write, decide and agent steps on Auto of your own pipelines run on it.

They act only for your own account.

### Providers

Model providers are the text models that power the Assistant, pipeline AI steps and session names. They never make
images, video or sound; those always run on your own hosts.

![Settings › Providers: the providers in a list, with the Add provider form beside it](/screens/hub-providers.jpg)

There are two kinds:

- **Local server**: any OpenAI-compatible server you run on a local or private address, such as Ollama, LM Studio,
  llama-server, vLLM or Splash. Set the **GPU host** it runs on and its **Memory, GB**; that host keeps the memory
  reserved.
- **Remote**: a hosted provider over https: DeepSeek, OpenAI, Anthropic, Google Gemini, OpenRouter, Groq or Mistral.
  Remote providers work only while the deployment's remote switch is on.

#### Add a provider

1. Press **Add provider**.
2. Pick a **Preset**. It fills the form; every field stays editable. For any other server that lists its models,
   pick **Local server** and set its **Base URL** (port 8000 by default), and a **Key file** only if it needs a key.
3. Set the **Title**, and check the **Base URL**.
4. For a remote provider, paste the key and press **Save key**. The key is checked with the provider, saved in a file
   on the server, and never shown again.
5. The models load from the provider. Tick the ones to use, press the star on one to make it the default, and set
   each one's thinking level where the model offers one. Some models always think.
6. Press **Save**.

If the provider does not list a model, type its **Model id** and press **Add**. The refresh button asks the provider
again.

#### Manage a provider

- Once a key is found, **Replace key** swaps it (the old key stays until the new one is saved) and **Remove key**
  deletes it.
- Each row's **⋯** menu has **Test**, **Edit…**, **Enable** or **Disable**, **Copy URL** and **Delete…**.

### Plugins

The plugins helmstudio has found. Each row shows the plugin's kind, its status and one line of what it does; select
it to see its version, source and what it may do. The header has **Rescan** and **Add plugin**; a row's **⋯** menu has
**Enable** or **Disable**, **Open Assistant**, **Add as provider** and **Remove…**, by kind.

There is no switch for tools and skills here: they are turned on in [Assistant](#assistant). See
[Plugins](/plugins/).

## Studio

The admin account itself is set on the server when helmstudio is installed. Its row is locked: its roles, password
and state can only change there. See [Install and run](/start/install/).

### Users

Every account, with its roles, state and date added.

![Settings › Users: every account with its roles, state and date added](/screens/system-users.jpg)

- **New user**: enter the **Name**, **Email** and a **Temporary password** (at least 10 characters, or press
  **Generate**). Pick the roles and press **Create user**. Share the email and password with the person; they can
  change the password in [Account](#password). There is no public sign-up.
- **Roles**: **User** (create, gallery, pipelines, timeline) and **Dev** (also sees jobs and logs). The admin role
  belongs to the admin account alone and cannot be given here.
- A row's **⋯** menu has **Copy email**, **Roles…**, **Reset password…** and **Disable…** (or **Enable**). Disable
  stops the account from signing in.

Each person sees only their own takes, sessions, pipelines and sequences.

### Hosts

One card per machine with runners, with **Running** and **Queued** counts in the header. Each card shows its state,
memory and what fills it, the **Current run**, and its **Resident components**: the model parts loaded in memory.

- A component's **⋯** has **Pin** (keeps it loaded between runs) or **Unpin**, and **Unload…** (frees it now).
- A card's **⋯** has **Settings…**, **Unload all…** and **Evict all…**. Unload all frees every component, pinned
  ones too; a running run finishes first.

**Settings…** opens the host's settings. They apply to every runtime on it, at once:

- **Memory budget**: **Automatic** or **Custom**. Automatic uses the Mac's GPU memory limit when one is set, else its
  memory minus a default reserve (on an NVIDIA host, the GPU's memory minus the default reserve). **Custom** shows
  **Memory reserve, GB**: the budget is the machine's memory (the GPU's on an NVIDIA host) minus the reserve you
  set. Both are also checked against live memory pressure.
- **After run**: **Unload**, **Keep warm** or **Pinned only**. Only Unload is sure to give the memory back.
- **Idle**: minutes before unloading (0 = never).
- **Envs**: the runtimes on the host.

The header has **Add a machine** and the **Link** chip. A card's **⋯** also has **Rename…**, **Copy command** and
**Remove…** for a machine added here. See [Add a machine](/start/hosts/#add-a-machine).

### API keys

Application keys let services and the `helm` command line call helmstudio. **Active** and **Revoked** tabs list the
keys with their client, prefix, dates and last use.

- **New key**: keys are made on the server, not in the browser. Press **Copy command** and run it where the auth
  service runs. The full key is printed once.
- A key's **⋯** has **Copy prefix** and **Revoke…**. A revoked key is refused from then on.

See [helm CLI](/mcp/helm-cli/) for using a key.
