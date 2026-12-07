const H = "https://eu-api.wati.io/api/ext/v3", hdr = { Authorization: "Bearer proxy-injected", "Content-Type": "application/json" };
const now = Date.now(), days = Number(process.argv[2] || 30);
const all = []; let cursor;
do {
  const body = { time_range: { from: new Date(now - days * 864e5).toISOString(), to: new Date(now + 6e4).toISOString() },
    filters: { statuses: ["open","new","pending","awaiting_response"] }, page: { size: 100, ...(cursor ? { cursor } : {}) }, context: { messages_per_conversation: 3 }, count: { mode: "exact" } };
  const r = await fetch(`${H}/conversations/query`, { method: "POST", headers: hdr, body: JSON.stringify(body) });
  const j = await r.json();
  if (!r.ok) { console.log("ERR", r.status, JSON.stringify(j).slice(0, 300)); break; }
  all.push(...(j.items ?? [])); cursor = j.page?.has_more ? j.page.next_cursor : null;
  if (!all.length || cursor === undefined) console.log("count:", JSON.stringify(j.count), "meta:", JSON.stringify(j.meta?.limitations));
} while (cursor);
const fs = await import("node:fs"); fs.writeFileSync("open.json", JSON.stringify(all, null, 1));
const by = (k) => all.reduce((m, i) => (m[i[k] ?? "?"] = (m[i[k] ?? "?"] || 0) + 1, m), {});
console.log("open total:", all.length, "\nby status:", by("status"), "\nby reply_state:", by("reply_state"), "\nby assignment:", by("assignment"), "\nby channel:", all.reduce((m,i)=>(m[i.channel?.type]=(m[i.channel?.type]||0)+1,m),{}));
