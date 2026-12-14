---
title: "Auditing PowerPoint Decks for Overlapping Shapes, Z-Order Bugs, and Contrast Issues"
description: "How OpenDocBot's layout auditor inspects slide geometry, shape stacking order (z-order), out-of-bounds text boxes, and WCAG color contrast inside Microsoft PowerPoint."
pageClass: blog-post
date: "2026-11-19"
sidebar: false
outline: false
prev: false
next: false
---

# Auditing PowerPoint Decks for Overlapping Shapes, Z-Order Bugs, and Contrast Issues

By OpenDocBot · November 19, 2026

[Back to all posts](/blog/)

When five people contribute slides to a client presentation or board deck at midnight, layout bugs creep in everywhere: a callout box slightly overlaps a table footer, a newly added background card sits in front of a text box and hides a bullet point, a shape extends 15 points past the right edge of the slide, or light gray text on a pale background fails basic readability.

Even worse, when you ask a standard AI tool to edit a PowerPoint slide, the LLM cannot "see" the rendered pixels by default. It guesses coordinates (`left: 400, top: 320`), drops a shape on top of another shape, and proudly tells you the slide is finished.

To make agentic PowerPoint editing reliable, we built a deterministic geometry and accessibility auditor into **OpenDocBot**.

<div class="blog-demo">
  <HeroDemo initial="pptx" :show-tabs="false" />
</div>

## What the layout audit checks on every slide

When you ask OpenDocBot to create, restyle, or audit slides in Microsoft PowerPoint, it inspects the exact vector coordinates, stacking order, and color values of every shape on the slide and checks four categories of defects:

| Check | What it checks | Why it matters |
|---|---|---|
| **1. Shape overlaps** | Calculates 2D bounding-box intersections between sibling content shapes and text frames. | Catches callout cards colliding with tables, titles overlapping subtitles, or legends sitting on top of footnotes. |
| **2. Out-of-bounds geometry** | Checks whether a shape extends past the slide's left, top, right, or bottom edge. | Catches text boxes and tables that bleed off the right or bottom edge of the 16:9 canvas. |
| **3. Stacking order** | Inspects each shape's layer order (the backmost layer is first) and flags any opaque background or container shape stacked **in front of** a text shape it overlaps. | Fixes the classic AI slide bug where a newly inserted background card covers up existing text. |
| **4. WCAG text contrast** | Resolves the effective foreground font color against the underlying shape fill or slide background and calculates the WCAG luminance contrast ratio. | Flags low-contrast text (such as `#9CA3AF` gray text on a `#F3F4F6` card, or dark text on a dark brand accent) before you project the deck in a bright conference room. |

## How automatic Z-Order protection works during slide creation

In addition to post-edit verification, OpenDocBot prevents stacking bugs before they happen:

- **Full-bleed backgrounds go to the back automatically:** Whenever the agent inserts a full-slide background shape, OpenDocBot moves it behind existing content so it never hides titles or body placeholders.
- **Container cards stay behind text:** When the agent places a visual card behind existing text boxes, OpenDocBot layers it behind the text automatically.
- **Re-import tracking:** Advanced slide edits re-import the modified slide and cause PowerPoint to reassign internal shape IDs. OpenDocBot automatically re-reads the slide layout before making further coordinate edits.

<div class="blog-demo">
  <HeroDemo initial="hitl" :show-tabs="false" />
</div>

## How to run a 60-second layout & readability audit on an existing deck

You can run the layout audit on a presentation you built entirely by hand:

1. Open your `.pptx` deck in Microsoft PowerPoint and open the **OpenDocBot** task pane.
2. Prompt:
   ```text
   Audit the entire presentation. List every slide that has overlapping shapes, out-of-bounds elements, stacking-order warnings, or WCAG contrast failures, and then fix the offending shapes while keeping our slide text unchanged.
   ```
3. If **Human in the Loop** is enabled, review each proposed formatting or coordinate adjustment card and click **Approve**.

OpenDocBot works across PowerPoint, Excel, and Word from one Microsoft Marketplace install, and is free for individuals and teams of up to 30 users.

[**Install OpenDocBot from the Microsoft Marketplace**](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview) · [Read PowerPoint Specifics in the Docs](/docs/features#powerpoint-specifics)
