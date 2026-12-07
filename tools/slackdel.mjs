// Delete a message the GalgoSheets Support bot posted. Token injected by the proxy.
// Usage: node tools/slackdel.mjs <channel_id> <ts>
const [channel, ts] = process.argv.slice(2);
if (!channel || !ts) { console.error('usage: slackdel.mjs <channel_id> <ts>'); process.exit(2); }
const res = await fetch('https://slack.com/api/chat.delete', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8', Authorization: 'Bearer proxy-injected' },
  body: JSON.stringify({ channel, ts }),
});
const d = await res.json();
if (!d.ok) { console.error('slack error:', d.error); process.exit(1); }
console.log('deleted', ts);
