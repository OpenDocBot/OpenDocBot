---
title: "ChatGPT in PowerPoint: Use Your Own OpenAI API Key with OpenDocBot"
description: "How to use OpenAI models in Microsoft PowerPoint with OpenDocBot and a Platform API key, and how that differs from a ChatGPT subscription."
pageClass: blog-post
date: "2026-12-17"
sidebar: false
outline: false
prev: false
next: false
---

# ChatGPT in PowerPoint: Use Your Own OpenAI API Key with OpenDocBot

By OpenDocBot · December 17, 2026

[Back to all posts](/blog/)

OpenAI's ChatGPT add-in includes Microsoft PowerPoint. It is a reasonable choice if you already pay for a ChatGPT plan and want to use OpenAI models in your slides. OpenDocBot offers another route: it connects PowerPoint to OpenAI through your own API key from `platform.openai.com`, without a ChatGPT subscription.

OpenDocBot is independent and is not affiliated with OpenAI. It does not replace the official ChatGPT add-in. Here is how the API workflow works for presentations.

## ChatGPT plan or OpenAI API key

A ChatGPT subscription and an OpenAI API key are separate accounts with separate billing:

- **ChatGPT plans** cover the ChatGPT apps and web experience. The official add-in uses your ChatGPT account and plan.
- **OpenAI Platform** is a separate account at [platform.openai.com](https://platform.openai.com/api-keys). API usage is billed per token to that account.
- **OpenDocBot** uses the API key you paste into Settings. It does not sign in with a ChatGPT account.

If your organization has an OpenAI API account with its own data terms, OpenDocBot sends requests through that account. Check your organization's settings before using confidential decks.

## What OpenAI models can do in PowerPoint

OpenDocBot lets the model work with the open presentation. It can:

- Draft slides from a prompt or an outline.
- Restructure a deck and reorder slides.
- Edit text, shapes, fills and borders.
- Insert text boxes, cards, lines and tables.
- Run a layout check for overlapping shapes, out-of-bounds elements and contrast issues.
- Keep formatting consistent across slides.

With **Human in the Loop** enabled, every proposed slide change pauses and shows an approval card. You can inspect the edit and approve or reject it before it touches the deck.

Suggestion Mode is available in Word and Excel. It is not available in PowerPoint, so the approval gate is the main review control for slide edits.

## Connect OpenAI to PowerPoint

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
| **Approval controls** | Depends on the official add-in | Human in the Loop approval cards for slide changes |
| **Data path** | Through the ChatGPT service | Direct from the PowerPoint task pane to OpenAI |
| **Source** | Closed source | Source-available on GitHub under a fair-code license |

OpenDocBot is free for individuals and teams of up to 30 users. You pay OpenAI for API tokens, and there is no per-seat fee from OpenDocBot. It can also be self-hosted with SSO and managed configuration. See the [license page](/docs/license) and [self-hosting guide](/docs/selfhosting).

For Word, read [ChatGPT for Word vs OpenDocBot](/blog/chatgpt-for-word-vs-opendocbot). For spreadsheets, read [ChatGPT in Excel](/blog/chatgpt-in-excel). For report-to-deck workflows, see [Turning a Word report into a PowerPoint deck](/blog/turn-word-reports-into-powerpoint-decks).

## FAQ

### Do I need a ChatGPT subscription to use OpenDocBot?

No. OpenDocBot uses an OpenAI API key from `platform.openai.com`. You can use it without a ChatGPT Plus or Pro subscription and pay OpenAI for API usage.

### Is OpenDocBot the official ChatGPT add-in for PowerPoint?

No. OpenDocBot is an independent add-in and is not affiliated with OpenAI. OpenAI has its own ChatGPT add-in for Microsoft Office; availability depends on your plan and administrator.

### Can I use my own OpenAI API key in PowerPoint?

Yes. Select the OpenAI preset in OpenDocBot Settings, paste your API key, test the connection and apply it. The key stays in the browser's local storage.

[**Install OpenDocBot from the Microsoft Marketplace**](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview) · [Read the OpenAI setup guide](/docs/providers/openai)
