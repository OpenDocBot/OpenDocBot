---
title: "AI in Word for Law Firms: Contract Review Without SaaS"
description: "How law firms use OpenDocBot in Microsoft Word for contract review, Suggestion Mode comments and redlining with their own API keys."
pageClass: blog-post
date: "2026-11-29"
updated: "2026-12-28"
sidebar: false
outline: false
prev: false
next: false
---

# AI in Word for Law Firms: Contract Review Without SaaS

By OpenDocBot · November 29, 2026

[Back to all posts](/blog/)

Transactional lawyers and litigators live in Microsoft Word. Over the last two years, a wave of specialized "Legal AI" Word add-ins launched with hidden pricing ("Book a Demo"), annual multi-seat minimums, and per-attorney fees running **$250 to $400+ per user per month**.

When you look under the hood of almost every legal Word add-in, it is doing three things:

1. Reading the open Word document (`Office.js`) and any attached reference files.
2. Sending that text to **Anthropic Claude** or **OpenAI GPT** alongside a structured legal playbook prompt.
3. Writing the findings back into Word as margin comments or tracked changes.

If your firm needs a proprietary database of 50 million historical litigation dockets, a specialized legal research platform makes sense. If what you actually want is **frontier Claude or GPT inside Microsoft Word checking contracts against your firm's own playbooks**, paying $4,000 per lawyer per year for a wrapper around an API call is unnecessary.

Here is how solo practitioners, boutique firms, and in-house legal departments set up **OpenDocBot** in Microsoft Word to run contract review, clause redlining, and brief drafting at raw API token prices.

<div class="blog-demo">
  <HeroDemo initial="hitl" :show-tabs="false" />
</div>

## Why law firms prefer a client-side BYOK architecture

### 1. Client confidentiality and ABA Model Rule 1.6

When you paste a client's unannounced M&A agreement or litigation brief into a typical cloud add-in, your client's confidential information passes through the add-in startup's servers and databases.

OpenDocBot runs **100% client-side** inside Word. There is no OpenDocBot backend server: your document goes directly from your workstation over HTTPS to your firm's **Anthropic**, **OpenAI** (with `"store": false` by default), **Amazon Bedrock**, or **Microsoft Foundry** API account, or to a local **Ollama** model running inside your office network.

### 2. Two distinct workflows for counterparty drafts vs internal drafts

Lawyers do not review every document the same way. Sometimes you want margin notes explaining the risk before touching the text; other times you want redline wording applied directly. OpenDocBot supports both:

- **Workflow A: Read-Only Margin Review (`Suggestion Mode`)**
  Flip on **Suggestion Mode** in the OpenDocBot toolbar. Every document-editing action is disabled. Ask the agent: *"Review this Master Services Agreement from the Customer's perspective. Flag any uncapped indemnities, auto-renewal traps, unilateral amendment rights, or missing IP infringement carve-outs."* OpenDocBot attaches native Word comments anchored to the exact clause in the margin, with suggested fallback language inside each comment.
- **Workflow B: Redlined Edits (`Track Changes` + `Human in the Loop`)**
  Switch on Word's native **Track Changes** (`Review → Track Changes`), turn off Suggestion Mode, and enable **Human in the Loop**. Ask OpenDocBot to revise Section 8 (Limitation of Liability) to cap direct damages at 12 months of fees. OpenDocBot shows you an approval card with the exact replacement text; when you click **Approve**, Word records the edit as a standard tracked change ready to send back to opposing counsel.

## Suggestion Mode contract review walkthrough

Use this walkthrough when you receive a vendor master services agreement, order form or lease on the other party's paper.

1. Open the `.docx` in Microsoft Word and enable **Suggestion Mode** from the OpenDocBot toolbar.
2. Attach the signed term sheet or prior agreement if the contract should match it.
3. Give the agent a clear perspective and checklist. For example:

```text
We are the Customer. Review this agreement and add a margin comment on every clause that:
1. Sets payment terms shorter than Net 30 or has a dispute window under 15 days.
2. Makes liability one-sided or excludes confidentiality and IP indemnity from the cap.
3. Lets the vendor use Customer Data to train AI models.
4. Creates an auto-renewal window longer than 30 days.
For each issue, state the risk in one sentence and propose exact replacement wording.
```

4. Review the native Word comments in the margin. If a comment is too aggressive or should be removed, ask the agent to revise or remove it. OpenDocBot tracks comments it created in the current session and never removes comments written by you or a colleague.

Suggestion Mode is an architectural lock. Every editing action is removed and blocked, and a comment must match a unique passage exactly before it is attached. The agent cannot silently change the body text. The same read-only mode is available in Excel, where it attaches native comments to single cells.

## Turning your firm's playbooks into reusable `SKILL.md` files

In expensive legal SaaS tools, "Playbooks" are locked inside the vendor's proprietary database. In OpenDocBot, a playbook is simply a portable **Skill** (`SKILL.md`) stored locally in your browser and exportable as a `.zip` file for every attorney in your firm.

For example, you can create three skills scoped specifically to **Word**:

- `/saas-customer-playbook`: Your 12 standard fallback positions when reviewing a vendor's SaaS agreement (SLA credits, data breach notice windows, audit rights, termination for convenience, survival).
- `/defined-terms-audit`: *"Scan the entire agreement and list: (1) any Capitalized Term used in the body that is never defined in the Definitions section or inline, (2) any defined term that is never used after its definition, and (3) any broken section cross-references."*
- `/deposition-exhibits`: *"Read the attached PDF deposition transcript and insert a chronological table of admissions and page:line citations into the open Word brief."*

Because you can attach up to 5 local files (`.pdf`, `.docx`, `.xlsx`) directly to any message, including scanned court filings via **local browser-based OCR**, you can compare an open Word draft against a signed term sheet or prior agreement without leaving Word.

<div class="blog-demo">
  <TokenCostCalculator />
</div>

## What it costs a 10-attorney firm

- **Traditional Legal AI Word Add-in ($300/user/mo):** $3,000/month → **$36,000/year**.
- **OpenDocBot (free up to 30 users) + Anthropic Claude / OpenAI API Key:**
  - OpenDocBot license for 10 attorneys: **$0**.
  - API tokens (assuming 50 long contract reviews per attorney per month with prompt caching): ~$4 to $6 per attorney per month → **~$600/year total**.

## How to test it on a sample agreement today

1. [Install OpenDocBot from the Microsoft Marketplace](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview) (works on Word for Windows, Word for Mac, and Word on the web).
2. Connect your Anthropic Console, OpenAI Platform, AWS Bedrock, or Azure Foundry API key in **Settings**.
3. Open a sample NDA or MSA, click the **Suggestion Mode** icon in the toolbar, and ask it to flag every non-standard clause.
4. Want to deploy one locked API key and playbook library across your firm behind Microsoft Entra ID? See our [Self-Hosting guide](/blog/selfhosting-opendocbot).
