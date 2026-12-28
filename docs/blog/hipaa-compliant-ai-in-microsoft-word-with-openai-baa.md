---
title: "Using AI in Microsoft Word Under a HIPAA BAA"
description: "How practices with a HIPAA BAA with OpenAI, AWS or Azure can use AI in Word with client-side architecture, local OCR and clinical report review."
pageClass: blog-post
date: "2026-12-03"
updated: "2026-12-28"
sidebar: false
outline: false
prev: false
next: false
---

# Using AI in Microsoft Word Under a HIPAA BAA

By OpenDocBot · December 3, 2026

[Back to all posts](/blog/)

*Disclaimer: This article describes software architecture and data flows for technical due diligence. It is not legal advice. Consult your compliance officer or healthcare counsel regarding your specific HIPAA obligations.*

Many healthcare practices, clinical psychologists, forensic evaluators, and medical groups have already done the hard compliance work with an AI provider: they set up an enterprise API organization with **OpenAI**, **Amazon Bedrock (AWS)**, or **Microsoft Azure**, executed a **HIPAA Business Associate Agreement (BAA)**, and enabled Zero Data Retention (ZDR) or HIPAA-eligible endpoints.

Then they look for a Microsoft Word add-in so clinicians can draft, edit, and review reports inside Word, and they hit a wall.

## The "Second Business Associate" trap in most Word add-ins

Almost every commercial AI add-in for Microsoft Word uses a **proxy architecture**:

1. The add-in in Word sends your document text and prompt to `api.some-addin-vendor.com`.
2. That vendor's server logs the request, checks your subscription quota, and forwards the text to OpenAI or Anthropic.
3. The response travels back through the vendor's server to Word.

Under HIPAA, the moment Protected Health Information (PHI) touches `api.some-addin-vendor.com`, that add-in vendor has access to PHI and becomes a **Business Associate**. Your existing BAA with OpenAI or AWS does not cover the middleman. Unless that add-in vendor is willing to sign a separate BAA with your practice (which most $20/month SaaS add-ins refuse to do, or charge five figures for), you cannot legally send PHI through their add-in.

## How a 100% client-side architecture changes the data flow

**OpenDocBot** is built without an application backend. It runs entirely inside the Microsoft Office WebView (`Office.js`) on your workstation.

<div class="blog-demo">
  <ZeroProxyDiagram />
</div>

When you open a Word document containing confidential clinical notes and send a prompt in OpenDocBot:

1. **Direct connection to your BAA-covered endpoint:** Your workstation opens a direct HTTPS connection to the provider you configured (`https://api.openai.com/v1`, `https://bedrock-runtime.<region>.amazonaws.com`, or `https://<resource>.openai.azure.com/openai/v1`) using your API key.
2. **No OpenDocBot proxy:** Document content, selections, prompts, AI responses, and API keys **never** pass through or touch any server owned or operated by OpenDocBot.
3. **No analytics or crash-reporting SDKs:** The add-in includes no third-party telemetry, analytics, or remote crash-reporting services that could accidentally capture document snippets.

As the U.S. Department of Health and Human Services (HHS) notes in its guidance on software vendors, a software vendor whose software runs on a covered entity's systems and does not create, receive, maintain, or transmit PHI on behalf of the covered entity is not a Business Associate solely by virtue of supplying the software. Your PHI travels strictly between your Microsoft Word client and the AI provider with whom you already hold a signed BAA.

## Complete network & storage audit for your compliance file

If your practice's security officer is reviewing OpenDocBot for your HIPAA compliance documentation, here is the exact network and local-storage footprint of the hosted Marketplace add-in:

### Network requests made by the add-in

