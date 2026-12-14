---
title: "How Prompt Caching Cuts Cost and Latency in Long Office Editing Sessions"
description: "Why multi-turn AI agent loops in Word, Excel, and PowerPoint get expensive without caching, and how OpenDocBot manages prompt caching across Anthropic, Gemini, OpenAI, DeepSeek, and Bedrock."
pageClass: blog-post
date: "2026-11-14"
sidebar: false
outline: false
prev: false
next: false
---

# How Prompt Caching Cuts Cost and Latency in Long Office Editing Sessions

By OpenDocBot · November 14, 2026

[Back to all posts](/blog/)

In a simple one-shot chatbot, you send a prompt, get a reply, and stop. In an **Office agent**, a single request from you often triggers 4 to 8 sequential tool turns, followed by 10 more follow-up messages as you refine a contract in Word, clean a model in Excel, or build slides in PowerPoint.

On every turn of that loop, the model needs:

1. The system prompt and tool definitions for the active Office host (`~3,000 tokens`).
2. Your document outline and any attached `.pdf` or `.docx` reference text (`~2,000 to 25,000 tokens`).
3. The growing history of prior turns and tool outputs.

Without **server-side prompt caching**, a 12-turn editing session on a 20,000-token contract would re-bill and re-prefill those 20,000 tokens 12 times (`240,000 input tokens`). With prompt caching active, turns 2 through 12 read the cached prefix from memory, cutting input token cost by **75% to 90%** and slashing time-to-first-token latency.

Here is how **OpenDocBot** implements prompt caching across every supported provider and how to tune the settings for your workflow.

<div class="blog-demo">
  <HeroDemo initial="provider" :show-tabs="false" />
</div>

## Provider-by-provider caching behavior in OpenDocBot

| Provider | How caching works in OpenDocBot | User setting in `Settings → Advanced` |
|---|---|---|
| **OpenAI, DeepSeek, OpenRouter** | **Automatic prefix caching:** The provider hashes and caches matching prompt prefixes automatically on its servers. | None required (always active). |
| **Anthropic Claude** | **Explicit cache breakpoints:** OpenDocBot marks the system prompt and the conversation prefix as cacheable across turns. | **Cache TTL:** Choose `5m` (default, refreshes free on each hit) or `1h` (survives longer pauses; cache writes cost 2x). |
| **Google Gemini** | **Managed Context Cache (`cachedContents`):** OpenDocBot creates a server-side context cache when the conversation passes the token threshold, reuses it across turns, and **deletes it automatically when the task pane closes** so idle storage billing stops. | **Enable Prompt Caching** toggle + **Cache rebuild size (tokens)** (default `2000`, min `1024`). |
| **Amazon Bedrock** | **Explicit `cachePoint` + implicit caching:** Injects `cachePoint` checkpoints on models that support explicit caching (such as Claude on Bedrock) and uses implicit caching on models that handle it automatically. | None required (automatic per model capability). |

## Tuning Anthropic Claude: `5m` vs `1h` Cache TTL

When you select the **Anthropic Claude** preset in OpenDocBot, **Settings → Advanced** exposes the **Cache TTL** dropdown:

- **When to keep `5m` (the default):** You are actively working in Word, Excel, or PowerPoint and sending prompts every few minutes. Every time you send a message within the 5-minute window, Anthropic refreshes the cache timer at zero extra write cost, and you pay only 10% of the base input rate on cached tokens.
- **When to switch to `1h`:** You are doing deep legal review, clinical evaluation writing, or board-deck editing where you read the document or talk to a client for 15 to 40 minutes between prompts. With a `5m` TTL, your cache expires during each pause and has to be written from scratch on the next turn. Switching to `1h` keeps the cache warm for a full hour.

## How OpenDocBot prevents runaway Gemini storage bills

Google Gemini's context caching API works differently from Anthropic's and OpenAI's: instead of purely ephemeral in-memory prefix matching, Gemini creates a stored `cachedContents` resource that bills both per cached token read **and** per hour of storage while the cache exists.

If an add-in creates a Gemini context cache and forgets to clean it up, you keep paying storage fees after you close Word.

OpenDocBot's `GeminiProvider` handles the full lifecycle automatically:

1. **Threshold gate (`Cache rebuild size`):** Caching only activates once your prompt prefix exceeds the rebuild threshold (default `2,000 tokens`, minimum `1,024 tokens`), so short chats never waste money creating tiny caches.
2. **Smart invalidation:** If you edit your **Custom Instructions** mid-conversation, OpenDocBot invalidates and rebuilds the cache automatically on the next turn.
3. **Automatic teardown on taskpane close:** When you clear the conversation or close the Office task pane, OpenDocBot deletes the active Gemini context cache so idle-storage billing stops immediately.

<div class="blog-demo">
  <TokenCostCalculator />
</div>

## Checking cache hits in the Debug Export

Curious whether your provider actually cached your last turn?

Open **Settings** and click the **Copy Debug Export** button. The debug log records provider cache telemetry for every turn (cached tokens, cache writes, and cache reads), so you can see the exact cache hit ratio on your document workflow.

[**Install OpenDocBot from the Microsoft Marketplace**](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview) · [Read the Prompt Caching documentation](/docs/configuration#prompt-caching)
