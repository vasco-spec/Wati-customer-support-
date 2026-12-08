# Joins conv.mjs output into one line per message (multi-line messages get " ⏎ " between lines).
/^\[/ { if (m) print m; m = $0; next }
m && NF && !/^Older messages/ { m = m " ⏎ " $0 }
END { if (m) print m }
