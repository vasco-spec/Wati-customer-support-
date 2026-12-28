#!/bin/bash
# Support loop scan. Run from the scratchpad: bash /path/to/tools/scan.sh
# 1) lists every open chat (last message time, direction, text start) — sort with: | sort -k2 -r
# 1b) AWAITING lines: every chat with reply_state=awaiting_business (customer waiting), marked [skip] when listed in ./skip.txt
#     (lesson 23 Dec 2026: a customer waited 1h because only the newest chats were read). Answer every non-[skip] one.
# 1c) "[close] SKIP-STALE" lines: skip.txt chats where we wrote last >=2.5 h ago — case probably finished; close with casedone.sh (Vasco, 28 Dec 2026).
# 2) auto-closes inactive chats (closeinactive.mjs, 2.5 h) except active cases listed in ./skip.txt (one conv id per line)
#    (Vasco, 22 Dec 2026: close automatically on every check). skip.txt lines: "<conv id> [date] [reason]". Prints FOLLOWUP-DUE / MILTON-DUE lines for the daily follow-up list.
T="$(cd "$(dirname "$0")" && pwd)"
export NODE_USE_ENV_PROXY=1 WATI_API_TOKEN=${WATI_API_TOKEN:-proxy-injected} WATI_API_HOST=${WATI_API_HOST:-https://eu-api.wati.io}
rm -f open.json; node "$T/open.mjs" 3 >/dev/null 2>&1 || echo "!!! open.mjs FAILED"; [ -f open.json ] || { echo "!!! NO open.json — scan failed, rerun"; exit 1; }
node -e '
const d=JSON.parse(require("fs").readFileSync("open.json"));const a=Array.isArray(d)?d:(d.items||d.conversations||[]);
console.log("open:",a.length);for(const c of a){const m=(c.context&&c.context.messages)||[];const l=m[m.length-1]||{};console.log(c.conversation_id,l.sent_at,l.direction,(l.text||"").slice(0,70).replace(/\n/g," "))}'
touch skip.txt
node -e '
const fs=require("fs");const d=JSON.parse(fs.readFileSync("open.json"));const a=Array.isArray(d)?d:(d.items||d.conversations||[]);
const sk=fs.readFileSync("skip.txt","utf8").split("\n").map(l=>l.trim().split(/\s+/)[0]).filter(x=>x&&!x.startsWith("#"));
const now=Date.now();
for(const c of a){const id=c.conversation_id;if(!sk.some(k=>id.startsWith(k)||k.startsWith(id)))continue;const m=(c.context&&c.context.messages)||[];const l=m[m.length-1]||{};const h=(now-Date.parse(l.sent_at))/36e5;
 if(l.direction=="outgoing"&&h>=2.5)console.log("[close] SKIP-STALE",id,"we wrote last "+h.toFixed(1)+"h ago:",(l.text||"").slice(0,60).replace(/\n/g," "),"→ case done? casedone.sh / else keep")}
for(const c of a)if(c.reply_state=="awaiting_business"){const id=c.conversation_id;const s=sk.some(k=>id.startsWith(k)||k.startsWith(id));console.log("[await]"+(s?" [skip]":" !!!"),id,(c.last_customer_message_at||"").slice(11,16),c.assignment||"")}'
node "$T/closeinactive.mjs" 2.5 --skip "$(grep -v '^#' skip.txt | awk 'NF{print $1}' | paste -sd,)" 2>&1 | grep -v -e UNDICI -e trace-warnings | grep -e CLOSED -e DUE -e ERR -e UNANSWERED | sed 's/^/[close] /'
