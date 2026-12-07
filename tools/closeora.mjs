// Closes (solved) open conversations whose LAST message is our "Ora essa! 👍" (or "You're welcome! 👍")
// sent at least 5 minutes ago, with no customer message after it. Usage: node closeora.mjs [--dry]
const H = "https://eu-api.wati.io/api/ext/v3";
const hdr = { Authorization: "Bearer proxy-injected", "Content-Type": "application/json" };
const dry = process.argv.includes("--dry");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const list = [];
for (let p = 1; p <= 3; p++) {
  const j = await (await fetch(`${H}/conversations?page_number=${p}&page_size=100`, { headers: hdr })).json();
  const l = j.conversation_list ?? [];
  list.push(...l);
  if (l.length < 100) break;
  await sleep(500);
}
const open = list.filter((c) => (c.channel_type || "").toLowerCase() === "whatsapp" && Date.now() - new Date(c.last_updated) < 48 * 3600e3); // never touch Instagram (Vasco 24 Nov)
for (const c of open) {
  let j; try { j = await (await fetch(`${H}/conversations/${c.id}/messages?page_number=1&page_size=10`, { headers: hdr })).json(); } catch { console.log(`SKIP ${c.contact_name} (bad response)`); continue; }
  const all = (j.message_list?.items ?? j.message_list ?? []).sort((a, b) => (a.created < b.created ? -1 : 1));
  const lastAny = all[all.length - 1];
  if (lastAny && lastAny.event_type !== "message" && /closed|solved/i.test(JSON.stringify(lastAny))) { await sleep(150); continue; }
  const msgs = all.filter((m) => m.event_type === "message");
  const last = msgs[msgs.length - 1];
  if (!last || !last.owner) { await sleep(150); continue; }
  const txt = (last.text || last.final_text || "").trim();
  if (!/^(Ora essa!|You're welcome!)/i.test(txt)) { await sleep(150); continue; }
  const ageMin = (Date.now() - new Date(last.created)) / 6e4;
  if (ageMin < 5) { console.log(`WAIT ${c.contact_name} (${ageMin.toFixed(1)} min)`); continue; }
  if (dry) { console.log(`WOULD CLOSE ${c.contact_name} (${ageMin.toFixed(0)} min)`); continue; }
  const r = await fetch(`${H}/conversations/${c.id}/status`, { method: "PUT", headers: hdr, body: JSON.stringify({ new_status: "solved" }) });
  console.log(`${r.ok ? "CLOSED" : "FAILED " + r.status} ${c.contact_name} (Ora essa ${ageMin.toFixed(0)} min ago)`);
  await sleep(400);
}
