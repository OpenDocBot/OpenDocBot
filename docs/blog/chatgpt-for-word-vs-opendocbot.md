---
title: "ChatGPT for Word vs OpenDocBot: Account Subscription vs Your Own API Key"
description: "An honest technical comparison between OpenAI's official ChatGPT for Word add-in and OpenDocBot for Microsoft Word, Excel, and PowerPoint."
pageClass: blog-post
date: "2026-12-09"
sidebar: false
outline: false
prev: false
next: false
---

# ChatGPT for Word vs OpenDocBot: Account Subscription vs Your Own API Key

By OpenDocBot · December 9, 2026

[Back to all posts](/blog/)

In September 2026, OpenAI added Microsoft Word support to its official **ChatGPT** add-in on the Microsoft Marketplace, joining its existing Excel and PowerPoint views. Because it is available on every ChatGPT plan, including Free, it is now the first add-in many people try.

However, if you work with confidential client documents, use an OpenAI API organization with Zero Data Retention (ZDR) or a HIPAA BAA, want to switch between OpenAI and Claude or Gemini, or need predictable edit controls like Suggestion Mode and Human in the Loop, OpenAI's consumer/workspace add-in has important constraints.

Here is a side-by-side technical comparison of **ChatGPT for Word** and **OpenDocBot**, based on OpenAI's published Help Center documentation and OpenDocBot's source-available codebase.

## Side-by-side comparison

