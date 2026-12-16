// Add (or remove) an emoji reaction as the GalgoSheets Support bot. Token injected by the proxy.
// Usage: node tools/slackreact.mjs <channel_id> <ts> [emoji_name=heavy_check_mark] [--remove]
// heavy_check_mark (✔️) = thread closed by support; ✅ is the team's "done".
const args = process.argv.slice(2);
const remove = args.includes('--remove');
const [channel, ts, name = 'heavy_check_mark'] = args.filter((a) => a !== '--remove');
if (!channel || !ts) { console.error('usage: slackreact.mjs <channel_id> <ts> [emoji] [--remove]'); process.exit(2); }
const res = await fetch(`https://slack.com/api/reactions.${remove ? 'remove' : 'add'}`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8', Authorization: 'Bearer proxy-injected' },
  body: JSON.stringify({ channel, timestamp: ts, name }),
});
const d = await res.json();
if (!d.ok && d.error !== 'already_reacted' && d.error !== 'no_reaction') { console.error('slack error:', d.error); process.exit(1); }
console.log(remove ? 'removed' : 'added', name, 'on', ts, d.error ? `(${d.error})` : '');
