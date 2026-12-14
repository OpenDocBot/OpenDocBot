---
title: "Drafting and Reviewing Forensic and Clinical Psychological Reports in Word Without Leaking PHI"
description: "A practical workflow for clinical and forensic psychologists using Microsoft Word: persistent report templates, local OCR for scanned collateral records, and Suggestion Mode review."
pageClass: blog-post
date: "2026-12-02"
sidebar: false
outline: false
prev: false
next: false
---

# Drafting and Reviewing Forensic and Clinical Psychological Reports in Word Without Leaking PHI

By OpenDocBot · December 2, 2026

[Back to all posts](/blog/)

Clinical and forensic psychological evaluations are among the most demanding documents written in Microsoft Word. A single forensic evaluation often runs 20 to 50 pages, synthesizes interviews, psychometric test scores, and hundreds of pages of collateral records (medical charts, school records, court filings), and must follow strict structural and evidentiary rules without altering a single quotation or test score.

Until December 2026, many private practices used BYOK add-ins like Talarian's GPT for Word connected to an OpenAI API organization under a signed Business Associate Agreement (BAA). With GPT for Word retired on December 11, 2026, clinicians need a replacement that respects three non-negotiable rules:

1. **No PHI passes through an add-in vendor's servers.**
2. **Formatting, tables, and headings in existing Word evaluation templates stay intact.**
3. **The AI never fabricates history, alters psychometric scores, or silently overwrites clinical judgment.**

Here is how clinical and forensic practices configure **OpenDocBot** in Microsoft Word (on macOS and Windows) to handle evaluation drafting and review safely.

<div class="blog-demo">
  <HeroDemo initial="word" :show-tabs="false" />
</div>

## 1. Connect your BAA-covered API key

Because OpenDocBot runs 100% client-side inside Word, prompts go straight from your Mac or PC to your configured provider endpoint.

1. Open **Settings → Connection** and choose **OpenAI** (or **Microsoft Foundry** / **Amazon Bedrock** if your BAA is with Azure or AWS; or **Ollama** if you run local models offline).
2. Paste the API key from your BAA-covered OpenAI organization.
3. Leave **Advanced → Response storage** at its default (**Do not store**). OpenDocBot does not use stateful OpenAI endpoints like Files, Assistants, or Conversations.

For a deeper look at the compliance architecture, read [Using AI in Microsoft Word Under a HIPAA BAA](/blog/hipaa-compliant-ai-in-microsoft-word-with-openai-baa).

## 2. Extract text from scanned PDF collateral records using local OCR

Forensic and clinical packets frequently arrive as flat, image-only PDF scans: faxed hospital discharge summaries, old IEP school evaluations, or scanned police reports. Uploading those PDFs to a free online OCR converter violates HIPAA immediately.

OpenDocBot handles attachments and OCR **entirely inside your browser**:

1. Drag and drop up to 5 reference files (`.pdf`, `.docx`, `.rtf`, `.txt`, `.xlsx`) onto the OpenDocBot chat pane.
2. If a PDF has a text layer, OpenDocBot extracts the text to Markdown locally in milliseconds.
3. If a PDF is a scanned image without a text layer, OpenDocBot alerts you and shows a **Run OCR** button.
4. When you click **Run OCR**, OpenDocBot renders the pages at 300 DPI inside your browser and runs **Tesseract** locally on your CPU. No document images or extracted text are ever sent to an OCR server.
5. Once finished, the attachment chip displays the average confidence score (for example, `OCR 86%`). If a poor photocopy scores low, you know right away to double-check dates and dosage numbers against the original scan.

## 3. Lock in your forensic or clinical style with Custom Instructions and Skills

Every practice has strict conventions: how examinees are referred to (*"Mr. Doe"* vs *"the examinee"*), how collateral sources are attributed, and why the model must never extrapolate beyond the record.

Put your universal rules in **Settings → Behavior → Custom Instructions**:

```text
You are assisting a licensed psychologist in drafting and reviewing confidential clinical/forensic evaluation sections in Microsoft Word.
1. Never invent, extrapolate, or assume historical facts, dates, symptoms, or test scores not explicitly present in the document or attached records.
2. Preserve all direct quotations, psychometric scores, percentiles, confidence intervals, and DSM-5-TR / ICD-10 codes verbatim.
3. Use neutral, objective, forensic attribution language ("Mr. Smith reported...", "Records from County Hospital dated 2024-03-14 indicate...") rather than stating unverified self-reports as established fact.
4. Preserve the document's existing Word Heading styles and table structures.
```

Then save repeatable section workflows as **Skills** (`+` next to the chat input → **Skills**), such as:

- `/collateral-chronology`: *"Read the attached PDF records and build a chronological table of documented medical/psychiatric contacts (Date | Facility/Provider | Reason/Presentation | Key Findings/Medications), citing the source page for every row."*
- `/forensic-consistency`: *"Scan the entire open evaluation report and check for internal inconsistencies: mismatched dates across the Background and Summary sections, inconsistent examinee pronouns or names, or test scores in the narrative that do not match the psychometric data tables."*

## 4. Use Suggestion Mode to review an evaluation without touching a word of text

When an evaluation is nearly finished, you want a second pair of eyes to catch typos, ambiguous phrasing, or unsupported leaps without the AI editing your prose directly.

1. Click the **Suggestion Mode** button in the OpenDocBot toolbar (next to **Clear conversation**).
2. In Suggestion Mode, all document-editing tools are disabled and hard-blocked.
3. Ask the agent: *"Review this evaluation for clarity, internal date/score consistency, and any statements that lack clear attribution. Leave a margin comment on each passage that needs attention."*
4. OpenDocBot places native Word review comments in the margin, anchored to the exact sentence in question. You review, apply, or delete each comment in Word at your own pace.

<div class="blog-demo">
  <HeroDemo initial="hitl" :show-tabs="false" />
</div>

## 5. Clear session memory when you close the chart

OpenDocBot never persists conversation history to disk or `localStorage`. As soon as you click **Clear conversation** or close the Word document, every prompt, attachment extract, and AI response in that session is wiped from memory.

OpenDocBot supports Microsoft Word on both **macOS** and **Windows** (as well as Excel and PowerPoint), and is free for solo practitioners and practices of up to 30 users.

[**Install OpenDocBot from the Microsoft Marketplace**](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview) · [Read the Privacy Policy](/privacy)
