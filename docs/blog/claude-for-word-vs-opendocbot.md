---
title: "Claude for Word vs OpenDocBot: Two Ways to Run Anthropic Models in Office"
description: "Compare Anthropic's official Claude for Word add-in with running Claude via your Anthropic Console or AWS Bedrock API key in OpenDocBot."
pageClass: blog-post
date: "2026-12-08"
sidebar: false
outline: false
prev: false
next: false
---

# Claude for Word vs OpenDocBot: Two Ways to Run Anthropic Models in Office

By OpenDocBot · December 8, 2026

[Back to all posts](/blog/)

For long-form prose, contract redlining, and structural document review, Anthropic's Claude models are hard to beat. Today there are two distinct ways to run Claude inside Microsoft Word, Excel, and PowerPoint:

1. **Claude for Word:** Anthropic's official first-party add-in, available on paid Claude subscriptions (Pro, Max, Team, and Enterprise).
2. **OpenDocBot:** A source-available, client-side Office agent where you connect your own **Anthropic Console API key**, **Amazon Bedrock API key**, or **OpenRouter key**, and pay per token.

If you are deciding between a $20+/month subscription per seat and a Bring Your Own Key (BYOK) workflow, here is how the two compare in practice.

## Feature & architecture comparison

| Feature | Claude for Word (Anthropic) | OpenDocBot + Claude API / Bedrock |
|---|---|---|
| **Required plan** | Paid Claude plan ($20/mo Pro, Max, Team, or Enterprise). No free plan. | Free up to 30 users. Pay only for the API tokens you consume. |
| **Accepts Anthropic API keys (`sk-ant-...`)** | No (account login only). | Yes, direct to `https://api.anthropic.com/v1/messages`. |
| **Accepts AWS Bedrock Claude models** | No. | Yes (`bedrock-runtime.<region>.amazonaws.com`, including EU/US inference profiles). |
| **Prompt caching control** | Managed internally by Anthropic. | Explicit **Cache TTL** selector in Settings (`5m` free refresh vs `1h` extended TTL). |
| **Switch to OpenAI, Gemini, DeepSeek, or Ollama** | No (Claude only). | Yes, switch presets anytime inside the same task pane. |
| **Review mode** | Tracked changes and comment thread replies. | **Suggestion Mode** (read-only native Word/Excel comments) + **Human in the Loop** approval cards + Word Track Changes. |
| **Skills & persistence** | Cloud-stored skills (subject to account sync). | Local `SKILL.md` library following the open [Agent Skills](https://agentskills.io) format; export/import as `.zip`. |
| **External MCP servers** | Not exposed in the Word add-in. | Built-in Streamable HTTP **MCP** client with per-call approval gates. |

<div class="blog-demo">
  <HeroDemo initial="provider" :show-tabs="false" />
</div>

## Why API-based Claude in Word often wins for teams

### 1. Run Claude through Amazon Bedrock for EU data residency or AWS credits

Many European companies and regulated enterprises cannot send document text to a US consumer SaaS endpoint, or they already have AWS enterprise commitments and AWS Activate credits.

Claude for Word only connects to Anthropic's first-party cloud accounts. In **OpenDocBot**, you can select the **Amazon Bedrock** preset, enter an EU region such as `eu-central-1` (Frankfurt) or `eu-north-1` (Stockholm), and pick an EU inference profile like `eu.anthropic.claude-sonnet-4-6`. Your Word, Excel, and PowerPoint traffic goes straight from the user's machine to AWS in that region.

### 2. Tunable server-side prompt caching (`5m` vs `1h`)

When an AI agent edits a long Word document across 10 or 15 turns, the system prompt, tool definitions, and conversation prefix get sent on every turn. Without prompt caching, you pay full input token prices every time.

OpenDocBot's Anthropic provider automatically places server-side cache breakpoints on the system prompt and conversation history, and gives you explicit control over Anthropic's **Cache TTL** in **Settings → Advanced**:

- **`5m` (default):** Refreshes at no extra write cost as long as you send a message within 5 minutes. Ideal for active drafting and editing sessions.
- **`1h`:** Survives longer pauses while you read a 40-page contract or discuss a clause on a call (cache writes cost 2x, cached reads drop by up to 90%).

### 3. Per-action Human in the Loop approval

When reviewing a high-stakes document, you want to know whether the AI is about to read a section or rewrite it.

In OpenDocBot, reading and searching the document run immediately. When **Human in the Loop** is enabled, any proposed document change pauses and shows an approval card in the sidebar. If you click **Reject**, OpenDocBot tells Claude the change was rejected so it can adjust its plan without touching your file.

If you want zero risk of content changes, turn on **Suggestion Mode** in the toolbar: all editing is removed from what the model can do, and Claude can only attach native Word review comments to exact text matches.

<div class="blog-demo">
  <HeroDemo initial="hitl" :show-tabs="false" />
</div>

### 4. Portable `SKILL.md` files that do not disappear on Windows updates

OpenDocBot stores your reusable procedures as standard [Agent Skills](https://agentskills.io) (`SKILL.md` files with YAML frontmatter) in local storage, and lets you export your entire library to `opendocbot-skills.zip`. The exact same `SKILL.md` file works in Word, Excel, PowerPoint, Claude Code, and Cursor.

### 5. Pay for tokens, not idle seats

If you have a 15-person firm where 3 people use Claude heavily every day and 12 people use it twice a week to review a memo, buying 15 Claude Team seats costs $375 to $450 every month. Connecting an Anthropic API key in OpenDocBot (via [self-hosted Managed Configuration](/docs/enterprise/managed-configuration) so nobody sees the raw key) costs $0 in OpenDocBot license fees for up to 30 users, and you only pay Anthropic for the tokens your team actually uses.

## How to connect Claude to Word in 60 seconds

1. [Install OpenDocBot from the Microsoft Marketplace](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview).
2. Open the task pane, click **Settings**, and select the **Anthropic Claude** preset (or **Amazon Bedrock** if you run Claude on AWS).
3. Create an API key at `https://console.anthropic.com/settings/keys`, paste it in, and select your preferred Claude model from the dropdown.
4. Click **Test Connection**, then **Apply**.

<div class="blog-demo">
  <LiteYouTube id="4FMEw00J9_w" title="OpenDocBot Connecting Anthropic Claude" />
</div>

See the [Anthropic Claude setup guide](/docs/providers/anthropic) and [Amazon Bedrock setup guide](/docs/providers/bedrock) for details.

For spreadsheets and slides, see [Claude for Excel vs OpenDocBot](/blog/claude-for-excel-vs-opendocbot) and [Claude for PowerPoint vs OpenDocBot](/blog/claude-for-powerpoint-vs-opendocbot).
