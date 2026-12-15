// Edit a message the GalgoSheets Support bot posted (keeps its ts and thread). Token injected by the proxy.
// Usage: node tools/slackupdate.mjs <channel_id> <ts> <text_file>
import { readFileSync } from 'node:fs';

const [channel, ts, file] = process.argv.slice(2);
if (!channel || !ts || !file) { console.error('usage: slackupdate.mjs <channel_id> <ts> <text_file>'); process.exit(2); }
const res = await fetch('https://slack.com/api/chat.update', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8', Authorization: 'Bearer proxy-injected' },
  body: JSON.stringify({ channel, ts, text: readFileSync(file, 'utf8').trim() }),
});
const d = await res.json();
if (!d.ok) { console.error('slack error:', d.error); process.exit(1); }
console.log('updated', d.ts, 'channel', d.channel);
