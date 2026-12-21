---
title: "Ollama in Excel: Run Local Models"
description: "How to connect OpenDocBot to Ollama in Microsoft Excel, configure the endpoint and use local models with approval controls."
pageClass: blog-post
date: "2026-12-21"
sidebar: false
outline: false
prev: false
next: false
---

# Ollama in Excel: Run Local Models

By OpenDocBot · December 21, 2026

[Back to all posts](/blog/)

Ollama lets you run language models on your own machine or on a server you control. OpenDocBot can connect Excel to that server, so prompts and workbook content go to your Ollama endpoint instead of a cloud AI provider.

This setup fits teams that need a local model for confidential spreadsheets, offline work or testing, without giving up the ability to edit cells and formulas inside Excel.

## What Ollama can do in Excel

OpenDocBot gives the local model access to the open workbook. It can:

- Write and explain formulas such as `SUMIFS`, `XLOOKUP` and variance calculations.
- Clean exports, normalize dates and fix numbers stored as text.
- Format tables, headers, number formats and column widths.
- Summarize ranges or compare sheets.
- Audit formulas and leave comments on cells that need review.
- Create charts or run more advanced workbook actions through Excel.

The local model needs a tool-capable model and enough hardware for the task. Small models can handle routine cleanup and formula work, but complex multi-sheet tasks may need a larger model or a more capable provider.

## Connect Ollama to Excel

1. Install Ollama on the machine or server that will run the model.
2. Start Ollama and pull a model, for example `ollama pull llama3.1`.
3. Install OpenDocBot from **Home > Add-ins** in Word, Excel or PowerPoint, or open the [Microsoft Marketplace listing](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview).
4. Open **Settings**, select the **Ollama** preset and check the **Endpoint URL**. The default is `http://localhost:11434/v1`.
5. Leave the API key empty and type the model name exactly as it appears in Ollama.
6. Click **Test Connection**, then **Apply**.

<div class="blog-demo">
  <LiteYouTube id="hkTQNekzxUE" title="How to connect OpenDocBot to an AI provider" />
</div>

The video shows the general connection flow in Settings. For Ollama, choose the **Ollama** preset and enter the model name instead of a cloud provider key. See the [Ollama setup guide](/docs/providers/ollama) and the [quickstart](/docs/quickstart).

## Allow the add-in origin

Ollama accepts browser requests only from origins listed in `OLLAMA_ORIGINS`. The default value is `localhost,127.0.0.1,0.0.0.0`.

The add-in runs in the browser, so requests come from the origin that serves the task pane. For the hosted add-in, that origin is `https://opendocbot.com`:

```bash
export OLLAMA_ORIGINS="https://opendocbot.com"
ollama serve
```

For a self-hosted instance, use your own origin:

```bash
export OLLAMA_ORIGINS="https://office.example.com"
ollama serve
```

Separate several origins with commas. Restart Ollama after changing the variable. If Ollama is on another machine, use that server's address in **Endpoint URL**, for example `http://ollama.internal:11434/v1`, and configure `OLLAMA_ORIGINS` on the server too.

## Troubleshooting

**The test fails or the model is missing.** OpenDocBot does not query Ollama for its model list, so type the exact model name, including its tag.

**The request is rejected.** Some Ollama versions do not implement the Responses API. In **Settings > Advanced**, enable **Use old /chat/completions endpoint**, then test again.

**The connection works in one place and fails in Office.** Confirm that the add-in origin is in `OLLAMA_ORIGINS` and that the Ollama server is reachable from the user's machine.

## Review controls and limits

Excel supports both **Human in the Loop** approval cards and **Suggestion Mode**. With Suggestion Mode on, the agent cannot edit the workbook and can only attach native Excel comments to cells.

Ollama runs on hardware you manage. OpenDocBot does not include telemetry and does not require an OpenDocBot account. The local server's access controls, logs and network exposure are your responsibility. If you use a shared Ollama server, other people with access to that server may see its logs or models.

For a deeper look at local and offline setups, read [OpenDocBot + Ollama](/blog/provider-ollama) and [Running a completely offline AI agent in Office](/blog/air-gapped-and-offline-ai-in-office). For spreadsheet workflows, see [Cleaning messy Excel exports](/blog/clean-and-audit-messy-excel-sheets-with-ai).

## FAQ

### Can I use Ollama in Excel?

Yes. OpenDocBot connects to Ollama through the Ollama preset and works in Excel, Word and PowerPoint.

### Do I need an API key for Ollama?

No. The Ollama preset does not require an API key. Leave the key field empty and enter the model name manually.

### Does Ollama work with the hosted OpenDocBot add-in?

The hosted add-in can reach an Ollama endpoint if the endpoint is available to the browser and the add-in origin is allowed in `OLLAMA_ORIGINS`. Self-hosting OpenDocBot gives you control over the origin and deployment configuration.

[**Install OpenDocBot from the Microsoft Marketplace**](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview) · [Read the Ollama setup guide](/docs/providers/ollama)
