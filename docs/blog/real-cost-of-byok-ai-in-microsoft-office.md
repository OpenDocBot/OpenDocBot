---
title: "What Does AI in Word and Excel Actually Cost When You Pay Per Token?"
description: "Detailed token arithmetic for real Microsoft Word, Excel, and PowerPoint tasks using your own OpenAI, Anthropic, Gemini, or DeepSeek API key in OpenDocBot."
pageClass: blog-post
date: "2026-11-18"
sidebar: false
outline: false
prev: false
next: false
---

# What Does AI in Word and Excel Actually Cost When You Pay Per Token?

By OpenDocBot · November 18, 2026

[Back to all posts](/blog/)

When you buy a subscription AI add-in for Microsoft Office, the price on the invoice is simple ($20 to $30 per user per month), and the underlying cost of the work is hidden.

When you switch to a **Bring-Your-Own-Key (BYOK)** agent like **OpenDocBot**, the software license is **$0 for up to 30 users**, and you pay your AI provider (OpenAI, Anthropic, Google Gemini, DeepSeek, AWS Bedrock, Microsoft Foundry, or OpenRouter) directly for the tokens you consume.

The first question every individual and finance lead asks before pasting an API key is: *"What will my monthly API bill actually look like?"*

Here is the real token math for Word, Excel, and PowerPoint agent tasks, including the effect of automatic prompt caching across multi-turn editing sessions.

<div class="blog-demo">
  <TokenCostCalculator />
</div>

## How tokens are counted inside an Office agent loop

A single page of English prose in Microsoft Word (roughly 500 words) is about **650 to 700 tokens**.

When you send a message in OpenDocBot, the input tokens consist of:

1. **System prompt & tool definitions (~2,500 to 4,000 tokens):** The instructions and JSON schemas for the active Office host (`word`, `excel`, or `powerpoint`).
2. **Initial document state:**
   - In **Word**, if the document is 5,000 characters or fewer (~1,200 tokens), the full text is included; for longer documents, the heading outline (up to 120 headings) and first 80 paragraphs (up to 200 characters each) are included, and the agent reads deeper sections on demand.
   - In **Excel**, the sheet list, dimensions, and a preview of the first 10 rows × 8 columns per sheet.
   - In **PowerPoint**, the presentation title, slide count, and shape summary for the first 20 slides.
3. **Your prompt, any highlighted selection, and any attached file text.**

When the agent takes 3 or 4 steps in a loop (for example: search for a clause → read the section → edit the paragraph → verify the document), the conversation history is sent on each step of the loop.

That is why **server-side prompt caching** is the single biggest driver of cost in an Office agent: with prompt caching active, steps 2, 3, and 4 of an agent loop pay **75% to 90% less** on the repeated system prompt and document prefix.

## Cost of 5 real Office jobs across 4 model tiers

Below is the approximate cost of five common Office workflows across four model tiers:

- **Tier 1 (Free / Local):** Local **Ollama** (`llama3.1`, `qwen3`) or **OpenRouter `:free`** models → **$0.00**.
- **Tier 2 (Value Reasoning):** **DeepSeek** (`deepseek-v4-flash` / chat) → fractions of a cent.
- **Tier 3 (Fast Workhorse):** **OpenAI GPT-5.6 Luna**, **Claude Haiku 4.5**, or **Gemini 3.5 Flash-Lite** → sub-cent to 2 cents.
- **Tier 4 (Frontier):** **Claude Sonnet 4.6**, **OpenAI GPT-5.6 Sol**, or **Gemini Pro** → 3 to 15 cents for heavy multi-step jobs.

| Real Office Workflow | Approx. Token Footprint (with Prompt Caching) | Tier 1 (Ollama / `:free`) | Tier 2 (DeepSeek) | Tier 3 (Luna / Haiku / Flash) | Tier 4 (Sonnet / GPT-5.6 Sol) |
|---|---|---|---|---|---|
| **1. Rewrite a selected 300-word paragraph in Word** | 4k in, 500 out (1 turn) | $0.00 | ~$0.0008 | ~$0.003 | ~$0.018 |
| **2. Summarize a 30-page Word report (~15,000 words) into a 1-page brief** | 22k in, 800 out (2 turns) | $0.00 | ~$0.004 | ~$0.012 | ~$0.075 |
| **3. Review a 15-page NDA in Suggestion Mode and place 8 native Word comments** | 14k fresh, 65k cached, 2.5k out (6 tool turns) | $0.00 | ~$0.009 | ~$0.025 | ~$0.140 |
| **4. Clean a 500-row Excel sheet, fix dates/numbers, and add `SUMIFS` summary** | 9k fresh, 28k cached, 2k out (4 tool turns) | $0.00 | ~$0.005 | ~$0.014 | ~$0.080 |
| **5. Build a 6-slide PowerPoint deck from an attached Word memo and run a layout audit** | 12k fresh, 45k cached, 4.5k out (6 tool turns) | $0.00 | ~$0.008 | ~$0.024 | ~$0.135 |

<div class="blog-demo">
  <HeroDemo initial="provider" :show-tabs="false" />
</div>

## 4 habits that cut your Office token bill in half

1. **Select the text you want changed before typing:** When you highlight a paragraph in Word or a cell range in Excel before sending your prompt, OpenDocBot passes your highlighted selection. The model edits that exact passage immediately instead of spending 3 steps searching the document.
2. **Use Suggestion Mode or targeted edits instead of regenerating whole documents:** Output tokens cost 3x to 5x more than input tokens on almost every provider. Asking the agent to place margin comments or surgically edit 3 sentences costs a fraction of asking a browser chatbot to regurgitate a 20-page document.
3. **Keep detailed checklists in Skills (`SKILL.md`), not in Custom Instructions:** Custom Instructions are sent on every turn. Skills only send their 1-line description until they are invoked, keeping your baseline prompt lean.
4. **Match the model to the job:** Use a fast workhorse model (`gpt-5.6-luna`, `claude-haiku-4-5`, `gemini-3.5-flash-lite`, or `deepseek-v4-flash`) for routine formatting, translation, and spreadsheet cleanup, and switch to a frontier model when redlining a complex contract.

[**Install OpenDocBot from the Microsoft Marketplace**](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview) · [Read the Prompt Caching guide](/docs/providers/#prompt-caching)
