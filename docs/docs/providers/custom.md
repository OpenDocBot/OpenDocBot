---
title: "Custom provider: any OpenAI-compatible endpoint in Office"
description: "Point OpenDocBot at any OpenAI-compatible endpoint: base URL, model name, headers and what the browser allows."
---

# Custom (any provider)

Custom lets you configure any of the three providers manually instead of using
a preset. The **Provider** dropdown selects the protocol: **OpenAI Compatible**
(LiteLLM, Together, Groq, etc.), **Anthropic Claude**, or **Google Gemini**.

Providers without a preset, such as [OpenCode](/docs/providers/opencode), are
configured this way: pick the **Provider** whose protocol matches the model,
point it at the right endpoint, and enable the proxy when the provider blocks
browser requests.

::: warning OpenCode needs self-hosting
OpenCode requires the self-hosted proxy. The hosted Microsoft Marketplace
add-in has no proxy, so OpenCode cannot be used there. See
[OpenCode](/docs/providers/opencode).
:::

::: tip Custom is the escape hatch
If an OpenAI-compatible endpoint behaves oddly, first try toggling the legacy
endpoint option. Most incompatibilities are protocol-level, not model-level.
:::

<!-- Connection video: add `<LiteYouTube id="VIDEO_ID" title="..." />` here. -->