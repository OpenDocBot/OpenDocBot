---
title: "Gemini Excel Add-in: Use Gemini in Excel with Your Own API Key"
description: "How to use Google Gemini in Microsoft Excel with OpenDocBot and a Google AI Studio API key, including setup, formulas and review options."
pageClass: blog-post
date: "2026-12-17"
sidebar: false
outline: false
prev: false
next: false
---

# Gemini Excel Add-in: Use Gemini in Excel with Your Own API Key

By OpenDocBot · December 17, 2026

[Back to all posts](/blog/)

Google Gemini models can work inside Microsoft Excel through OpenDocBot. You use a Google AI Studio API key, select the Google Gemini preset in Settings, and work on the spreadsheet that is already open. Requests travel from the Office task pane directly to Google.

This is useful if you want to try Gemini in Excel without moving your team to a different spreadsheet tool or adding another per-seat license.

## What Gemini can do in Excel

OpenDocBot lets Gemini work with the open workbook. Common tasks include:

- Write and explain formulas such as `SUMIFS`, `XLOOKUP` and variance calculations.
- Clean exports, normalize dates and convert text-formatted numbers.
- Format tables, headers, number formats and column widths.
- Summarize selected ranges or compare two sheets.
- Audit formulas and leave comments on cells that need review.

The agent works in steps and can pause before changing the sheet. That matters in financial models and shared workbooks where a wrong write is expensive.

## Connect Gemini to Excel

1. Install OpenDocBot from **Home > Add-ins** in Word, Excel or PowerPoint, or open the [Microsoft Marketplace listing](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview).
2. Create an API key at [aistudio.google.com](https://aistudio.google.com/apikey).
3. Open **Settings**, choose the **Google Gemini** preset, paste the key and pick a Gemini model.
4. Click **Test Connection**, then **Apply**.

<div class="blog-demo">
  <LiteYouTube id="FZs6R7xsvA8" title="OpenDocBot Connecting Google Gemini" />
</div>

Gemini models are loaded from the provider model list. Prompt caching can be adjusted in **Settings > Advanced** if you want to change the context cache rebuild size. See the [Gemini setup guide](/docs/providers/gemini) and the [quickstart](/docs/quickstart) for details.

## Review controls in Excel

OpenDocBot has two review modes for spreadsheet work:

- **Human in the Loop:** any proposed cell, formula or formatting change pauses and shows an approval card. You can approve or reject the change before it touches the sheet.
- **Suggestion Mode:** the agent cannot edit the workbook. It reads values and formulas and places native Excel comments on specific cells.

Suggestion Mode is available in Word and Excel. It is not available in PowerPoint.

## Gemini, Copilot and your data

Microsoft 365 Copilot runs inside Microsoft 365 under your Microsoft plan and uses Microsoft-selected models. OpenDocBot is a separate add-in that connects Excel to the AI provider whose API key you supply. With the Gemini preset, your prompt and the relevant sheet content go to Google. OpenDocBot has no backend server in the middle.

OpenDocBot does not include telemetry and does not require an OpenDocBot account. It is source-available under a fair-code license, free for individuals and teams of up to 30 users, and can be self-hosted with SSO and managed configuration. Google's own terms cover API usage and data handling for your key. See the [license page](/docs/license) and the [features page](/docs/features).

For Word and PowerPoint workflows, see [Gemini in Word](/blog/gemini-in-word) and [Gemini in PowerPoint](/blog/gemini-in-powerpoint). For comparisons with other providers, read [Claude for Office vs OpenDocBot](/blog/claude-for-office-vs-opendocbot) and [ChatGPT in Excel](/blog/chatgpt-in-excel). For pricing, see [Free AI add-in for Excel](/blog/free-ai-add-in-for-excel).

## FAQ

### Does Gemini work in Excel?

Yes. OpenDocBot connects to Google Gemini with your Google AI Studio API key and works in Excel, Word and PowerPoint.

### Is Gemini included with Microsoft 365?

No. Gemini is a Google model, and OpenDocBot connects to it with your own Google AI Studio API key. Microsoft 365 Copilot is a separate product with its own licensing.

### Can I switch from Gemini to another provider later?

Yes. Open Settings, choose another preset such as OpenAI, Anthropic Claude, DeepSeek or Ollama, and click **Test Connection**. Your Skills and settings stay in OpenDocBot.

[**Install OpenDocBot from the Microsoft Marketplace**](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview) · [Read the Gemini setup guide](/docs/providers/gemini)
