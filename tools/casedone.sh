#!/bin/bash
# Mark a support case finished: remove its chat from ./skip.txt and close the chat in Wati, in one step.
# Run from the scratchpad: bash /path/to/tools/casedone.sh <conv id> [--keep-open]
# Use it the moment a case ends (team ✅ / "resolvido", our final answer sent), so a finished chat
# never stays open waiting for the hourly skip review (Vasco, 28 Dec 2026). --keep-open only removes the skip line.
T="$(cd "$(dirname "$0")" && pwd)"
id="$1"; [ -n "$id" ] || { echo "usage: casedone.sh <conv id> [--keep-open]"; exit 1; }
touch skip.txt; cp skip.txt "skip.bak.$(date +%H%M%S)"
n=$(grep -c "^${id}" skip.txt); sed -i "/^${id}/d" skip.txt
echo "skip.txt: removed $n line(s) for $id"
if [ "$2" != "--keep-open" ]; then
  export NODE_USE_ENV_PROXY=1 WATI_API_TOKEN=${WATI_API_TOKEN:-proxy-injected} WATI_API_HOST=${WATI_API_HOST:-https://eu-api.wati.io}
  node "$T/closeids.mjs" "$id" 2>&1 | grep -v -e UNDICI -e trace-warnings
fi
