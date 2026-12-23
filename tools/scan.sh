#!/bin/bash
# Support loop scan. Run from the scratchpad: bash /path/to/tools/scan.sh
# 1) lists every open chat (last message time, direction, text start) — sort with: | sort -k2 -r
# 2) auto-closes inactive chats (closeinactive.mjs, 2.5 h) except active cases listed in ./skip.txt (one conv id per line)
#    (Vasco, 22 Dec 2026: close automatically on every check). Prints FOLLOWUP-DUE / MILTON-DUE lines for the daily follow-up list.
T="$(cd "$(dirname "$0")" && pwd)"
export NODE_USE_ENV_PROXY=1 WATI_API_TOKEN=${WATI_API_TOKEN:-proxy-injected} WATI_API_HOST=${WATI_API_HOST:-https://eu-api.wati.io}
rm -f open.json; node "$T/open.mjs" 3 >/dev/null 2>&1 || echo "!!! open.mjs FAILED"; [ -f open.json ] || { echo "!!! NO open.json — scan failed, rerun"; exit 1; }
node -e '
const d=JSON.parse(require("fs").readFileSync("open.json"));const a=Array.isArray(d)?d:(d.items||d.conversations||[]);
console.log("open:",a.length);for(const c of a){const m=(c.context&&c.context.messages)||[];const l=m[m.length-1]||{};console.log(c.conversation_id,l.sent_at,l.direction,(l.text||"").slice(0,70).replace(/\n/g," "))}'
touch skip.txt
node "$T/closeinactive.mjs" 2.5 --skip "$(grep -v '^#' skip.txt | paste -sd,)" 2>&1 | grep -v -e UNDICI -e trace-warnings | grep -e CLOSED -e DUE -e ERR -e UNANSWERED | sed 's/^/[close] /'
