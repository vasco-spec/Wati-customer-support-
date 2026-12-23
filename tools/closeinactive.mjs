// Inactivity handling for open WhatsApp conversations (rules from Vasco, 24-25 Nov 2026).
//  - Our last message is a CLOSING one (Ora essa, "já passámos à equipa", "Basta atualizar a página", "já está"...),
//    or the customer's last message is older than N hours  -> close (solved) after N hours (default 2.5).
//  - Our last message is still WAITING for the customer (a question, a proposal, an offer...) -> do NOT close:
//      * after 3 "available" hours (00:00-08:00 Lisbon don't count) with no reply  -> FOLLOWUP-DUE (send a follow-up)
//      * after the follow-up, 2 more available hours with no reply                 -> MILTON-DUE (HubSpot task for Milton to call, then close)
//    Follow-ups sent are recorded in followups.json ({convId: ISO time}) by `node closeinactive.mjs --mark-followup <id>`.
// Usage: node closeinactive.mjs [hours] [--dry] [--skip id1,id2] | --mark-followup <id>
import fs from "node:fs";
const H = "https://eu-api.wati.io/api/ext/v3", hdr = { Authorization: "Bearer proxy-injected", "Content-Type": "application/json" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const STATE = (process.env.SUPPORT_STATE_DIR || process.cwd()) + "/followups.json";
const state = fs.existsSync(STATE) ? JSON.parse(fs.readFileSync(STATE, "utf8")) : {};
const args = process.argv.slice(2);
if (args[0] === "--mark-followup") { state[args[1]] = new Date().toISOString(); fs.writeFileSync(STATE, JSON.stringify(state, null, 1)); console.log("marked", args[1]); process.exit(0); }
const hours = Number(args.find((a) => /^\d+(\.\d+)?$/.test(a)) ?? 2.5);
const dry = args.includes("--dry");
const skipIdx = args.indexOf("--skip");
const skip = new Set(skipIdx >= 0 ? (args[skipIdx + 1] || "").split(",") : []);
const now = Date.now();
// Available hours between two instants, skipping 00:00-08:00 Europe/Lisbon (UTC+0 in winter; UTC+1 in summer).
const lisbonHour = (t) => Number(new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Lisbon", hour: "2-digit", hour12: false }).format(t)) % 24;
function availableHours(fromMs, toMs) {
  let n = 0;
  for (let t = fromMs; t < toMs; t += 6e4) if (lisbonHour(new Date(t)) >= 8) n++;
  return n / 60;
}
const CLOSING = /^(ora essa|you'?re welcome)|já passámos|ja passamos|basta atualizar a página|já está|ja esta|combinado|obrigado pelo aviso|as nossas desculpas|^okay\.?$|meet\.google\.com|deve falar diretamente|^our accountant explains|passámos a sua sugestão|pode ignorar|foi agendada|já remarcamos|vamos partilhar|tomámos nota|pode demorar até 3 dias|^obrigad[oa] .*até |até às|já foi adicionad/i;
// Same listing scan.sh/open.mjs use: /conversations/query paged with the cursor (the old single call missed most chats).
const items = []; let cursor;
do {
  const r = await fetch(`${H}/conversations/query`, { method: "POST", headers: hdr, body: JSON.stringify({
    time_range: { from: new Date(now - 14 * 864e5).toISOString(), to: new Date(now + 6e4).toISOString() },
    filters: { statuses: ["new", "open", "pending", "awaiting_response"] },
    page: { size: 100, ...(cursor ? { cursor } : {}) }, context: { messages_per_conversation: 0 } }) });
  const j = await r.json();
  if (!r.ok) { console.log("ERR", r.status, JSON.stringify(j).slice(0, 300)); break; }
  items.push(...(j.items ?? []));
  cursor = j.page?.has_more ? j.page.next_cursor : null;
} while (cursor);
const names = {}, chan = {};
for (let p = 1; p <= 5; p++) {
  let ll = []; for (let t = 0; t < 3; t++) { try { ll = (await (await fetch(`${H}/conversations?page_number=${p}&page_size=100`, { headers: hdr })).json()).conversation_list ?? []; break; } catch { await sleep(1500); } }
  for (const c of ll) { names[c.id] = c.contact_name; chan[c.id] = (c.channel_type || "").toLowerCase(); }
  if (ll.length < 100) break; await sleep(400);
}
const seen = new Set();
async function close(id, name, why) {
  if (dry) { console.log(`WOULD CLOSE ${name} | ${why} | ${id}`); return; }
  const r = await fetch(`${H}/conversations/${id}/status`, { method: "PUT", headers: hdr, body: JSON.stringify({ new_status: "solved" }) });
  console.log(`${r.ok ? "CLOSED" : "FAILED " + r.status} ${name} | ${why}`);
  if (r.ok) { delete state[id]; fs.writeFileSync(STATE, JSON.stringify(state, null, 1)); }
}
for (const it of items) {
  const id = it.conversation_id ?? it.id;
  if (!id || seen.has(id) || skip.has(id)) continue;
  if ((it.channel?.type ?? chan[id] ?? "").toLowerCase() !== "whatsapp") continue; // never touch Instagram or unknown channels (Vasco 24 Nov)
  seen.add(id);
  let raw; try { raw = await (await fetch(`${H}/conversations/${id}/messages?page_number=1&page_size=15`, { headers: hdr })).json(); } catch { console.log(`SKIP ${names[id] ?? id} (bad response)`); continue; }
  const ev = (raw.message_list ?? [])
    .filter((e) => e.event_type === "message").sort((a, b) => (a.created < b.created ? -1 : 1));
  const last = ev[ev.length - 1];
  const name = names[id] ?? it.contact_name ?? "?";
  if (!last) { await sleep(150); continue; }
  const ageH = (now - new Date(last.created)) / 36e5;
  const txt = (last.text || "").trim();
  if (!last.owner) { // customer wrote last
    // Count only available hours (00:00-08:00 Lisbon don't count), so overnight messages are still open in the morning.
    // A question or a longer message is never closed automatically: it is listed as UNANSWERED for a reply.
    const availC = availableHours(new Date(last.created).getTime(), now);
    if (txt.includes("?") || txt.length > 60 || !txt) { if (availC >= hours) console.log(`UNANSWERED ${name} | ${availC.toFixed(1)} avail h: "${txt.slice(0, 80).replace(/\n/g, " ")}" | ${id}`); }
    else if (availC >= hours) await close(id, name, `${availC.toFixed(1)} avail h, customer last`);
  } else if (CLOSING.test(txt) && !txt.includes("?")) { // we closed the topic
    if (ageH >= hours) await close(id, name, `${ageH.toFixed(1)}h, our closing msg`);
  } else { // we are waiting for the customer
    const fu = state[id];
    if (fu && new Date(last.created).getTime() <= new Date(fu).getTime() + 6e4) {
      const sinceFu = availableHours(new Date(fu).getTime(), now);
      if (sinceFu >= 2) console.log(`MILTON-DUE ${name} | follow-up sent ${sinceFu.toFixed(1)} avail h ago, no reply | ${id}`);
      else console.log(`WAITING-AFTER-FOLLOWUP ${name} | ${sinceFu.toFixed(1)} avail h | ${id}`);
    } else {
      const avail = availableHours(new Date(last.created).getTime(), now);
      if (avail >= 3) console.log(`FOLLOWUP-DUE ${name} | our msg ${avail.toFixed(1)} avail h ago: "${txt.slice(0, 80).replace(/\n/g, " ")}" | ${id}`);
    }
  }
  await sleep(200);
}
console.log(`checked ${seen.size}`);
