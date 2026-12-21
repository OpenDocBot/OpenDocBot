---
title: "Using Your Azure OpenAI and Microsoft Foundry Deployments in Word, Excel, and PowerPoint"
description: "Connect your existing Microsoft Foundry (ai.azure.com) or Azure OpenAI model deployments directly to Word, Excel, and PowerPoint with OpenDocBot."
pageClass: blog-post
date: "2026-11-16"
sidebar: false
outline: false
prev: false
next: false
---

# Using Your Azure OpenAI and Microsoft Foundry Deployments in Word, Excel, and PowerPoint

By OpenDocBot · November 16, 2026

[Back to all posts](/blog/)

Thousands of companies already have **Microsoft Azure** enterprise commitments (MACC) or **Microsoft for Startups Founders Hub** credits, and have deployed GPT, DeepSeek, or Llama models inside **Microsoft Foundry** (`ai.azure.com`, formerly Azure AI Studio / Azure OpenAI Service).

Yet when those teams want to use their Azure-deployed models inside Microsoft Word, Excel, and PowerPoint, they discover that Microsoft 365 Copilot is a completely separate per-seat subscription ($30/user/month) that does not draw from their Azure Foundry deployments.

With **OpenDocBot**, you can connect your existing Microsoft Foundry or classic Azure OpenAI deployment directly to Word, Excel, and PowerPoint in two minutes, at zero per-seat license cost for up to 30 users.

<div class="blog-demo">
  <SelfHostDiagram />
</div>

## How OpenDocBot connects to Microsoft Foundry's v1 API

Microsoft Foundry recommends its unified, OpenAI-compatible **v1 API** (`/openai/v1`), which eliminates the old dated `?api-version=2024-...` query strings.

OpenDocBot includes a dedicated **Microsoft Foundry** preset that normalizes whatever URL you copy from the Azure / Foundry portal:

1. Whether you paste `https://<resource>.services.ai.azure.com`, `https://<resource>.openai.azure.com`, or a full `/openai/v1/chat/completions?api-version=...` string, OpenDocBot normalizes it to the canonical v1 base:
   ```text
   https://<resource>.services.ai.azure.com/openai/v1
   ```
   (or `https://<resource>.openai.azure.com/openai/v1` for classic Azure OpenAI resources).

## Step-by-step setup

1. Open the [Microsoft Foundry portal](https://ai.azure.com) and deploy the model you want to use in Office.
2. Copy three values from the portal:
   - Your resource **Endpoint URL**
   - One of its **API Keys**
   - The exact **Deployment name** (for example, `gpt-5-6-sol-prod` or `DeepSeek-V4-Flash`).
3. In Word, Excel, or PowerPoint, open **OpenDocBot → Settings → Connection** and select the **Microsoft Foundry** preset.
4. Paste your **Endpoint URL** and **API Key**.
5. In the **Model** field, type your exact **deployment name** (not the generic base model name, unless they are identical).
6. Click **Test Connection**, then **Apply**.

<div class="blog-demo">
  <LiteYouTube id="sWb9lHCYnkY" title="OpenDocBot Connecting Microsoft Foundry" />
</div>

::: tip What if my Foundry model only supports `/chat/completions`?
By default, OpenDocBot uses the Responses API (`/openai/v1/responses`). If you deployed a non-OpenAI model in Foundry that only exposes `/chat/completions`, open **Settings → Advanced** and enable **Use old /chat/completions endpoint**.
:::

## Deploying one Azure Foundry endpoint to your whole team with Entra ID SSO

Since your organization is already on Azure and Microsoft 365, rolling out OpenDocBot to your team takes advantage of the infrastructure you already run:

1. Spin up a small Linux VM or container instance in Azure and run `./setup.sh` from the [OpenDocBot repository](https://github.com/OpenDocBot/OpenDocBot).
2. Follow our [Microsoft Entra ID SSO guide](/docs/enterprise/entra-id) to register an Entra app with the callback `https://<your-host>/auth/callback` and restrict access to an Entra security group (`OPENDOCBOT_OIDC_ALLOWED_GROUPS`).
3. Set `OPENDOCBOT_MANAGED_CONFIG` in `.env` with your Foundry endpoint, deployment name, and key:
   ```dotenv
   OPENDOCBOT_MANAGED_CONFIG={"presetId":"foundry","baseUrl":"https://my-org.services.ai.azure.com/openai/v1","apiKey":"...","model":"gpt-5-6-sol-prod"}
   ```
4. Upload the generated `dist/manifest.xml` to the **Microsoft 365 Admin Center** (`Settings → Integrated apps`).

Every employee in your allowed Entra group gets OpenDocBot in Word, Excel, and PowerPoint automatically, authenticated via Entra ID and billed straight to your existing Azure subscription.

[**Install OpenDocBot from the Microsoft Marketplace**](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview) · [Read the Microsoft Foundry setup guide](/docs/providers/foundry)
