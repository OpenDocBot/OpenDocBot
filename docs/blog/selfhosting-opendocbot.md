---
title: "Self-Hosting OpenDocBot for Microsoft 365"
description: "Self-host OpenDocBot for Microsoft 365. One script sets up TLS, Docker and the manifest. Self-hosting also unlocks SSO and managed configuration."
ogImage: /og/blog-selfhosting.png
ogImageAlt: "Self-hosting OpenDocBot for Microsoft 365: your server, your identity provider, your configuration."
pageClass: blog-post
date: "2026-11-11"
updated: "2026-12-28"
sidebar: false
outline: false
prev: false
next: false
---

# Self-Hosting OpenDocBot for Microsoft 365

By OpenDocBot · November 11, 2026

[Back to all posts](/blog/)

OpenDocBot is a Microsoft 365 add-in for Word, Excel and PowerPoint. It already runs client-side, so your documents go from Office to the model provider you choose, not through us. Self-hosting is about a different kind of control: where the add-in is served, who can open it, and what settings everyone gets.

For a team, that difference matters. The hosted add-in is easy to [try](/docs/quickstart#_1-install-from-the-microsoft-marketplace). A self-hosted instance is something IT can put behind the company domain, the company identity provider and one shared configuration.

## What self-hosting changes

<div class="selfhost-grid">
  <div class="selfhost-card">
    <h3>Your server</h3>
    <p>Office loads the add-in from your hostname. You choose the network, the certificate and when to update.</p>
  </div>
  <div class="selfhost-card">
    <h3>Your identity provider</h3>
    <p>Put the add-in behind Entra ID, Okta, Keycloak, Auth0 or Google. Only the groups you allow can open it.</p>
  </div>
  <div class="selfhost-card">
    <h3>Your configuration</h3>
    <p>Set the provider, model and API key once. Every user gets the same managed setup, with no manual configuration.</p>
  </div>
</div>

::: tip Same product, not a different edition
Self-hosting is not an enterprise-only build. The same add-in runs on your infrastructure. Teams of up to 30 users can use it for free, including SSO and managed configuration.
:::

The server is the control plane, not a mandatory data path. It serves the add-in, handles sign-in and delivers configuration. Model requests still go from the user's Office client to the provider you configure. If you need to route model traffic through your own gateway, the optional proxy is there. Most teams start without it.

<div class="blog-demo">
  <SelfHostDiagram />
</div>

## One script, one working instance

The repository includes a guided setup script. Clone the repo, run it, and answer a few questions.

```bash
git clone https://github.com/OpenDocBot/OpenDocBot.git
cd OpenDocBot
./setup.sh
```

<div class="blog-demo">
  <TerminalDemo />
</div>

The wizard does five things:

1. **Address and certificate.** It detects the hostname or IP, asks for the port and generates a self-signed certificate unless you provide one.
2. **Configuration.** It writes `.env` with a strong session secret and, if you want, SSO settings. Managed configuration is a separate `.env` setting added after setup.
3. **Manifest.** It builds `dist/manifest.xml` for your hostname.
4. **Summary.** It shows the URL, certificate, environment file and manifest path.
5. **Start and verify.** It starts Docker Compose, waits for the health check and confirms that HTTPS answers.

It asks only for what it needs. For an internal runbook or automation, the non-interactive form takes the same values up front:

```bash
./setup.sh --yes --host addin.example.com \
  --cert /etc/letsencrypt/live/addin.example.com/fullchain.pem \
  --key /etc/letsencrypt/live/addin.example.com/privkey.pem
```

For a pilot, the generated self-signed certificate is fine. For production, pass a certificate your clients already trust. If the certificate is self-signed, the script prints the trust commands for Linux, Windows, macOS and Chromium Snap.

## What the script writes

| File | Why it matters |
|---|---|
| `certs/addin.crt` | The certificate Office loads. The script generates it or installs the one you pass. |
| `certs/addin-key.pem` | The matching private key. It stays in `certs/` and is not committed. |
| `.env` | Port, session secret and optional SSO settings. Managed configuration can be added later. Written with mode `0600`. |
| `dist/manifest.xml` | The file you upload to the Microsoft 365 admin center. It points Office at your hostname. |

Everything lives in the repository root, so backups and migrations are straightforward.

## After setup: manifest, SSO and managed configuration

Three steps remain:

1. If the certificate is self-signed, trust it on every client that opens the add-in. The script prints the exact commands.
2. Upload `dist/manifest.xml` to the Microsoft 365 admin center, then assign the add-in to users or groups.
3. If you skipped SSO in the wizard, add the `OPENDOCBOT_OIDC_*` settings to `.env` and restart. To set the provider, model and API key once for everyone, add `OPENDOCBOT_MANAGED_CONFIG` or `OPENDOCBOT_MANAGED_CONFIG_FILE` to `.env` and restart. Managed configuration requires SSO.

The [self-hosting guide](https://opendocbot.com/docs/selfhosting) covers certificate trust, renewal, the manual Docker path, Node and static hosting. The [SSO](https://opendocbot.com/docs/enterprise/sso) and [managed configuration](https://opendocbot.com/docs/enterprise/managed-configuration) guides cover the team settings.

## Roll out with Microsoft Entra ID

For a team that signs in with Microsoft work accounts, the rollout has four parts:

1. **Register the app in Microsoft Entra ID.** Create a single-tenant app registration, set the redirect URI to `https://your-host/auth/callback`, copy the client ID and tenant ID, and create a client secret. If you want group-based access, add a groups claim and note the group object ID.
2. **Run the setup wizard with OIDC.** Enter the issuer URL (`https://login.microsoftonline.com/<tenant-id>/v2.0`), client ID, client secret and optional allowed group IDs when `./setup.sh` asks. The wizard writes the settings and builds `dist/manifest.xml`.
3. **Add managed configuration to `.env`.** Set the provider, endpoint, model and key once for everyone:
   ```dotenv
   OPENDOCBOT_MANAGED_CONFIG={"presetId":"openai","baseUrl":"https://api.openai.com/v1","apiKey":"sk-proj-...","model":"gpt-5.6-luna","allowResponseStorage":false}
   ```
   Restart with `docker compose up -d`. Signed-in users inherit the configuration; forced fields are read-only and the raw key is hidden. Settings you omit remain editable.
4. **Publish the manifest.** Upload `dist/manifest.xml` in the Microsoft 365 admin center under **Settings → Integrated apps → Upload custom apps** and assign it to your target group. The ribbon button appears for those users after the admin center processes the assignment.

The [Entra ID guide](/docs/enterprise/entra-id) and [managed configuration guide](/docs/enterprise/managed-configuration) cover the individual blades and fields.

<div class="blog-demo">
  <SelfHostDiagram />
</div>

## Offline and air-gapped deployments

For teams that need model inference inside an isolated network, the same add-in can run without public cloud dependencies.

The stack has three parts:

- **Local LLM server:** Ollama, vLLM, llama.cpp or TGI on an internal GPU host, for example `http://llm.internal.lan:11434/v1`. Set `OLLAMA_ORIGINS` to the add-in hostname.
- **OpenDocBot server:** Docker or Node on an internal HTTPS hostname, for example `https://opendocbot.internal.lan`.
- **Office clients:** Word, Excel and PowerPoint on Windows or macOS, loading the add-in from your hostname and sending prompts to your model endpoint.

Start the local model server on the internal network, then run the setup wizard on the OpenDocBot host:

```bash
git clone https://github.com/OpenDocBot/OpenDocBot.git
cd OpenDocBot
./setup.sh --yes --host opendocbot.internal.lan
```

Set the local model once in `.env`:

```dotenv
OPENDOCBOT_MANAGED_REQUIRE_SSO=false
OPENDOCBOT_MANAGED_CONFIG={"presetId":"ollama","baseUrl":"http://llm.internal.lan:11434/v1","model":"llama3.1:70b","useLegacyCompletions":true}
```

If the model server is reachable only from the OpenDocBot host, add `"useProxy": true` to the managed configuration so requests go through the self-hosted proxy. If the endpoint needs a bearer token, put the deployment behind your OIDC provider and keep managed configuration enabled.

Distribute `dist/manifest.xml` through one of these paths:

- A Windows network share catalog configured by Group Policy.
- A macOS `wef` folder for Word, Excel and PowerPoint.
- The Microsoft 365 admin center in a hybrid environment.

Document editing, local attachments, Skills, Suggestion Mode and sandboxed custom code work without public internet access. Standard text-layer PDFs and Office files parse locally. Scanned PDF OCR downloads the Tesseract runtime and language data from jsDelivr on first use, so pre-seed or omit OCR in a fully air-gapped environment. See the [self-hosting documentation](/docs/selfhosting) for certificate trust and manual deployment options.

## Who this is for

Self-hosting fits teams that already run internal infrastructure and need one or more of these:

- A company hostname instead of a shared public endpoint.
- Sign-in through the company identity provider.
- One approved provider, model and API key for everyone.
- A deployment their security team can review and operate.

If you just want to try OpenDocBot, [install it from the Microsoft Marketplace](/docs/quickstart#_1-install-from-the-microsoft-marketplace). Self-host when you need the control surface.

OpenDocBot does not mark up model usage; you pay your provider directly. Self-hosting, SSO and managed configuration are included in the free tier for up to 30 users. Above that, a [commercial license](/enterprise) covers usage rights and support, not a different feature set.

## What's next

- [Self-hosting guide](https://opendocbot.com/docs/selfhosting)
- [SSO](https://opendocbot.com/docs/enterprise/sso)
- [Managed configuration](https://opendocbot.com/docs/enterprise/managed-configuration)
- [Book a 20-minute intro](https://cal.com/opendocbot/intro)

If you want a hand with the first deployment, tell us at [hello@opendocbot.com](mailto:hello@opendocbot.com).
