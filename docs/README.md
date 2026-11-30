# OpenDocBot docs

This is the documentation site for **OpenDocBot**, built with [VitePress](https://vitepress.dev). 

## Local development

```bash
npm install
npm run docs:dev      # http://localhost:5173
```

## Build

```bash
npm run docs:build    # static output in docs/.vitepress/dist
npm run docs:preview  # serve the built site locally
```

## Writing docs

All content is plain markdown in `docs/`:

| File | Purpose |
|---|---|
| `index.md` | Landing page (home layout) |
| `docs/quickstart.md` | Setup: install from Marketplace, connect a provider, self-host |
| `docs/compatibility.md` | Office hosts, versions, provider feature matrix, CORS |
| `docs/configuration.md` | Settings, presets, advanced options, proxy |
| `docs/providers/` | Providers overview plus one setup guide per provider (`openai`, `anthropic`, `gemini`, `deepseek`, `ollama`, `openrouter`, `custom`, `opencode`) |
| `docs/selfhosting.md` | Docker / Node / static hosting, proxy, manifest |
| `docs/enterprise/` | SSO (OIDC) and managed configuration for self-hosted instances |
| `docs/features.md` | HITL, code execution sandbox, caching, reasoning, questions, etc. |
| `docs/skills.md` | Reusable procedures, scoped per Office app |
| `docs/mcp.md` | MCP: external tools, auth, per-conversation enable |
| `docs/troubleshooting.md` | Common problems and fixes |
| `privacy.md` | Privacy Policy, versioned by effective date (frontmatter `version`/`effectiveDate`) |
| `privacy/changelog.md` | Privacy Policy version history |
| `privacy/archive/` | Superseded policy versions (noindex, excluded from search and sitemap) |
| `terms.md` | Terms of Use |
| `enterprise.md` | Commercial licensing and support |
| `support.md` | Support contact |

When you change `privacy.md`, freeze the previous text under
`privacy/archive/<date>.md`, bump `version`/`effectiveDate`/`lastUpdated`, and add
a row to `privacy/changelog.md`.

Sidebar and nav live in `.vitepress/config.mts`; the terminal/hacky visual theme is in `.vitepress/theme/custom.css`.

> When editing, keep code examples accurate; the add-in's behavior is the
> source of truth, not the prose.
