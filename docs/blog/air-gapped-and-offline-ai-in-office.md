---
title: "Running a Completely Offline, Air-Gapped AI Agent in Word, Excel, and PowerPoint"
description: "How defense contractors, patent attorneys, R&D labs, and public-sector teams deploy OpenDocBot and local LLMs on an internal LAN with zero internet access."
pageClass: blog-post
date: "2026-11-27"
sidebar: false
outline: false
prev: false
next: false
---

# Running a Completely Offline, Air-Gapped AI Agent in Word, Excel, and PowerPoint

By OpenDocBot · November 27, 2026

[Back to all posts](/blog/)

For some documents, even a HIPAA Business Associate Agreement or an EU-resident cloud region is not enough. Unfiled patent disclosures, defense and aerospace engineering specs, classified public-sector reports, and M&A board packages often operate under a simpler rule: **the text cannot leave the building.**

Most Microsoft Office AI tools cannot operate on an isolated LAN because their add-in UI, authentication, and model orchestration live on the vendor's public cloud.

Because **OpenDocBot** is a self-hostable static web app plus a lightweight Node control plane that speaks standard OpenAI-compatible HTTP directly from the client, you can run the entire stack (add-in server, identity provider, and local LLM inference) inside your own network with zero external internet traffic.

Here is the complete architecture and setup guide for an internal LAN or air-gapped deployment.

<div class="blog-demo">
  <SelfHostDiagram />
</div>

## The 3 components of an offline Office AI stack

| Component | What runs on your LAN | Network path |
|---|---|---|
| **1. Local LLM Inference Server** | **Ollama**, **vLLM**, **llama.cpp**, or **TGI** on an internal GPU workstation or server (e.g. `http://llm.internal.lan:11434/v1`) | Receives prompt requests directly from client workstations (or via the OpenDocBot container's `/proxy/`). |
| **2. Self-Hosted OpenDocBot Container** | Docker container (`./setup.sh`) on an internal Linux host (e.g. `https://opendocbot.internal.lan`) | Serves the add-in UI, `manifest.xml`, and optional Managed Configuration over HTTPS. |
| **3. Microsoft Office Desktop Clients** | Word, Excel, and PowerPoint on Windows or macOS | Loads the add-in from `opendocbot.internal.lan` and talks to `llm.internal.lan`. |

## Step 1: Start your local LLM server (`Ollama` or `vLLM`)

On your internal GPU machine, pull a tool-calling capable model (such as `qwen3`, `llama3.3`, `deepseek-r1`, or `mistral-small`) and expose the server to your internal network:

```bash
export OLLAMA_HOST="0.0.0.0:11434"
export OLLAMA_ORIGINS="https://opendocbot.internal.lan"
ollama serve
```

Pull your model once while on a staging network (or transfer the model weights into your air-gapped environment):

```bash
ollama pull llama3.1:70b
```

## Step 2: Deploy the OpenDocBot container on your internal host

Clone the repository and run the guided setup script on your internal server:

```bash
git clone https://github.com/OpenDocBot/OpenDocBot.git
cd OpenDocBot
./setup.sh --yes --host opendocbot.internal.lan
```

<div class="blog-demo">
  <TerminalDemo />
</div>

The script generates a TLS certificate in `certs/addin.crt` (or uses your internal PKI certificate if you pass `--cert` and `--key`), writes `.env`, builds `dist/manifest.xml` pointing to `https://opendocbot.internal.lan`, and starts the container.

If you used a self-signed certificate rather than an internal Enterprise Root CA, run the one-line trust command printed by `./setup.sh` on the client machines so Office trusts the HTTPS origin.

## Step 3: Push the local model config to every user automatically

So that engineers, attorneys, or analysts do not have to type URLs or model names in Word, add a **Managed Configuration** to your server's `.env` file:

```dotenv
OPENDOCBOT_MANAGED_REQUIRE_SSO=false
OPENDOCBOT_MANAGED_CONFIG={"presetId":"ollama","baseUrl":"http://llm.internal.lan:11434/v1","model":"llama3.1:70b","useLegacyCompletions":true}
```

*(Note: Setting `OPENDOCBOT_MANAGED_REQUIRE_SSO=false` is safe here because the Ollama configuration contains no secret API key. If your internal LLM gateway uses a bearer token, pair Managed Configuration with your internal Keycloak, ADFS, or Entra ID OIDC provider via `OPENDOCBOT_OIDC_*`.)*

If your internal LLM server only accepts connections from the OpenDocBot server subnet rather than directly from every desktop VLAN, add `"useProxy": true` to `OPENDOCBOT_MANAGED_CONFIG` so the OpenDocBot container forwards model requests server-to-server over `/proxy/`.

Restart the container:

```bash
docker compose up -d
```

## Step 4: Distribute `dist/manifest.xml` to Office clients

You have three ways to load `dist/manifest.xml` into Word, Excel, and PowerPoint without touching the public Microsoft Marketplace:

1. **Internal Network Share Catalog (Windows, zero cloud required):** Place `dist/manifest.xml` in a shared network folder (`\\server\office-addins`) and add that UNC path as a **Trusted Add-in Catalog** via Group Policy (`User Configuration → Administrative Templates → Microsoft Office 2016 → Security Settings → Trust Center → Trusted Catalogs`).
2. **macOS Local `wef` Folder:** Copy `dist/manifest.xml` into `~/Library/Containers/com.microsoft.Word/Data/Documents/wef/` (and the matching Excel/PowerPoint folders).
3. **Microsoft 365 Admin Center (hybrid environments):** Upload `dist/manifest.xml` under **Settings → Integrated apps → Upload custom apps**.

## What works 100% offline?

- All Word, Excel, and PowerPoint reading, editing, formatting, and verification actions.
- Sandboxed custom Office.js and slide XML code execution (runs inside an in-page SES `Compartment`).
- Local file attachments (`.docx`, `.xlsx`, `.pptx`, `.pdf` with text layers, `.csv`, `.md`, `.json`), parsed inside the browser WebView.
- Reusable **Skills** (`SKILL.md`) and **Suggestion Mode** review comments.

*(Note on scanned PDF OCR in air-gapped environments: by default, clicking **Run OCR** on an image-only PDF downloads the Tesseract WASM worker and language data from jsDelivr on first use; standard text-layer PDFs and Office files parse completely offline without external requests.)*

Self-hosting, SSO, and Managed Configuration are free for teams of up to 30 users. Read the full [Self-Hosting documentation](/docs/selfhosting) or contact us at [hello@opendocbot.com](mailto:hello@opendocbot.com) for enterprise deployment support.
