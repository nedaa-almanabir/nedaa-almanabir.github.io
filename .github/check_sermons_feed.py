#!/usr/bin/env python3
"""Fail loudly if the committed app feed is wrong."""
import datetime
import glob
import json
import os
import re

rows = json.load(open('zikr/sermons.json', encoding='utf-8'))['s']
ids = [r['id'] for r in rows]
try:
    from zoneinfo import ZoneInfo
    today = datetime.datetime.now(ZoneInfo('Africa/Cairo')).strftime('%Y-%m-%d')
except Exception:
    today = (datetime.datetime.utcnow() + datetime.timedelta(hours=2)).strftime('%Y-%m-%d')
problems = []
if len(ids) != len(set(ids)):
    problems.append('duplicate ids in sermons.json')
for row in rows:
    if not row.get('title') or not row.get('body'):
        problems.append('%s has no title or no body' % row.get('id'))
for path in glob.glob('_sermons/*.md'):
    name = os.path.basename(path)[:-3]
    head = open(path, encoding='utf-8').read()[:800]
    if 'app: false' in head and name in ids:
        problems.append('%s is app: false but is in the feed' % name)
    fm = re.match(r'---\n(.*?)\n---', open(path, encoding='utf-8').read(), re.S)
    dfield = ''
    if fm:
        for line in fm.group(1).splitlines():
            if line.strip().startswith('date:'):
                dfield = line.split(':', 1)[1].strip().strip('"\'')
    # the frontmatter date wins over the file name, exactly as build_sermons_json.py does
    found = re.search(r'(\d{4}-\d{2}-\d{2})', dfield) or re.search(r'(\d{4}-\d{2}-\d{2})', os.path.basename(path))
    if found and found.group(1) > today and name in ids:
        problems.append('%s is dated in the future but is already in the feed' % name)
js = open('zikr/sermons.js', encoding='utf-8').read()
if not js.startswith('window.SERMONS='):
    problems.append('zikr/sermons.js does not define window.SERMONS')
print('feed: %d sermons, %d files' % (len(rows), len(glob.glob('_sermons/*.md'))))
if problems:
    print('FEED CHECK FAILED:')
    for problem in problems:
        print(' -', problem)
    raise SystemExit(1)
print('feed ok')
