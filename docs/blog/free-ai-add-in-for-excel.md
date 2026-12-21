---
title: "Free AI Add-in for Excel: What Is Actually Free"
description: "How to use OpenDocBot in Microsoft Excel for free up to 30 users, what provider API keys cost, and where local Ollama fits."
pageClass: blog-post
date: "2026-12-21"
sidebar: false
outline: false
prev: false
next: false
---

# Free AI Add-in for Excel: What Is Actually Free

By OpenDocBot · December 21, 2026

[Back to all posts](/blog/)

A free AI add-in for Microsoft Excel can mean a limited trial, a paid subscription with a free quota or a bring-your-own-key tool where the license is free but model usage is billed by your provider.

OpenDocBot is free for individuals and teams of up to 30 users. It connects Excel to your own AI provider or a local Ollama server. Here is what that means in practice, including the costs that are easy to miss.

## What is free in OpenDocBot

- **Add-in license:** free for individuals and teams of up to 30 users, including self-hosting, SSO and managed configuration.
- **No OpenDocBot account required:** settings and keys stay in browser local storage.
- **No telemetry:** the add-in does not include tracking or analytics.
- **Source available:** you can inspect the code and self-host it.
- **One add-in for Excel, Word and PowerPoint:** no separate install for each app.

Above 30 users in an organization, different license terms apply. Read the [license page](/docs/license) before a wider rollout.

## What you pay for

- **Cloud model API:** your provider bills per token. This can be very small for routine spreadsheet edits, but prices and rate limits vary by provider and model.
- **Local Ollama:** no per-token API bill, but you supply the hardware, power and maintenance. A small local model may struggle with large multi-sheet workbooks or complex tool calls.
- **OpenRouter free models:** some models end in `:free`, but limits, availability and terms can change. Treat them as useful for testing, not as a permanent guarantee.
- **Self-hosting:** free up to 30 users, with infrastructure, certificates and updates managed by you.

See [What does AI in Word and Excel actually cost when you pay per token](/blog/real-cost-of-byok-ai-in-microsoft-office) and [Microsoft 365 Copilot vs a BYOK Office agent](/blog/microsoft-365-copilot-vs-byok-office-agent) for cost comparisons. Vendor prices and plan terms change, so verify current pricing before budgeting.

## What OpenDocBot can do in Excel

- Write and explain formulas such as `SUMIFS`, `XLOOKUP` and variance calculations.
- Clean exports, fix dates and convert text-formatted numbers.
- Format headers, ranges, number formats and column widths.
- Summarize ranges, compare sheets and audit formulas.
- Create charts and use advanced workbook actions through the agent.
- Read attached PDFs, Word files and other spreadsheets alongside the open workbook.
- Use Suggestion Mode to leave native Excel comments without changing cells.
- Require approval before every edit with Human in the Loop.

## Set up Excel with your own key

1. Install OpenDocBot from **Home > Add-ins** in Word, Excel or PowerPoint, or open the [Microsoft Marketplace listing](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview).
2. Open **Settings** and select a provider preset.
3. Paste your API key, or choose **Ollama** and type a local model name.
4. Click **Test Connection**, then **Apply**.

<div class="blog-demo">
  <LiteYouTube id="hkTQNekzxUE" title="How to connect OpenDocBot to an AI provider" />
</div>

The [quickstart](/docs/quickstart) covers installation and the [provider guides](/docs/providers/) list the endpoint and key details for each provider.

## Limits and cautions

AI models can make formula mistakes, misread merged headers or invent totals. Review formulas and totals before you rely on a workbook for reporting, payroll, tax or financial decisions. Keep a copy of important files before a large edit.

OpenDocBot does not provide financial, legal or compliance advice, and its free tier is not a guarantee of unlimited use. Provider terms, data processing and retention depend on the account you connect. For regulated work, check your organization's policies and the provider's agreements first.

For Word and PowerPoint, read [Free AI add-in for Word](/blog/free-ai-add-in-for-word) and [Free AI add-in for PowerPoint](/blog/free-ai-add-in-for-powerpoint). For spreadsheet workflows, see [AI formula generator for Excel](/blog/ai-formula-generator-for-excel) and [Cleaning messy Excel exports](/blog/clean-and-audit-messy-excel-sheets-with-ai).

## FAQ

### Is OpenDocBot free for Excel?

OpenDocBot is free for individuals and teams of up to 30 users. API usage is billed by the provider you connect, unless you use a local model through Ollama.

### Can I use Excel AI without a Microsoft 365 Copilot license?

Yes. OpenDocBot is a separate add-in and does not require a Copilot license. You need the add-in and a provider key or local model endpoint.

### What is the cheapest way to use OpenDocBot in Excel?

Costs depend on your usage and provider prices. For occasional tasks, a low-cost API model or a local Ollama model may cost less than a per-seat subscription. Compare the current provider pricing and your hardware limits before choosing.

[**Install OpenDocBot from the Microsoft Marketplace**](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview) · [Read the Quickstart](/docs/quickstart)
