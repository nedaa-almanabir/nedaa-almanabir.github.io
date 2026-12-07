import re, json, glob, os, time

def cairo_today():
    # The site's day is Cairo's day, not the runner's UTC day. At 00:00 in Cairo it is
    # still 22:00 UTC the day before, and a sermon dated today must not wait two hours.
    import datetime
    try:
        from zoneinfo import ZoneInfo
        return datetime.datetime.now(ZoneInfo('Africa/Cairo')).strftime('%Y-%m-%d')
    except Exception:
        return (datetime.datetime.utcnow() + datetime.timedelta(hours=2)).strftime('%Y-%m-%d')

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
    if str(fm.get('app', '')).lower() == 'false':
        continue  # only an explicit opt-out keeps a sermon out of the apps
    # The day a sermon belongs to: the frontmatter date when there is one, otherwise the
    # YYYY-MM-DD in the file name (awqaf-2026-12-11-...), which is how sermons scheduled
    # ahead are named. Without this the future-date rule never fires, because only the
    # test files carry a date: field.
    d = str(fm.get('date', '')).strip()[:10]
    if not re.match(r'^\d{4}-\d{2}-\d{2}$', d or ''):
        m2 = re.search(r'(\d{4}-\d{2}-\d{2})', os.path.basename(f))
        d = m2.group(1) if m2 else ''
    if d and d > cairo_today():
        continue  # scheduled for a later day: absent everywhere until then
    out.append({'id': fm.get('app_id') or os.path.basename(f)[:-3], 'title': fm.get('title', ''), 'topic': fm.get('topic', ''),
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
payload = {'v': int(time.time()), 's': out}
json.dump(payload, open(path, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
with open('zikr/sermons.js', 'w', encoding='utf-8') as js:
    js.write('window.SERMONS=' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n')
print('updated', len(out))
