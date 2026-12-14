---
title: "Bring-Your-Own-Key (BYOK) AI Add-ins for Microsoft Word in 2026"
description: "Why most Microsoft Word AI add-ins dropped BYOK for monthly seat subscriptions, and how a client-side BYOK architecture saves 85% on cost while keeping your data private."
pageClass: blog-post
date: "2026-12-10"
sidebar: false
outline: false
prev: false
next: false
---

# Bring-Your-Own-Key (BYOK) AI Add-ins for Microsoft Word in 2026

By OpenDocBot · December 10, 2026

[Back to all posts](/blog/)

In 2023 and 2024, plugging your own OpenAI API key into a Microsoft Word add-in was common. By late 2026, almost every major Word AI vendor had moved away from Bring Your Own Key (BYOK) in favor of $20 to $30 per-user monthly subscriptions. When Talarian retired GPT for Word on December 11, 2026, one of the last widely installed BYOK sidebars in the Microsoft Marketplace disappeared.

For individual professionals and IT teams that already hold API accounts with OpenAI, Anthropic, AWS Bedrock, Azure, or Google Cloud, the subscription model creates two problems: you pay for AI twice, and your confidential documents pass through a third-party vendor's backend server.

Here is how BYOK in Microsoft Word works in 2026, the architectural difference between a proxied BYOK add-in and a client-side zero-proxy add-in, and what it costs in practice.

## The two problems with per-seat Word AI subscriptions

### 1. You pay flat rent for spiky document work

Nobody edits Word documents at full capacity 40 hours a week. A consultant, lawyer, psychologist, or engineer might run heavy drafting and redlining sessions on Tuesday and Thursday, then barely touch AI in Word the following week.

Under a $25 or $30/month seat license, a 20-person team pays $6,000 to $7,200 per year regardless of usage. Under a direct API key with automatic prompt caching, that same 20-person team typically spends $40 to $70 per month in total API tokens across the entire company.

<div class="blog-demo">
  <TokenCostCalculator />
</div>

### 2. Every subscription add-in adds another server to your data path

When an add-in bills you for credits or seats, your prompt and document context must travel to the add-in vendor's backend server first so the vendor can meter your usage, enforce rate limits, and attach their own upstream API key.

For regulated work (HIPAA, GDPR, legal privilege, M&A, or defense), that intermediary server is a compliance headache. Even if you already signed a Business Associate Agreement (BAA) or Data Processing Agreement (DPA) with OpenAI, AWS, or Microsoft Azure, routing your document through a middleman add-in vendor puts a second company in possession of your plaintext document.

## Proxy BYOK vs Client-Side Zero-Proxy BYOK

Not all BYOK tools are built the same way. Some older BYOK add-ins still asked you to save your API key on *their* servers, then proxied every Word prompt through their cloud.

**OpenDocBot** takes the opposite approach: **100% client-side, zero-proxy execution**.

<div class="blog-demo">
  <ZeroProxyDiagram />
</div>

When you use OpenDocBot from the Microsoft Marketplace:

1. **Static load only:** Word loads the static JavaScript/HTML bundle from `opendocbot.com/app` (hosted on Cloudflare) and Microsoft's official `Office.js` library. After the task pane loads, it never contacts OpenDocBot again.
2. **Local key storage:** Your API key is stored exclusively in your local Office WebView `localStorage` (`opendocbot-settings`).
3. **Direct HTTPS to your provider:** When you send a prompt, the HTTPS request goes directly from your computer to `api.openai.com`, `api.anthropic.com`, `generativelanguage.googleapis.com`, `bedrock-runtime.<region>.amazonaws.com`, or `localhost:11434`.

Because OpenDocBot has no application backend in that loop, we never see your API key, your prompts, or your documents. Your data governance stays strictly between your organization and your chosen AI provider.

## Which AI providers can you connect to Word with OpenDocBot?

A major benefit of decoupling the Word interface from the model vendor is that you can switch models in 10 seconds when a better or cheaper model ships:

| Provider Preset | Protocol Used | Best For |
|---|---|---|
| **OpenAI** | Responses API (`/v1/responses`) | General drafting, reasoning, and orgs with an OpenAI BAA / ZDR |
| **Anthropic Claude** | Messages API (`/v1/messages`) with configurable `5m` or `1h` prompt cache | Long contract review, nuanced prose, and stylistic editing |
| **Google Gemini** | `streamGenerateContent` with automatic context caching | Massive context windows and cost-effective high-volume summarization |
| **DeepSeek** | OpenAI-compatible with automatic caching | Low-cost reasoning and technical document analysis |
| **Amazon Bedrock** | ConverseStream API (`bedrock-runtime`) | Teams with AWS enterprise commits, EU/US regional residency, or AWS Activate credits |
| **Microsoft Foundry** | Azure OpenAI v1 API (`/openai/v1`) | Microsoft enterprise tenants using Azure commitments |
| **OpenRouter** | OpenAI-compatible with **Global**, **EU**, and **US** inference routing | Accessing 200+ models (including `:free` models) behind one key |
| **Ollama** | Local OpenAI-compatible (`http://localhost:11434/v1`) | Air-gapped or strictly offline documents that cannot leave the machine |
| **Custom** | OpenAI, Anthropic, or Gemini protocol + custom headers | Internal LiteLLM, vLLM, Groq, Together, or corporate AI gateways |

<div class="blog-demo">
  <HeroDemo initial="provider" :show-tabs="false" />
</div>

## How to give a team BYOK without handing out API keys

The classic objection from IT administrators to BYOK is: *"I don't want 25 employees pasting a shared company API key into their individual laptops."*

OpenDocBot solves this with [Self-Hosting](/docs/selfhosting) plus [SSO](/docs/enterprise/sso) and [Managed Configuration](/docs/enterprise/managed-configuration):

- You run the OpenDocBot container on your own server (a single `./setup.sh` script sets up Docker, TLS, and your custom `manifest.xml`).
- Users sign in through your identity provider (Microsoft Entra ID, Okta, Keycloak, Auth0, or Google).
- Your server pushes the locked provider, model, and API key to authenticated users automatically, with the key hidden in the UI and config export disabled.

Best of all, **self-hosting, SSO, and managed configuration are included in the free tier for up to 30 users**. Above 30 users, flat annual [commercial plans](/enterprise) start at €5,000/year for up to 100 users, with zero markup on your tokens.

## Try it in Word today

If you already have an API key from any supported provider, you can be up and running inside Word, Excel, and PowerPoint in under two minutes:

1. [Install OpenDocBot from the Microsoft Marketplace](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview).
2. Open **Settings**, choose your provider preset, paste your key, and click **Test Connection**.
3. Need zero-cost testing first? Pick the **OpenRouter** preset, check **Free models only**, and test with a `:free` model.
