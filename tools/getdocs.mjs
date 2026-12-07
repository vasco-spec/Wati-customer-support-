import fs from "node:fs";
const [conv, outDir] = process.argv.slice(2);
const H = { Authorization: "Bearer proxy-injected" };
const r = await fetch(`https://eu-api.wati.io/api/ext/v3/conversations/${conv}/messages?page_size=10`, { headers: H });
const j = await r.json();
const items = j.message_list?.items || j.message_list || j.messages?.items || j.items || j.messages || j.data || [];
console.log("keys", Object.keys(j), "n", items.length);
for (const m of items) {
  if ((m.type === "image" || m.type === "document") && m.owner === false) {
    const f = await fetch(`https://eu-api.wati.io/api/ext/v3/conversations/messages/file/${m.id}`, { headers: H });
    const b = Buffer.from(await f.arrayBuffer());
    fs.writeFileSync(`${outDir}/${m.id}.bin`, b);
    console.log(f.status, b.length, `${outDir}/${m.id}.bin`);

  }
}
