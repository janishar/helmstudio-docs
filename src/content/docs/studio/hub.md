---
title: Hub
description: The admin's one place for everything AI. Set up the Assistant, pick the model pipelines use, add model providers and manage plugins.
sidebar:
  order: 8
---

**Hub** holds everything AI in helmstudio: the [Assistant](/studio/assistant/) you chat with, and the AI work
pipelines do without a chat. It is at the foot of the rail (in the **Setup** gear on a short window), for admins only. Anyone else does not see it.

It has four tabs: **Assistant**, **In pipelines**, **Providers** and **Plugins**. Above them, every tab shows the
Assistant's state (**On**, **Off** or **Not set up**) and the **Assistant on** switch, which turns the Assistant on
or off for everyone.

## Assistant

Everything about the Assistant, set here for everyone.

![Hub › Assistant: the model and its Your Claude subscription switches, the tools and skills with their switches, Auto mode caps, Context and Memory](/screens/admin-agents.jpg)

### Set it up

Until the Assistant is set up, this tab opens straight on the setup form. It is one flow:

1. **Who answers**: pick a card, such as **Your Claude subscription**, DeepSeek, Anthropic, OpenAI, a **Local server**
   or a provider already saved in Providers. Remote ones are greyed while the deployment's
   remote switch is off.
2. **Key**: for a remote provider, paste its API key. It is checked with the provider, saved on the server and never
   shown again. A saved provider or a local server needs none.
3. **Model**: pick one of its models, then save.

When it is saved, the Assistant is on and its drawer opens. To change it later, press **Change** in **Model**.

### What you can set

| Section | What it holds |
|---|---|
| **Model** | Who answers and which model, with what it sends out. Thinking is set per model in [Providers](#providers). |
| **Tools** | The Assistant tools from plugins, such as Web search and Media tools, each with its on/off switch. For Web search, **Search with** picks the free search or a search provider from Providers. |
| **Skills** | The skills from plugins, each with its on/off switch. |
| **Auto mode** | The caps per user (see below). |
| **Context** | **Chat window, tokens** for the chosen model, and **Prompt cache, last 30 days**. |
| **Memory** | Your own memory: only yours, the same list as in the drawer. |

Each section is a card; **Edit** opens one at a time, and **Cancel**, **Save** or **Esc** closes it.

Tools and skills are turned on and off only here. The [Plugins](#plugins) tab adds and removes them.

**Chat window, tokens** is the model's real limit; each model keeps its own. Until set: 1M for Claude and other API
providers, 256k for Qwen3.8 27B or a local server, 60000 for others. Past 90% the oldest
half of a chat folds once into a short summary, so plans and decisions stay. A smaller window costs less per answer.

**Prompt cache** lists each model with its **Calls** and **Cache hits**: the share of prompt tokens the provider read
from its cache. Hits cost less. See [How it keeps long chats](/studio/assistant/#how-it-keeps-long-chats).

### With your Claude subscription

When the Assistant runs on **Your Claude subscription** (Mac only), the **Model** card has two switches, off by
default:

- **Name my sessions**: your new sessions are named through your subscription.
- **Run my pipeline steps**: the Auto write, decide and agent steps of your own pipelines run on it.

They act only for your own account.

### Caps per user

| Cap | What it limits |
|---|---|
| **Auto takes, an hour** | Takes [Auto mode](/studio/assistant/#auto-mode) may start without asking (default 40). |
| **Auto GPU minutes, an hour** | GPU minutes Auto mode may use without asking (default 120). |
| **Model calls a day** | Calls to the Assistant's model. |
| **Tokens a day** | Tokens the Assistant's model uses. |
| **Look at, an hour** | Takes it may look at with Look at. |
| **Messages a minute** | Messages a user sends. |

## In pipelines

The AI work done without a chat: a pipeline's write, decide, agent and judge steps, and naming sessions. A table
lists each job, its model, what it sends and its status. Press **Edit** on a row to change it.

![Hub › In pipelines: the Default model and Session names, each with its choices and what it sends out](/screens/hub-pipelines.jpg)

### Default model

The model a pipeline's write, decide or agent step uses when its **Runs on** is **Auto**:

- **Local LLM**: Qwen3.8 27B on your own hosts. It uses the GPU queue and sends nothing out. This is the default.
- **Provider model**: a model from Providers shared with everyone. A remote one sends the step's text out; Submit
  lists it in what leaves the machine.
- **Same as Assistant**: follows the Assistant's model when it changes.

A step that names its own model keeps it. A judge on Auto always keeps its family's vision model, since it looks at
thumbnails. If the chosen default can no longer be used (disabled, deleted, or remote models turned off), Auto falls
back to the Local LLM. Your Claude subscription is not offered as the default, as pipelines run for every account; each user can turn it
on for their own steps (see [With your Claude subscription](#with-your-claude-subscription)).

### Session names

Who names a new session from its first prompt:

- **Off**: titles stay as they are.
- **Local LLM**: Qwen3.8 27B on your own hosts. It uses the GPU queue and sends nothing out. Greyed while no host
  has it.
- **Provider model**: an enabled model provider. A remote one sends the prompt out.

## Providers

Model providers are the text models that power the Assistant, pipeline AI steps and session names. They never make
images, video or sound; those always run on your own hosts.

![Hub › Providers: the providers in a table, with the form to add or edit one beside it](/screens/hub-providers.jpg)

There are two kinds:

- **Local server**: any OpenAI-compatible server you run on a local or private address, such as Ollama, LM Studio,
  llama-server, vLLM or Splash. Set the **GPU host** it runs on and its **Memory, GB**; that host keeps the memory reserved.
- **Remote**: a hosted provider over https: DeepSeek, OpenAI, Anthropic, Google Gemini, OpenRouter, Groq or Mistral.
  Remote providers work only while the deployment's remote switch is on.

### Add a provider

The form sits beside the table. **Add provider** empties it.

1. Pick a **Preset**. It fills the form; every field stays editable. Under **Local**, **OpenAI-compatible** is for any
   other server that lists its models: set its **Base URL** (port 8000 by default) and a key file only if it needs a
   key.
2. Set the **Title users see**, and check the **Base URL**.
3. For a remote provider, paste the key under **API key** and press **Save key**. The key is checked with the
   provider, saved in a file on the server, and never shown again.
4. The models load from the provider. Tick the ones to use (up to 16), mark one as **Default**, and set each one's
   **Thinking** level (**Off**, **On**, **Low**, **Medium** or **High**, where the model offers them). Some models
   always think.
5. Save.

If the provider does not list a model, type its **Model id** and press **Add**. **Refresh** asks the provider again.

### Manage a provider

- Once a key is found, **Replace key** swaps it (the old key stays until the new one is saved) and **Remove key**
  deletes it.
- Each row's **⋯** menu has **Test**, **Edit**, **Enable** or **Disable**, and **Delete…**.

## Plugins

The plugins helmstudio has found, with **Rescan**, **Add plugin** and **Remove**. There is no on/off switch for tools
and skills here: their rows say **Turned on in Hub › Assistant**. See [Plugins](/plugins/).
