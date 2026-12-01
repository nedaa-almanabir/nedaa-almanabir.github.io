import re,glob,os
PRIMARY=[('index.html','الخطب'),('qisas-anbiya.html','قصص الأنبياء'),('hadith.html','الحديث والفقه'),('books.html','الكتب'),('radio.html','الراديو'),('zikr-app.html','التطبيق')]
MORE=[('fiqh.html','الفقه'),('adab-al-jumaa.html','آداب الجمعة'),('awqaf.html','الأوقاف'),('azhar.html','طلاب الأزهر'),('youtube.html','يوتيوب'),('tiktok.html','تيك توك'),('about.html','من نحن')]
ICONS={
'index.html':"M3 21h18 M5 21v-3h3v-3h3v-3h3V9 M14 9h6v12 M14 9l3-5 3 5",
'qisas-anbiya.html':"M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z",
'hadith.html':"M7 3h8l4 4v14H7z M15 3v4h4 M10 12h6 M10 16h6",
'books.html':"M4 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4z M20 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6z",
'radio.html':"M4 14v-2a8 8 0 0 1 16 0v2 M4 14h3v6H5a1 1 0 0 1-1-1z M20 14h-3v6h2a1 1 0 0 0 1-1z",
'zikr-app.html':"M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z M11 18h2",
'more':"M5 12h.01 M12 12h.01 M19 12h.01",
'fiqh.html':"M12 3v18 M5 7h14 M5 7l-3 7a3 3 0 0 0 6 0z M19 7l-3 7a3 3 0 0 0 6 0z",
'adab-al-jumaa.html':"M5 5h14v15H5z M5 10h14 M9 3v4 M15 3v4",
'awqaf.html':"M3 10l9-6 9 6 M5 10v9 M19 10v9 M9 12v7 M15 12v7 M3 20h18",
'azhar.html':"M2 9l10-5 10 5-10 5z M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5",
'youtube.html':"M3 7a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z M10 9l5 3-5 3z",
'tiktok.html':"M9 18V5l11-2v13 M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0z M20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z",
'about.html':"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M12 11v5 M12 8h.01"}
def ic(k): return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="'+ICONS[k]+'"/></svg>'
def build(curf):
    def a(h,t): return '<a href="%s"%s>%s<span>%s</span></a>'%(h,curf(h),ic(h),t)
    return '<nav class="nav" aria-label="أقسام الموقع">'+''.join(a(h,t) for h,t in PRIMARY)+'<details class="more"><summary>'+ic('more')+'<span>المزيد</span></summary><div>'+''.join(a(h,t) for h,t in MORE)+'</div></details></nav>'
NAVRE=re.compile(r'<nav class="nav"[^>]*>.*?</nav>',re.S)
def conv(s):
    m=NAVRE.search(s)
    if not m or 'class="more"' in m.group(0): return s
    c=re.search(r'<a href="([^"]+)" aria-current="page"',m.group(0)); cur=c.group(1) if c else None
    return s[:m.start()]+build(lambda h:' aria-current="page"' if h==cur else '')+s[m.end():]
def w(p,s): open(p,'w',encoding='utf-8').write(s)
def r(p): return open(p,encoding='utf-8').read()
n=0
for f in sorted(glob.glob('*.html')):
    if f=='404.html': continue
    s=r(f); t=conv(s)
    if f=='index.html' and 'class="feat"' not in t:
        a=t.index('<section class="featured" id="app"'); b=t.index('<h2>تصفح حسب الموضوع</h2>')
        t=t[:a]+'<div class="feat">'+t[a:b]+'</div>'+t[b:]
    if f=='qisas-anbiya.html': t=t.replace('<ul>','<ul class="glist">')
    if t!=s: w(f,t); n+=1
print('pages changed',n)
# layout
L=r('_layouts/default.html')
def cond(h):
    c={'index.html':'page.layout == "sermon" or page.url == "/"','hadith.html':'page.url == "/hadith.html" or page.url == "/arbain.html"','qisas-anbiya.html':'page.url contains "/qisas-"'}.get(h,'page.url == "/%s"'%h)
    return '{%% if %s %%} aria-current="page"{%% endif %%}'%c
if 'class="more"' not in L:
    L2=NAVRE.sub(lambda m:build(cond),L,count=1); assert L2!=L; w('_layouts/default.html',L2); print('layout ok')
css=r('style.css')
if 'v2: grouped menu' not in css:
    w('style.css',css.rstrip('\n')+'\n'+open('_v2/add.css',encoding='utf-8').read() if os.path.exists('_v2/add.css') else css)
    print('css ok')
