---
title: "Gemini in PowerPoint: Use Gemini with Your Own API Key"
description: "How to use Google Gemini in Microsoft PowerPoint with OpenDocBot and your own Google AI Studio API key, including setup and slide review."
pageClass: blog-post
date: "2026-12-17"
sidebar: false
outline: false
prev: false
next: false
---

# Gemini in PowerPoint: Use Gemini with Your Own API Key

By OpenDocBot · December 17, 2026

[Back to all posts](/blog/)

Google Gemini models can work inside Microsoft PowerPoint through OpenDocBot. You connect a Google AI Studio API key in Settings and use the agent on the presentation that is already open. Requests go from the PowerPoint task pane directly to Google.

This is a practical option if you want to use Gemini for slide drafting or restructuring without changing presentation tools or buying a separate per-seat add-in.

## What Gemini can do in PowerPoint

OpenDocBot gives the model access to the open presentation. It can:

- Draft slides from a prompt or an outline.
- Restructure a deck, reorder slides and update text.
- Edit text formatting, shapes, fills and borders.
- Insert text boxes, cards, lines, tables and other native elements.
- Run a layout check for overlapping shapes, out-of-bounds elements and contrast issues.
- Adjust slide layout while keeping existing content.

For example, these prompts work on the open deck:

```text
Turn this outline into a 5-slide executive readout. Keep the titles short and use one main point per slide.
```

```text
Restructure the deck so the decision and the numbers appear first, then the risks and next steps.
```

```text
Check every slide for overlapping text, shapes that extend past the canvas and low contrast text. List the affected slides and fix the layout.
```

## Connect Gemini to PowerPoint

1. Install OpenDocBot from **Home > Add-ins** in Word, Excel or PowerPoint, or open the [Microsoft Marketplace listing](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview).
2. Create an API key at [aistudio.google.com](https://aistudio.google.com/apikey).
3. Open **Settings**, select the **Google Gemini** preset, paste the key and choose a Gemini model.
4. Click **Test Connection**, then **Apply**.

<div class="blog-demo">
  <LiteYouTube id="FZs6R7xsvA8" title="OpenDocBot Connecting Google Gemini" />
</div>

Prompt caching can be adjusted in **Settings > Advanced**. See the [Gemini setup guide](/docs/providers/gemini) and the [quickstart](/docs/quickstart).

## Review changes in PowerPoint

PowerPoint uses the same approval flow as Word and Excel. With **Human in the Loop** enabled, every proposed slide change pauses and shows an approval card. You can inspect the edit, then approve or reject it.

Suggestion Mode is available in Word and Excel. It is not available in PowerPoint, so the approval gate is the main review control for presentation edits.

## How it fits with Microsoft 365 Copilot

Copilot runs inside Microsoft 365 under your Microsoft plan and uses Microsoft-selected models. OpenDocBot is a separate add-in that connects PowerPoint to the provider whose API key you supply. With Gemini selected, the prompt and relevant slide content go to Google through your AI Studio account.

OpenDocBot does not include telemetry and does not require an OpenDocBot account. It is free for individuals and teams of up to 30 users, and it can be self-hosted with SSO and managed configuration. Google's terms cover API usage and data handling for your key. See the [license page](/docs/license) and the [features page](/docs/features).

For Excel and Word, read [Gemini Excel add-in](/blog/gemini-excel-add-in) and [Gemini in Word](/blog/gemini-in-word). For report-to-deck workflows, see [Turning a Word report into a PowerPoint deck](/blog/turn-word-reports-into-powerpoint-decks) and [Auditing PowerPoint layouts](/blog/fix-powerpoint-layout-overlap-and-contrast-automatically). For pricing, see [Free AI add-in for PowerPoint](/blog/free-ai-add-in-for-powerpoint).

## FAQ

### Does Gemini work in PowerPoint?

Yes. OpenDocBot connects to Gemini with your Google AI Studio API key and works in PowerPoint, Word and Excel.

### Can I use Gemini in PowerPoint for free?

OpenDocBot is free for individuals and teams of up to 30 users. Google AI Studio usage is billed by Google according to your account and model.

### Does Suggestion Mode work in PowerPoint?

No. Suggestion Mode is available in Word and Excel. In PowerPoint, use Human in the Loop to approve or reject each proposed change.

[**Install OpenDocBot from the Microsoft Marketplace**](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview) · [Read the Gemini setup guide](/docs/providers/gemini)
