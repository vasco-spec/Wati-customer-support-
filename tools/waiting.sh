#!/bin/bash
D=$(cd "$(dirname "$0")" && pwd)
# For every open (non-expired) chat in the quick report, print the last non-system message if it is from the customer.
for id in $(python3 -I "$D/quickreport.py" 2>/dev/null | grep -E "^### " | grep -v expired | grep -o -E "id [0-9a-f]{24}" | cut -c4-); do
  L=$(node "$D/conv.mjs" 4 $id 2>/dev/null | grep -E "^\[" | grep -v " · " | tail -1)
  N=$(node "$D/conv.mjs" 1 $id 2>/dev/null | grep -m1 -o -E "##### .*|Contact: [^ ]+ ?[^ ]*" | head -1)
  echo "$L" | grep -q "Customer:" && echo "$id | $(echo "$L" | cut -c1-170)"
done
