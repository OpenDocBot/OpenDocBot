---
title: "Switching from GPT for Word to OpenDocBot: A 5-Minute Migration Guide"
description: "Map every GPT for Word feature (API keys, custom instructions, selection context, Track Changes, and saved prompts) to its exact equivalent in OpenDocBot."
pageClass: blog-post
date: "2026-12-11"
sidebar: false
outline: false
prev: false
next: false
---

# Switching from GPT for Word to OpenDocBot: A 5-Minute Migration Guide

By OpenDocBot · December 11, 2026

[Back to all posts](/blog/)

With Talarian retiring **GPT for Word** on December 11, 2026 to focus on spreadsheets under the Autosheet brand, thousands of Word users need to move their workflows to a new add-in.

If you used GPT for Word with your own API keys, custom instructions, and repeatable prompts, you do not need to change your provider accounts or rebuild your habits from scratch. This guide maps every feature in GPT for Word to its exact counterpart in **OpenDocBot** and walks through the migration step by step.

## Feature-by-feature mapping

| What you did in GPT for Word | How you do it in OpenDocBot |
|---|---|
| **API keys & endpoints** (OpenAI, Anthropic, Azure, Ollama, OpenRouter) | **Settings → Connection → Preset**. Paste the same key, pick your model, click **Test Connection** and **Apply**. |
| **Highlight text to include in prompt** | Select any text in Word before sending your message. OpenDocBot automatically captures up to 1,000 characters from your selection and prioritizes it. |
| **Include full document context** | Automatic. On every turn, OpenDocBot passes the document outline, headings, paragraph counts, and full text for docs ≤5,000 chars, or the first 80 paragraphs and reads deeper sections on demand. |
| **Custom instructions** | **Settings → Behavior → Custom Instructions**. Injected into the system prompt on every turn and takes precedence over built-in rules. |
| **Saved prompts / reusable recipes** | **Skills** (`+` button next to chat input → **Skills**). Save instructions per app (`Word`, `Excel`, `PowerPoint`) and invoke them with `/slug` or let the agent load them automatically. |
| **Preview in sidebar before inserting** | Two options: enable **Human in the Loop** (every edit pauses with an approval card showing the exact change for you to **Approve** or **Reject**), or enable **Suggestion Mode** so the agent only inserts native Word review comments. |
| **Track Changes compatibility** | Turn on Word's native **Track Changes** (`Review → Track Changes`) before prompting. Because OpenDocBot applies edits through the standard Word Office.js API, Word records every insertion and deletion as a tracked revision. |
| **Preserve rich text formatting** | Built-in. OpenDocBot edits paragraphs and lists in place so your template's headings, fonts, and numbering stay intact. |

<div class="blog-demo">
  <HeroDemo initial="word" :show-tabs="false" />
</div>

## Step 1: Install OpenDocBot in Word

OpenDocBot ships as a single Microsoft 365 add-in that works in Word, Excel, and PowerPoint on Windows, macOS, and the web.

1. Open the [OpenDocBot listing on Microsoft Marketplace](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview) and click **Get it now**, or open Word and go to **Home → Add-ins** and search for **OpenDocBot**.
2. Click the **OpenDocBot** icon on the **Home** tab of the Word ribbon to open the task pane.

To remove the retired GPT for Word add-in so it stops cluttering your ribbon, go to **Home → Add-ins → More Add-ins → My Add-ins**, click the three dots next to `GPT for Excel Word`, and choose **Remove**.

## Step 2: Reconnect your existing API key

You can reuse the exact API key you already generated for GPT for Word:

1. Click the **Settings** gear icon in the top-right corner of the OpenDocBot task pane.
2. Under **Connection**, choose your **Preset**:
   - **OpenAI:** Paste your `sk-...` key from `platform.openai.com`.
   - **Anthropic Claude:** Paste your `sk-ant-...` key from `console.anthropic.com`.
   - **Google Gemini:** Paste your key from Google AI Studio (`aistudio.google.com`).
   - **Microsoft Foundry (Azure OpenAI):** Paste your resource endpoint and key, and enter your deployment name in the **Model** field.
   - **Amazon Bedrock:** Pick your AWS region and paste a Bedrock API key.
   - **DeepSeek / OpenRouter:** Paste your key and pick any model (OpenRouter also includes a **Free models only** filter).
   - **Ollama (local):** Keep the default `http://localhost:11434/v1` endpoint, set `OLLAMA_ORIGINS="https://opendocbot.com"`, and enter your local model name (no API key needed).
3. Click **Test Connection** to verify latency and credentials, then click **Apply**.

<div class="blog-demo">
  <HeroDemo initial="provider" :show-tabs="false" />
</div>

## Step 3: Move your Custom Instructions and saved prompts

If you had global writing rules in GPT for Word (such as UK vs US spelling, legal citation formatting, or clinical report conventions):

1. Open **Settings → Behavior**.
2. Paste your rules into **Custom Instructions** and click **Apply**.

If you kept a collection of task-specific prompts that you pasted repeatedly (for example, an NDA review checklist, a section condenser, or a translation glossary), convert them into **Skills**:

1. Click the **+** icon next to the chat input and select **Skills**.
2. Click **New skill**, give it a name (e.g. `Executive Polish`), a short description of when to use it, and paste the instructions.
3. Tick **Word** as the host app and save.
4. Type `/executive-polish` in the chat whenever you want to run it, or just ask in plain language and the agent will load the skill automatically when your request matches its description.

You can also export your skills library as a standard `opendocbot-skills.zip` archive (containing portable `SKILL.md` files) to share with colleagues.

## Step 4: Choose your review safety mode

In GPT for Word, responses appeared in the chat first, and you clicked a button to insert or replace text in the document. OpenDocBot is an agent that can edit multiple sections, fix lists, and build tables directly in the document. You control how much autonomy it has in three ways:

1. **Human in the Loop (Settings → Behavior):** Every document-changing tool call pauses and displays an approval card in the chat with the exact text change. Nothing touches your document until you click **Approve**.
2. **Suggestion Mode (toolbar icon next to Clear conversation):** Disables all editing completely. The agent can only read the document and attach native Word review comments to specific passages.
3. **Word Track Changes (`Review → Track Changes`):** Leave Track Changes enabled in Word while OpenDocBot edits, and review every insertion or deletion in Word's standard markup pane.

<div class="blog-demo">
  <HeroDemo initial="hitl" :show-tabs="false" />
</div>

## Exporting your setup for teammates

Once your provider, model, and custom instructions are working, you do not need to repeat the setup on every machine. While **Settings** is open, click the **file-cog icon** in the header to export an encrypted configuration file (`opendocbot-config.txt`, protected with **Argon2id + AES-256-GCM**) and import it on your other devices or share it with your team.

For teams that want centralized administration without sharing files, you can [self-host OpenDocBot](/docs/selfhosting) with SSO and [Managed Configuration](/docs/enterprise/managed-configuration), which is included free for up to 30 users.

[**Install OpenDocBot from the Microsoft Marketplace**](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview)
