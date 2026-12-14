---
title: "How to Review a Contract in Microsoft Word Using AI Suggestion Mode"
description: "Use OpenDocBot's read-only Suggestion Mode in Microsoft Word to place anchored review comments on risky contract clauses without modifying a single word of the agreement."
pageClass: blog-post
date: "2026-11-26"
sidebar: false
outline: false
prev: false
next: false
---

# How to Review a Contract in Microsoft Word Using AI Suggestion Mode

By OpenDocBot · November 26, 2026

[Back to all posts](/blog/)

When you receive a 25-page Master Services Agreement, vendor order form, or commercial lease on the other party's paper, the first pass is a triage job: spotting uncapped liability, one-sided indemnities, silent auto-renewals, broad IP assignments, and missing notice periods.

If you ask a standard AI sidebar to *"fix the risky clauses in this contract,"* it often rewrites too much, breaks section cross-references, or changes formatting in ways that irritate opposing counsel. What you actually want on a first pass is a sharp junior reviewer that **reads the entire contract, touches zero words of the body text, and drops native Word comments in the margin** explaining each issue and proposing fallback wording.

That is what **Suggestion Mode** in **OpenDocBot** does.

<div class="blog-demo">
  <HeroDemo initial="word" :show-tabs="false" />
</div>

## What happens under the hood when Suggestion Mode is on

Suggestion Mode is an architectural lock, not a polite prompt instruction:

1. **All editing is removed and hard-blocked:** When you toggle Suggestion Mode on (via the comment-bubble icon in the toolbar next to **Clear conversation**, or in **Settings → Behavior**), OpenDocBot removes every document-editing action from what the model can call. Even if a model attempts a write, the runtime rejects the call before it touches `Office.js`.
2. **Only comments are exposed:** The agent can read any section of the document and attach native Word comments.
3. **Exact single-match anchoring:** Every comment must match a passage in the document **exactly and in one unique location**. If the phrase appears zero times or multiple times, OpenDocBot rejects it and asks the model for a longer, unique snippet. That guarantee prevents comments from ever attaching to the wrong clause.

## Step-by-step walkthrough: reviewing a vendor MSA in 3 minutes

### 1. Open the agreement and enable Suggestion Mode

Open the `.docx` contract in Microsoft Word, launch **OpenDocBot**, and click the **Suggestion Mode** icon in the top toolbar so it highlights active.

### 2. Optional: attach your signed term sheet or prior agreement

If the contract is supposed to match a signed proposal, pricing sheet, or security addendum, drag and drop that `.pdf`, `.xlsx`, or `.docx` file onto the chat pane. OpenDocBot converts the attachment to Markdown locally in your browser so the model can cross-check commercial terms (fees, payment net days, SLA percentages) against the draft agreement.

### 3. Run a structured review prompt (or invoke a Skill)

Give the agent a clear perspective and checklist. For example:

```text
We are the Customer. Review this agreement and add a margin comment on every clause that deviates from these 5 baseline rules:
1. Payment terms must be Net 30 or longer on undisputed invoices; flag any short dispute windows or >1% monthly late interest.
2. Limitation of liability must be mutual, cap direct damages at 12 months of fees paid, and exclude confidentiality breaches and third-party IP indemnification from the cap.
3. Customer retains all right, title, and interest in Customer Data and outputs; Vendor may not use Customer Data to train or improve AI/ML models.
4. Renewal must require prior written notice or allow cancellation up to 30 days before the renewal date; flag any 60-to-90-day auto-renewal lock-in traps.
5. Inside each comment, state (a) the risk in one sentence, and (b) exact redline replacement wording we can copy into the clause.
```

### 4. Walk through the native Word comments in the margin

As the agent works through the sections, native Word review comments appear in the right margin anchored to the exact sentences that triggered each rule.

If you disagree with one of the agent's comments or want it phrased more softly for a commercial negotiation, tell the agent in chat: *"Remove comment #3 and replace it with a softer comment proposing a 2x super-cap on data protection claims."* Because OpenDocBot tracks comment provenance in memory during the session, it can remove its own comments while **never** touching comments written by you or your colleagues.

<div class="blog-demo">
  <HeroDemo initial="hitl" :show-tabs="false" />
</div>

## Suggestion Mode works in Excel too

Suggestion Mode is also available in **Microsoft Excel**. When enabled on a workbook, all cell-writing and formatting actions are disabled, and the agent attaches native cell comments to specific single-cell `A1` addresses (for example, flagging a hardcoded number inside a formula column on `P&L!F14`).

## Try Suggestion Mode free

OpenDocBot is free for individuals and teams of up to 30 users and connects directly to your own OpenAI, Anthropic Claude, Google Gemini, DeepSeek, AWS Bedrock, Microsoft Foundry, OpenRouter, or local Ollama models.

[**Install OpenDocBot from the Microsoft Marketplace**](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview) · [Learn more about Suggestion Mode](/docs/features#suggestion-mode)
