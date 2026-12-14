---
title: "Zero Data Retention and the OpenAI Responses API in Microsoft Word Explained"
description: "How OpenAI's Responses API handles response storage, what OpenDocBot sends by default, and what you need to configure for Zero Data Retention (ZDR)."
pageClass: blog-post
date: "2026-12-04"
sidebar: false
outline: false
prev: false
next: false
---

# Zero Data Retention and the OpenAI Responses API in Microsoft Word Explained

By OpenDocBot · December 4, 2026

[Back to all posts](/blog/)

When OpenAI introduced the **Responses API** (`/v1/responses`) as the successor to Chat Completions (`/v1/chat/completions`), one default changed in a way that catches many compliance teams off guard:

- On `/v1/chat/completions`, if a client omits the `store` parameter, `store` defaults to **`false`**.
- On `/v1/responses`, if a client omits the `store` parameter, `store` defaults to **`true`**, meaning OpenAI stores generated responses on its servers for later retrieval (and on standard projects without Zero Data Retention, retains them in the platform dashboard and logs for at least 30 days).

If you use an Office add-in to draft contracts, clinical evaluations, or financial memos against the OpenAI API, you need to know whether the add-in explicitly sends `store: false` and whether it calls any API features that conflict with Zero Data Retention (ZDR).

Here is exactly how **OpenDocBot** handles `store: false` and ZDR.

## How OpenDocBot sets `store: false` by default

For both the **OpenAI** and **Microsoft Foundry** presets, OpenDocBot explicitly sends `"store": false` in the JSON request body on every call (both `/v1/responses` and `/v1/chat/completions`, including the `Test Connection` probe).

You can inspect or change this behavior in **Settings → Advanced → Response storage**:

- **Do not store (default):** Sends `"store": false` on every request.
- **Allow storage:** Sends `"store": true` (useful only if you intentionally audit request logs inside the OpenAI platform dashboard on a non-ZDR project).

If your OpenAI organization or project has **Zero Data Retention (ZDR)** enabled on OpenAI's side, OpenAI enforces `store: false` at the platform level regardless of what a client sends. Sending `"store": false` by default ensures that even if you are working in a non-ZDR project, OpenDocBot does not opt your document prompts into stored response logs.

<div class="blog-demo">
  <ZeroProxyDiagram />
</div>

## Why OpenDocBot avoids ZDR-incompatible OpenAI features

Setting `store: false` is only half of the story. Several stateful OpenAI platform features require server-side storage to function and are either incompatible with Zero Data Retention or retain state on OpenAI's servers.

OpenDocBot is architected so that **all conversation state lives in your local Office task pane memory** (and is wiped when you close the document or click **Clear conversation**). Specifically, OpenDocBot **never** uses:

| OpenAI Feature | Used by OpenDocBot? | Why it matters for ZDR / Privacy |
|---|---|---|
| `previous_response_id` | **No** | Links turns via server-stored responses. OpenDocBot sends the conversation history from local memory on each turn instead. |
| Conversations API | **No** | Stores persistent server-side conversation objects. |
| `background: true` mode | **No** | Requires OpenAI to store the response payload for polling. OpenDocBot uses request-scoped SSE streaming. |
| Files API (`/v1/files`) & Vector Stores | **No** | Uploads files to OpenAI storage. OpenDocBot parses `.pdf`, `.docx`, `.xlsx`, and `.pptx` attachments **locally in your browser** and sends only extracted Markdown in the request. |
| Assistants API / Threads | **No** | Stateful server-side storage. |
| OpenAI-hosted tools (`web_search`, `file_search`, `code_interpreter`, `computer_use`) | **No** | OpenDocBot uses only client-side function calling executed against your local `Office.js` document. |
| OpenAI Remote MCP | **No** | OpenDocBot's MCP client runs directly in your browser and connects straight to the MCP servers you configure. |

What OpenDocBot **does** use on OpenAI:

- Request-scoped streaming (`stream: true`)
- Client-side function calling (`tools` array for Word, Excel, and PowerPoint actions)
- Reasoning (`reasoning.effort` when configured)
- Automatic prompt caching (which OpenAI processes in-memory and documents as compatible with Zero Data Retention)

## What `store: false` does vs what OpenAI ZDR does

It is important to distinguish between the per-request parameter and your organization contract with OpenAI:

1. **`store: false` (controlled by OpenDocBot):** Prevents your prompt and completion from being saved as a retrievable Response object or shown in the OpenAI dashboard logs.
2. **Zero Data Retention / HIPAA BAA (controlled in your OpenAI organization):** Without ZDR enabled on your OpenAI account, OpenAI's standard API policy may retain API inputs and outputs for up to 30 days solely for abuse and safety monitoring before deletion (though API data is never used to train OpenAI models by default). With ZDR enabled on an eligible OpenAI organization/project, OpenAI disables that 30-day abuse-monitoring retention as well.

Because OpenDocBot has **no backend server** on the hosted add-in, your requests go straight from Microsoft Word, Excel, or PowerPoint on your machine to `https://api.openai.com/v1`. If your OpenAI organization has a signed BAA and ZDR enabled, no third-party proxy sits in the middle to break that chain.

## How to verify it yourself in 30 seconds

You never have to take a vendor's word for what an Office add-in sends:

1. Open OpenDocBot in Word, Excel, or PowerPoint and configure the **OpenAI** preset.
2. Open the browser/WebView DevTools (**Network** tab) and send a prompt or click **Test Connection**.
3. Click the `POST https://api.openai.com/v1/responses` request and inspect the JSON request payload: you will see `"store": false` at the top level of the body, and zero network requests to any OpenDocBot backend.

See the [OpenAI provider documentation](/docs/providers/openai#response-storage) and our [Privacy Policy](/privacy) for full details, or [install OpenDocBot from the Microsoft Marketplace](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview).
