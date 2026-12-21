---
title: "DeepSeek in Word: Draft and Edit with Your Own API Key"
description: "How to use DeepSeek models in Microsoft Word with OpenDocBot and your own DeepSeek API key, including setup, editing and review controls."
pageClass: blog-post
date: "2026-12-21"
sidebar: false
outline: false
prev: false
next: false
---

# DeepSeek in Word: Draft and Edit with Your Own API Key

By OpenDocBot · December 21, 2026

[Back to all posts](/blog/)

DeepSeek models can draft, edit and review documents inside Microsoft Word through OpenDocBot. You add a DeepSeek API key in Settings and work on the document that is already open. Requests go from the Word task pane directly to DeepSeek.

This is a practical option for teams that want a low-cost model for routine drafting, rewriting and document review without routing the file through another SaaS editor.

## What DeepSeek can do in Word

OpenDocBot gives the model access to the active document. It can:

- Draft or expand sections from a prompt or an outline.
- Rewrite selected text for clarity, tone or length.
- Edit paragraphs and lists in place while preserving Word styles.
- Summarize a document or compare it with an attached file.
- Add native Word review comments in Suggestion Mode.
- Work with headings, tables, page breaks and formatting through Word actions.
- Read attached `.docx`, `.pdf` or text files alongside the open document.

For example:

```text
Rewrite the selected section for a client-facing proposal. Keep the existing heading styles, defined terms and numbering.
```

```text
Compare Section 5 of the attached agreement with Section 5 of this draft. List missing or changed obligations in a table.
```

```text
Make the document shorter and more direct. Remove repeated statements and flag any sentence that makes a claim without a source.
```

## Connect DeepSeek to Word

1. Install OpenDocBot from **Home > Add-ins** in Word, Excel or PowerPoint, or open the [Microsoft Marketplace listing](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview).
2. Create an API key at [platform.deepseek.com](https://platform.deepseek.com/api_keys).
3. Open OpenDocBot **Settings**, select the **DeepSeek** preset, paste the key and choose a model.
4. Click **Test Connection**, then **Apply**.

<div class="blog-demo">
  <LiteYouTube id="oSsI0OGp7-w" title="OpenDocBot Connecting DeepSeek" />
</div>

DeepSeek handles prompt caching automatically, so no extra cache setting is needed. The full provider notes are in the [DeepSeek setup guide](/docs/providers/deepseek) and the [quickstart](/docs/quickstart) covers the first-run flow.

## Review changes before they land

OpenDocBot gives Word two review controls:

- **Suggestion Mode:** the agent becomes read-only and places native Word comments on exact passages. You decide what to change.
- **Human in the Loop:** every proposed edit pauses and shows an approval card. You can approve or reject the change before it touches the document.

Word also supports Track Changes for edits that need to appear in the normal review workflow. See [Reviewing AI edits in Microsoft Word](/blog/track-changes-and-ai-review-in-word) for the differences.

## Privacy and cost

OpenDocBot runs client-side in the Office task pane. It does not include telemetry and does not require an OpenDocBot account. When you send a prompt, the relevant document content goes directly to DeepSeek. DeepSeek's terms and retention settings apply to that request.

OpenDocBot is free for individuals and teams of up to 30 users. You pay DeepSeek for API usage on your own account, and OpenDocBot charges no per-seat fee. Self-hosting is available for teams that need their own domain, SSO and managed configuration. See the [license page](/docs/license) and the [self-hosting guide](/docs/selfhosting).

For the wider setup with DeepSeek and OpenRouter, see [Using DeepSeek and OpenRouter in Word, Excel and PowerPoint](/blog/use-deepseek-and-openrouter-in-microsoft-office). For Excel and PowerPoint, read [DeepSeek Excel add-in](/blog/deepseek-excel-add-in) and [DeepSeek in PowerPoint](/blog/deepseek-in-powerpoint). For editing workflows, see [Why copy-pasting from ChatGPT breaks Word formatting](/blog/preserve-word-formatting-styles-and-lists-with-ai).

## FAQ

### Does DeepSeek work in Word?

Yes. OpenDocBot has a DeepSeek preset that works in Word, Excel and PowerPoint.

### Do I need an OpenDocBot account to use DeepSeek in Word?

No. You need a DeepSeek API key, which you paste into OpenDocBot Settings. The key and settings stay in the browser's local storage.

### Does Suggestion Mode work in Word?

Yes. Suggestion Mode is available in Word and Excel. It is not available in PowerPoint.

[**Install OpenDocBot from the Microsoft Marketplace**](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview) · [Read the DeepSeek setup guide](/docs/providers/deepseek)
