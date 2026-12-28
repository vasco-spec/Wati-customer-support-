// Review the skip list (./skip.txt in the scratchpad) so finished chats don't stay open forever.
// skip.txt format: one chat per line: "<conversation id> [YYYY-MM-DD] [reason...]". Lines starting with # are comments.
// For every entry, prints the chat's Wati status, who wrote last, how long ago, and the start of the last message,
// plus a suggestion:
//   CLOSED-ALREADY  the chat is no longer open in Wati            -> remove the line
//   STALE           we wrote last, more than 24 h ago, no reply    -> case probably done: check, close, remove
//   CUSTOMER-LAST   the customer wrote last                         -> read it: answer, or keep if waiting on the team
//   ACTIVE          we wrote last, less than 24 h ago               -> keep
//   BAD-ID          not a 24-character conversation id              -> fix or remove
// Usage (from the scratchpad): node /path/to/tools/skipreview.mjs [skip.txt]
// Read-only: it never closes a chat or edits the file.
import fs from "node:fs";
const H = (process.env.WATI_API_HOST || "https://eu-api.wati.io") + "/api/ext/v3";
const hdr = { Authorization: `Bearer ${process.env.WATI_API_TOKEN || "proxy-injected"}` };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const file = process.argv[2] || "skip.txt";
const lines = fs.readFileSync(file, "utf8").split("\n").map((l) => l.trim()).filter((l) => l && !l.startsWith("#"));
const now = Date.now();
const open = new Set(); let cursor;
do {
  const r = await fetch(`${H}/conversations/query`, { method: "POST", headers: { ...hdr, "Content-Type": "application/json" }, body: JSON.stringify({
    time_range: { from: new Date(now - 60 * 864e5).toISOString(), to: new Date(now + 6e4).toISOString() },
    filters: { statuses: ["new", "open", "pending", "awaiting_response"] },
    page: { size: 100, ...(cursor ? { cursor } : {}) }, context: { messages_per_conversation: 0 } }) });
  const j = await r.json();
  if (!r.ok) { console.log("ERR listing", r.status); process.exit(1); }
  for (const it of j.items ?? []) open.add(it.conversation_id ?? it.id);
  cursor = j.page?.has_more ? j.page.next_cursor : null;
} while (cursor);
const out = [];
for (const line of lines) {
  const [id, ...rest] = line.split(/\s+/);
  const note = rest.join(" ");
  if (!/^[0-9a-f]{24}$/.test(id)) { out.push(["BAD-ID", id, "", note]); continue; }
  if (!open.has(id)) { out.push(["CLOSED-ALREADY", id, "", note]); continue; }
  let ev = [];
  try { ev = ((await (await fetch(`${H}/conversations/${id}/messages?page_number=1&page_size=10`, { headers: hdr })).json()).message_list ?? [])
    .filter((e) => e.event_type === "message").sort((a, b) => (a.created < b.created ? -1 : 1)); } catch { out.push(["ERR", id, "", note]); continue; }
  const last = ev[ev.length - 1];
  if (!last) { out.push(["STALE", id, "no messages", note]); continue; }
  const ageH = (now - new Date(last.created)) / 36e5;
  const who = last.owner ? (last.operator_name || "us") : "customer";
  const txt = (last.text || `[${last.type}]`).replace(/\s+/g, " ").slice(0, 70);
  const tag = !last.owner ? "CUSTOMER-LAST" : ageH >= 24 ? "STALE" : "ACTIVE";
  out.push([tag, id, `${who} ${ageH.toFixed(1)}h ago: "${txt}"`, note]);
  await sleep(150);
}
const order = { "BAD-ID": 0, "CLOSED-ALREADY": 1, STALE: 2, "CUSTOMER-LAST": 3, ERR: 4, ACTIVE: 5 };
out.sort((a, b) => order[a[0]] - order[b[0]]);
for (const [tag, id, info, note] of out) console.log(`${tag.padEnd(14)} ${id} | ${info}${note ? " | " + note : ""}`);
const n = {}; for (const [t] of out) n[t] = (n[t] || 0) + 1;
console.log("summary:", JSON.stringify(n), "total", out.length);
