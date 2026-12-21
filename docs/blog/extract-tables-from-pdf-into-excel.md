---
title: "Extract Tables from a PDF into Excel with AI"
description: "How to extract table data from digital or scanned PDFs into Microsoft Excel with OpenDocBot, local OCR and approval controls."
pageClass: blog-post
date: "2026-12-21"
sidebar: false
outline: false
prev: false
next: false
---

# Extract Tables from a PDF into Excel with AI

By OpenDocBot · December 21, 2026

[Back to all posts](/blog/)

Extracting a table from a PDF into Excel is usually slow because the PDF is a layout, not a spreadsheet. Digital PDFs can have broken text order, and scanned PDFs need OCR before any table data can be read.

OpenDocBot can attach a PDF, extract its text locally in the browser, run local OCR for scans and then write the extracted table into the open Excel workbook as cells and formulas. You review the result before it becomes part of your data.

<div class="blog-demo">
  <HeroDemo initial="excel" :show-tabs="false" />
</div>

## Supported PDFs

- **Digital PDFs with a text layer:** OpenDocBot extracts the text directly in the browser.
- **Scanned or image-only PDFs:** OpenDocBot detects that there is no text layer and offers **Run OCR**. OCR runs locally with Tesseract and shows a confidence score.
- **Multiple files:** you can attach up to 5 files, up to 25 MB each. Check the [file attachments guide](/docs/features#file-attachments) for current limits.

After extraction, the text is sent to the AI provider you selected together with your prompt. Use a local Ollama endpoint if your policy requires local model inference.

## Steps to extract a PDF table into Excel

1. Open a blank or working worksheet in Microsoft Excel.
2. Drag the PDF onto the OpenDocBot chat, or use **+ > Attach file**.
3. If OpenDocBot reports that the PDF has no text layer, click **Run OCR** and wait for it to finish.
4. Describe the table columns, the destination range and any checks you want.
5. Keep **Human in the Loop** enabled and review the proposed cell writes.
6. Verify the imported data against the PDF before using it.

Example prompt:

```text
Extract the pricing table from the attached PDF into the active worksheet starting at A3. Use these columns: SKU, Description, Unit Price, Quantity, Line Total. Format Unit Price and Line Total as currency. Add a Total row with a SUM formula. Check every row where Quantity multiplied by Unit Price does not match Line Total and flag it in column F.
```

## Review and clean the imported data

PDF tables often contain merged cells, wrapped text, footnotes or multi-page headers. After extraction:

- Compare row counts and totals with the PDF.
- Check dates, currency symbols, decimal separators and negative numbers.
- Confirm that SKU codes and leading zeros were not changed.
- Check merged or multi-page tables for missing rows.
- Use Suggestion Mode if you want the agent to place native Excel comments on cells that need review without changing values.

Human in the Loop approval cards let you reject a write to the wrong range. Suggestion Mode is also available in Excel when you want a read-only review pass.

<div class="blog-demo">
  <HeroDemo initial="hitl" :show-tabs="false" />
</div>

## Limits and cautions

PDF extraction is not a perfect conversion. Handwriting, skewed scans, low resolution, decorative layouts and tables that cross pages can all cause errors. The OCR confidence score is a warning, not a guarantee.

For invoices, bank statements, payroll, tax records or clinical data, treat the imported table as a draft and verify critical values against the source. OpenDocBot does not provide financial, legal or medical advice. Provider terms and retention settings apply to the extracted text sent to your model.

For more on browser OCR, read [Extracting tables and text from scanned PDFs without cloud OCR](/blog/local-ocr-for-scanned-pdfs-in-office). For the next step, see [Cleaning messy Excel exports](/blog/clean-and-audit-messy-excel-sheets-with-ai) and [AI formula generator for Excel](/blog/ai-formula-generator-for-excel).

## FAQ

### Can I convert a PDF table into Excel?

You can ask OpenDocBot to extract the table from an attached PDF and write it into the open workbook. Review the layout and values because PDF tables can contain merged cells, footnotes or OCR errors.

### Does OpenDocBot use cloud OCR?

OpenDocBot uses local Tesseract OCR in the browser for scanned PDFs. The extracted text is then sent to your chosen AI provider with the prompt.

### Can I extract tables from a scanned PDF?

Yes. Attach the PDF, run local OCR when prompted and review the confidence score. Quality depends on the scan resolution and layout.

[**Install OpenDocBot from the Microsoft Marketplace**](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview) · [Read the Local OCR article](/blog/local-ocr-for-scanned-pdfs-in-office)
