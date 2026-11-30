import re, json, glob, os, time
out = []
for f in sorted(glob.glob('_sermons/*.md')):
    t = open(f, encoding='utf-8').read()
    m = re.match(r'---\n(.*?)\n---\n(.*)', t, re.S)
    if not m:
        continue
    fm = {}
    for l in m.group(1).split('\n'):
        k, _, v = l.partition(':')
        v = v.strip()
        if len(v) > 1 and v[0] == '"' and v[-1] == '"':
            try:
                v = json.loads(v)
            except Exception:
                v = v[1:-1]
        fm[k.strip()] = v
    if fm.get('source') or fm.get('app') == 'false':
        continue  # third-party texts stay out of the app
    out.append({'id': os.path.basename(f)[:-3], 'title': fm.get('title', ''), 'topic': fm.get('topic', ''),
                'summary': fm.get('summary', ''), 'minutes': str(fm.get('minutes', '')), 'body': m.group(2).strip()})
new = json.dumps(out, ensure_ascii=False, sort_keys=True)
path = 'zikr/sermons.json'
old = None
if os.path.exists(path):
    try:
        old = json.load(open(path, encoding='utf-8'))
        if json.dumps(old['s'], ensure_ascii=False, sort_keys=True) == new:
            raise SystemExit(0)
    except SystemExit:
        raise
    except Exception:
        pass
os.makedirs('zikr', exist_ok=True)
json.dump({'v': int(time.time()), 's': out}, open(path, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print('updated', len(out))
