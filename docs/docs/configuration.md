---
title: "Configuration: settings, models and approval"
description: Every OpenDocBot setting explained. Presets, API keys, custom instructions, max iterations, prompt caching, reasoning, and the proxy option.
---

# Configuration

All settings live in the add-in's **Settings** panel (gear icon) and are stored
locally in your browser via `localStorage`. No telemetry.

The panel has two tabs, each mapped to a section below:

- **Connection**: provider, endpoint, key, model, advanced options, test
- **Behavior**: custom instructions, max iterations, Human in the Loop, OCR

While Settings is open, the **file-cog icon** in the header exports or imports
your configuration (see [Sharing Configuration](#sharing-configuration)).

::: info Running on a managed instance?
If your administrator set a managed configuration, some fields here are fixed
and shown as read-only, and the export/import option is hidden. See
[Managed configuration](/docs/enterprise/managed-configuration).
:::

## Connection Configuration

For guides on how to configure each provider (OpenAI, Anthropic Claude, Google
Gemini, DeepSeek, Ollama, OpenRouter, OpenCode, or any other), see the
[Providers](/docs/providers/) section.

### Presets

A preset is a one-click bundle of `providerId + endpoint + default model +
advanced configuration`. The Preset selector appears at the top of the
Connection tab.

| Preset | Provider | Endpoint | Default model | Key required |
|---|---|---|---|---|
| **OpenAI** | OpenAI-compatible | `https://api.openai.com/v1` | `gpt-5.6-luna` | Yes |
| **Anthropic Claude** | Anthropic | `https://api.anthropic.com/v1` | `claude-haiku-4-5` | Yes |
| **Google Gemini** | Gemini | `https://generativelanguage.googleapis.com/v1beta` | `gemini-3.5-flash-lite` | Yes |
| **DeepSeek** | OpenAI-compatible | `https://api.deepseek.com` | `deepseek-v4-flash` | Yes |
| **Amazon Bedrock** | Amazon Bedrock | Region-derived (`bedrock-runtime.<region>.amazonaws.com`) | `nvidia.nemotron-super-3-120b` | Yes |
| **Microsoft Foundry** | OpenAI-compatible | Your resource's `/openai/v1` endpoint | Your deployment name | Yes |
| **Ollama** | OpenAI-compatible | `http://localhost:11434/v1` | `llama3.1` | No |
| **OpenRouter** | OpenAI-compatible | `https://openrouter.ai/api/v1` | `openai/gpt-4o` | Yes |
| **Custom** | OpenAI-compatible / Anthropic / Gemini | _Custom_ | _Custom_ | Optional |

Selecting a preset fills in the endpoint and model and clears the API key. When the
preset is **Custom**, an extra **Provider** dropdown appears so you can pick the
provider type (`OpenAI Compatible`, `Google Gemini`, `Anthropic Claude`) before
configuring the endpoint. Providers without a preset, such as
[OpenCode](/docs/providers/opencode), are configured this way.

### Endpoint URL

The base URL of the provider, without trailing slash. Examples:

- `https://opencode.ai/zen/go/v1`
- `https://api.openai.com/v1`
- `http://localhost:11434/v1`

The add-in appends `/responses`, `/chat/completions`, `/messages`, or the
Gemini method path automatically, depending on provider and endpoint flavor.

### API key

Only shown when the selected preset requires one. Stored in browser
`localStorage`, sent directly to the provider in request headers. **Never sent
anywhere else**.

### Model

The Model dropdown automatically loads available models from the provider's `/models`
endpoint (when a key is present and the provider supports it). 

This request
respects the [proxy setting](/docs/configuration#proxy-api-requests-through-this-server): with "Proxy API requests through this server"
on, the `/models` call also goes through the proxy, so providers without browser
CORS load their model list. 

It could happen that the `/models` endpoint isn't reachable, or the provider
needs no API key (e.g. Ollama) If for any reason the model list can not be obtained, a free-text input appears so you can type the model name. 

For the **OpenRouter** preset, a **Free models only** filter narrows the list to
`:free` models.

### Advanced

Collapsed by default. Contains:

#### Max Tokens

The maximum number of tokens the model may produce per response (default 8192).
Applies to both reasoning and answer combined. If a reply is cut off because it
reached this limit, the add-in shows a truncation notice:

> "The model's reply was cut off because it reached the output token limit.
> Increase Max Tokens in Settings and try again."

If this happens, raise this value and try again.

#### Use old /chat/completions endpoint

Available for OpenAI-compatible providers (not Gemini/Anthropic).

- **Off (default)**: uses the Responses API (`/responses`).
- **On**: uses the legacy `/chat/completions` endpoint.

Enable this only if your endpoint doesn't support `/responses` (for example,
some Ollama setups or older gateways).

#### Response storage

Available for the **OpenAI** and **Microsoft Foundry** presets. It controls
OpenAI's `store` parameter:

- **Do not store (default):** sends `store: false`.
- **Allow storage:** sends `store: true`.

With **Allow storage**, OpenAI may retain the response for later retrieval and,
on projects without Zero Data Retention, for at least 30 days. ZDR organizations
always treat the value as `false`. Other presets hide this control and omit
`store` from their requests.

OpenDocBot does not retrieve stored responses or use response IDs; conversation
history stays local either way.

#### Reasoning Effort

Controls how much the model thinks before answering. It's a free-form text
field; blank (default) means don't send anything and use the provider's default.

Supported values are provider/model-specific. Setting an effort a model doesn't support will make the request fail. You can
use **Test Connection** to check whether your provider accepts the value before
applying it.

#### Prompt Caching

The available caching settings depend on the provider you're using.

For **Anthropic**, you can set the **Cache TTL**: `5m` (default) refreshes for
free within active bursts, while `1h` survives longer pauses but cache writes
cost **2×**.

For **Gemini**, you can toggle **Enable Prompt Caching** to turn the context
cache on or off, and set **Cache rebuild size (tokens)** to rebuild the cache
when the conversation grows past that many tokens (default 2000, min 1024).
Caching only happens when the prompt is large enough to be worthwhile.

For **OpenAI, DeepSeek and OpenRouter**, caching happens
automatically, so no settings are needed.

#### Proxy API requests through this server

Available in **Advanced** on self-hosted / dev deployments (the build flag
`VITE_PROXY_ENABLED` controls it; GitHub Pages builds ship without it).

::: warning Hosted add-in
The Microsoft Marketplace add-in is the hosted build and has no proxy, so this
option is not available there. OpenCode requires a self-hosted deployment.
:::

When enabled, provider calls are rewritten to a same-origin
`/proxy/<encoded-baseUrl>/<path>` endpoint instead of calling the provider
directly. The serving process forwards the request server-to-server.

**Use it for providers that don't allow browser-origin requests**, most notably
**OpenCode**. 

#### Custom Headers

Available when the preset is **Custom** and only sent while that preset is
active, so headers never leak to other presets. Define any key/value pair and
OpenDocBot adds it to every request. Values support variables like
`$SESSION_ID`, resolved per request. The provider's own authentication headers
always take precedence, so custom headers can't break signing in.

The main use case is **OpenCode**: add `x-opencode-session` with value
`$SESSION_ID`. See [Features](/docs/features#custom-headers) for the full list
of variables.

### Connection test

**Test Connection** sends a tiny request (`maxTokens: 10`) to the configured
endpoint and reports latency or the exact error. Useful for validating keys and
endpoints before starting work.

## Behavior Configuration

### Custom Instructions

A free-form text box in the **Behavior** tab. Whatever you write is injected
into the agent's **system prompt on every turn**, so it applies persistently to
the whole conversation, not just the next message.

- They are stored locally with your other settings (`localStorage`) and survive
  reloads.
- They are sent to the provider as part of the system prompt, alongside the
  built-in rules. **Your custom instructions take precedence over any
  conflicting built-in rules.**
- Editing them mid-conversation takes effect from the next message: providers
  with content-keyed caches (Anthropic, OpenAI) adapt
  automatically, and Gemini invalidates its context cache when the system
  prompt changes.
- Clear the field and press **Apply** to remove them.

Example:

> Always write in British English. Use a formal tone. Never change the
> document's heading structure.

### Max Iterations

The maximum number of agent-loop iterations per message before the loop aborts
(default 100). Each message runs through the loop until the model sends no more
tool calls and gives its final answer; **Max Iterations** caps that loop. If a
tool call fails **3 times consecutively**, the loop aborts early regardless of
this value. See [Features](/docs/features#agent-loop).

### Human in the Loop

When enabled, every **document-modifying** tool call pauses for your approval
before it runs. See [Features](/docs/features#human-in-the-loop) for details.

### OCR Language

The language Tesseract uses to read scanned (image-only) PDFs. Defaults to
**English**.

- Applies only to the local OCR of image-only PDFs (see
  [Features](/docs/features#scanned-pdfs)); regular PDFs are parsed directly.
- Tesseract ships **per-language** models, and it can only detect the *script*
  (Latin, Cyrillic, ...), not the specific language. Pick the document's language
  for the best accuracy.
- Non-English languages download their model on first use.

## Sharing Configuration

The **file-cog icon** in the header (visible while Settings is open) exports your
settings to an encrypted file, or imports one someone shared. Everything happens
on your device: nothing is sent to OpenDocBot. API keys are always included
unless the deployment excludes them with `VITE_CONFIG_EXPORT_EXCLUDE`.

### Export

1. Choose **Export**.
2. Type a passphrase, or press **Generate** and copy it with the copy button.
3. Press **Download**. The file `opendocbot-config.txt` downloads.

Share the file and the passphrase through **separate channels**: anyone holding
both can read your API keys. If you lose the passphrase, the file cannot be
recovered.

### Import

1. Choose **Import**.
2. Drop the file onto the dialog (or click to browse), then enter its passphrase.
3. Press **Import**. This **replaces all of your current settings**.

Files are encrypted with **Argon2id + AES-256-GCM**. Files from a newer version
of OpenDocBot are rejected.

## Apply / Clean

Settings are drafts until you press **Apply**. **Clean** discards your edits and
reloads the stored configuration. Both tabs have their own **Apply** and
**Clean** buttons.
