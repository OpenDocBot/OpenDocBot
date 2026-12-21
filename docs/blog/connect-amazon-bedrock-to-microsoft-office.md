---
title: "Connecting Amazon Bedrock to Word, Excel, and PowerPoint with Bedrock API Keys"
description: "How to run Claude, Llama, and Nemotron inside Microsoft Word, Excel, and PowerPoint using Amazon Bedrock's Converse API and bearer API keys in OpenDocBot."
pageClass: blog-post
date: "2026-11-17"
sidebar: false
outline: false
prev: false
next: false
---

# Connecting Amazon Bedrock to Word, Excel, and PowerPoint with Bedrock API Keys

By OpenDocBot · November 17, 2026

[Back to all posts](/blog/)

Many engineering-driven companies, startups with AWS Activate credits, and regulated enterprises standardize their AI usage on **Amazon Bedrock**. With Bedrock, your prompts stay inside your chosen AWS region (such as `us-east-1`, `eu-central-1` in Frankfurt, or `eu-north-1` in Stockholm), model usage draws down your existing AWS commit, and your AWS Customer Agreement / GDPR DPA / HIPAA BAA governs every call.

Historically, connecting a client-side Microsoft Office add-in to AWS Bedrock was painful because browser JavaScript could not safely manage IAM users or SigV4 request signing without a custom backend.

**OpenDocBot** includes a native **Amazon Bedrock** provider built on Bedrock's `Converse` and `ConverseStream` APIs using **Bedrock API keys** (bearer tokens). No AWS SDK, no SigV4 signing, and no long-lived IAM `AWS_SECRET_ACCESS_KEY` is needed.

<div class="blog-demo">
  <HeroDemo initial="provider" :show-tabs="false" />
</div>

## Step-by-step setup in 3 minutes

### 1. Enable model access and generate a Bedrock API key in AWS

1. Sign into the **AWS Management Console** and open **Amazon Bedrock**.
2. Switch to the **AWS Region** where you want inference to run (for example, `us-east-1` or `eu-central-1`), and make sure the models you want (such as Anthropic Claude, Meta Llama, or NVIDIA Nemotron) are enabled in that region.
3. In the left navigation under Bedrock, open **API keys** and create a key:
   - **Short-term keys (`bedrock-api-key-...`):** Valid for up to 12 hours and scoped strictly to the region where they were created. Ideal for high-security individual sessions.
   - **Long-term keys (`ABSK...`):** Work across regions and are convenient for ongoing setups or team-wide [Managed Configuration](/docs/enterprise/managed-configuration) deployments (rotate them regularly and scope the underlying IAM policy to `AmazonBedrockLimitedAccess` or solely `bedrock:InvokeModel` and `bedrock:InvokeModelWithResponseStream`).

### 2. Configure the Amazon Bedrock preset in OpenDocBot

1. Open **OpenDocBot** in Word, Excel, or PowerPoint and click the **Settings** gear icon.
2. Under **Connection → Preset**, select **Amazon Bedrock**.
3. Enter your **Region** ID (for example, `eu-central-1` or `us-east-1`). OpenDocBot automatically derives the runtime endpoint: `https://bedrock-runtime.<region>.amazonaws.com`.
4. Paste your Bedrock API key.
5. Open the **Model** dropdown. OpenDocBot queries Bedrock's `ListFoundationModels` and `ListInferenceProfiles` endpoints and displays only `ACTIVE`, text-output, Converse-capable models and inference profiles (such as `eu.anthropic.claude-sonnet-4-6` or `nvidia.nemotron-super-3-120b`).
6. Click **Test Connection**, then **Apply**.

<div class="blog-demo">
  <LiteYouTube id="7X5c-64qp7A" title="OpenDocBot Connecting Amazon Bedrock" />
</div>

## How prompt caching works on Amazon Bedrock

OpenDocBot's `BedrockProvider` handles prompt caching automatically:

- On Bedrock models that support explicit cache checkpoints (such as Anthropic Claude on Bedrock), OpenDocBot injects `cachePoint` blocks on the system prompt and conversation prefix so multi-turn document editing sessions reuse cached tokens automatically.
- On Bedrock models that perform implicit caching automatically, no extra parameters are needed.

## Troubleshooting common AWS Bedrock issues

### 1. `403` or `400 NOT_AUTHORIZED: Your account is currently being verified`

If **Test Connection** returns a `403` or `NOT_AUTHORIZED` saying your account is being verified, this is an **AWS account-level gate**, not a broken API key or OpenDocBot bug. New AWS accounts or accounts using certain third-party foundation models on Bedrock for the first time undergo an automated verification check that usually clears within a few hours.

If `aws bedrock get-foundation-model-availability --region <region> --model-id <model-id>` still reports `NOT_AUTHORIZED` after a few hours, open an AWS Support case under **Account and billing** (which is free on all AWS support tiers) and ask them to complete Bedrock account verification.

### 2. Browser CORS block on certain networks

If your corporate environment or specific Bedrock endpoint blocks direct browser-origin CORS preflights from the Office task pane, deploy a [self-hosted OpenDocBot instance](/docs/selfhosting) and enable **Settings → Advanced → Proxy API requests through this server**. The container will forward the Bedrock request server-to-server over `/proxy/` while keeping everything inside your network.

### 3. Rolling out one Bedrock key to 30 users without sharing the key

Instead of giving employees individual AWS console access, self-host OpenDocBot behind your company's SSO ([Microsoft Entra ID](/docs/enterprise/entra-id), Okta, or Google) and set `OPENDOCBOT_MANAGED_CONFIG` on your server. Every signed-in employee gets the Bedrock connection automatically, and the API key stays hidden.

[**Install OpenDocBot from the Microsoft Marketplace**](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview) · [Read the Amazon Bedrock provider docs](/docs/providers/bedrock)
