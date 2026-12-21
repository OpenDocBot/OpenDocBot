---
title: "DeepSeek Excel Add-in: Use DeepSeek in Excel with Your Own API Key"
description: "How to use DeepSeek inside Microsoft Excel with OpenDocBot and your own DeepSeek API key, including setup, formulas, cleanup and review controls."
pageClass: blog-post
date: "2026-12-17"
sidebar: false
outline: false
prev: false
next: false
---

# DeepSeek Excel Add-in: Use DeepSeek in Excel with Your Own API Key

By OpenDocBot · December 17, 2026

[Back to all posts](/blog/)

DeepSeek models can run inside Microsoft Excel through OpenDocBot. You connect a DeepSeek API key in Settings, then ask the agent to work on the workbook that is already open. Requests go from the Excel task pane directly to the DeepSeek endpoint. OpenDocBot has no backend server between Excel and DeepSeek.

## What DeepSeek can do in Excel

OpenDocBot gives the model access to the open workbook, so it can:

- Read cell values, formulas and ranges.
- Write native Excel formulas such as `SUMIFS`, `XLOOKUP` and variance calculations.
- Clean CSV and ERP exports, standardize dates and fix numbers stored as text.
- Format headers, number formats, column widths and summary tables.
- Create charts and adjust existing sheets.

For example, these prompts work on the active sheet:

```text
Clean the selected export. Trim whitespace, convert dates to YYYY-MM-DD, turn numbers stored as text into numbers, and remove blank rows.
```

```text
Add a summary table with SUMIFS by region using the columns in this sheet.
```

```text
Audit the formulas in this workbook for hardcoded values and broken ranges. Leave a cell comment on each problem.
```

## Connect DeepSeek to Excel

1. Install OpenDocBot from **Home > Add-ins** in Word, Excel or PowerPoint, or use the [Microsoft Marketplace listing](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview).
2. Create an API key at [platform.deepseek.com](https://platform.deepseek.com/api_keys).
3. Open OpenDocBot **Settings**, select the **DeepSeek** preset, paste the key and choose a model.
4. Click **Test Connection**, then **Apply**.

<div class="blog-demo">
  <LiteYouTube id="oSsI0OGp7-w" title="OpenDocBot Connecting DeepSeek" />
</div>

DeepSeek handles prompt caching automatically, so no extra cache setting is needed. The full provider notes are in the [DeepSeek setup guide](/docs/providers/deepseek) and the [quickstart](/docs/quickstart) covers the first-run flow.

## Review changes before they run

OpenDocBot includes two controls that matter in spreadsheets:

- **Human in the Loop:** every proposed write, format or formula change pauses and shows an approval card. You can inspect the change, then approve or reject it.
- **Suggestion Mode:** the agent becomes read-only and places native Excel comments on cells instead of changing values or formulas. Use this for audits and reviews.

Both controls are available in Excel. Suggestion Mode is also available in Word, not in PowerPoint.

## Privacy and cost

OpenDocBot runs client-side in the Office task pane. It does not include telemetry and does not require an OpenDocBot account. When you send a prompt, the relevant workbook content goes directly to DeepSeek. DeepSeek's own terms and retention settings apply to that request.

OpenDocBot is free for individuals and teams of up to 30 users. DeepSeek bills API usage on your own account, and OpenDocBot charges no per-seat fee. Self-hosting is available for teams that need their own domain, SSO and managed configuration. See the [license page](/docs/license) and [self-hosting guide](/docs/selfhosting).

For the wider setup with DeepSeek and OpenRouter, see [Using DeepSeek and OpenRouter in Word, Excel and PowerPoint](/blog/use-deepseek-and-openrouter-in-microsoft-office). For Word and slides, read [DeepSeek in Word](/blog/deepseek-in-word) and [DeepSeek in PowerPoint](/blog/deepseek-in-powerpoint). For spreadsheet workflows, read [Cleaning messy Excel exports and auditing formulas](/blog/clean-and-audit-messy-excel-sheets-with-ai) and [AI formula generator for Excel](/blog/ai-formula-generator-for-excel).

## FAQ

### Does DeepSeek work in Excel?

Yes. OpenDocBot has a DeepSeek preset that connects to the DeepSeek API from inside Excel, Word and PowerPoint.

### Do I need an OpenDocBot account to use DeepSeek?

No. You need a DeepSeek API key, which you paste into OpenDocBot Settings. The key and settings stay in the browser's local storage.

### Is there a per-seat fee to use DeepSeek with OpenDocBot?

No per-seat fee applies for individuals and teams of up to 30 users. You pay DeepSeek for API usage according to your DeepSeek account.

[**Install OpenDocBot from the Microsoft Marketplace**](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview) · [Read the DeepSeek setup guide](/docs/providers/deepseek)