| Destination | When contacted | What is transmitted | Receives PHI / document content? |
|---|---|---|---|
| **Cloudflare (`opendocbot.com/app`)** | Once when the task pane opens | Standard HTTP GET for static HTML/JS/CSS assets (IP address, user agent). | **No.** Never contacted again during your editing session. |
| **Microsoft Office.js CDN (`appsforoffice.microsoft.com`)** | Once when the task pane opens | Standard HTTP GET for Microsoft's `Office.js` library. | **No.** |
| **Your configured AI provider** (OpenAI, AWS Bedrock, Azure Foundry, or local Ollama) | Every prompt you submit | Prompt, document outline, highlighted selection, local attachment text, and your API key header. | **Yes, by design, under your provider BAA.** |
| **jsDelivr CDN** | *Only* if you click **Run OCR** on a scanned, image-only PDF | Downloads the Tesseract WASM runtime and language model to your browser. OCR runs locally on your CPU. | **No.** No images or text ever leave your device to jsDelivr. |
| **MCP servers** | *Only* if you manually configure and enable one | Whatever parameters the tool call includes. | **Do not enable untrusted MCP servers when working with PHI.** |

### What stays in memory vs what is saved locally

- **Conversation history is never saved to disk:** All prompts, document context, reasoning blocks, and AI responses live **only in volatile RAM** while the task pane is open. Closing and reopening the document, or clicking **Clear conversation**, wipes the conversation completely.
- **Configuration in `localStorage`:** Only your settings (`opendocbot-settings`: API key, endpoint, model, custom instructions) and skills (`opendocbot-skills`) persist in the Office WebView's `localStorage`. Protection at rest relies on your operating system's user account authentication and full-disk encryption (BitLocker on Windows, FileVault on macOS), which HIPAA security rules already require on clinical workstations.
- **Local debug log:** OpenDocBot keeps an in-memory debug log with a manual **Copy** button for troubleshooting. Nothing is transmitted automatically. If you copy that log during a clinical session, treat the clipboard as containing PHI.

## Checklist for connecting your OpenAI BAA organization in OpenDocBot

1. **Confirm your OpenAI BAA and ZDR status:** Ensure the API key you generate in `platform.openai.com` belongs to an OpenAI organization and project covered by your executed BAA and configured for Zero Data Retention / HIPAA-eligible endpoints.
2. **Leave response storage disabled:** When you select the **OpenAI** or **Microsoft Foundry** preset in OpenDocBot, **Settings → Advanced → Response storage** defaults to **Do not store**. Leave it on the default, and keep stateful OpenAI endpoints such as Files, Assistants, and Conversations out of your workflow.
3. **Want frozen versions under your own change control?** While the Marketplace add-in loads static assets from `opendocbot.com/app`, any clinic or hospital IT team can [self-host OpenDocBot](/docs/selfhosting) on an internal server and pin a specific Git commit or Docker image digest.

## Clinical and forensic report workflow

Clinical psychologists, forensic evaluators and medical groups often need to draft 20 to 50 page reports from interviews, test scores and scanned collateral records. The same architecture applies.

1. Connect a BAA-covered provider preset. Leave **Settings → Advanced → Response storage** at **Do not store** for OpenAI or Foundry. Use a local Ollama endpoint if your policy requires local inference.
2. Attach scanned hospital summaries, school records or court filings. OpenDocBot parses them in the browser and offers **Run OCR** for image-only PDFs. Verify dates, scores and identifiers against the original scan.
3. Put universal report rules in **Custom Instructions**. For example: never invent history or test scores; preserve quotations, percentiles and diagnostic codes; use neutral attribution language such as "the examinee reported"; keep existing Word heading styles and tables.
4. Save repeatable procedures as Skills, such as `/collateral-chronology` for a dated table of records with page citations, or `/forensic-consistency` for checking dates, names and scores across sections.
5. Use **Suggestion Mode** for final review. The agent can only add native Word comments anchored to exact passages, and you decide what to apply.
6. Clear the conversation when you close the chart. Conversation history stays in memory and is not saved to disk.

This is a software workflow, not clinical or legal advice. Confirm your own BAA, retention settings and professional obligations before using any AI model with patient information. For related workflows, read [AI formula generator for Excel](/blog/ai-formula-generator-for-excel) and [Local OCR for PDFs](/blog/local-ocr-for-scanned-pdfs-in-office).

Need a commercial license for more than 30 users, or have specific questions about self-hosting? See [OpenDocBot for teams](/enterprise) or [install OpenDocBot from the Microsoft Marketplace](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview).
