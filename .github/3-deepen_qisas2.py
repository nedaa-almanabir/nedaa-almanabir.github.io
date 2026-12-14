import os, re

changed = []

# 1) qisas page: cite Bukhari by hadith number only (book names not verified for every number)
Q = 'qisas-hasab-almawdo.html'
if os.path.exists(Q):
    s = open(Q, encoding='utf-8').read()
    n = len(re.findall(r'صحيح البخاري، كتاب', s))
    s2 = re.sub(r'src:"صحيح البخاري، كتاب [^"]*?، حديث', 'src:"صحيح البخاري، حديث', s)
    if s2 != s:
        open(Q, 'w', encoding='utf-8').write(s2)
        changed.append('qisas: %d citation(s) set to number-only' % n)

# 2) khateeb.html: link from the topic-generator callout to the stories page
K = 'khateeb.html'
if os.path.exists(K):
    s = open(K, encoding='utf-8').read()
    if 'mf-qisas-link' not in s and 'id="mf-topic-link"' in s:
        i = s.index('id="mf-topic-link"')
        j = s.index('</p>', i) + 4
        add = ('\n<p class="callout" id="mf-qisas-link"><strong>جديد:</strong> '
               '<a href="qisas-hasab-almawdo.html">قصص موثقة حسب الموضوع</a> — '
               'لكل موضوع قصصه بسندها، وتدخل الخطبة بضغطة.</p>')
        s = s[:j] + add + s[j:]
        open(K, 'w', encoding='utf-8').write(s)
        changed.append('khateeb: added qisas link')

# 3) masna: link next to the topic suggestion button
M = 'masna-alkhutba.html'
if os.path.exists(M):
    s = open(M, encoding='utf-8').read()
    if 'mf-qisas-link2' not in s:
        anchor = 'id="mf-suggest"'
        if anchor in s:
            j = s.index('</button>', s.index(anchor)) + len('</button>')
            add = ('\n<p id="mf-qisas-link2" style="margin:10px 0 0;font-size:.98rem">'
                   '<a href="qisas-hasab-almawdo.html">قصص عن الموضوع ده</a> — '
                   'قصص موثقة بسندها لكل موضوع، جاهزة للإضافة للخطبة.</p>')
            s = s[:j] + add + s[j:]
            open(M, 'w', encoding='utf-8').write(s)
            changed.append('masna: added qisas link after mf-suggest')

print('qisas2-deepen:', '; '.join(changed) if changed else 'no change')
