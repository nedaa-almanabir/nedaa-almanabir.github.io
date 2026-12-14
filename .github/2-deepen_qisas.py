import re, io, os, sys

Q = 'qisas-hasab-almawdo.html'
changed = []

# 1) qisas page: cite Bukhari by number only (book names were not verified from the index)
if os.path.exists(Q):
    s = open(Q, encoding='utf-8').read()
    o = s
    s = re.sub(r'src:"صحيح البخاري، كتاب [^"]*?، حديث', 'src:"صحيح البخاري، حديث', s)
    if s != o:
        open(Q, 'w', encoding='utf-8').write(s)
        changed.append('qisas: source lines simplified to number-only')

# 2) masna: link from the topic generator to the stories page (idempotent)
M = 'masna-alkhutba.html'
if os.path.exists(M) and os.path.exists(Q):
    s = open(M, encoding='utf-8').read()
    if 'mf-qisas-link' not in s:
        line = ('<p class="callout" id="mf-qisas-link">جديد: قصص موثقة حسب الموضوع — '
                '<a href="/qisas-hasab-almawdo.html">قصص عن الموضوع ده</a> '
                '(كل قصة بسندها، وتدخل الخطبة بضغطة).</p>\n')
        anchor = '<p class="callout" id="mf-topic-link">'
        if anchor in s:
            i = s.index(anchor)
            j = s.index('</p>', i) + 4
            s = s[:j] + '\n' + line + s[j:]
            open(M, 'w', encoding='utf-8').write(s)
            changed.append('masna: added qisas link after mf-topic-link')
        else:
            changed.append('masna: mf-topic-link anchor not found (skipped)')

print('qisas-deepen:', '; '.join(changed) if changed else 'no change')
