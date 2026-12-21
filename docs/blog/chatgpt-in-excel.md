---
title: "ChatGPT in Excel: Use Your Own OpenAI API Key with OpenDocBot"
description: "How to use OpenAI models in Microsoft Excel with OpenDocBot and a Platform API key, and how that differs from a ChatGPT subscription."
pageClass: blog-post
date: "2026-12-17"
sidebar: false
outline: false
prev: false
next: false
---

# ChatGPT in Excel: Use Your Own OpenAI API Key with OpenDocBot

By OpenDocBot · December 17, 2026

[Back to all posts](/blog/)

OpenAI's ChatGPT add-in works in Microsoft Excel, and it is a reasonable option if you already pay for a ChatGPT plan. OpenDocBot offers another route: it connects Excel to OpenAI through your own API key from `platform.openai.com`, with no ChatGPT subscription required.

The two products are separate. OpenDocBot is independent and is not affiliated with OpenAI. It also does not replace the official ChatGPT add-in. Here is how the API workflow works in Excel and what to expect.

## ChatGPT plan or OpenAI API key

A ChatGPT subscription and an OpenAI API key are different accounts with different billing:

- **ChatGPT plans** cover the ChatGPT apps and web experience. The official add-in uses your ChatGPT account and plan.
- **OpenAI Platform** is a separate account at [platform.openai.com](https://platform.openai.com/api-keys). API usage is billed per token to that account.
- **OpenDocBot** uses the API key you paste into Settings. It does not sign in with a ChatGPT account.

If your organization uses an OpenAI API account with its own data terms, OpenDocBot sends requests through that account. Check your organization's OpenAI settings and terms before using confidential files.

## What OpenAI models can do in Excel

OpenDocBot lets the model work on the open workbook. Common tasks include:

- Write or explain formulas such as `SUMIFS`, `XLOOKUP` and variance calculations.
- Clean CSV and ERP exports, fix dates and convert numbers stored as text.
- Format tables, headers, column widths and summaries.
- Read selected ranges and summarize or compare sheets.
- Audit formulas and add review comments without editing cells.

With **Human in the Loop** enabled, every proposed write or format change pauses for approval. With **Suggestion Mode**, the agent becomes read-only and leaves native Excel comments on specific cells. Suggestion Mode is available in Word and Excel, not PowerPoint.

## Connect OpenAI to Excel

1. Install OpenDocBot from **Home > Add-ins** in Word, Excel or PowerPoint, or open the [Microsoft Marketplace listing](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview).
2. Create an API key at [platform.openai.com](https://platform.openai.com/api-keys).
3. Open **Settings**, select the **OpenAI** preset, paste the key and choose a model.
4. Click **Test Connection**, then **Apply**.

<div class="blog-demo">
  <LiteYouTube id="EDmvTnUjdJk" title="OpenDocBot Connecting OpenAI" />
</div>

In **Settings > Advanced**, response storage defaults to **Do not store** for the OpenAI preset. You can change it if your account requires a different setting. See the [OpenAI setup guide](/docs/providers/openai) and the [quickstart](/docs/quickstart).

## How it compares with the official ChatGPT add-in

| Item | ChatGPT add-in | OpenDocBot with OpenAI API key |
|---|---|---|
| **Sign-in** | ChatGPT account and plan | OpenAI Platform API key |
| **Billing** | ChatGPT plan | OpenAI API usage per token |
| **Models** | OpenAI models selected by ChatGPT | OpenAI models, plus other providers in Settings |
| **Approval controls** | Depends on the official add-in | Human in the Loop approval cards and Suggestion Mode in Excel |
| **Data path** | Through the ChatGPT service | Direct from the Excel task pane to OpenAI |
| **Source** | Closed source | Source-available on GitHub under a fair-code license |

OpenDocBot is free for individuals and teams of up to 30 users. You pay OpenAI for API tokens, and there is no per-seat fee from OpenDocBot. It can also be self-hosted with SSO and managed configuration. See the [license page](/docs/license) and [self-hosting guide](/docs/selfhosting).

For Word, read [ChatGPT for Word vs OpenDocBot](/blog/chatgpt-for-word-vs-opendocbot). For slides, see [ChatGPT in PowerPoint](/blog/chatgpt-in-powerpoint). For another provider in Excel, read [Gemini Excel add-in](/blog/gemini-excel-add-in).

## FAQ

### Do I need a ChatGPT subscription to use OpenDocBot?

No. OpenDocBot uses an OpenAI API key from `platform.openai.com`. You can use it without a ChatGPT Plus or Pro subscription and pay OpenAI for API usage.

### Is OpenDocBot the official ChatGPT add-in for Excel?

No. OpenDocBot is an independent add-in and is not affiliated with OpenAI. OpenAI has its own ChatGPT add-in for Microsoft Office; availability depends on your plan and administrator.

### Can I use my own OpenAI API key in Excel?

Yes. Select the OpenAI preset in OpenDocBot Settings, paste your API key, test the connection and apply it. The key stays in the browser's local storage.

[**Install OpenDocBot from the Microsoft Marketplace**](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview) · [Read the OpenAI setup guide](/docs/providers/openai)
