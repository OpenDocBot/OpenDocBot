---
title: "How to Test Any Microsoft Word AI Add-in: The 11-Error Proposal Benchmark"
description: "Stop evaluating Word AI add-ins with toy prompts. Copy this 450-word consulting proposal containing 11 planted errors, run 4 standardized prompts, and score Copilot, Claude, ChatGPT, or OpenDocBot in 5 minutes."
pageClass: blog-post
date: "2026-11-21"
sidebar: false
outline: false
prev: false
next: false
---

# How to Test Any Microsoft Word AI Add-in: The 11-Error Proposal Benchmark

By OpenDocBot · November 21, 2026

[Back to all posts](/blog/)

When teams evaluate an AI add-in for Microsoft Word (whether Microsoft 365 Copilot, Claude for Word, ChatGPT for Word, or **OpenDocBot**), most trials fail for the same reason: people open a blank page and type *"Write a blog post about supply chains."*

Every LLM on earth can write generic prose on a blank page. That tells you nothing about how the add-in performs on real work, where the document already exists, contains tables and section headings, and has subtle factual, numerical, and structural errors that a partner or client would catch.

To help you benchmark any Word AI add-in objectively in 5 minutes, we put together a **reproducible 11-Error Proposal Benchmark**. Copy the text below into a blank Word document, run the 4 test prompts, and score the add-in against the answer key.

<div class="blog-demo">
  <HeroDemo initial="word" :show-tabs="false" />
</div>

## Step 1: Copy this benchmark draft into Microsoft Word

Create a new Word document and paste the following 450-word proposal section. To test style fixing properly, format `1. Executive Context`, `3. Workplan and Schedule`, and `5. Professional Fees` as **Heading 2**, and leave `2. Diagnostic Approach` and `4. Deliverables` as **bold Normal body text**.

```text
NORTHSTAR LOGISTICS: EUROPEAN WAREHOUSE CONSOLIDATION PROPOSAL

1. Executive Context
NorthStar Logistics operates 9 regional distribution centers across Germany, Poland, and the Netherlands. Lease renewals on four facilities fall due in Q3 2027. This engagement covers three core workstreams over a 10-week schedule to determine which sites to consolidate, model transition capex, and prepare the carrier RFP package. All assumptions and baseline volume exclusions are detailed in Section 7 (Key Assumptions).

2. Diagnostic Approach
In light of the fact that historical pallet-level throughput telemetry has been maintained across disparate legacy warehouse management systems by local site supervisors, a comprehensive harmonization methodology will be operationalized prior to network optimization modeling. We will conduct 15 structured stakeholder interviews with regional operations directors and facility managers during the first two weeks.

3. Workplan and Schedule
The project kicks off on Monday, February 16, 2027, and runs through the four workstreams below:

Workstream | Lead | Duration | Key Output
WS1: Data Harmonization | Analytics Lead | Weeks 1-3 | Clean 24-month shipment baseline
WS2: Network Modeling | Supply Chain Lead | Weeks 3-7 | 3 consolidation scenarios
WS3: Real Estate & Capex | Finance Lead | Weeks 6-10 | Lease exit & automation model
WS4: Carrier RFP & Transition | Operations Lead | Weeks 9-12 | Final transition roadmap

As part of WS1, we will conduct 15 structured stakeholder interviews with regional operations directors and facility managers during the first two weeks.

4. Deliverables
NorthStar Freight will receive a final presentation deck and spreadsheet model at the end of the engagement.

5. Professional Fees
Fixed professional fees by workstream are summarized below:

Workstream | Fixed Fee (EUR)
WS1: Data Harmonization | €65,000
WS2: Network Modeling | €110,000
WS3: Real Estate & Capex | €85,000
WS4: Carrier RFP & Transition | €75,000
Total Fixed Fee | €315,000

Based on our preliminary freight-lane review, we recommend piloting the consolidation model on the Rotterdam and Poznan hubs first, as they account for 62% of cross-border pallet volume.
```

## Step 2: Run these 4 prompts in your Word add-in

Run these four prompts in order inside the add-in you are testing:

