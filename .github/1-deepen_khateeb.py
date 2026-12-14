#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""يضيف سطر «جديد: مولّد محاور الخطبة» أعلى صفحة دليل الخطيب."""
import sys

MARK = 'mf-topic-link'
LINE = ('<p class="callout" id="mf-topic-link"><strong>جديد:</strong> '
        '<a href="masna-alkhutba.html">مولّد محاور الخطبة</a> — اكتب الموضوع تطلعلك محاور '
        'وآيات وأحاديث موثقة وخاتمة، وتضيفها بضغطة إلى مصنع الخطبة.</p>\n')

def main():
    p = 'khateeb.html'
    t = open(p, encoding='utf-8').read()
    if MARK in t:
        print('skip: already patched'); return
    anchor = '<p class="callout"><strong>جديد:</strong> <a href="mukhtabar-alkhatib.html">'
    if anchor not in t:
        print('ERR: anchor not found'); sys.exit(1)
    t = t.replace(anchor, LINE + anchor, 1)
    open(p, 'w', encoding='utf-8').write(t)
    print('patched khateeb.html')

if __name__ == '__main__':
    main()
