---
title: "Connecting GitHub, Linear, and Notion to Word, Excel, and PowerPoint with MCP"
description: "How OpenDocBot's browser-native Model Context Protocol (MCP) client lets your Office agent pull live issues, PRs, and wiki pages into Word reports, Excel trackers, and PowerPoint decks."
pageClass: blog-post
date: "2026-11-13"
sidebar: false
outline: false
prev: false
next: false
---

# Connecting GitHub, Linear, and Notion to Word, Excel, and PowerPoint with MCP

By OpenDocBot · November 13, 2026

[Back to all posts](/blog/)

Most business documents do not start inside Microsoft Office. A release-notes memo in **Word** starts as merged pull requests in **GitHub**. A quarterly roadmap deck in **PowerPoint** starts as issues and project milestones in **Linear**. An engineering status tracker in **Excel** starts as specs in **Notion** or internal documentation in **DeepWiki**.

Normally, getting that context into Office means opening six browser tabs, copying ticket titles and numbers by hand, and pasting them into your document.

**OpenDocBot** includes a built-in, browser-native **Model Context Protocol (MCP)** client. You connect an MCP server once, toggle it on for the conversation, and your Office agent can call external tools right alongside its built-in Word, Excel, and PowerPoint tools.

<div class="blog-demo">
  <HeroDemo initial="hitl" :show-tabs="false" />
</div>

## Client-side MCP: your tokens and tool calls never pass through us

Just like OpenDocBot's model connections, MCP in OpenDocBot runs **100% client-side** inside your browser WebView using the **Streamable HTTP** transport:

- Your task pane connects directly to the MCP endpoint you configure (for example, `https://mcp.linear.app/mcp` or `https://api.githubcopilot.com/mcp/`).
- OAuth access tokens and API keys are stored only in your local browser `localStorage` (`opendocbot-mcp` and `opendocbot-mcp-tokens`), never sent to OpenDocBot.
- Servers are enabled **per conversation**, not globally, so external tools are only in scope when you tick the checkbox for that chat.
- When **Human in the Loop** is enabled, **every single MCP tool call pauses for your explicit approval** before executing.

## 4 MCP servers you can connect to Office today

Open the **+** menu next to the chat input in OpenDocBot, choose **MCP servers → New server**, and configure any of these:

| Server | MCP Endpoint URL | Auth Mode in OpenDocBot | What you can do in Word / Excel / PowerPoint |
|---|---|---|---|
| **DeepWiki** | `https://mcp.deepwiki.com/mcp` | **No auth** | Query open-source repo architecture and docs directly into a Word technical design doc. |
| **Linear** | `https://mcp.linear.app/mcp` | **OAuth** (Dynamic registration: leave Client ID/Secret blank and click **Connect**) | Pull sprint milestones, bug counts, and project status into an Excel sheet or PowerPoint QBR deck. |
| **Notion** | `https://mcp.notion.app/mcp` | **OAuth** (Dynamic registration: leave Client ID/Secret blank and click **Connect**) | Pull internal wiki specs and meeting notes into a formatted client Word deliverable. |
| **GitHub** | `https://api.githubcopilot.com/mcp/` | **API key / bearer** (`Authorization: Bearer ghp_...`) or static **OAuth** | Draft customer release notes in Word or audit PR activity in Excel from live repository commits and issues. |

*(Note: Because OpenDocBot runs in a browser WebView, the MCP server must allow browser CORS requests from your add-in origin.)*

## Example workflow: generating a customer Release Notes `.docx` and QBR slide deck from GitHub & Linear

1. Open your company's Release Notes template in **Microsoft Word**.
2. Click **+ → MCP servers**, tick your **GitHub** and **Linear** servers to enable them for this conversation.
3. Prompt:
   ```text
   Fetch all closed Linear issues in the '2026-Q4 Release' cycle and the merged PRs from our main repository over the last 14 days.
   Group them into three sections in this Word document using our existing Heading 2 and bullet styles:
   1. New Features (customer-facing summary, no internal jargon)
   2. Improvements & Performance
   3. Bug Fixes (include the Linear issue ID in bold at the end of each bullet)
   ```
4. With **Human in the Loop** on, review the MCP read calls and the Word edit approval cards.

## Sharing MCP server definitions across a team safely

If you configure five internal or third-party MCP endpoints for your engineering or operations team, you can export your server list from the MCP panel:

- **Export servers (default):** Downloads `opendocbot-mcp-servers.json` with all secrets and tokens **stripped out**, so you can commit the file to Git or share it on Slack safely. Each teammate imports the file and signs into OAuth with their own personal account.
- **Include credentials (optional checkbox):** Exports API keys/client secrets into `opendocbot-mcp-servers-with-credentials.json` (OAuth tokens are never exported, as they are personal and device-bound).

[**Install OpenDocBot from the Microsoft Marketplace**](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview) · [Read the full MCP documentation](/docs/mcp)
