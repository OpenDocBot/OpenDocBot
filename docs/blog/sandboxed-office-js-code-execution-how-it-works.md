---
title: "How OpenDocBot Runs Model-Generated Office.js Code Without Exposing Your API Keys"
description: "Inside OpenDocBot's in-page SES Compartment and object membrane sandbox for custom Office.js and slide XML code."
pageClass: blog-post
date: "2026-11-11"
sidebar: false
outline: false
prev: false
next: false
---

# How OpenDocBot Runs Model-Generated Office.js Code Without Exposing Your API Keys

By OpenDocBot · November 11, 2026

[Back to all posts](/blog/)

When building an AI agent for Microsoft Word, Excel, and PowerPoint, there is a fundamental tension between **structured tools** and **long-tail flexibility**:

- Dedicated actions (editing text, writing cells, inserting slide elements) are predictable, easy to validate, and cover 90% of everyday work.
- The remaining 10% of Office work (building a multi-series chart in Excel, applying complex conditional formatting across 15 sheets, updating Word TOC fields, or surgery on raw PowerPoint slide XML) is too open-ended for fixed JSON schemas. For that long tail, the model needs to write code against `Office.js` or edit slide XML directly.

That immediately raises a serious security question: **if the add-in runs in a browser task pane where the user's API key lives in `localStorage`, what stops a model-generated script (or a prompt-injected document) from reading `localStorage` and exfiltrating the key with `fetch()`?**

If an add-in executes model code with raw `eval()` or `new Function()`, the answer is *nothing*. That is why **OpenDocBot** runs every script inside a restricted **Hardened JavaScript (SES `Compartment`)** sandbox wrapped in an object membrane.

<div class="blog-demo">
  <HeroDemo initial="hitl" :show-tabs="false" />
</div>

## The 4 defense layers around sandboxed code execution

### 1. Isolated SES `Compartment` (No Browser Globals)

Instead of running inside the page's global `window` scope, model-generated code executes inside a Lockdowns/SES `Compartment` that only receives the explicit endowments passed to it.

The following browser globals, network primitives, and storage APIs are **hidden or blocked**:

- **Storage:** `localStorage`, `sessionStorage`, `indexedDB`, `document.cookie`
- **Network:** `fetch`, `XMLHttpRequest`, `WebSocket`, `EventSource`, `navigator.sendBeacon`
- **DOM & Window:** `window`, `document`, `parent`, `top`, `frames`, `postMessage`, `location`
- **Dynamic code & module loading:** `eval`, `Function`, `Reflect`, `Proxy`, `process`, `require`, and dynamic `import()`

If a script tries to call `fetch(...)` or read `localStorage`, execution aborts immediately and returns a `Sandbox blocked the script: ...` error.

### 2. Object Membrane Over Host APIs (`Office.js`)

Passing `context` and `Word` / `Excel` / `PowerPoint` objects into a compartment is not enough on its own if untrusted code can walk the JavaScript prototype chain (`context.constructor.constructor("return fetch")()`) or access internal Office.js transport objects.

OpenDocBot wraps the host objects passed into the sandbox in a strict **membrane** that:

- Rejects access to `constructor`, `__proto__`, and `prototype`.
- Blocks internal Office.js transport properties (`session`, `batch`, and any property prefixed with `_` or `m_`).
- Permits calls only to the legitimate document manipulation methods on the current `Word`, `Excel`, or `PowerPoint` context.

### 3. Human in the Loop Approval Gate

When **Human in the Loop** is enabled in **Settings → Behavior**, neither custom Office.js scripts nor slide XML edits can run silently. Every script pauses the agent loop and presents an **approval card** in the task pane so you can inspect the proposed action and click **Approve** or **Reject**.

### 4. Hard-Blocked in Suggestion Mode

When you enable **Suggestion Mode** to review an untrusted third-party document, both custom Office.js scripts and slide XML edits are **completely removed and hard-blocked**. Even if an attacker embeds a prompt injection inside a counterparty contract or attached PDF attempting to trigger code execution, the runtime refuses to invoke the sandbox at all.

<div class="blog-demo">
  <ZeroProxyDiagram />
</div>

## Inspect the sandbox implementation yourself

Because OpenDocBot is source-available, your security team can read the exact sandbox implementation and its unit test suite in the repository:

- [Code Execution Sandbox documentation](/docs/features#code-execution-sandbox)
- [Troubleshooting blocked scripts](/docs/troubleshooting#sandbox-blocked-the-script)
- [OpenDocBot GitHub Repository](https://github.com/OpenDocBot/OpenDocBot)

[**Install OpenDocBot from the Microsoft Marketplace**](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview)
