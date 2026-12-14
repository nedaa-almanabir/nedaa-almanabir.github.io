import re, os

CANON = [
    ("الخطب", "tahmil-alkhutab.html"),
    ("الخطبة القادمة", "khutbat-aljumua-alqadima.html"),
    ("صوت المنابر", "radio.html"),
    ("حسب الموضوع", "#topics"),
    ("بحث", "search.html"),
    ("أدوات الخطيب", "khateeb.html"),
    ("دورات الخطيب", "dawrat-alkhatib.html"),
    ("التطبيقات", "#g-apps"),
    ("الكتب", "books.html"),
    ("الحديث والفقه", "hadith.html"),
    ("الفقه", "fiqh.html"),
    ("آداب الجمعة", "adab-al-jumaa.html"),
    ("قصص الأنبياء", "qisas-anbiya.html"),
    ("السيرة", "seerah.html"),
    ("خطب النبي ﷺ", "khutab-nabi.html"),
    ("الغزوات والصحابة", "ghazawat-sahaba.html"),
    ("رمضان", "ramadan.html"),
    ("الأعياد والمناسبات", "khutab-alaayad.html"),
    ("تقويم الخطب", "taqwim-alkhutab.html"),
    ("حديث اليوم", "hadith-alyawm.html"),
    ("طلاب الأزهر", "azhar.html"),
    ("دليل الباحث", "dalil-albahith.html"),
    ("من نحن", "about.html"),
    ("يوتيوب", "youtube.html"),
]

SYNTH = {
    'بحث': '<a href="search.html"><svg class="ic ic-tw" viewBox="0 0 24 24" aria-hidden="true" focusable="false" width="24" height="24"><path fill="#1b6b52" d="M10 2a8 8 0 1 0 5.29 14.02l4.35 4.34 1.41-1.41-4.34-4.35A8 8 0 0 0 10 2zm0 2a6 6 0 1 1 0 12 6 6 0 0 1 0-12z"/></svg><span>بحث</span></a>',
}

def raw_anchors(text):
    m = re.search(r'<nav class="nav"[^>]*>(.*?)</nav>', text, re.S)
    if not m:
        return {}
    out = {}
    for a in re.findall(r'<a\b[^>]*>.*?</a>', m.group(1), re.S):
        sp = re.search(r'<span>(.*?)</span>', a, re.S)
        if sp:
            out[sp.group(1).strip()] = a
    return out

def strip_liquid(a):
    return re.sub(r'\{%[^%]*%\}', '', a)

def set_href(a, href):
    return re.sub(r'^<a\b[^>]*>', '<a href="%s">' % href, a, count=1)

def parts_for(index_text, layout_text, current=None):
    pool = {}
    pool.update(raw_anchors(layout_text))
    pool.update(raw_anchors(index_text))
    out = []
    for label, href in CANON:
        a = pool.get(label) or SYNTH.get(label)
        if not a:
            raise SystemExit('missing anchor for %s' % label)
        a = strip_liquid(a)
        if current is not None:
            if href.startswith('#'):
                a = set_href(a, 'index.html' + href)
            elif href == current:
                a = set_href(a, href).replace('<a ', '<a aria-current="page" ', 1)
        out.append(a)
    return out

def wrap(parts):
    return '<nav class="nav" id="nav-main" aria-label="أقسام الموقع">' + ''.join(parts) + '</nav>'

def main():
    index_text = open('index.html', encoding='utf-8').read()
    layout_text = open('_layouts/default.html', encoding='utf-8').read()

    lay_out = []
    for (label, href), a in zip(CANON, parts_for(index_text, layout_text)):
        if href.startswith('#'):
            a = set_href(a, 'index.html' + href)
        else:
            cond = '{% if page.url == "/' + href + '" %}'
            if href == 'tahmil-alkhutab.html':
                cond = '{% if page.layout == "sermon" or page.url == "/' + href + '" %}'
            a = a.replace('<a ', '<a ' + cond + ' aria-current="page"{% endif %} ', 1)
        lay_out.append(a)
    lay_nav = wrap(lay_out)
    new_layout, n = re.subn(r'<nav class="nav"[^>]*>.*?</nav>', lambda m: lay_nav, layout_text, count=1, flags=re.S)
    if n and new_layout != layout_text:
        open('_layouts/default.html', 'w', encoding='utf-8').write(new_layout)
        print('layout: nav unified')

    changed = 0
    for fn in sorted(os.listdir('.')):
        if not fn.endswith('.html') or fn == 'index.html':
            continue
        s = open(fn, encoding='utf-8').read()
        if '<nav class="nav"' not in s:
            continue
        nav = wrap(parts_for(index_text, layout_text, current=fn))
        out, n = re.subn(r'<nav class="nav"[^>]*>.*?</nav>', lambda m: nav, s, count=1, flags=re.S)
        if n and out != s:
            open(fn, 'w', encoding='utf-8').write(out)
            changed += 1

    idx_nav = wrap(parts_for(index_text, layout_text))
    idx_out, n = re.subn(r'<nav class="nav"[^>]*>.*?</nav>', lambda m: idx_nav, index_text, count=1, flags=re.S)
    if n and idx_out != index_text:
        open('index.html', 'w', encoding='utf-8').write(idx_out)
        print('index: nav set')

    print('pages updated: %d' % changed)

    # 4) two finished pages that no page linked to: put them in their own hubs
    hubs = [
        ('khateeb.html',
         '<li><a href="as2ila-khateeb.html">',
         '<li><a href="akhta-alfaz-ayat.html">أخطاء النطق في الآيات</a></li>'),
        ('awqaf.html',
         '<li><a href="khutbat-aljumua-alqadima.html">',
         '<li><a href="arshif-mawduat-alwazara.html">أرشيف موضوعات الوزارة</a></li>'),
    ]
    for fn, anchor, li in hubs:
        if not os.path.exists(fn):
            continue
        t = open(fn, encoding='utf-8').read()
        target = re.search(r'href="([^"]+)"', li).group(1)
        if target in t:
            continue
        i = t.find(anchor)
        if i < 0:
            print('hub anchor missing in %s' % fn)
            continue
        j = t.find('</li>', i)
        if j < 0:
            continue
        j += len('</li>')
        open(fn, 'w', encoding='utf-8').write(t[:j] + li + t[j:])
        print('linked %s from %s' % (target, fn))

if __name__ == '__main__':
    main()
