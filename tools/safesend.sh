#!/bin/bash
D=$(cd "$(dirname "$0")" && pwd)
# send only if the last non-system msg is the customer msg ($3) AND no human team member wrote in the last 5 msgs
M=$(node "$D/conv.mjs" 6 "$1" 2>/dev/null | grep -E "^\[" | grep -v " · ")
L=$(echo "$M" | tail -1)
H=$(echo "$M" | tail -5 | grep -E "Agent \(" | grep -v "API Token")
if [ -n "$H" ]; then echo "SKIP $1 — team member active: $(echo "$H" | tail -1 | cut -c1-100)"; exit 0; fi
if echo "$L" | grep -q "Customer:" && echo "$L" | grep -qF -- "$3"; then node "$D/send.mjs" "$1" "$2" 2>&1 | tail -1 | cut -c1-12; else echo "SKIP $1 — last is now: $(echo "$L" | cut -c1-100)"; fi
