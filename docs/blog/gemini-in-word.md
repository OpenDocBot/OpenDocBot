---
title: "Gemini in Word: Use Your Own Google API Key"
description: "How to use Google Gemini in Microsoft Word with OpenDocBot and your own Google AI Studio API key, including setup and review controls."
pageClass: blog-post
date: "2026-12-21"
sidebar: false
outline: false
prev: false
next: false
---

# Gemini in Word: Use Your Own Google API Key

By OpenDocBot · December 21, 2026

[Back to all posts](/blog/)

Google Gemini models can work inside Microsoft Word through OpenDocBot. You add a Google AI Studio API key in Settings and work on the document that is already open. Requests go from the Word task pane directly to Google.

This fits teams that want Gemini for drafting or editing without moving documents into another word processor or adding a separate per-seat add-in.

## What Gemini can do in Word

OpenDocBot gives Gemini access to the active document. It can:

- Draft new sections from a prompt, an outline or an attached file.
- Rewrite selected text and change tone or length.
- Edit paragraphs and lists in place while keeping the document styles.
- Summarize a document, compare sections or check consistency.
- Insert review comments in Suggestion Mode.
- Work with headings, tables, page breaks and formatting through Word actions.
- Read attached `.docx`, `.pdf` or text files alongside the open document.

For example, these prompts work on the active document:

```text
Rewrite the selected section in plain English for a non-technical board. Keep the heading levels and defined terms unchanged.
```

```text
Compare the termination clause in the attached PDF with Section 9 of this document. Add a short comparison table at the end.
```

```text
Review the document for repeated phrases, inconsistent product names and contradictory dates. List the findings with paragraph references before making edits.
```

## Connect Gemini to Word

1. Install OpenDocBot from **Home > Add-ins** in Word, Excel or PowerPoint, or open the [Microsoft Marketplace listing](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview).
2. Create an API key at [aistudio.google.com](https://aistudio.google.com/apikey).
3. Open **Settings**, select the **Google Gemini** preset, paste the key and choose a Gemini model.
4. Click **Test Connection**, then **Apply**.

<div class="blog-demo">
  <LiteYouTube id="FZs6R7xsvA8" title="OpenDocBot Connecting Google Gemini" />
</div>

Gemini models are loaded from the provider model list. Prompt caching can be adjusted in **Settings > Advanced** if you want to change the context cache rebuild size. See the [Gemini setup guide](/docs/providers/gemini) and the [quickstart](/docs/quickstart).

## Review changes in Word

OpenDocBot has two review controls for Word:

- **Suggestion Mode:** the agent becomes read-only and attaches native Word comments to exact passages. You decide what to accept and apply.
- **Human in the Loop:** every proposed edit pauses and shows an approval card. You can approve or reject the change before it touches the document.

Word also supports Track Changes for edits that need to appear in the normal review workflow. For a detailed comparison, read [Reviewing AI edits in Microsoft Word](/blog/track-changes-and-ai-review-in-word).

## Gemini, Copilot and your data

Microsoft 365 Copilot runs inside Microsoft 365 under your Microsoft plan and uses Microsoft-selected models. OpenDocBot is a separate add-in that connects Word to the AI provider whose API key you supply. With the Gemini preset, your prompt and the relevant document content go to Google. OpenDocBot does not run a proxy backend for hosted use.

OpenDocBot does not include telemetry and does not require an OpenDocBot account. It is free for individuals and teams of up to 30 users, and it can be self-hosted with SSO and managed configuration. Google's terms cover API usage and data handling for your key. See the [license page](/docs/license) and the [features page](/docs/features).

For spreadsheets and slides, read [Gemini Excel add-in](/blog/gemini-excel-add-in) and [Gemini in PowerPoint](/blog/gemini-in-powerpoint). For Word-specific comparisons, see [Claude for Word vs OpenDocBot](/blog/claude-for-word-vs-opendocbot) and [ChatGPT for Word vs OpenDocBot](/blog/chatgpt-for-word-vs-opendocbot).

## FAQ

### Does Gemini work in Word?

Yes. OpenDocBot connects to Google Gemini with your Google AI Studio API key and works in Word, Excel and PowerPoint.

### Is there an official Gemini add-in for Microsoft Word?

OpenDocBot is an independent add-in and is not affiliated with Google. It lets you use Gemini models in Word with your own API key. Check Google's current product availability for any first-party Word integration.

### Can I use Gemini in Word without a Microsoft 365 Copilot license?

Yes. OpenDocBot is separate from Microsoft 365 Copilot. You need the OpenDocBot add-in and a Google AI Studio API key, and Google bills API usage on your account.

### Does Suggestion Mode work in Word?

Yes. Suggestion Mode is available in Word and Excel. It is not available in PowerPoint.

[**Install OpenDocBot from the Microsoft Marketplace**](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview) · [Read the Gemini setup guide](/docs/providers/gemini)
