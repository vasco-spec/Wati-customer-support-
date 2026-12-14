// Upload a file to Slack as the GalgoSheets Support bot (optionally in a thread). The token is injected by the network proxy.
// Usage: node tools/slackfile.mjs <channel_id> <file_path> [thread_ts] [comment_text_file]
import { readFileSync, statSync } from 'node:fs';
import { basename } from 'node:path';

const [channel, path, thread_ts, commentFile] = process.argv.slice(2);
if (!channel || !path) {
  console.error('usage: slackfile.mjs <channel_id> <file_path> [thread_ts] [comment_text_file]');
  process.exit(2);
}
const auth = { Authorization: 'Bearer proxy-injected' };
const filename = basename(path);
const length = statSync(path).size;

const r1 = await fetch('https://slack.com/api/files.getUploadURLExternal', {
  method: 'POST',
  headers: { ...auth, 'Content-Type': 'application/x-www-form-urlencoded' },
  body: new URLSearchParams({ filename, length: String(length) }),
});
const d1 = await r1.json();
if (!d1.ok) { console.error('slack error (getUploadURLExternal):', d1.error); process.exit(1); }

const r2 = await fetch(d1.upload_url, { method: 'POST', body: readFileSync(path) });
if (!r2.ok) { console.error('upload failed:', r2.status); process.exit(1); }

const body = { files: [{ id: d1.file_id, title: filename }], channel_id: channel };
if (thread_ts) body.thread_ts = thread_ts;
if (commentFile) body.initial_comment = readFileSync(commentFile, 'utf8').trim();
const r3 = await fetch('https://slack.com/api/files.completeUploadExternal', {
  method: 'POST',
  headers: { ...auth, 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(body),
});
const d3 = await r3.json();
if (!d3.ok) { console.error('slack error (completeUploadExternal):', d3.error); process.exit(1); }
console.log('ok file', d1.file_id, 'channel', channel, thread_ts ? `thread ${thread_ts}` : '');
