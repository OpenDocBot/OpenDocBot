---
title: "Turning a Word Report or PDF Brief into an Editable PowerPoint Deck"
description: "How OpenDocBot builds native, editable PowerPoint slides from attached Word documents, Excel sheets, and PDFs while verifying layout overlap, z-order, and WCAG contrast."
pageClass: blog-post
date: "2026-11-24"
sidebar: false
outline: false
prev: false
next: false
---

# Turning a Word Report or PDF Brief into an Editable PowerPoint Deck

By OpenDocBot · November 24, 2026

[Back to all posts](/blog/)

Web-based "AI presentation makers" usually share the same flaw: they ignore your company's actual PowerPoint template, invent generic pastel layouts, and export slides where half the visual elements are flattened images or awkward text boxes that break when you edit them.

When you need to turn a 15-page Word memo, a PDF research report, or an Excel model into a 6-slide steering committee readout, you want the agent working **inside Microsoft PowerPoint**, on top of your open `.pptx` file, creating real native PowerPoint shapes, tables, and text frames that anyone on your team can edit.

Here is how **OpenDocBot** builds and verifies presentations inside PowerPoint, and how its built-in geometry and contrast checks prevent the layout bugs that plague AI-generated slides.

<div class="blog-demo">
  <HeroDemo initial="pptx" :show-tabs="false" />
</div>

## Step 1: Open your company `.pptx` template and attach your source files

1. Open your existing PowerPoint deck or corporate template in PowerPoint (desktop or web; advanced slide editing is included in current Microsoft 365 builds).
2. Open the **OpenDocBot** task pane.
3. Drag and drop your source files (`.docx` report, `.xlsx` data table, `.pdf` brief, or `.md` notes, up to 5 files / 25 MB each) onto the chat pane.

OpenDocBot extracts the text and tables from those files **locally inside your browser** (including local Tesseract OCR if you attach a scanned PDF) and passes them to your configured AI model alongside your presentation's structure.

## Step 2: How OpenDocBot builds native slides

Unlike simple text-replacement macros, OpenDocBot understands layout structure and visual styling in PowerPoint:

| Capability | What it does |
|---|---|
| **Inspect the presentation** | Reads slides, slide masters, and available layout templates in your open deck. |
| **Read slide shapes** | Reads every shape's position, text, styling, and stacking order. |
| **Manage slides** | Creates, duplicates, moves, or deletes slides using your deck's layouts. |
| **Insert elements** | Inserts native text boxes, rectangles, callout cards, lines, and tables with precise coordinates and styling. |
| **Edit text and shapes** | Edits rich text formatting and shape fills or borders. |
| **Run advanced slide code** | Runs sandboxed slide XML or custom PowerPoint JavaScript for advanced slide surgery. |
| **Check layout** | Automatically checks slides for **overlapping shapes**, **out-of-bounds elements**, **WCAG text contrast failures**, and **z-order bugs**. |

## Step 3: Automatic Z-Order and Layout Verification

Anyone who has watched a general-purpose LLM write PowerPoint code has seen two classic bugs:

1. **The background-on-top bug:** The AI draws a nice colored card or full-bleed background rectangle *after* inserting the text box, so the rectangle sits in front of the text and hides it.
2. **Text overflow and low contrast:** A 40-word bullet list overflows the bottom of a card, or dark gray text gets placed on a dark navy fill.

OpenDocBot solves both during editing:

- **Automatic Z-Order protection:** Full-bleed background shapes are automatically sent to the back so they never cover existing text, and container cards are placed behind text layers.
- **Geometry & WCAG contrast audit:** After building or styling slides, OpenDocBot checks every shape for bounding-box overlaps, elements extending past the slide canvas, opaque shapes stacked in front of text they overlap, and WCAG contrast ratios between text colors and background fills. If a title overflows or a card overlaps a footer, the agent sees the exact coordinates and fixes the layout before finishing its turn.

<div class="blog-demo">
  <HeroDemo initial="hitl" :show-tabs="false" />
</div>

## Example prompt to try on your next deck

Open a blank or templated `.pptx` file, drop a `.docx` report or `.xlsx` summary onto the OpenDocBot chat, and run:

```text
Using the attached Q3 report (.docx):
1. Build a 5-slide executive readout:
   - Slide 1: Title slide with headline takeaway and date
   - Slide 2: Executive Summary (3 KPI callout cards at the top + key findings below)
   - Slide 3: Delivery & Capacity Breakdown (structured comparison table)
   - Slide 4: Primary Risks & Mitigations (two-column card layout)
   - Slide 5: Q4 Decisions Required & Timeline
2. Every slide title must be an action title stating the conclusion with the numbers from the report.
3. Audit the finished slides for overlapping shapes, stacking-order warnings, out-of-bounds elements, and contrast issues, and fix anything you find.
```

## One add-in for Word, Excel, and PowerPoint

You do not need a separate subscription for slides and another for documents. OpenDocBot covers Word, Excel, and PowerPoint in one Microsoft Marketplace add-in, is free for up to 30 users, and runs on your own OpenAI, Anthropic Claude, Google Gemini, DeepSeek, Bedrock, Foundry, OpenRouter, or local Ollama models.

[**Install OpenDocBot from the Microsoft Marketplace**](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview) · [Read PowerPoint Features](/docs/features#powerpoint-specifics)
