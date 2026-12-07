// Waits, then sends a follow-up only if the customer has not written since our last message.
import fs from "node:fs";
const [conv, afterMsgId, textFile, waitSec] = process.argv.slice(2);
const H = "https://eu-api.wati.io/api/ext/v3", hdr = { Authorization: "Bearer proxy-injected", "Content-Type": "application/json" };
await new Promise(r => setTimeout(r, Number(waitSec) * 1000));
const list = (await (await fetch(`${H}/conversations/${conv}/messages?page_number=1&page_size=20`, { headers: hdr })).json()).message_list ?? [];
const ours = list.find(e => e.id === afterMsgId);
if (!ours) { console.log("ABORT: our message not found in latest page"); process.exit(); }
const later = list.filter(e => e.event_type === "message" && e.created > ours.created);
const customer = later.filter(e => e.owner === false), agents = later.filter(e => e.owner === true);
if (customer.length || agents.length) {
  console.log("NOT SENT: new activity since our message:", later.map(e => `${e.owner ? "agent" : "customer"}: ${(e.text || e.type || "").slice(0, 80)}`).join(" | "));
  process.exit();
}
const r = await fetch(`${H}/conversations/messages/text`, { method: "POST", headers: hdr, body: JSON.stringify({ target: conv, text: fs.readFileSync(textFile, "utf8").trim() }) });
console.log("SENT follow-up:", r.status, (await r.text()).slice(0, 200));
