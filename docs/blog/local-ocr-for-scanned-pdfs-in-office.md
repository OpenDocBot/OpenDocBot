---
title: "Extracting Tables and Text from Scanned PDFs into Word and Excel Without Cloud OCR"
description: "How OpenDocBot runs Tesseract OCR at 300 DPI locally inside your browser to extract text and tables from scanned, image-only PDFs into Word and Excel without uploading files to a third-party OCR server."
pageClass: blog-post
date: "2026-11-23"
sidebar: false
outline: false
prev: false
next: false
---

# Extracting Tables and Text from Scanned PDFs into Word and Excel Without Cloud OCR

By OpenDocBot · November 23, 2026

[Back to all posts](/blog/)

In law, healthcare, accounting, real estate, and logistics, critical documents still arrive as flat, image-only PDFs: a wet-signed contract scanned on an office copier, a faxed medical record packet, a vendor invoice PDF with no selectable text, or a historical court exhibit.

When you want to pull a 40-row pricing table from that scanned PDF into **Microsoft Excel**, or quote five paragraphs from a scanned exhibit in **Microsoft Word**, you usually face a bad choice: retype it by hand, or upload the confidential scan to a third-party "Free Online PDF OCR" website whose privacy policy you have never read.

**OpenDocBot** builds a local OCR pipeline directly into the Word, Excel, and PowerPoint task pane so your scanned PDFs are converted to text on your own CPU before your AI provider ever sees the prompt.

<div class="blog-demo">
  <HeroDemo initial="excel" :show-tabs="false" />
</div>

## How local browser-based OCR works in OpenDocBot

When you attach a `.pdf` file in OpenDocBot (by dragging and dropping it onto the chat pane, or clicking **+ → Attach file**):

1. **Instant text-layer check (`pdf.js`):** OpenDocBot first inspects the PDF locally in your browser using `pdfjs-dist`. If the PDF already contains a digital text layer, it extracts the text to Markdown immediately in a fraction of a second.
2. **Image-only PDF detection:** If the PDF has no text layer (it is a scan or photograph of pages), OpenDocBot does **not** silently fail or send empty pages to the LLM. Instead, it displays a warning on the file chip and offers an explicit **Run OCR** button.
3. **300 DPI local rendering + Tesseract:** Because OCR is CPU-intensive on large packets, it only starts when you click **Run OCR**. OpenDocBot renders each PDF page onto an offscreen canvas at **~300 DPI** (the resolution **Tesseract.js** is tuned for) and runs optical character recognition locally in a browser worker on your machine.
4. **Zero document data sent to the CDN:** On first use, your browser downloads the static Tesseract WebAssembly runtime and language model from `jsDelivr` and caches them locally. **No PDF pages, images, or extracted text are ever uploaded to jsDelivr or to OpenDocBot.**
5. **Per-file OCR confidence badge:** When OCR finishes, the attachment chip displays the mean recognition confidence score (for example, `OCR 89%` or `OCR 64%`).

## Why the OCR confidence score matters

Optical character recognition is limited by the physical scan quality: rendering a 100 DPI third-generation fax at 300 DPI cannot invent detail that the scanner never captured.

Showing the confidence score right on the file chip gives you an immediate operational guardrail:

- **`OCR 85%+`:** Clean scan. The model can reliably extract clauses, dates, and tables, and you can do a quick spot-check.
- **Low confidence (e.g. `<75%`):** Faded ink, skewed photocopy, or handwritten annotations. OpenDocBot warns you to treat IDs, account numbers, dosages, and currency totals with extra care and verify them against the original scan.

## Selecting the right OCR language (`Settings → Behavior`)

Tesseract uses language-specific trained models. While it can recognize the general script (Latin, Cyrillic, etc.), it needs to know the specific language to resolve accents, dictionary words, and punctuation accurately.

If you are scanning German contracts, Spanish invoices, or French medical reports:

1. Open **Settings → Behavior → OCR Language**.
2. Switch from the default **English** to your document's language and click **Apply**.
3. Click **Run OCR** on your attached PDF.

## Two high-value workflows with scanned PDFs

### 1. Scanned vendor invoices or bank statements → structured Excel table

1. Open a blank worksheet in **Microsoft Excel**.
2. Drop up to 5 scanned invoice PDFs onto the OpenDocBot chat pane and click **Run OCR**.
3. Prompt:
   ```text
   Extract every line item from the attached invoice PDFs into the active worksheet starting at A1, with columns: Invoice Number | Vendor | Invoice Date (YYYY-MM-DD) | Line Description | Quantity | Unit Price | Line Total. Format the currency columns as $#,##0.00, add a native =SUM() row at the bottom, and flag any line where Quantity * Unit Price does not equal the printed Line Total.
   ```

### 2. Scanned lease or court exhibit → Word summary and clause comparison

1. Open your working draft or brief in **Microsoft Word**.
2. Drop the scanned PDF exhibit onto the chat pane and click **Run OCR**.
3. Prompt:
   ```text
   Compare Section 14 (Indemnification) and Section 18 (Termination) in the attached scanned PDF against our open Word draft. Insert a 2-column comparison table at the end of the document showing the exact wording differences.
   ```

<div class="blog-demo">
  <ZeroProxyDiagram />
</div>

## Supported attachment formats beyond PDFs

In addition to digital and scanned `.pdf` files, you can drop any of the following local files (up to 5 files, 25 MB each) into a Word, Excel, or PowerPoint conversation, all parsed locally in your browser:

- **Office documents:** `.docx`, `.odt`, `.rtf`, `.xlsx`, `.ods`, `.pptx`, `.odp`
- **Data & text:** `.csv`, `.tsv`, `.json`, `.jsonl`, `.xml`, `.yaml`, `.md`, `.txt`, `.log`

To protect your document against indirect prompt injection, OpenDocBot explicitly marks attached file contents as untrusted data rather than system instructions when assembling the prompt.

For a focused table-import workflow, read [Extracting tables from a PDF into Excel](/blog/extract-tables-from-pdf-into-excel).

[**Install OpenDocBot from the Microsoft Marketplace**](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview) · [Read the File Attachments & OCR documentation](/docs/features#file-attachments)
