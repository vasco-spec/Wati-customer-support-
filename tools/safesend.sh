#!/bin/bash
D=$(cd "$(dirname "$0")" && pwd)
# Send $2 to chat $1 only if the last non-system message is the customer's and starts with/contains $3,
# AND no human team member wrote in the last TEAM_WINDOW_MIN minutes (default 5, CLAUDE.md rule).
WIN=${TEAM_WINDOW_MIN:-5}
M=$(node "$D/conv.mjs" 6 "$1" 2>/dev/null | awk -f "$D/msgs.awk" | grep -v " · ")
L=$(echo "$M" | tail -1)
NOW=$(date -u +%s)
while IFS= read -r h; do
  [ -z "$h" ] && continue
  ts=$(echo "$h" | sed -E 's/^\[([0-9-]+ [0-9:]+)Z\].*/\1/')
  t=$(date -u -d "$ts" +%s 2>/dev/null) || continue
  if [ $((NOW - t)) -lt $((WIN * 60)) ]; then echo "SKIP $1 — team member active: $(echo "$h" | cut -c1-100)"; exit 0; fi
done <<< "$(echo "$M" | grep -E "Agent \(" | grep -v "API Token")"
if echo "$L" | grep -q "Customer:" && echo "$L" | grep -qF -- "$3"; then node "$D/send.mjs" "$1" "$2" 2>&1 | tail -1 | cut -c1-12; else echo "SKIP $1 — last is now: $(echo "$L" | cut -c1-100)"; fi
