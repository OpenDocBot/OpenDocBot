---
title: "Rolling Out a Shared AI Add-in to 30 Users for Free with Microsoft Entra ID SSO"
description: "How IT administrators deploy a self-hosted OpenDocBot instance behind Microsoft Entra ID (Azure AD) Single Sign-On and push one managed API key to the whole team."
pageClass: blog-post
date: "2026-11-12"
sidebar: false
outline: false
prev: false
next: false
---

# Rolling Out a Shared AI Add-in to 30 Users for Free with Microsoft Entra ID SSO

By OpenDocBot · November 12, 2026

[Back to all posts](/blog/)

When a 15-person or 30-person company decides to adopt a Bring-Your-Own-Key (BYOK) Office add-in instead of paying $30/user/month for Microsoft 365 Copilot, the IT administrator immediately faces two operational questions:

1. *"How do I restrict access so only members of our approved Microsoft Entra ID security group can open the add-in?"*
2. *"How do I configure the AI provider, model, and corporate API key once for everyone, so employees don't have to paste API keys into Settings?"*

Many software vendors lock Single Sign-On (SSO) and centralized configuration behind a "Contact Sales" Enterprise tier (often called the "SSO tax").

In **OpenDocBot**, self-hosting, **OIDC Single Sign-On (including Microsoft Entra ID)**, and **Managed Configuration** are included in the **free tier for up to 30 users**. Above 30 users, commercial plans start at €5,000/year for up to 100 users, with the exact same feature set.

Here is the complete 15-minute runbook for deploying OpenDocBot behind Microsoft Entra ID.

<div class="blog-demo">
  <SelfHostDiagram />
</div>

## Step 1: Register the application in Microsoft Entra ID

1. In the **Microsoft Entra admin center**, go to **Identity → Applications → App registrations → New registration**.
2. Name the app `OpenDocBot`, choose **Accounts in this organizational directory only (Single tenant)**, and set the **Redirect URI** (Web) to:
   ```text
   https://addin.yourcompany.com/auth/callback
   ```
3. Copy the **Application (client) ID** and the **Directory (tenant) ID** from the Overview blade.
4. Under **Certificates & secrets → New client secret**, create a secret and copy its **Value**.
5. **Optional group restriction:** If you want to limit OpenDocBot to specific Entra groups (for example, your `AI-Pilot` group), go to **Token configuration → Add groups claim**, select **Security groups**, and copy the Object ID of your target group.

For screenshots of every Entra blade, see our [Microsoft Entra ID setup guide](/docs/enterprise/entra-id).

## Step 2: Run `./setup.sh` on your server

Clone OpenDocBot onto your Linux host or VM and run the setup wizard:

```bash
git clone https://github.com/OpenDocBot/OpenDocBot.git
cd OpenDocBot
./setup.sh
```

<div class="blog-demo">
  <TerminalDemo />
</div>

Enter your hostname (`addin.yourcompany.com`), provide your TLS certificate (such as Let's Encrypt or your corporate certificate), and enter your Entra ID OIDC values when prompted:

- **Issuer URL:** `https://login.microsoftonline.com/<YOUR-TENANT-ID>/v2.0`
- **Client ID:** Your Entra Application ID
- **Client Secret:** Your Entra Client Secret
- **Allowed Groups (optional):** Comma-separated Entra Group Object IDs

## Step 3: Add your Managed Configuration to `.env`

To pre-configure the AI provider, model, and API key for every signed-in employee, add `OPENDOCBOT_MANAGED_CONFIG` to `.env`:

```dotenv
OPENDOCBOT_MANAGED_CONFIG={"presetId":"openai","baseUrl":"https://api.openai.com/v1","apiKey":"sk-proj-...","model":"gpt-5.6-luna","allowResponseStorage":false}
```

*(You can include any setting you want to lock, such as `"hitlEnabled": true` or `"customInstructions": "..."`. Any setting you omit remains editable by the user.)*

Restart the container:

```bash
docker compose up -d
```

When an employee opens OpenDocBot in Word, Excel, or PowerPoint:

- They sign in once with their Microsoft work account via Entra ID.
- The add-in loads your managed configuration automatically.
- Forced fields appear greyed out with a *"Managed by your administrator"* badge, the raw API key is hidden, and configuration export is disabled.

## Step 4: Deploy `dist/manifest.xml` in the Microsoft 365 Admin Center

The setup script generated `dist/manifest.xml` pointing to `https://addin.yourcompany.com`.

1. Open the **Microsoft 365 admin center** (`admin.microsoft.com`) and go to **Settings → Integrated apps → Upload custom apps**.
2. Upload `dist/manifest.xml` and assign it to your target Microsoft Entra security group.

Within a few hours, the **OpenDocBot** ribbon button appears automatically in Word, Excel, and PowerPoint for everyone in that group, pre-connected and ready to use.

[**Read the Self-Hosting Guide**](/docs/selfhosting) · [**Microsoft Entra ID SSO Docs**](/docs/enterprise/entra-id) · [**Managed Configuration Docs**](/docs/enterprise/managed-configuration)
