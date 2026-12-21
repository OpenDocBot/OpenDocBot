---
title: "Claude for Excel vs OpenDocBot: Subscription vs Your Own API Key"
description: "Compare Anthropic's Claude for Excel add-in with using Claude through OpenDocBot and your own Anthropic API key, including setup and review controls."
pageClass: blog-post
date: "2026-12-17"
sidebar: false
outline: false
prev: false
next: false
---

# Claude for Excel vs OpenDocBot: Subscription vs Your Own API Key

By OpenDocBot · December 17, 2026

[Back to all posts](/blog/)

Claude models work well with structured writing, long context and careful analysis. In Microsoft Excel there are two ways to use them: Anthropic's own Claude add-ins for Microsoft 365, or an independent add-in such as OpenDocBot with your own Anthropic API key or Amazon Bedrock key.

Both can edit a spreadsheet. The difference is how you access the model, how you pay, and what review controls you get.

## Feature comparison

| Feature | Claude for Excel (Anthropic) | OpenDocBot with Claude API or Bedrock |
|---|---|---|
| **Access** | Claude account on a paid Claude plan | Anthropic Console key, Amazon Bedrock key or OpenRouter key |
| **Billing** | Claude plan per user | API tokens billed by your provider |
| **Models** | Claude models | Claude models, plus OpenAI, Gemini, DeepSeek, Ollama and other providers in the same add-in |
| **Review controls** | Depends on the Claude add-in features for your plan | Human in the Loop approval cards and Suggestion Mode comments in Excel |
| **Data path** | Anthropic account and service | Direct from the Excel task pane to Anthropic, Bedrock or OpenRouter |
| **Deployment** | Anthropic hosted service | Hosted add-in or self-hosted with SSO and managed configuration |
| **Price** | Paid Claude plan | OpenDocBot free up to 30 users, plus provider API usage |

Anthropic's Claude add-in is the right choice if your team already uses Claude and wants the official app. OpenDocBot is an independent option for teams that want to bring their own API key, use Claude through Bedrock, or switch between models without changing add-ins.

## What Claude can do in Excel with OpenDocBot

OpenDocBot gives Claude access to the open workbook. It can:

- Write and edit formulas, including `SUMIFS`, `XLOOKUP` and variance tables.
- Clean exported data, standardize dates and fix numbers stored as text.
- Format headers, ranges and summary tables.
- Read values and formulas, then explain what changed in a model.
- Leave review comments on cells that need attention.

With **Human in the Loop** enabled, every proposed change pauses and shows an approval card. You can approve or reject the change before it reaches the sheet. With **Suggestion Mode**, the agent is read-only and adds native Excel comments instead of editing cells.

## Connect Claude to Excel

1. Install OpenDocBot from **Home > Add-ins** in Word, Excel or PowerPoint, or open the [Microsoft Marketplace listing](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview).
2. Create an API key at [console.anthropic.com](https://console.anthropic.com/settings/keys). If you use Claude on AWS, use the [Amazon Bedrock setup guide](/docs/providers/bedrock) instead.
3. Open **Settings**, select **Anthropic Claude**, paste the key and choose a model.
4. Click **Test Connection**, then **Apply**.

<div class="blog-demo">
  <LiteYouTube id="4FMEw00J9_w" title="OpenDocBot Connecting Anthropic Claude" />
</div>

For Claude on AWS, select the **Amazon Bedrock** preset and enter your Bedrock API key and region. Prompt caching can be adjusted in **Settings > Advanced** with the `5m` or `1h` cache TTL option. See the [Anthropic setup guide](/docs/providers/anthropic) for details.

## Privacy, hosting and cost

OpenDocBot runs client-side in the Office task pane. Requests go directly from Excel to your configured provider, and OpenDocBot does not operate a proxy for hosted use. It does not include telemetry and does not require an OpenDocBot account.

OpenDocBot is free for individuals and teams of up to 30 users. You pay Anthropic or AWS for API usage on your own account. Self-hosting adds SSO and managed configuration for your team. See the [license page](/docs/license) and [self-hosting guide](/docs/selfhosting).

For Word, read [Claude for Word vs OpenDocBot](/blog/claude-for-word-vs-opendocbot). For PowerPoint, see [Claude for PowerPoint vs OpenDocBot](/blog/claude-for-powerpoint-vs-opendocbot).

## FAQ

### Does Claude have an Excel add-in?

Anthropic offers Claude add-ins for Microsoft 365 on paid Claude plans. Availability and features depend on your plan and administrator. OpenDocBot is an independent add-in that uses your own API key.

### Can I use Claude in Excel with my own API key?

Yes. OpenDocBot supports Anthropic Console API keys and Amazon Bedrock keys. You paste the key in Settings and pay the provider for the tokens you use.

### Do I need a Claude subscription to use OpenDocBot?

No. You need an Anthropic API key or a Bedrock key. An OpenDocBot account is not required, and OpenDocBot is free for up to 30 users.

[**Install OpenDocBot from the Microsoft Marketplace**](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview) · [Read the Anthropic setup guide](/docs/providers/anthropic)
