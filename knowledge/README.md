# Support knowledge base

This folder is what Claude reads before answering GalgoSheets customers. It has no memory between sessions, so **anything that isn't written here, it won't know.**

Start with **[INDEX.md](INDEX.md)**: every file and every question heading, one line each. Find the question there, then open only that file.

| File | What's in it |
|---|---|
| [INDEX.md](INDEX.md) | Generated list of all files and question headings (`node tools/kb-index.mjs`) |
| [answer-style.md](answer-style.md) | How we write to customers (tone, names, no invented fixes) |
| [product-overview.md](product-overview.md) | What GalgoSheets is, who uses it, its modules and integrations, the weekly workflow |
| `faq-1` … `faq-7` | Recurring customer questions with the team's answer (in Portuguese), one file per topic: codes/access, data/values, drivers, payments/reports, IVA/slot/commission, accounting, sales/billing |
| [known-issues.md](known-issues.md) | Things that are often "wrong" but are expected, plus current incidents. **Update this when something breaks.** |
| [video-library.md](video-library.md) | Loom videos the team already sends to customers, grouped by topic |
| [escalation.md](escalation.md) | Permissions, standing rules, who handles what, and what Claude must never do or promise |
| [conventions.md](conventions.md) | Day-to-day team conventions: follow-ups, Slack escalation format, quiet hours, tone |
| [open-questions.md](open-questions.md) | Things Claude couldn't work out from the conversations. Please answer these. |

## Status

**First draft, 12 Nov 2026.** It's based on 766 WhatsApp conversations from 14 Aug to 12 Nov 2026, 353 of them with replies from the team. Everything here was *inferred* from how the team answered customers, so it may contain mistakes. Items marked ⚠️ need confirming.

## How to update

- Edit the Markdown files directly, or tell Claude in the support session ("add to the FAQ that…"). After editing, run `node tools/kb-index.mjs` so INDEX.md stays current.
- Keep customer data out of this folder: no names, phone numbers, emails, NIFs or passwords.
- Next source to add: Loom transcripts (see open-questions.md).
