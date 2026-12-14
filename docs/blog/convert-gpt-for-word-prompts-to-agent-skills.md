---
title: "Turning Your Saved Prompts into Reusable Office Agent Skills (SKILL.md)"
description: "How to convert your old prompt library into structured, on-demand SKILL.md procedures for Word, Excel, and PowerPoint in OpenDocBot."
pageClass: blog-post
date: "2026-12-06"
sidebar: false
outline: false
prev: false
next: false
---

# Turning Your Saved Prompts into Reusable Office Agent Skills (`SKILL.md`)

By OpenDocBot · December 6, 2026

[Back to all posts](/blog/)

Most heavy users of AI in Microsoft Office eventually build a "prompt doc": a note file full of checklists for reviewing NDAs, cleaning CSV exports, formatting board memos, or translating product tables.

Pasting those long instructions into the chat window every time is tedious. Putting all of them into your global **Custom Instructions** is worse: a 4,000-word system prompt clogs the context window on every turn and confuses the model when you are working on an unrelated task (like an Excel budget when your system prompt is full of Word legal citation rules).

**OpenDocBot** solves this by implementing the open [Agent Skills](https://agentskills.io) standard (`SKILL.md`). Here is how Skills work, why they save tokens, and three complete skills you can copy into your library today.

## Custom Instructions vs Skills: when to use which

| Mechanism | When it loads | Scoped per Office app? | Best for |
|---|---|---|---|
| **Custom Instructions** (`Settings → Behavior`) | Every single turn in every conversation | No (global) | Short, universal rules (e.g., *"Always write in British English. Use ISO dates. Keep sentences concise."*) |
| **Skills** (`+` menu → `Skills`, or type `/`) | Only its short `name` and `description` are advertised; full instructions load **on demand** | Yes (`Word`, `Excel`, `PowerPoint` badges) | Detailed multi-step procedures, checklists, style guides, and Office.js code patterns (up to 8,000 chars each) |

Because OpenDocBot only includes a skill's name and short description in the prompt until the skill is activated, you can keep 30 specialized skills in your library with almost zero token overhead.

When you ask for a job that matches a skill's description, the model loads the skill automatically. Or, if you want to force a specific skill, type `/` in the chat input and select it (for example, `/nda-triage`).

<div class="blog-demo">
  <HeroDemo initial="word" :show-tabs="false" />
</div>

## 3 ready-to-use `SKILL.md` templates

You can create these in the UI (**+** next to chat input → **Skills** → **New skill**), or save each block below as a `SKILL.md` file and import it via **Import skills**.

### 1. Word Skill: Mutual NDA Redline Checklist (`/nda-triage`)

Use this skill together with **Suggestion Mode** in Word to review incoming third-party NDAs without modifying the text directly.

```markdown
---
name: nda-triage
description: Review a mutual or one-way Non-Disclosure Agreement (NDA) in Word against standard commercial fallback rules and flag issues.
metadata:
  display-name: NDA Triage Checklist
  hosts: word
---

Review the open NDA against these 7 rules:

1. **Term of confidentiality:** Must have a definite expiration (1 to 3 years for commercial info; trade secrets may survive while they remain trade secrets). Flag perpetual obligations on general business info.
2. **Standard exclusions:** Verify all 4 standard carve-outs exist: (a) publicly known, (b) already in recipient's possession, (c) independently developed without reference to confidential info, (d) rightfully received from a third party without duty of confidentiality.
3. **Compelled disclosure:** Confirm recipient may disclose if required by law/court order, subject to prompt prior notice (where legally permitted) and reasonable cooperation at discloser's expense.
4. **Return or destruction:** Ensure an explicit carve-out for routine, automated archival/backup copies and compliance/legal retention copies.
5. **No residuals trap:** Flag any "Residuals" clause that lets recipient's employees freely use whatever they "retain in unaided memory."
6. **No hidden non-solicit or non-compete:** Flag any employee non-solicitation, customer non-interference, or exclusivity language buried in the NDA.
7. **Governing law & venue:** Report the stated governing law and venue.

Output format:
- If Suggestion Mode is active, place a concise comment anchored to the exact clause for every failed check, including proposed replacement wording.
- End with a short summary table in chat: Check | Status (PASS / FLAG / MISSING) | Section.
```

### 2. Excel Skill: Messy Export Normalizer (`/clean-export`)

```markdown
---
name: clean-export
description: Clean a raw CSV or ERP export in Excel by trimming whitespace, standardizing ISO dates, fixing numeric columns stored as text, and formatting headers.
metadata:
  display-name: Clean Raw Export
  hosts: excel
---

Follow this sequence on the active worksheet:

1. Inspect the sheet dimensions and first rows.
2. Identify header row, text columns, date columns, and numeric/currency columns.
3. Strip leading/trailing whitespace and non-breaking spaces from text values.
4. Convert date strings into consistent `YYYY-MM-DD` values.
5. Convert numeric cells stored as text (e.g. `"$1,240.50"` or `" (450.00)"`) into real numeric values so `SUM` and `AVERAGE` work properly.
6. Remove completely blank spacer rows inside the data table.
7. Format the header row: bold text, subtle dark fill (`#1F2937`), white font (`#FFFFFF`), and auto-fit column widths.
8. Report how many rows were cleaned and list any cells that could not be parsed unambiguously.
```

### 3. Word & PowerPoint Skill: Executive Board Brief (`/exec-brief`)

```markdown
---
name: exec-brief
description: Condense a long draft or technical section into a direct executive brief leading with the decision, numbers, risks, and next steps.
metadata:
  display-name: Executive Brief
  hosts: word,powerpoint
---

Rewrite or structure the target content using these rules:

1. **BLUF (Bottom Line Up Front):** The very first sentence must state the recommendation, decision required, or headline conclusion, including the primary dollar or timeline figure.
2. **Cut filler:** Remove throat-clearing phrases, passive voice, and generic background that an executive reader already knows.
3. **Preserve every fact:** Keep all numbers, dates, party names, and defined terms identical to the source. Never invent a metric.
4. **Four-part structure:**
   - **Recommendation / Decision** (2-3 sentences max)
   - **Key Evidence & Economics** (3-5 bullet points with exact figures)
   - **Principal Risks & Mitigations** (bulleted pairs)
   - **Next Steps & Owners** (action + owner + date)
```

## Sharing a skill pack across your team

Once you have built a set of skills for your department:

1. Open the **+** menu next to the chat input and choose **Skills**.
2. Click **Export skills** to download `opendocbot-skills.zip`.
3. Send the `.zip` file to your teammates (or commit it to an internal Git repository). Anyone can click **Import skills** and merge the pack into their local library in two seconds.

Read the full [Skills documentation](/docs/skills) for field limits and frontmatter details, or [install OpenDocBot from the Microsoft Marketplace](https://marketplace.microsoft.com/en-us/product/WA200012650?tab=Overview) to try these three templates on your own documents.
