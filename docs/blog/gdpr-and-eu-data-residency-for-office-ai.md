---
title: "GDPR and EU Data Residency for Microsoft Office AI: Four Architectures Compared"
description: "How European organizations run AI in Word, Excel, and PowerPoint while keeping personal data inside the EU/EEA and minimizing GDPR Article 28 processors."
pageClass: blog-post
date: "2026-12-01"
sidebar: false
outline: false
prev: false
next: false
---

# GDPR and EU Data Residency for Microsoft Office AI: Four Architectures Compared

By OpenDocBot · December 1, 2026

[Back to all posts](/blog/)

For a European Data Protection Officer (DPO), general counsel, or IT lead, rolling out an AI add-in inside Microsoft Word, Excel, and PowerPoint usually triggers three immediate GDPR questions:

1. **How many new Article 28 Data Processors are we adding?** (Does the add-in vendor run a backend server that receives our employees' documents?)
2. **Where does model inference physically happen?** (Does personal data in a contract, HR sheet, or client deck leave the EU/EEA?)
3. **Is our document data retained or used for model training?**

Most third-party Office AI add-ins fail the first question before you even reach the second: they proxy every prompt through a US-hosted SaaS backend, requiring a Data Processing Agreement (DPA), a Transfer Impact Assessment (TIA), and subprocessor tracking for the add-in vendor *on top of* the underlying AI lab.

Because **OpenDocBot** runs client-side in Office (and can be self-hosted on your own EU servers), you can eliminate the middleman processor entirely and point Word, Excel, and PowerPoint directly at an EU-resident model endpoint.

Here are the four practical architectures European teams use with OpenDocBot today.

<div class="blog-demo">
  <SelfHostDiagram />
</div>

## Comparing the 4 EU-compliant setups in OpenDocBot

| Architecture | Where inference runs | Data leaves EU/EEA? | DPA needed with OpenDocBot? | Best for |
|---|---|---|---|---|
| **1. Amazon Bedrock (EU Region)** | AWS Frankfurt (`eu-central-1`), Stockholm (`eu-north-1`), Paris (`eu-west-3`), Ireland (`eu-west-1`) | **No** (when using an `eu.*` inference profile or single-region model) | **No** (OpenDocBot receives zero document data) | Teams on AWS wanting Claude Sonnet/Haiku or Llama under an AWS GDPR DPA |
| **2. Microsoft Foundry (Azure EU)** | Sweden Central, Germany West Central, France Central, West Europe | **No** (with EU DataZone / regional deployment) | **No** | Microsoft-centric enterprises with existing Azure DPAs |
| **3. OpenRouter (`EU` Inference Region)** | EU-only providers via `https://eu.openrouter.ai` | **No** (enforced at the endpoint level on Business/Enterprise plans) | **No** | Teams wanting 1 key for multiple models with strict EU routing |
| **4. Self-Hosted Ollama / vLLM** | Your own on-premises server or European VPC (Hetzner, OVHcloud, Scaleway) | **Never leaves your network** | **No** (zero external parties at all) | Works councils, public sector, defense, and strict trade-secret work |

## Architecture 1: Amazon Bedrock in Frankfurt or Stockholm

If your company already has an AWS account covered by the AWS GDPR Data Processing Addendum, connecting **Amazon Bedrock** to OpenDocBot takes two minutes:

1. In the AWS Console, open Amazon Bedrock in `eu-central-1` (Frankfurt) or `eu-north-1` (Stockholm) and create a Bedrock API key.
2. In OpenDocBot **Settings → Connection**, select the **Amazon Bedrock** preset.
3. Enter your EU region (`eu-central-1`) and paste the key.
4. Pick a regional model or an EU cross-region inference profile such as `eu.anthropic.claude-sonnet-4-6`.

When an employee edits a Word document or Excel sheet, the HTTPS request goes straight from their PC to `https://bedrock-runtime.eu-central-1.amazonaws.com`. AWS Bedrock does not store your prompts or use them to train foundation models.

## Architecture 2: Microsoft Foundry (Azure AI) in Sweden or Germany

If your legal team has already vetted Microsoft Azure under Microsoft's Products and Services Data Protection Addendum (DPA):

1. Deploy your chosen model (for example, GPT or DeepSeek) in an EU region such as `swedencentral` or `germanywestcentral` using a Standard (regional) or `DataZoneStandard` (EU-bounded) deployment type.
2. In OpenDocBot, choose the **Microsoft Foundry** preset, paste your resource endpoint and key, and enter your deployment name.
3. OpenDocBot normalizes the URL to `/openai/v1` and sends `"store": false` by default so responses are not stored on the resource.

## Architecture 3: OpenRouter with the Sovereign `EU` Region Selector

OpenDocBot has native support for OpenRouter's sovereign routing inside **Settings → Advanced**:

1. Select the **OpenRouter** preset and paste your key.
2. Open **Advanced → Inference region** and switch from `Global` to **`EU`**.
3. OpenDocBot switches both model discovery and inference requests to `https://eu.openrouter.ai/api/v1`, guaranteeing that prompts and completions are processed exclusively by infrastructure located inside the European Union.

<div class="blog-demo">
  <HeroDemo initial="provider" :show-tabs="false" />
</div>

## Architecture 4: Self-Hosted OpenDocBot + Local Ollama / vLLM (Zero Third Parties)

For public-sector agencies, legal privilege, or German/French works-council environments where *no* external cloud subprocessor is acceptable:

1. Run `./setup.sh` to host the OpenDocBot container on your own internal server or European VM.
2. Run **Ollama** or an OpenAI-compatible inference server (vLLM, TGI, LiteLLM) on your own GPU box.
3. Set `OPENDOCBOT_MANAGED_CONFIG` on your OpenDocBot server to point every signed-in employee at your internal model endpoint.

In this configuration, neither the add-in static files nor the document prompts ever touch an external company. Even Cloudflare and the public Marketplace are out of the loop.

## What about cookies and GDPR data subject requests?

- **No tracking cookies or analytics:** OpenDocBot sets no analytics or advertising cookies and runs no telemetry scripts. Settings live in the user's local browser `localStorage` (`opendocbot-settings`), which is strictly necessary to operate the user-configured connection.
- **Instant local erasure (Article 17):** Because conversation history lives only in volatile memory while the task pane is open and configuration lives only in the user's browser `localStorage`, there is no server-side personal data profile on OpenDocBot's servers to query or delete. Clearing the Office add-in cache erases all local state immediately.

Read our full [Privacy Policy](/privacy) and [Self-Hosting Guide](/docs/selfhosting), or [install OpenDocBot from the Microsoft Marketplace](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview) (free up to 30 users).
