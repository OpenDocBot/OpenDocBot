---
title: "Using DeepSeek and OpenRouter in Word, Excel, and PowerPoint (Including Free Models and EU Routing)"
description: "How to connect DeepSeek and OpenRouter to Microsoft Word, Excel, and PowerPoint in OpenDocBot, filter for :free models, and lock inference to EU or US regions."
pageClass: blog-post
date: "2026-11-15"
updated: "2026-12-17"
sidebar: false
outline: false
prev: false
next: false
---

# Using DeepSeek and OpenRouter in Word, Excel, and PowerPoint (Including Free Models)

By OpenDocBot · November 15, 2026

[Back to all posts](/blog/)

One of the best reasons to use an open, client-side interface in Microsoft Office is that you are never trapped paying 2024 prices for 2026 intelligence.

Two presets in **OpenDocBot** are especially popular with cost-conscious professionals and technical teams:

1. **DeepSeek (`api.deepseek.com`):** Direct access to DeepSeek's reasoning and chat models with automatic context caching on disk, often costing 80% to 90% less per million tokens than comparable western frontier models.
2. **OpenRouter (`openrouter.ai`):** A single API key that unlocks 200+ models across OpenAI, Anthropic, Google, Meta, Mistral, Qwen, and DeepSeek, complete with a **Free models only (`:free`)** filter and **Sovereign EU / US region routing**.

Here is how to set up both inside Word, Excel, and PowerPoint.

<div class="blog-demo">
  <HeroDemo initial="provider" :show-tabs="false" />
</div>

## Option 1: Connecting DeepSeek directly

If you have an API key from `platform.deepseek.com`:

1. Open **OpenDocBot → Settings → Connection** and select the **DeepSeek** preset (endpoint `https://api.deepseek.com`, default model `deepseek-v4-flash`).
2. Paste your API key, pick your model from the automatically fetched `/models` dropdown, and click **Test Connection** → **Apply**.
3. **Automatic Prompt Caching:** DeepSeek caches repeated prompt prefixes automatically on its servers, so multi-turn agent loops in Word, Excel, and PowerPoint get cache hits with zero configuration.
4. **Visible Reasoning:** When you use a reasoning-capable DeepSeek model, OpenDocBot streams the chain-of-thought into a collapsible **`> reasoning`** block at the top of each reply so you can inspect how the model analyzed your spreadsheet or contract before it called a tool.

<div class="blog-demo">
  <LiteYouTube id="oSsI0OGp7-w" title="OpenDocBot Connecting DeepSeek" />
</div>

For app-specific workflows, see [DeepSeek Excel add-in](/blog/deepseek-excel-add-in), [DeepSeek in Word](/blog/deepseek-in-word) and [DeepSeek in PowerPoint](/blog/deepseek-in-powerpoint). For a provider without a preset, read [OpenCode in Microsoft Office](/blog/opencode-in-office) and [Use a custom endpoint in Office](/blog/custom-openai-compatible-endpoint-in-office).

## Option 2: Connecting OpenRouter (200+ models + `:free` tier)

If you want to test OpenDocBot in Word, Excel, and PowerPoint without spending a cent, or you want one billing balance for every major AI lab:

1. Create an account and API key at `https://openrouter.ai/keys`.
2. In OpenDocBot **Settings → Connection**, select the **OpenRouter** preset.
3. Paste your key. OpenDocBot fetches the live model catalog from OpenRouter.
4. **Zero-cost testing with `:free` models:** Tick the **Free models only** checkbox right above the Model dropdown. The list filters down to models ending in `:free` so you can test document summarization, table extraction, and slide building at **$0.00**.
5. When you are ready for heavy production work, untick **Free models only** and pick any model in the catalog (`anthropic/claude-sonnet-4-6`, `openai/gpt-5.6-sol`, `google/gemini-3.5-pro`, `deepseek/deepseek-v4`, etc.).

<div class="blog-demo">
  <LiteYouTube id="rFmtoiN6VjM" title="OpenDocBot Connecting OpenRouter" />
</div>

## Sovereign AI on OpenRouter: locking inference to the `EU` or `US`

For organizations with strict regional data-residency policies on OpenRouter Business or Enterprise plans, OpenDocBot includes a built-in **Inference region** selector:

1. With the **OpenRouter** preset active, expand **Settings → Advanced**.
2. Locate **Inference region** and choose between:
   - **Global (default):** Uses `https://openrouter.ai/api/v1`.
   - **EU:** Switches both `/models` discovery and all chat/tool requests to `https://eu.openrouter.ai/api/v1`, guaranteeing that prompts and completions are processed exclusively inside the European Union.
   - **US:** Switches all requests to `https://us.openrouter.ai/api/v1`, keeping all processing inside the United States.

<div class="blog-demo">
  <ZeroProxyDiagram />
</div>

## Switching models mid-workflow without losing your setup

Because your **Custom Instructions**, **Skills** (`SKILL.md`), and **MCP servers** live locally in OpenDocBot rather than inside a single model vendor's cloud, you can switch between DeepSeek, OpenRouter, Claude, OpenAI, and local Ollama in seconds while keeping the exact same document tools and review workflows.

[**Install OpenDocBot from the Microsoft Marketplace**](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview) · [Read the OpenRouter](/docs/providers/openrouter) and [DeepSeek](/docs/providers/deepseek) setup guides