| Capability | ChatGPT for Word (OpenAI) | OpenDocBot |
|---|---|---|
| **Authentication & billing** | ChatGPT account login (Free, Plus, Pro, Business, Enterprise). Consumes plan token credits shared with Codex. | Bring Your Own API Key (OpenAI Platform, Anthropic, Gemini, Bedrock, Foundry, DeepSeek, OpenRouter) or local Ollama. |
| **Model choice** | OpenAI models only (Free/Go locked to GPT-5.6 Luna; Plus/Pro pick from 4 OpenAI models). | Any model from 8+ providers, plus local models and custom gateways. |
| **Local reference files** | Cannot read other local files on your PC (must paste text or use cloud connectors). | Drag-and-drop up to 5 local files (`.pdf`, `.docx`, `.xlsx`, `.pptx`, `.csv`, `.md`), parsed locally in the browser, including local Tesseract OCR for scanned PDFs. |
| **Review comments (Suggestion Mode)** | Undocumented how or whether it places native comments. | Dedicated **Suggestion Mode** toggle that disables all editing and places anchored native Word comments. |
| **Per-edit approval gate** | No per-action approval gate (OpenAI warns to save a copy before large changes). | **Human in the Loop** pauses every document change with an approval card (`Approve` / `Reject`). |
| **Skills portability** | ChatGPT web skills and memory do not carry over to the add-in. | Open `SKILL.md` standard ([Agent Skills](https://agentskills.io)); import/export `.zip` packs across Word, Excel, PowerPoint, Claude Code, and Cursor. |
| **External tool plugins / MCP** | Plugins are not supported in ChatGPT for Word. | Built-in Streamable HTTP **MCP** client (GitHub, Linear, Notion, DeepWiki, or custom internal servers). |
| **Source code auditability** | Closed source. | Source-available on [GitHub](https://github.com/OpenDocBot/OpenDocBot) under a fair-code license. |

<div class="blog-demo">
  <HeroDemo initial="word" :show-tabs="false" />
</div>

<div class="blog-demo">
  <LiteYouTube id="EDmvTnUjdJk" title="OpenDocBot Connecting OpenAI" />
</div>

## 5 differences that matter in daily work

### 1. API organization keys vs ChatGPT consumer logins

Many regulated practices (law firms, clinical psychologists, healthcare providers, and financial advisors) have signed an API Business Associate Agreement (BAA) or enterprise data agreement with OpenAI on `platform.openai.com`, with Zero Data Retention enabled at the project level.

ChatGPT for Word does **not** take a `platform.openai.com` API key. It requires a user login to a ChatGPT plan. As several security reviews have noted, an employee on a work laptop can easily sign into ChatGPT for Word using a personal Free or Plus account, where data retention and model-training defaults differ from your corporate API organization.

In OpenDocBot, you connect your OpenAI Platform API key directly (or lock it for your whole team via [Managed Configuration](/docs/enterprise/managed-configuration)). Requests go straight from Word to your OpenAI organization, with no third-party backend in between.

### 2. Local file attachments and scanned PDFs

OpenAI's documentation for ChatGPT for Word notes a frustrating limitation: *it can work with your open document, but it cannot reference other files on your computer.* If you are drafting a motion or a consulting report in Word and want the AI to pull numbers from a local `.xlsx` budget or a scanned `.pdf` contract on your desktop, ChatGPT for Word asks you to copy-paste the text manually or configure enterprise cloud connectors.

In OpenDocBot, you drop up to 5 local files (up to 25 MB each) right onto the chat pane:

- `.docx`, `.xlsx`, `.pptx`, `.odt`, `.ods`, `.odp`, `.rtf`, `.pdf`, `.csv`, `.json`, and `.md` files are converted to Markdown **locally inside your browser**.
- If a PDF is a flat scan with no text layer, OpenDocBot flags it and gives you a **Run OCR** button that runs Tesseract locally at 300 DPI.

Only the extracted text is sent to your configured model along with your prompt.

### 3. Controlling unintended document edits

OpenAI's Marketplace listing includes a blunt warning: *ChatGPT can make unintended edits, including editing or deleting content. Save a copy of important work before making substantial changes.*

OpenDocBot gives you two architectural guardrails so you do not have to gamble on a prompt:

- **Human in the Loop:** Every time the model proposes a document change, execution pauses and an **approval card** shows you what the agent wants to do. Click **Approve** to run it, or **Reject** to tell the model to try a different approach.
- **Suggestion Mode:** When you are reviewing a sensitive contract or report, click the Suggestion Mode icon in the toolbar. All editing is removed from what the model can do and hard-blocked. The agent can only attach native Word review comments anchored to exact, unique text matches.

<div class="blog-demo">
  <HeroDemo initial="hitl" :show-tabs="false" />
</div>

### 4. Shared credit allowances vs raw token pricing

On ChatGPT Plus and Pro, using ChatGPT for Word draws from the same shared usage allowance as Codex and other premium features, billed internally at model token rates. Heavy document rewriting can eat into your coding or research budget without an obvious dollar figure attached.

With OpenDocBot, you pay your provider's raw API rate per token, with automatic server-side prompt caching enabled for OpenAI, DeepSeek, and OpenRouter (and configurable caching for Anthropic and Gemini). A typical 10-page document summary costs well under a cent on modern flash/mini models and a few cents on frontier models.

### 5. Multi-provider freedom (Claude, Gemini, OpenAI, and Ollama in one pane)

No single lab wins every task. Many writers prefer **Claude Sonnet/Opus** for prose and contract redlining, **OpenAI GPT** for structured reasoning, **Gemini** for massive context windows, and **Ollama** when a document is under a strict NDA and cannot leave the laptop.

ChatGPT for Word locks you to OpenAI. OpenDocBot lets you switch between all of them in two clicks from the same sidebar.

## When to pick which

- **Pick ChatGPT for Word** if you already pay for a ChatGPT subscription, only want OpenAI models, do not need local file attachments or MCP tools, and are comfortable with ChatGPT's account-level data terms.
- **Pick OpenDocBot** if you want to use your own API keys (or local Ollama models), want your OpenAI API organization and BAA to apply directly, want to switch between Claude, GPT, Gemini, and DeepSeek, or want Human in the Loop approval and Suggestion Mode.

OpenDocBot is free for individuals and teams of up to 30 users.

For spreadsheets and slides, see [ChatGPT in Excel](/blog/chatgpt-in-excel) and [ChatGPT in PowerPoint](/blog/chatgpt-in-powerpoint).

[**Install OpenDocBot from the Microsoft Marketplace**](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview) · [Read the Quickstart](/docs/quickstart)
