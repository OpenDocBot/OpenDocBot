---
title: "Free AI Add-in for PowerPoint: What Is Actually Free"
description: "How to use OpenDocBot in Microsoft PowerPoint for free up to 30 users, what provider API keys cost, and where local models fit."
pageClass: blog-post
date: "2026-12-21"
sidebar: false
outline: false
prev: false
next: false
---

# Free AI Add-in for PowerPoint: What Is Actually Free

By OpenDocBot · December 21, 2026

[Back to all posts](/blog/)

A free AI add-in for Microsoft PowerPoint can be a time-limited trial, a paid plan with a small quota or a bring-your-own-key tool where the software is free but model usage is billed separately.

OpenDocBot is free for individuals and teams of up to 30 users. It connects PowerPoint to your own AI provider or a local Ollama server, so you can build and edit slides inside the open presentation. Here is what is free and what to check before you commit to a workflow.

## What is free in OpenDocBot

- **Add-in license:** free for individuals and teams of up to 30 users, including self-hosting, SSO and managed configuration.
- **No OpenDocBot account required:** keys and settings remain in browser local storage.
- **No telemetry:** the add-in does not include analytics or tracking.
- **Source available:** you can inspect the code and self-host the application.
- **One add-in for PowerPoint, Word and Excel:** no separate install for each app.

Organizations above 30 users need to review the license terms. See the [license page](/docs/license) for details.

## What you pay for

- **Cloud provider API:** your provider charges for tokens. Slide generation can use more output tokens than a short chat reply, so cost depends on deck size and how many revision steps you run.
- **Local Ollama:** no per-token API bill, but you provide the hardware, electricity and maintenance. Local models vary in their ability to call slide-editing tools reliably.
- **OpenRouter free models:** some models end in `:free`, but availability, rate limits and terms can change. Test them before using them for recurring work.
- **Self-hosting:** free up to 30 users, with hosting, certificates and updates managed by your team.

See [What does AI in Word and Excel actually cost when you pay per token](/blog/real-cost-of-byok-ai-in-microsoft-office) and [Microsoft 365 Copilot vs a BYOK Office agent](/blog/microsoft-365-copilot-vs-byok-office-agent) for pricing frameworks. Vendor plans and prices change, so check current terms for Copilot, ChatGPT and Claude before comparing budgets.

## What OpenDocBot can do in PowerPoint

- Draft slides from a prompt, an outline or an attached Word, Excel or PDF file.
- Reorder slides, split dense slides and restructure a deck.
- Edit text formatting, shapes, fills and borders.
- Insert native text boxes, callout cards, lines and tables.
- Apply a consistent layout and style across slides.
- Check slides for overlapping shapes, out-of-bounds elements and low contrast text.
- Read attachments locally in the browser, including OCR for scanned PDFs.
- Pause each proposed slide change for approval with Human in the Loop.

Suggestion Mode is available in Word and Excel. It is not available in PowerPoint, so use Human in the Loop and keep a copy of the original deck for large rebuilds.

## Set up PowerPoint with your own key

1. Install OpenDocBot from **Home > Add-ins** in Word, Excel or PowerPoint, or open the [Microsoft Marketplace listing](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview).
2. Open **Settings** and choose a provider preset.
3. Paste an API key from that provider, or choose **Ollama** and type a local model name.
4. Click **Test Connection**, then **Apply**.

<div class="blog-demo">
  <LiteYouTube id="hkTQNekzxUE" title="How to connect OpenDocBot to an AI provider" />
</div>

See the [quickstart](/docs/quickstart) for installation steps and the [provider guides](/docs/providers/) for endpoint and key details.

## Limits and cautions

AI slide tools can misread source documents, add unsupported claims or produce layouts that look fine in the task pane and need adjustment in PowerPoint. Review every slide before sending a deck to a client, board or public audience.

PowerPoint features such as advanced layout editing need current Microsoft 365 builds and the required PowerPoint API level. Web and desktop versions can differ. Check [Compatibility](/docs/compatibility) if a slide action fails.

OpenDocBot does not provide legal, financial or compliance advice. Free tiers, provider prices and retention terms can change. For confidential decks, check the chosen provider's terms or use a local model endpoint you control.

For Word and Excel, read [Free AI add-in for Word](/blog/free-ai-add-in-for-word) and [Free AI add-in for Excel](/blog/free-ai-add-in-for-excel). For deck workflows, see [Turning a Word report into a PowerPoint deck](/blog/turn-word-reports-into-powerpoint-decks) and [Auditing PowerPoint layouts](/blog/fix-powerpoint-layout-overlap-and-contrast-automatically).

## FAQ

### Is OpenDocBot free for PowerPoint?

OpenDocBot is free for individuals and teams of up to 30 users. Provider API usage is billed separately unless you use a local Ollama model.

### Can I use PowerPoint AI without a Microsoft 365 Copilot license?

Yes. OpenDocBot is a separate add-in and does not require a Copilot license. You need the add-in and a provider key or local endpoint.

### Does Suggestion Mode work in PowerPoint?

No. Suggestion Mode is available in Word and Excel. In PowerPoint, use Human in the Loop to approve or reject each change.

[**Install OpenDocBot from the Microsoft Marketplace**](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview) · [Read the Quickstart](/docs/quickstart)
