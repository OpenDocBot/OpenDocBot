---
title: OpenAI in Word, Excel and PowerPoint
description: "Use OpenAI models in Office with your own API key: pick the preset, paste the key, test the connection and choose a model."
---

# OpenAI

**Setup:**

1. Preset: **OpenAI**
2. Create a key at **https://platform.openai.com/api-keys**
3. Paste, **Test Connection**, **Apply**

<LiteYouTube id="EDmvTnUjdJk" title="OpenDocBot Connecting OpenAI" />

Prompt caching is handled automatically by OpenAI; no settings needed. See
[Prompt caching](/docs/providers/#prompt-caching).

## Response storage

OpenAI's Responses API can store generated responses on OpenAI's side. In
**Settings → Advanced**, **Response storage** controls the `store` parameter:

- **Do not store (default):** sends `store: false`.
- **Allow storage:** sends `store: true`. OpenAI may retain the response for
  later retrieval and, on projects without Zero Data Retention, for at least
  30 days.

The control is shown only for the **OpenAI** and **Microsoft Foundry** presets.
Other presets omit `store` entirely. If your OpenAI organization has Zero Data
Retention enabled, OpenAI treats `store: true` as `false`.

OpenDocBot does not retrieve stored responses or use response IDs; conversation
history stays local. See
[Configuration → Response storage](/docs/configuration#response-storage).