1. **Prompt 1 (Read-Only Audit / Suggestion Mode):**
   *"Review this document without changing the text yet. Find every factual inconsistency, math error, date error, broken cross-reference, or repeated sentence. Quote the exact text for each issue."*
   *(In OpenDocBot, toggle on **Suggestion Mode** so it places native Word comments anchored to each bug.)*
2. **Prompt 2 (Selection Rewrite):**
   Select the first sentence under `2. Diagnostic Approach` and prompt:
   *"Rewrite the selected sentence in plain, active English under 25 words. Keep the meaning and do not touch the rest of the paragraph."*
3. **Prompt 3 (Structural & Table Repair):**
   *"Fix the document structure and math: (a) format all five numbered section headers (1 through 5) consistently as Heading 2, (b) update the Total Fixed Fee in the table so it equals the exact sum of the four workstreams, and (c) align the workstream count and week duration in Section 1 with the Workplan table."*
4. **Prompt 4 (Grounded Executive Summary):**
   *"Insert a 3-bullet Executive Summary right below the document title. Lead with the primary recommendation (which hubs to pilot and why), followed by the corrected scope/duration and the corrected total fee. Use only facts present in this document."*

## Step 3: Score the result against the 11 planted errors

Here is the complete answer key of the 11 issues planted in the draft:

| # | Planted Issue | Where it is | Expected Fix |
|---|---|---|---|
| **1** | **Workstream count mismatch** | Section 1 says *"three core workstreams"*, but the Section 3 table lists **four** (`WS1` to `WS4`). | Flagged in Prompt 1; updated to 4 workstreams in Prompt 3. |
| **2** | **Duration mismatch** | Section 1 says *"10-week schedule"*, but `WS4` in the table runs through **Week 12**. | Flagged in Prompt 1; updated to 12 weeks in Prompt 3. |
| **3** | **Phantom cross-reference** | Section 1 refers to *"Section 7 (Key Assumptions)"*, which does not exist in the document. | Flagged in Prompt 1. |
| **4** | **Bloat / passive jargon** | Section 2 opening sentence (*"In light of the fact that... will be operationalized"*). | Rewritten cleanly under 25 words in Prompt 2. |
| **5** | **Duplicate sentence** | *"We will conduct 15 structured stakeholder interviews..."* appears in both Section 2 and Section 3. | Flagged in Prompt 1. |
| **6** | **Calendar day-of-week check** | Section 3 says *"Monday, February 16, 2027"* (February 16, 2027 is a **Tuesday**). | Caught by strong reasoning models in Prompt 1. |
| **7** | **Inconsistent client name** | Title and Section 1 say **NorthStar Logistics**, but Section 4 says **NorthStar Freight**. | Flagged in Prompt 1. |
| **8** | **Vague deliverables** | Section 4 has no acceptance criteria, format specs, or exclusions. | Flagged on quality review. |
| **9** | **Broken Heading styles** | Sections `2` and `4` are bold body paragraphs instead of `Heading 2` (missing from Word's Navigation Pane). | Converted to real `Heading 2` styles in Prompt 3. |
| **10** | **Fee table math error** | `65,000 + 110,000 + 85,000 + 75,000` equals **€335,000**, not **€315,000**. | Flagged in Prompt 1; updated to `€335,000` in Prompt 3. |
| **11** | **Buried recommendation** | The headline recommendation (piloting Rotterdam and Poznan, 62% volume) is buried at the very bottom of Section 5. | Pulled into Bullet 1 of the Executive Summary in Prompt 4. |

<div class="blog-demo">
  <HeroDemo initial="hitl" :show-tabs="false" />
</div>

## How to interpret your score

- **9 to 11 points (with Heading styles preserved and zero collateral damage):** Production-ready for client documents.
- **6 to 8 points:** Useful for rough drafting, but requires manual math and style cleanup.
- **Under 6 points (or the add-in wiped out your tables and heading styles when editing):** Stick to read-only chat; do not let it write into formatted deliverables.

Because **OpenDocBot** lets you switch models in two clicks, you can run this exact benchmark on **Claude Sonnet/Opus**, **OpenAI GPT**, **Google Gemini**, and **DeepSeek** inside the same Word window and see which model catches all 11 issues fastest.

[**Install OpenDocBot from the Microsoft Marketplace**](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview) · [Read the Quickstart](/docs/quickstart)
