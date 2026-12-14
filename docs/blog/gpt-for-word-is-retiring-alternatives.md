---
title: "GPT for Word Retired on December 11, 2026: What to Use Instead"
description: "Talarian shut down GPT for Word on December 11, 2026 to focus on Autosheet. Compare replacement add-ins for Microsoft Word, especially if you bring your own API key."
pageClass: blog-post
date: "2026-12-11"
sidebar: false
outline: false
prev: false
next: false
---

# GPT for Word Retired on December 11, 2026: What to Use Instead

By OpenDocBot · December 11, 2026

[Back to all posts](/blog/)

On December 11, 2026, Talarian shut down **GPT for Word** and **GPT for Docs**. The company rebranded its product line to **Autosheet** and decided to focus exclusively on Microsoft Excel and Google Sheets.

If you open the old add-in inside Microsoft Word today, you get a retirement notice telling you how to uninstall it and pointing you to Excel. If your daily work happens in Word (contracts, clinical evaluations, consulting reports, proposals, or long-form technical drafts), any remaining credits in your Autosheet space no longer help you inside Word.

Here is a practical breakdown of your replacement options, depending on how you used GPT for Word.

## Why did people use GPT for Word in the first place?

Most users picked GPT for Word for three specific reasons:

1. **Bring your own API key (BYOK):** You could plug in an OpenAI, Anthropic, Azure, or local Ollama endpoint and pay raw API token rates instead of buying another $20 to $30 monthly seat subscription.
2. **Model choice:** You could switch between OpenAI, Claude, DeepSeek, or local models inside the same Word sidebar.
3. **In-document control:** You could highlight a paragraph, include your selection in the prompt, keep your custom instructions, and preserve headings, lists, and tables when applying edits.

When choosing a replacement, the first question to answer is whether you want to keep using your own API keys or move to a vendor-locked monthly subscription.

<div class="blog-demo">
  <HeroDemo initial="provider" :show-tabs="false" />
</div>

## The 4 realistic replacements in December 2026

| Feature | OpenDocBot | ChatGPT for Word | Claude for Word | Copilot |
|---|---|---|---|---|
| Word, Excel, PowerPoint | ✅ | ✅ | ✅ | ✅ |
| Bring your own API key | ✅ | ❌ | ❌ | ❌ |
| Model choice | ✅ 8+ providers | ❌ OpenAI only | ❌ Claude only | ❌ Microsoft only |
| Client-side, no proxy | ✅ | ❌ | ❌ | ❌ |
| Suggestion mode | ✅ Comments | ◐ Undocumented | ✅ Tracked changes | ✅ |
| Per-edit approvals | ✅ | ❌ | ◐ | ◐ |
| Skills | ✅ Portable | ◐ Add-in only | ◐ Account | ◐ Tenant |
| MCP tools | ✅ Built-in | ❌ | ❌ | ❌ |
| Local files & OCR | ✅ Local + OCR | ❌ Open doc only | ◐ Cloud | ◐ Cloud |
| SSO | ✅ Self-host | ◐ Workspace | ◐ Team/Ent. | ✅ Entra ID |
| Managed config | ✅ Self-host | ◐ Admin | ◐ Admin | ◐ Admin |
| Price | Free ≤30 + API tokens | Free–$20/mo | From $20/mo | $30/user/mo |

<p class="pricing-note">Legend: ✅ yes · ◐ partial or plan-dependent · ❌ no. OpenDocBot SSO and managed configuration are included with self-hosting for up to 30 users.</p>

### 1. OpenDocBot (Best for teams, privacy, price, and no vendor lock-in)

If you used GPT for Word with your own OpenAI, Anthropic, Azure, OpenRouter, or Ollama setup, **OpenDocBot** is the direct replacement. It is also the strongest option for teams that need shared administration, strict data privacy, lower per-user cost, and a way to avoid vendor lock-in.

