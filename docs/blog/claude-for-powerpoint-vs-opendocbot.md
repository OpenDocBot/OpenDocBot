---
title: "Claude for PowerPoint vs OpenDocBot: Subscription vs Your Own API Key"
description: "Compare Anthropic's Claude add-in for PowerPoint with using Claude through OpenDocBot and your own Anthropic or Bedrock API key."
pageClass: blog-post
date: "2026-12-17"
sidebar: false
outline: false
prev: false
next: false
---

# Claude for PowerPoint vs OpenDocBot: Subscription vs Your Own API Key

By OpenDocBot · December 17, 2026

[Back to all posts](/blog/)

Anthropic offers Claude add-ins for Microsoft 365 on paid Claude plans. If your plan includes PowerPoint, you can use Claude with a Claude account. OpenDocBot is an independent alternative that connects PowerPoint to Claude through your own Anthropic API key or Amazon Bedrock key.

Both can edit presentations. The difference is how you sign in, how you pay and how much control you have over models, approval steps and hosting.

## Feature comparison

| Feature | Claude for PowerPoint (Anthropic) | OpenDocBot with Claude API or Bedrock |
|---|---|---|
| **Access** | Claude account on a paid Claude plan | Anthropic Console key, Amazon Bedrock key or OpenRouter key |
| **Billing** | Claude plan per user | API tokens billed by your provider |
| **Models** | Claude models | Claude models, plus OpenAI, Gemini, DeepSeek, Ollama and other providers |
| **Review controls** | Depends on the Claude add-in features for your plan | Human in the Loop approval cards before slide changes |
| **Data path** | Anthropic account and service | Direct from the PowerPoint task pane to Anthropic, Bedrock or OpenRouter |
| **Deployment** | Anthropic hosted service | Hosted add-in or self-hosted with SSO and managed configuration |
| **Price** | Paid Claude plan | OpenDocBot free up to 30 users, plus provider API usage |

Anthropic's app is the natural fit if your team already pays for Claude and wants the official add-in. OpenDocBot is for teams that want to use their own API key, run Claude through Bedrock, or switch models while keeping the same PowerPoint workflow.

## What Claude can do in PowerPoint with OpenDocBot

OpenDocBot lets Claude work with the open presentation. It can:

- Draft slides from a prompt or an outline.
- Restructure a deck and reorder slides.
- Edit text, shapes, fills and borders.
- Insert text boxes, cards, lines and tables.
- Run a layout check for overlapping shapes, out-of-bounds elements and contrast issues.
- Apply consistent formatting across slides.

With **Human in the Loop** enabled, every proposed slide change pauses and shows an approval card. You can inspect the edit and approve or reject it before it touches the deck.

Suggestion Mode is available in Word and Excel. It is not available in PowerPoint, so the approval gate is the main review control for presentation edits.

## Connect Claude to PowerPoint

1. Install OpenDocBot from **Home > Add-ins** in Word, Excel or PowerPoint, or open the [Microsoft Marketplace listing](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview).
2. Create an API key at [console.anthropic.com](https://console.anthropic.com/settings/keys). If you use Claude on AWS, use the [Amazon Bedrock setup guide](/docs/providers/bedrock) instead.
3. Open **Settings**, select **Anthropic Claude**, paste the key and choose a model.
4. Click **Test Connection**, then **Apply**.

<div class="blog-demo">
  <LiteYouTube id="4FMEw00J9_w" title="OpenDocBot Connecting Anthropic Claude" />
</div>

For AWS, select the **Amazon Bedrock** preset and enter your Bedrock API key and region. Prompt caching can be adjusted in **Settings > Advanced** with the `5m` or `1h` cache TTL option. See the [Anthropic setup guide](/docs/providers/anthropic) and the [quickstart](/docs/quickstart).

## Privacy, hosting and cost

OpenDocBot runs client-side in the Office task pane. Requests go directly from PowerPoint to your configured provider, and OpenDocBot does not operate a proxy for hosted use. It does not include telemetry and does not require an OpenDocBot account.

OpenDocBot is free for individuals and teams of up to 30 users. You pay Anthropic or AWS for API usage on your own account. Self-hosting adds SSO and managed configuration for your team. See the [license page](/docs/license) and [self-hosting guide](/docs/selfhosting).

For Word, read [Claude for Word vs OpenDocBot](/blog/claude-for-word-vs-opendocbot). For Excel, read [Claude for Excel vs OpenDocBot](/blog/claude-for-excel-vs-opendocbot).

## FAQ

### Is there a Claude add-in for PowerPoint?

Anthropic offers Claude add-ins for Microsoft 365 on paid Claude plans. Availability and features depend on your plan and administrator. OpenDocBot is an independent add-in that uses your own API key.

### Can I use Claude in PowerPoint with my own API key?

Yes. OpenDocBot supports Anthropic Console keys and Amazon Bedrock keys for PowerPoint, Excel and Word.

### Does Suggestion Mode work in PowerPoint?

No. Suggestion Mode is available in Word and Excel. In PowerPoint, use Human in the Loop to approve or reject each proposed change.

[**Install OpenDocBot from the Microsoft Marketplace**](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview) · [Read the Anthropic setup guide](/docs/providers/anthropic)
