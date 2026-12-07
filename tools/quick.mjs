const H = "https://eu-api.wati.io/api/ext/v3", hdr = { Authorization: "Bearer proxy-injected", "Content-Type": "application/json" };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const CAMPAIGN = "❗❗NOVIDADE❗❗";
const now = Date.now();
const q = await (await fetch(`${H}/conversations/query`, { method: "POST", headers: hdr, body: JSON.stringify({
  time_range: { from: new Date(now - 3 * 864e5).toISOString(), to: new Date(now + 6e4).toISOString() },
  filters: { statuses: ["new", "open", "pending", "expired", "broadcast", "awaiting_response"] },
  page: { size: 100 }, context: { messages_per_conversation: 0 } }) })).json();
const names = {};
for (let p = 1; p <= 1; p++) { const l = (await (await fetch(`${H}/conversations?page_number=${p}&page_size=100`, { headers: hdr })).json()).conversation_list ?? []; for (const c of l) names[c.id] = c.contact_name; await sleep(500); }
const out = [];
for (const it of q.items ?? []) {
  const ev = ((await (await fetch(`${H}/conversations/${it.conversation_id}/messages?page_number=1&page_size=40`, { headers: hdr })).json()).message_list ?? [])
    .sort((a, b) => (a.created < b.created ? -1 : 1));
  await sleep(150);
  // Business replies = agent/bot messages and non-campaign broadcasts. Campaign broadcasts don't count as a reply,
  // and customer messages written right after a campaign broadcast are ignored as campaign replies.
  const isCampaign = e => e.event_type === "broadcastMessage" && (e.final_text || "").trim().startsWith(CAMPAIGN);
  // Bot auto-replies ("estamos fora do escritório") are not real answers.
  const isBiz = e => (e.event_type === "message" && e.owner === true && !e.bot_type) || (e.event_type === "broadcastMessage" && !isCampaign(e));
  let lastBiz = -1; ev.forEach((e, i) => { if (isBiz(e)) lastBiz = i; });
  // A customer message counts as a campaign reply only if it's short and sent within 2h of the campaign.
  const pending = []; let ignored = 0; let campaignAt = null;
  ev.slice(lastBiz + 1).forEach(e => {
    if (isCampaign(e)) { campaignAt = new Date(e.created); return; }
    if (e.event_type === "message" && e.owner === false) {
      const soon = campaignAt && (new Date(e.created) - campaignAt) < 2 * 36e5;
      const short = (e.type === "text" || !e.type) && (e.text || "").trim().length <= 60;
      if (soon && short) ignored++; else pending.push(e);
    }
  });
  const biz = ev[lastBiz];
  const campaign = pending.length === 0 && ignored > 0;
  out.push({ id: it.conversation_id, name: names[it.conversation_id] ?? "?", status: it.status, window: it.session_state, expires: it.reply_window_expires_at, assignment: it.assignment, waiting_h: Math.round((it.waiting_seconds ?? 0) / 360) / 10, campaign,
    ignored, lastBiz: biz ? (biz.event_type === "broadcastMessage" ? "[broadcast] " + (biz.final_text || "").slice(0, 60) : `${(biz.operator_name || "").trim()}: ${(biz.text || "[" + biz.type + "]").slice(0, 100)}`) : "",
    pending: pending.map(e => (e.type !== "text" ? `[${e.type}] ` : "") + (e.type === "text" || !(e.text || "").startsWith("data/") ? (e.text || "") : "")).map(s => s.replace(/\s+/g, " ").slice(0, 1500)) });
}
const fs = await import("node:fs"); fs.writeFileSync("quick.json", JSON.stringify(out, null, 1));
for (const o of out.filter(o => o.pending.length)) console.log(`\n${o.ignored ? "(+campaign reply ignored) " : ""}${o.name} | ${o.status} | window ${o.window} until ${o.expires?.slice(5, 16)} | ${o.assignment} | waiting ${o.waiting_h}h\n  last from us: ${o.lastBiz}\n  pending: ${o.pending.join(" ‖ ")}`);
console.log("\nONLY CAMPAIGN REPLIES:", out.filter(o => !o.pending.length).map(o => o.name).join(", "));
