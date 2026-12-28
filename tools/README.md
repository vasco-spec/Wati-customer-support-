# Support tools

Small scripts the support loop runs. They call the Wati V3 API (directly, or through the `wati-support` MCP server in `../dist`, so run `npm run build` first).

Run them **from the scratchpad, not from the repo**: they write their output (`quick.json`, `open.json`, `followups.json`, downloaded images/audio) to the current directory, and that output contains customer data.

```bash
export NODE_USE_ENV_PROXY=1 WATI_API_TOKEN=proxy-injected WATI_API_HOST=https://eu-api.wati.io
T=/home/user/Wati-customer-support-/tools
```

| Script | What it does |
|---|---|
| `quick.mjs` | Scans open/pending conversations from the last 3 days → `quick.json` |
| `quickreport.py` | Reads `quick.json`, prints new/changed chats and window-closing times |
| `waiting.sh` | Every open chat whose last message is from the customer (whole message, lines joined with ⏎) (plus `FOLLOWUP-DUE` lines) |
| `msgs.awk` | Joins `conv.mjs` output into one line per message (used by `safesend.sh` and `waiting.sh`) |
| `conv.mjs <n> <conv>` | Last `n` messages of a conversation |
| `safesend.sh <conv> <file> "<start>"` | Sends `file` only if the customer's last message starts with `<start>` and no team member wrote in the last 5 minutes (`TEAM_WINDOW_MIN`, default 5); older team messages don't block |
| `send.mjs <conv> <file>` | Sends a text file as a message (no checks: check first) |
| `closeinactive.mjs [hours]` | Inactivity rules: closes finished chats, prints `FOLLOWUP-DUE` / `MILTON-DUE`; `--mark-followup <conv>` records a follow-up in `followups.json` (current directory, or `SUPPORT_STATE_DIR`) |
| `followup.mjs <conv> <afterMsgId> <file> <waitSec>` | Waits, then sends a follow-up only if the customer hasn't written since |
| `closeora.mjs [--dry]` | Closes chats whose last message is our "Ora essa! 👍", sent 5+ minutes ago |
| `closeids.mjs <ids…>` | Marks conversations as solved |
| `open.mjs` | All open conversations → `open.json` |
| `contact.mjs <phone>` | A contact's Wati record |
| `getimgs.mjs`, `getdocs.mjs`, `getaudio-all.mjs <conv> <dir>` | Download a chat's images, documents or voice notes to a fresh directory |
| `transcribe.py <files>` | Transcribes voice notes (needs `faster-whisper`) |
| `slackbot.mjs <channel> <file> [thread_ts]` | Posts as the GalgoSheets Support bot |
| `slackfile.mjs <channel> <file> [thread_ts] [comment_file]` | Uploads a file as the bot (needs the `files:write` scope on the bot) |
| `slackdel.mjs <channel> <ts>` | Deletes a Slack message we shouldn't have sent |
| `slackupdate.mjs <channel> <ts> <text_file>` | Edits a message the bot posted (keeps ts and thread replies), e.g. to remove personal data |
| `slackreact.mjs <channel> <ts> [emoji] [--remove]` | Adds/removes a reaction as the bot; default ✔️ `heavy_check_mark` = thread closed by support |
| `kb-index.mjs` | Regenerates `knowledge/INDEX.md` (run inside the repo after editing `knowledge/`) |

- `bcast.mjs <whatsappNumber> [pageSize]`: last messages of a contact including the text of campaigns (broadcasts) we sent, which `conv.mjs` hides. Read it before answering a reply to a campaign.

- `skipreview.mjs` — read-only review of `./skip.txt` (lines: `<conv id> [date] [reason]`): marks each entry CLOSED-ALREADY / BAD-ID / STALE / CUSTOMER-LAST / ACTIVE so finished chats are taken off the list and can close. Used by the hourly "Skip list & chat closing review" routine.

- `casedone.sh <conv> [--keep-open]` — case finished: removes the chat from `./skip.txt` (backup `skip.bak.*`) and closes it in Wati in one step. `scan.sh` prints `[close] SKIP-STALE <conv>` for skip.txt chats where we wrote last ≥2.5 h ago, so finished cases are caught on every check, not only in the hourly skip review.
