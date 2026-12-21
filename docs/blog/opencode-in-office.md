---
title: "OpenCode in Word, Excel and PowerPoint"
description: "How to connect OpenCode Zen or Go to Word, Excel and PowerPoint through OpenDocBot's Custom preset on a self-hosted instance."
pageClass: blog-post
date: "2026-12-21"
sidebar: false
outline: false
prev: false
next: false
---

# OpenCode in Word, Excel and PowerPoint

By OpenDocBot · December 21, 2026

[Back to all posts](/blog/)

OpenCode provides access to models through OpenCode Zen and OpenCode Go. OpenDocBot can use those endpoints from Word, Excel and PowerPoint, but only on a self-hosted instance. The hosted Marketplace add-in has no proxy, and OpenCode does not allow the browser request pattern that the add-in needs for chat.

This guide covers the self-hosted setup, the required session header and the main settings that usually cause connection failures.

## Before you begin

- A self-hosted OpenDocBot instance. See [Self-hosting](/docs/selfhosting).
- An OpenCode account and API key from [opencode.ai/auth](https://opencode.ai/auth).
- The endpoint for your OpenCode lane: `https://opencode.ai/zen/v1` for Zen or `https://opencode.ai/zen/go/v1` for Go.
- The model ID and the protocol that model expects. OpenCode lists the protocols in its [Zen documentation](https://opencode.ai/docs/zen/) and [Go documentation](https://opencode.ai/docs/go/).

OpenCode has no one-click preset in OpenDocBot because models can use different protocols. You configure it through the **Custom** preset.

## Connect OpenCode to OpenDocBot

1. Open your self-hosted OpenDocBot instance in Word, Excel or PowerPoint. See [Self-hosting](/docs/selfhosting) if you need to deploy it.
2. Open **Settings** and select the **Custom** preset.
3. In **Provider**, choose the protocol for the model:
   - **OpenAI Compatible** for models served over `/responses` or `/chat/completions`.
   - **Anthropic Claude** for models served over `/messages`.
4. In **Endpoint URL**, enter the base URL for Zen or Go. Do not add `/chat/completions` or another method path.
5. Paste your OpenCode API key.
6. Enter the model ID. If the model list does not load, type the ID manually.
7. Open **Settings > Advanced** and enable **Proxy API requests through this server**. If the option is not shown, you are using the hosted add-in.
8. If the model uses `/chat/completions`, enable **Use old /chat/completions endpoint**.
9. In **Advanced > Custom Headers**, add `x-opencode-session` with the value `$SESSION_ID`.
10. Click **Test Connection**, then **Apply**.

```text
Header: x-opencode-session
Value:  $SESSION_ID
```

## Why the proxy and session header are required

OpenCode allows browser requests to its model list, so the list may load and still fail on chat. The chat request is a POST with the session header, which triggers a browser preflight that OpenCode does not allow.

The proxy sends the request from your self-hosted OpenDocBot server instead of the browser, where browser CORS rules do not apply. The session header identifies the conversation and lets OpenCode keep context across requests. Without it, requests may fail or lose the session context.

The proxy is not available on the hosted add-in. If you need OpenCode, self-host OpenDocBot or use a provider that allows browser requests.

## Use OpenCode across Word, Excel and PowerPoint

Once the connection works, OpenDocBot gives the model the same Office workflow it uses with other providers:

- **Excel:** formulas, range edits, cleanup, tables, formatting and formula audits. Human in the Loop and Suggestion Mode are available.
- **Word:** drafting, in-place edits, style preservation, summaries and native review comments. Human in the Loop and Suggestion Mode are available.
- **PowerPoint:** slide drafting, restructure, native shape and text edits, and layout checks. Human in the Loop is available; Suggestion Mode is not available in PowerPoint.

The model's protocol and tool-calling support matter. If a model does not call tools reliably, choose another model or use the **Use old /chat/completions endpoint** option when the endpoint uses that route.

## Verify and troubleshoot

- **Model list loads but chat fails:** enable the self-hosted proxy and check the `x-opencode-session` header.
- **404 or wrong endpoint:** use the base URL only. Check that the path matches Zen or Go.
- **Anthropic-style model fails:** choose **Anthropic Claude** as the provider protocol. Do not send Messages API models through the OpenAI Compatible provider.
- **Authentication fails:** confirm the key is active in OpenCode and that the key is not pasted into the endpoint URL.
- **Requests are slow or cut off:** check your OpenCode usage limits or balance, and increase Max Tokens if a reply is truncated by the add-in.

## Privacy, hosting and cost

OpenDocBot runs in the Office task pane and talks to the endpoint through your self-hosted proxy. The API key and settings are stored in the browser's local storage. Your self-hosted server carries the proxied request, so secure its access, logs and network configuration according to your policies.

OpenDocBot is free for individuals and teams of up to 30 users. OpenCode Zen and Go have their own billing and usage terms, which may change. Check your OpenCode account for current limits and pricing. OpenDocBot does not provide legal, security or compliance guarantees for third-party providers.

For a general guide to custom providers, read [Use a custom OpenAI-compatible endpoint in Office](/blog/custom-openai-compatible-endpoint-in-office). For the full provider notes, see [OpenCode in OpenDocBot](/docs/providers/opencode), the [Custom provider guide](/docs/providers/custom) and [Compatibility](/docs/compatibility).

## FAQ

### Can I use OpenCode in Word, Excel and PowerPoint?

Yes, on a self-hosted OpenDocBot instance. Configure OpenCode through the Custom preset and enable the proxy in Advanced settings.

### Does OpenCode work with the Marketplace add-in?

No. The hosted add-in has no proxy, and OpenCode does not allow browser chat requests from the task pane. Self-host OpenDocBot to use OpenCode.

### Is the x-opencode-session header required?

Yes. Add `x-opencode-session` with value `$SESSION_ID` in Custom Headers. It identifies the conversation and supports prompt caching across requests.

[**Read the self-hosting guide**](/docs/selfhosting) · [Read the OpenCode guide](/docs/providers/opencode)
