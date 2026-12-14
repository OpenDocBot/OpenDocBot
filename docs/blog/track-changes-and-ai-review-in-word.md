---
title: "Reviewing AI Edits in Microsoft Word: Suggestion Mode, Approval Gates, and Track Changes"
description: "Three ways to prevent an AI agent from silently overwriting your Microsoft Word document: read-only Suggestion Mode, Human-in-the-Loop approval cards, and native Track Changes."
pageClass: blog-post
date: "2026-12-05"
sidebar: false
outline: false
prev: false
next: false
---

# Reviewing AI Edits in Microsoft Word: Suggestion Mode, Approval Gates, and Track Changes

By OpenDocBot · December 5, 2026

[Back to all posts](/blog/)

The biggest reason professionals hesitate to give an AI add-in write access to a live Microsoft Word file is simple: **silent collateral damage**.

You ask an AI to tighten the wording in Section 4.2, and it quietly rewrites a defined term, deletes a cross-reference, or flattens your custom multilevel numbering. In a 40-page contract, forensic report, or technical specification, hunting for unannounced changes takes longer than editing the paragraph by hand.

In **OpenDocBot**, you do not have to trust the model blindly. You have three distinct layers of review control, and you can combine them depending on the document's risk level.

<div class="blog-demo">
  <HeroDemo initial="hitl" :show-tabs="false" />
</div>

## Comparing the 3 review layers

| Control Layer | Can the AI modify document text? | How you review changes | Best for |
|---|---|---|---|
| **1. Suggestion Mode** (toolbar toggle) | **No** (editing is removed and hard-blocked) | Native Word review comments in the margin, anchored to exact text passages | Contract review, counterparty drafts, clinical/forensic QA, peer review |
| **2. Human in the Loop** (`Settings → Behavior`) | **Only after you click Approve** on each proposed change | Interactive approval card in the sidebar before any edit executes | Active drafting, formatting, list restructuring, and table creation |
| **3. Native Word Track Changes** (`Review → Track Changes`) | **Yes, recorded as Word revisions** | Word's built-in redlines (`Accept` / `Reject` in the Review tab) | Sending redlined `.docx` files back to clients or opposing counsel |

## Layer 1: Suggestion Mode (strictly read-only review comments)

When you turn on **Suggestion Mode** (click the comment-bubble icon in the toolbar next to **Clear conversation**, or toggle it in **Settings → Behavior**), OpenDocBot changes the agent's capabilities at the code level:

1. **Every content-modifying capability is stripped:** OpenDocBot removes all editing and code-execution capabilities from the model, and hard-blocks them at runtime even if a model attempts to call them.
2. **The agent can only leave and remove comments:** Instead of changing your words, the model can only add comments anchored to existing text.
3. **Exact single-match anchoring:** To prevent comments from landing on the wrong paragraph, the comment's target text must match an existing passage in your document **exactly and in a single place**. If the phrase matches zero times or multiple times, OpenDocBot returns an error and forces the model to supply a more specific anchor phrase.
4. **Session provenance for cleanup:** If you ask the agent to withdraw or revise one of its own comments during the session, it can remove that comment. It can **never** delete comments created by you or other human reviewers.

Because comments do not alter document text or formatting, Suggestion Mode never triggers Human in the Loop prompts: the agent can scan an entire agreement and drop 12 margin comments in one pass while your underlying text remains 100% untouched.

## Layer 2: Human in the Loop (approval cards)

When you actually want the agent to rewrite sections, build tables, or fix formatting, enable **Human in the Loop** in **Settings → Behavior**.

- **Read actions run freely:** The agent can inspect your document and search for text without interrupting you.
- **Write actions pause for your verdict:** As soon as the agent proposes an edit, the loop pauses and displays an **approval card** right above the chat input showing the action title and the exact changes.
- **Approve or Reject:** Click **Approve** and the change runs against your document. Click **Reject** and OpenDocBot sends your rejection back to the model so it can ask a clarifying question or try a safer edit.

## Layer 3: Combining OpenDocBot with Word's Track Changes

Because OpenDocBot modifies your document through standard `Office.js` APIs inside your open Word session, it works naturally with Word's built-in **Track Changes** feature:

1. In Word, open the **Review** tab and switch **Track Changes** to **On** (or **For Everyone**).
2. Prompt OpenDocBot to revise a clause, update numbers across a report, or tighten a section.
3. Word records every insertion and deletion made by OpenDocBot's tools as a standard redline revision that you (or your counterparty) can step through with **Previous / Next → Accept / Reject**.

::: tip Which combination should you use?
- **Reviewing a document someone else wrote:** Turn on **Suggestion Mode** first so the AI leaves margin comments explaining *why* a clause is risky.
- **Applying edits to a draft you own:** Turn off Suggestion Mode, switch on Word's **Track Changes**, and keep **Human in the Loop** enabled. You approve each tool call in the sidebar, and Word preserves the redline diff in the document.
:::

## Try Suggestion Mode on your next document

OpenDocBot is free for individuals and teams of up to 30 users, and works with your own OpenAI, Anthropic, Gemini, DeepSeek, Bedrock, Foundry, OpenRouter, or local Ollama models.

[**Install OpenDocBot from the Microsoft Marketplace**](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview) · [Read the Features documentation](/docs/features#suggestion-mode)
