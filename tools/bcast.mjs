// Show the campaign (broadcast) texts and messages of a contact, which conv.mjs hides.
// Usage: node tools/bcast.mjs <whatsappNumber> [pageSize]
const host = process.env.WATI_API_HOST || "https://eu-api.wati.io";
const tenant = process.env.WATI_TENANT || "1111622";
const num = process.argv[2], size = process.argv[3] || 10;
if (!num) { console.error("usage: node tools/bcast.mjs <whatsappNumber> [pageSize]"); process.exit(1); }
const r = await fetch(`${host}/${tenant}/api/v1/getMessages/${num}?pageSize=${size}&pageNumber=1`,
  { headers: { Authorization: `Bearer ${process.env.WATI_API_TOKEN}` } });
const j = await r.json().catch(() => null);
if (!r.ok) { console.error(r.status); process.exit(1); }
for (const m of (j?.messages?.items || []).reverse()) {
  if (m.eventType === "ticket") continue;
  const who = m.eventType === "broadcastMessage" ? "CAMPAIGN" : (m.owner ? "Us" : "Customer");
  console.log(`[${m.created}] ${who}: ${(m.finalText || m.text || "").replace(/\n/g, " ⏎ ").slice(0, 400)}`);
}
