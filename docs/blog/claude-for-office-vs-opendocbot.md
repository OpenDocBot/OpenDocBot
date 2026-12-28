---
title: "Claude for Word, Excel and PowerPoint vs OpenDocBot"
description: "Compare Anthropic's Claude add-ins for Microsoft 365 with using Claude in OpenDocBot through your own Anthropic, Bedrock or OpenRouter key."
pageClass: blog-post
date: "2026-12-28"
sidebar: false
outline: false
prev: false
next: false
---

# Claude for Word, Excel and PowerPoint vs OpenDocBot

By OpenDocBot · December 28, 2026

[Back to all posts](/blog/)

Anthropic offers Claude add-ins for Microsoft 365 on paid Claude plans. OpenDocBot is an independent add-in that connects Word, Excel and PowerPoint to Claude through your own Anthropic API key, Amazon Bedrock key or OpenRouter key.

Both options can use Claude on Office documents. The difference is how you sign in, how you pay, which models you can switch to and what review controls you get.

## Feature comparison

| Feature | Claude add-ins for Microsoft 365 | OpenDocBot with Claude API, Bedrock or OpenRouter |
|---|---|---|
| **Access** | Claude account on a paid Claude plan | Anthropic Console key, Amazon Bedrock key or OpenRouter key |
| **Billing** | Claude plan per user | API tokens billed by your provider |
| **Models** | Claude models | Claude models, plus OpenAI, Gemini, DeepSeek, Ollama and other providers |
| **Review controls** | Depends on the Claude add-in features for your plan | Human in the Loop approval cards and Suggestion Mode in Word and Excel |
| **Data path** | Anthropic account and service | Direct from the Office task pane to your configured endpoint |
| **Deployment** | Anthropic hosted service | Hosted add-in or self-hosted with SSO and managed configuration |
| **Price** | Paid Claude plan | OpenDocBot free up to 30 users, plus provider API usage |

Anthropic's app is the right choice if your team already pays for Claude and wants the official add-in. OpenDocBot is for teams that want to bring their own API key, use Claude through Bedrock, or switch models without changing add-ins.

## What Claude can do in each Office app

### Word

OpenDocBot gives Claude access to the active document. It can:

- Draft or expand sections from a prompt or an attached file.
- Rewrite selected text and change tone or length.
- Edit paragraphs and lists in place while preserving Word styles.
- Summarize a document, compare sections or check consistency.
- Add native Word comments in Suggestion Mode.
- Work with headings, tables, page breaks and Track Changes.
- Read attached `.docx`, `.pdf` or text files alongside the open document.

With **Human in the Loop** enabled, every proposed edit pauses and shows an approval card. With **Suggestion Mode**, the agent is read-only and can only attach native review comments to exact passages.

### Excel

Claude can work with the open workbook in OpenDocBot. It can:

- Write and edit formulas such as `SUMIFS`, `XLOOKUP` and variance calculations.
- Clean exported data, standardize dates and fix numbers stored as text.
- Format headers, ranges and summary tables.
- Read values and formulas and explain what changed in a model.
- Leave review comments on cells that need attention.

Human in the Loop and Suggestion Mode both work in Excel. Suggestion Mode disables edits and writes native cell comments instead.

### PowerPoint

Claude can work on the open presentation. It can:

- Draft slides from a prompt, outline or attached file.
- Restructure a deck and reorder slides.
- Edit text, shapes, fills and borders.
- Insert text boxes, cards, lines and tables.
- Check slides for overlapping shapes, out-of-bounds elements and low contrast text.

Human in the Loop pauses every proposed slide change for approval. Suggestion Mode is available in Word and Excel, not PowerPoint.

## Why use Claude through OpenDocBot

### Run Claude on Amazon Bedrock

If your organization already uses AWS or needs an EU region, select the **Amazon Bedrock** preset and enter your Bedrock API key and region. OpenDocBot supports Bedrock Claude models and inference profiles, including EU profiles, and sends requests directly from Office to AWS.

### Control prompt caching and cost

OpenDocBot places cache breakpoints on Anthropic prompts and exposes a **Cache TTL** setting in **Settings → Advanced**:

- `5m` refreshes for free while you keep working within five minutes.
- `1h` keeps the cache warm across longer pauses, with higher cache write cost.

You pay Anthropic or AWS for tokens. OpenDocBot has no per-seat fee for individuals and teams up to 30 users.

### Keep portable Skills and review controls

OpenDocBot stores Skills as standard `SKILL.md` files under the open Agent Skills format and exports them as a zip archive. The same file can be used in Word, Excel, PowerPoint and other compatible tools.

### Connect external tools with MCP

OpenDocBot has a built-in MCP client for Streamable HTTP servers. When Human in the Loop is enabled, every MCP tool call is approval-gated. Claude in the official add-in does not expose this MCP client in Word.

## Connect Claude to OpenDocBot

1. Install OpenDocBot from **Home > Add-ins** in Word, Excel or PowerPoint, or open the [Microsoft Marketplace listing](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview).
2. Create an API key at [console.anthropic.com](https://console.anthropic.com/settings/keys). If you use Claude on AWS, use the [Amazon Bedrock setup guide](/docs/providers/bedrock) instead.
3. Open **Settings**, select **Anthropic Claude** or **Amazon Bedrock**, paste the key and choose a model.
4. Click **Test Connection**, then **Apply**.

<div class="blog-demo">
  <LiteYouTube id="4FMEw00J9_w" title="OpenDocBot Connecting Anthropic Claude" />
</div>

For AWS, select the **Amazon Bedrock** preset and enter your Bedrock API key and region. Prompt caching can be adjusted in **Settings > Advanced** with the `5m` or `1h` cache TTL option. See the [Anthropic setup guide](/docs/providers/anthropic) and the [quickstart](/docs/quickstart).

## Privacy, hosting and cost

OpenDocBot runs client-side in the Office task pane. Requests go directly from Office to your configured provider, and OpenDocBot does not operate a proxy backend for hosted use. It does not include telemetry and does not require an OpenDocBot account.

OpenDocBot is free for individuals and teams of up to 30 users. You pay Anthropic, AWS or OpenRouter for API usage on your own account. Self-hosting adds SSO and managed configuration for your team. See the [license page](/docs/license) and the [self-hosting guide](/docs/selfhosting).

## FAQ

### Does Claude have an add-in for Word, Excel and PowerPoint?

Anthropic offers Claude add-ins for Microsoft 365 on paid Claude plans. Availability and features depend on your plan and administrator. OpenDocBot is an independent add-in that uses your own API key or Bedrock endpoint.

### Can I use Claude in Office with my own API key?

Yes. OpenDocBot supports Anthropic Console API keys, Amazon Bedrock keys and OpenRouter keys. You paste the key in Settings and pay the provider for the tokens you use.

### Do I need a Claude subscription to use OpenDocBot?

No. You need an API key or Bedrock endpoint. An OpenDocBot account is not required, and OpenDocBot is free for up to 30 users.

### Does Suggestion Mode work in PowerPoint?

No. Suggestion Mode is available in Word and Excel. In PowerPoint, use Human in the Loop to approve or reject each proposed change.

[**Install OpenDocBot from the Microsoft Marketplace**](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview) · [Read the Anthropic setup guide](/docs/providers/anthropic)