OpenDocBot is a Microsoft Marketplace add-in for Word, Excel, and PowerPoint. You paste the exact same API key you already have into Settings, pick your model, and keep working. There is no OpenDocBot backend server sitting between Word and your provider: requests go straight from your Office WebView to the API endpoint you configure.

Where GPT for Word was primarily a prompt-and-insert sidebar, OpenDocBot runs a full document agent:

- **In-place structural edits:** It reads your document outline and your highlighted selection, then edits paragraphs, lists, and tables while preserving your existing Word styles.
- **Human in the Loop:** When enabled, every edit shows an approval card before touching the document.
- **Suggestion Mode:** Flip one toggle in the toolbar and the agent becomes strictly read-only, leaving native Word review comments anchored to exact passages instead of modifying text.
- **Local PDF OCR and file attachments:** Drop `.pdf`, `.docx`, `.xlsx`, or `.csv` reference files into the chat. Even scanned, image-only PDFs are OCR'd locally in your browser using Tesseract, so nothing is uploaded to a third-party OCR service.
- **Free up to 30 users:** Individuals and teams up to 30 people get the full product (including self-hosting, SSO, and managed configuration) at zero license cost.

### 2. ChatGPT for Word (Best if you already pay for ChatGPT Plus/Team and only want OpenAI)

OpenAI launched its official Word add-in in September 2026 inside the unified ChatGPT for Microsoft 365 listing. It works across Free, Plus, Pro, Business, and Enterprise accounts.

**The catch for former GPT for Word users:** It does not accept an OpenAI Platform API key. You sign in with a consumer or workspace ChatGPT account, and usage draws from your plan's shared credit allowance (the same pool used by Codex and other features). If you rely on a direct OpenAI API organization with a signed HIPAA Business Associate Agreement (BAA) and Zero Data Retention (ZDR), consumer ChatGPT accounts do not use that API key.

### 3. Claude for Word (Best if your team is standardized on paid Claude plans)

Anthropic's official add-in is available on paid Claude plans (Pro, Max, Team, and Enterprise). It is strong on long-context prose, contract redlining, and replying to comment threads.

**The catch:** There is no free tier, no BYOK support for Anthropic Console API keys or AWS Bedrock keys, and you cannot switch to OpenAI, Gemini, DeepSeek, or a local Ollama model when a task calls for a different model.

### 4. Microsoft 365 Copilot (Best if your enterprise already bought seats)

If your company already pays for Microsoft 365 Copilot licenses, it is built right into the Word ribbon and connects to SharePoint, OneDrive, and Outlook via Microsoft Graph. For independent professionals and small teams, however, paying $20 to $30 per user every month on top of Microsoft 365 is steep compared to $2 to $4 per month in raw API tokens.

<div class="blog-demo">
  <TokenCostCalculator />
</div>

## How to switch from GPT for Word in 3 minutes

If you already have an API key from OpenAI, Anthropic, Google Gemini, DeepSeek, or OpenRouter:

1. **Install OpenDocBot** from the [Microsoft Marketplace](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview) (or via **Home → Add-ins** inside Word).
2. Open the task pane, click the **Settings** gear icon, and select your provider preset.
3. Paste your existing API key, pick your model from the dropdown, click **Test Connection**, and click **Apply**.
4. Copy any persistent style rules you kept in GPT for Word into **Settings → Behavior → Custom Instructions**.

<div class="blog-demo">
  <HeroDemo initial="word" :show-tabs="false" />
</div>

## Next steps

- Read the step-by-step [GPT for Word to OpenDocBot migration guide](/blog/migrating-from-gpt-for-word-to-opendocbot) for a complete feature mapping.
- Check the [Quickstart documentation](/docs/quickstart) to set up your first provider.
- Need to deploy one shared API key to your whole team without users seeing the key? See [Self-hosting with SSO and Managed Configuration](/blog/selfhosting-opendocbot).

[**Install OpenDocBot from the Microsoft Marketplace**](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview)
