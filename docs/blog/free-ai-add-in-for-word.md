---
title: "Free AI Add-in for Word: What Is Actually Free"
description: "How to use OpenDocBot in Microsoft Word for free up to 30 users, what a provider API key costs, and how local Ollama models fit."
pageClass: blog-post
date: "2026-12-21"
sidebar: false
outline: false
prev: false
next: false
---

# Free AI Add-in for Word: What Is Actually Free

By OpenDocBot · December 21, 2026

[Back to all posts](/blog/)

If you search for a free AI add-in for Microsoft Word, the results usually mix three different things: free plans with usage limits, free add-ins that still need a paid AI subscription and open-source tools where you pay for API tokens.

OpenDocBot has a free tier for individuals and teams of up to 30 users. It is not a promise that every AI workflow costs zero. Here is an honest breakdown of what is free, what you pay for and what to check before you start.

## What is free in OpenDocBot

- **The add-in license:** free for individuals and teams of up to 30 users, including self-hosting, SSO and managed configuration.
- **No OpenDocBot account required:** keys and settings stay in the browser's local storage.
- **No telemetry:** OpenDocBot does not include analytics or tracking in the add-in.
- **Source available:** you can inspect the code and self-host the application.
- **One add-in for Word, Excel and PowerPoint:** you do not install a separate product for each app.

The license changes above 30 users in an organization. Check the [license page](/docs/license) for the current terms, including commercial use, branding rules and enterprise limits. If your team needs a larger deployment, review the terms before rolling it out.

## What you pay for

OpenDocBot connects to AI models through your own provider account or a local model server.

- **Cloud provider API:** you pay OpenAI, Anthropic, Google, DeepSeek, AWS, Microsoft, OpenRouter or another provider for tokens. Prices and free allowances vary and can change.
- **Local Ollama:** there is no per-token API bill from Ollama, but you provide the machine, electricity and maintenance. Model speed and quality depend on your hardware.
- **OpenRouter free models:** some models have a `:free` suffix, but availability, limits and terms can change. Do not build a critical workflow on a free model without checking the current rules.
- **Self-hosting:** OpenDocBot is free up to 30 users, but you provide the server, domain, certificate, updates and access controls.

For a detailed token-cost example, read [What does AI in Word and Excel actually cost when you pay per token](/blog/real-cost-of-byok-ai-in-microsoft-office). For a wider comparison, read [Microsoft 365 Copilot vs a BYOK Office agent](/blog/microsoft-365-copilot-vs-byok-office-agent). Exact Copilot, ChatGPT and Claude prices depend on plan, region and commercial terms, so check the vendor's current pricing before making a budget decision.

## What OpenDocBot can do in Word

- Draft, rewrite and shorten selected text.
- Edit paragraphs and lists in place while preserving Word styles.
- Summarize a document or compare it with an attached file.
- Add native Word comments in Suggestion Mode.
- Approve or reject proposed edits with Human in the Loop.
- Work with headings, tables, page breaks, Track Changes and document formatting.
- Parse attached PDFs and Office files in the browser, including local OCR for scanned PDFs.
- Use Skills for repeatable procedures and MCP servers where configured.

It works with your own API key from OpenAI, Anthropic, Gemini, DeepSeek, Bedrock, Foundry, OpenRouter or Ollama. You can switch providers later without moving your documents.

## Set up a free workspace

1. Install OpenDocBot from **Home > Add-ins** in Word, Excel or PowerPoint, or open the [Microsoft Marketplace listing](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview).
2. Open **Settings** and choose a provider preset.
3. Paste an API key from that provider, or choose **Ollama** and enter a local model name.
4. Click **Test Connection**, then **Apply**.

<div class="blog-demo">
  <LiteYouTube id="hkTQNekzxUE" title="How to connect OpenDocBot to an AI provider" />
</div>

See the [quickstart](/docs/quickstart) for installation details and the [provider guides](/docs/providers/) for setup steps by provider.

## Limits and cautions

Free tiers are not a guarantee of unlimited use. API providers can change prices, rate limits or model availability. Local models can produce inaccurate results, and AI output should be reviewed before you send a document to a client, regulator or court.

OpenDocBot does not provide legal, tax, medical or compliance advice. If you handle regulated data, check the provider's terms, your organization's policies and any agreements you need before sending content to a model.

For spreadsheets and slides, read [Free AI add-in for Excel](/blog/free-ai-add-in-for-excel) and [Free AI add-in for PowerPoint](/blog/free-ai-add-in-for-powerpoint).

## FAQ

### Is OpenDocBot free for Word?

OpenDocBot is free for individuals and teams of up to 30 users. You still pay for the AI provider's API usage unless you run a local model through Ollama.

### Can I use a free AI model in Word?

OpenRouter lists some `:free` models, and Ollama can run local models without a per-token API bill. Check current availability, limits and hardware requirements before relying on them.

### Does OpenDocBot require a subscription?

No OpenDocBot subscription is required for individuals and teams of up to 30 users. Enterprise deployments above that threshold require a separate license under the project's terms.

[**Install OpenDocBot from the Microsoft Marketplace**](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview) · [Read the Quickstart](/docs/quickstart)
