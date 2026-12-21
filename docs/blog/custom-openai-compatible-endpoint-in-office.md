---
title: "Custom OpenAI-Compatible Endpoint in Office"
description: "How to connect any OpenAI-compatible, Anthropic or Gemini endpoint to Microsoft Office through OpenDocBot's Custom preset."
pageClass: blog-post
date: "2026-12-21"
sidebar: false
outline: false
prev: false
next: false
---

# Custom OpenAI-Compatible Endpoint in Office

By OpenDocBot · December 21, 2026

[Back to all posts](/blog/)

OpenDocBot includes presets for common providers, but you can also connect an endpoint directly through the **Custom** preset. Use it for an internal AI gateway, a self-hosted relay, a provider without a preset or a local endpoint that follows one of the supported protocols.

This guide covers the settings, the common causes of failed connections and the limits you should check before pointing Office at a custom service.

## What Custom supports

The **Provider** selector in the Custom preset supports three protocols:

- **OpenAI Compatible:** endpoints that implement `/responses` or `/chat/completions`.
- **Anthropic Claude:** endpoints that implement the Messages API (`/messages`).
- **Google Gemini:** endpoints that implement Gemini `generateContent` and `streamGenerateContent`.

The endpoint must speak one of those protocols. A provider that uses a different request format needs a gateway that translates it before OpenDocBot can use it.

## Connection checklist

You need four values from the endpoint operator:

1. The base URL.
2. The protocol to select in the Provider field.
3. An API key, if the endpoint requires one.
4. The model ID or deployment name.

The base URL should not include credentials, query parameters or a full method path. OpenDocBot appends the method path for the selected protocol.

## Connect a custom endpoint to OpenDocBot

1. Install OpenDocBot from **Home > Add-ins** in Word, Excel or PowerPoint, or open the [Microsoft Marketplace listing](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview).
2. Open **Settings** and choose the **Custom** preset.
3. In **Provider**, select **OpenAI Compatible**, **Anthropic Claude** or **Google Gemini**.
4. Enter the **Endpoint URL**, for example `https://api.example.com/v1`.
5. Paste the **API key** if the endpoint requires one.
6. Enter the model name. If the model list loads, choose a model from it. If it does not load, type the model ID manually.
7. For an OpenAI-compatible endpoint that does not support `/responses`, open **Advanced** and enable **Use old /chat/completions endpoint**.
8. If the endpoint expects extra headers or variables, add them in **Advanced > Custom Headers**.
9. If the endpoint blocks browser requests, enable **Proxy API requests through this server** in **Advanced**. This option is available only on a self-hosted instance.
10. Click **Test Connection**, then **Apply**.

<div class="blog-demo">
  <LiteYouTube id="hkTQNekzxUE" title="How to connect OpenDocBot to an AI provider" />
</div>

The video shows the general connection flow in Settings. With Custom, the endpoint and model fields are manual and the Provider field selects the protocol. See the [Custom provider guide](/docs/providers/custom), the [configuration guide](/docs/configuration) and the [quickstart](/docs/quickstart).

## Useful cases

- **Internal gateway:** route several models through one endpoint controlled by your IT team.
- **Self-hosted inference server:** connect a server on your network that exposes an OpenAI-compatible API.
- **Relay or aggregator:** use a provider that offers one API for multiple models.
- **OpenCode:** configure it through Custom with the proxy and the session header. See [OpenCode in Microsoft Office](/blog/opencode-in-office).
- **Regional or dedicated endpoint:** point the add-in at a specific endpoint or deployment instead of a public default.

## Troubleshooting

**Auth errors.** Check the key, its header format and whether the endpoint expects a bearer token. Do not paste credentials into the endpoint URL.

**404 or method errors.** Confirm the base URL. A common mistake is adding `/chat/completions` or `/responses` to the field. OpenDocBot appends the method path for the selected protocol.

**The model does not answer.** Check the exact model ID. Some gateways require a prefixed ID or a deployment name, and some accept only a subset of models.

**Test Connection fails in the browser.** The endpoint may block browser origins. Add the add-in origin to the endpoint's allowed origins, or use the self-hosted proxy if the deployment provides it.

**Streaming or tool calls fail.** Some endpoints support chat but not streaming or tool calls. Enable the legacy endpoint if the gateway supports only `/chat/completions`, and test with a tool-capable model.

**TLS errors.** Use a certificate trusted by the machine running Office. Do not disable certificate checks to make a connection work.

## Privacy, hosting and legal checks

The API key and settings are stored in the browser's local storage. The request goes to the endpoint you configure. If the endpoint is operated by another company, its terms, retention policy and logging practices apply. If you use the self-hosted proxy, your server carries the request, so review its access controls and logs.

Do not send data to a custom endpoint unless your organization has checked the operator's terms, security controls and any processing agreement it needs. OpenDocBot does not provide a legal or security guarantee for third-party endpoints.

OpenDocBot is free for individuals and teams of up to 30 users and can be self-hosted with SSO and managed configuration. See the [license page](/docs/license), [Compatibility](/docs/compatibility) and [Self-hosting](/docs/selfhosting).

## FAQ

### What is the Custom preset in OpenDocBot?

It lets you connect a provider manually instead of using a built-in preset. You choose the protocol, endpoint, API key and model, and optionally add custom headers or enable the proxy.

### Can I use a local OpenAI-compatible server?

Yes. Enter its local URL, choose **OpenAI Compatible** and enter the model name. The browser must be able to reach the server, and the server must allow the add-in origin if it checks CORS.

### When should I enable the old /chat/completions endpoint?

When the endpoint does not implement the OpenAI Responses API. Use it only if the endpoint supports `/chat/completions` and does not support `/responses`.

[**Install OpenDocBot from the Microsoft Marketplace**](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview) · [Read the Custom provider guide](/docs/providers/custom)
