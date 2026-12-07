# Compares quick.json with quick.prev.json; shows new/changed in full, lists all pending with window times.
import json, os
rows=json.load(open('quick.json'))
prev={o['id']:o for o in json.load(open('quick.prev.json'))} if os.path.exists('quick.prev.json') else {}
pend=[o for o in rows if o['pending']]
for o in sorted(pend, key=lambda o:o['waiting_h']):
    p=prev.get(o['id'])
    tag='NEW' if not p or not p['pending'] else ('CHANGED' if p['pending']!=o['pending'] else 'same')
    print(f"### [{tag}] {o['name']} | {o['status']} | window {o['window']} until {(o['expires'] or '')[5:16]} | {o['assignment']} | waiting {o['waiting_h']}h | id {o['id']}")
    if tag!='same':
        print('  last from us:', o['lastBiz'].replace('\n',' ')[:110])
        for x in o['pending']: print('  C:', x[:600])
gone=[p['name'] for i,p in prev.items() if p['pending'] and not any(o['id']==i and o['pending'] for o in rows)]
print('\nNO LONGER PENDING:', gone)
