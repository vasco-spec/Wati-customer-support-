// Post to Slack as the GalgoSheets Support bot. The token is injected by the network proxy.
// Usage: node tools/slackbot.mjs <channel_id> <text_file> [thread_ts]
import { readFileSync } from 'node:fs';

const [channel, file, thread_ts] = process.argv.slice(2);
if (!channel || !file) {
  console.error('usage: slackbot.mjs <channel_id> <text_file> [thread_ts]');
  process.exit(2);
}
const body = { channel, text: readFileSync(file, 'utf8').trim(), unfurl_links: false };
if (thread_ts) body.thread_ts = thread_ts;

const res = await fetch('https://slack.com/api/chat.postMessage', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8', Authorization: 'Bearer proxy-injected' },
  body: JSON.stringify(body),
});
const d = await res.json();
if (!d.ok) { console.error('slack error:', d.error); process.exit(1); }
console.log('ok ts', d.ts, 'channel', d.channel);
