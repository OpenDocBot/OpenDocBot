---
title: "DeepSeek in PowerPoint: Generate Slides with Your Key"
description: "How to use DeepSeek models in Microsoft PowerPoint with OpenDocBot and your own DeepSeek API key, including setup and slide review."
pageClass: blog-post
date: "2026-12-21"
sidebar: false
outline: false
prev: false
next: false
---

# DeepSeek in PowerPoint: Generate Slides with Your Key

By OpenDocBot · December 21, 2026

[Back to all posts](/blog/)

DeepSeek models can build and edit slides inside Microsoft PowerPoint through OpenDocBot. You connect a DeepSeek API key in Settings and work on the presentation that is already open. Requests go from the PowerPoint task pane directly to DeepSeek.

This is useful when you want to draft a deck from an outline, clean up an existing presentation or rebuild slides without uploading the file to a separate presentation generator.

## What DeepSeek can do in PowerPoint

OpenDocBot gives the model access to the open deck. It can:

- Draft slides from a prompt, an outline or an attached document.
- Restructure a presentation, reorder slides and split dense slides.
- Edit text formatting, shapes, fills and borders.
- Insert text boxes, callout cards, lines and tables as native PowerPoint elements.
- Apply a consistent layout across slides.
- Check slides for overlapping shapes, out-of-bounds elements and low contrast text.
- Read attached `.docx`, `.xlsx`, `.pdf` or text files while building the deck.

For example:

```text
Turn the attached brief into a 6-slide decision deck. Start with the recommendation, then the three options, the cost comparison and the next steps. Use short titles and one message per slide.
```

```text
Restructure this deck so the summary comes first. Merge slides 4 and 5, move the risks slide before the timeline and keep the existing color scheme.
```

```text
Check every slide for text that overlaps another shape, elements outside the slide and low contrast text. Fix the layout and list what changed.
```

## Connect DeepSeek to PowerPoint

1. Install OpenDocBot from **Home > Add-ins** in Word, Excel or PowerPoint, or open the [Microsoft Marketplace listing](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview).
2. Create an API key at [platform.deepseek.com](https://platform.deepseek.com/api_keys).
3. Open OpenDocBot **Settings**, select the **DeepSeek** preset, paste the key and choose a model.
4. Click **Test Connection**, then **Apply**.

<div class="blog-demo">
  <LiteYouTube id="oSsI0OGp7-w" title="OpenDocBot Connecting DeepSeek" />
</div>

DeepSeek handles prompt caching automatically, so no extra cache setting is needed. The full provider notes are in the [DeepSeek setup guide](/docs/providers/deepseek) and the [quickstart](/docs/quickstart) covers the first-run flow.

## Review changes in PowerPoint

With **Human in the Loop** enabled, every proposed slide change pauses and shows an approval card. You can inspect the edit, then approve or reject it before it touches the presentation.

Suggestion Mode is available in Word and Excel. It is not available in PowerPoint, so the approval gate is the main review control for slide edits. For large rebuilds, save a copy of the deck first and work on the copy.

## Privacy and cost

OpenDocBot runs client-side in the Office task pane. It does not include telemetry and does not require an OpenDocBot account. When you send a prompt, the relevant slide content goes directly to DeepSeek. DeepSeek's terms and retention settings apply to that request.

OpenDocBot is free for individuals and teams of up to 30 users. You pay DeepSeek for API usage on your own account, and OpenDocBot charges no per-seat fee. Self-hosting is available for teams that need their own domain, SSO and managed configuration. See the [license page](/docs/license) and the [self-hosting guide](/docs/selfhosting).

For the wider setup with DeepSeek and OpenRouter, see [Using DeepSeek and OpenRouter in Word, Excel and PowerPoint](/blog/use-deepseek-and-openrouter-in-microsoft-office). For spreadsheets and documents, read [DeepSeek Excel add-in](/blog/deepseek-excel-add-in) and [DeepSeek in Word](/blog/deepseek-in-word). For deck workflows, see [Turning a Word report into a PowerPoint deck](/blog/turn-word-reports-into-powerpoint-decks) and [Auditing PowerPoint layouts](/blog/fix-powerpoint-layout-overlap-and-contrast-automatically).

## FAQ

### Does DeepSeek work in PowerPoint?

Yes. OpenDocBot has a DeepSeek preset that works in PowerPoint, Excel and Word.

### Can I use DeepSeek to generate a PowerPoint presentation for free?

OpenDocBot is free for individuals and teams of up to 30 users. DeepSeek bills API usage on your account. DeepSeek's pricing and any free allowance can change, so check your DeepSeek account for current terms.

### Does Suggestion Mode work in PowerPoint?

No. Suggestion Mode is available in Word and Excel. In PowerPoint, use Human in the Loop to approve or reject each proposed change.

[**Install OpenDocBot from the Microsoft Marketplace**](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview) · [Read the DeepSeek setup guide](/docs/providers/deepseek)
