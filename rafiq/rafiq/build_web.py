import os, re, shutil, sys

SRC = sys.argv[1] if len(sys.argv) > 1 else '.'
OUT = sys.argv[2] if len(sys.argv) > 2 else 'rafiq/web'

PAGES = [
    ('rafiq-alazhari.html', 'رفيق الطالب', 'خطتك ومؤقتك وعدّك التنازلي'),
    ('fiqh-mudarrib.html', 'مدرب الفقه', 'الطهارة والصلاة والزكاة والصيام والحج'),
    ('hadith-mudarrib.html', 'مدرب الحديث', 'شرح وأسئلة على مقرر الحديث'),
    ('nahw-mudarrib.html', 'مدرب النحو', 'شرح ابن عقيل وأسئلة'),
    ('sarf-mudarrib.html', 'مدرب الصرف', 'أبنية الصرف وأسئلته'),
    ('balagha-mudarrib.html', 'مدرب البلاغة', 'البلاغة وأسئلتها'),
]

ASSETS = ['style.css', 'amiri-400.woff2', 'amiri-700.woff2', 'amiri-400-latin.woff2',
          'amiri-700-latin.woff2', 'reemkufi.woff2', 'reemkufi-latin.woff2', 'star.svg']


def strip_fm(t):
    if t.startswith('---'):
        m = re.match(r'---\s*\n.*?\n---\s*\n', t, re.S)
        if m:
            return t[m.end():]
    return t


def title_of(t):
    m = re.search(r'^title:\s*"?([^"\n]+)"?', t, re.M)
    return m.group(1).strip() if m else ''


SHELL = """<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<link rel="stylesheet" href="style.css">
<style>
  body{{padding:0;margin:0}}
  .appbar{{position:sticky;top:0;z-index:50;display:flex;align-items:center;gap:10px;
    background:#0f4d3a;color:#f9edc0;padding:10px 12px}}
  .appbar a{{color:#f9edc0;text-decoration:none;font-weight:bold;font-size:1.05em;
    background:rgba(255,255,255,.12);padding:5px 12px;border-radius:16px}}
  .appbar span{{font-size:.95em;opacity:.95}}
  .wrap{{padding:12px;max-width:60em;margin:0 auto}}
  #toast{{position:fixed;bottom:18px;right:50%;transform:translateX(50%);background:#1b6b52;
    color:#f9edc0;padding:10px 18px;border-radius:20px;font-size:.95em;display:none;z-index:99}}
</style>
</head>
<body>
<div class="appbar"><a href="index.html">&#8592; الرئيسية</a><span>{short}</span></div>
<main class="wrap">
{body}
</main>
<div id="toast"></div>
<script>
(function(){{
  var have={{}};{have_js}
  var t=document.getElementById('toast');
  function toast(m){{t.textContent=m;t.style.display='block';clearTimeout(t._h);
    t._h=setTimeout(function(){{t.style.display='none'}},2400)}}
  document.addEventListener('click',function(e){{
    var a=e.target.closest&&e.target.closest('a');if(!a)return;
    var h=a.getAttribute('href')||'';
    if(h.charAt(0)==='#')return;
    if(h.indexOf('.html')>-1){{
      var f=h.split('/').pop().split('#')[0];
      if(!have[f]){{e.preventDefault();toast('هذا القسم غير متاح داخل التطبيق، تجده على الموقع');}}
      return;
    }}
    if(/^(https?:)?\\/\\//.test(h)||h.indexOf('mailto:')===0){{
      e.preventDefault();toast('هذا الرابط يحتاج إنترنت، والتطبيق يعمل دون إنترنت');
    }}
  }},true);
}})();
</script>
</body>
</html>
"""

INDEX = """<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>رفيق الأزهري</title>
<link rel="stylesheet" href="style.css">
<style>
  body{{margin:0;background:#f7f2e4}}
  .hdr{{background:#0f4d3a;color:#f9edc0;padding:22px 16px 18px;text-align:center}}
  .hdr h1{{margin:0 0 6px;font-size:1.6em}}
  .hdr p{{margin:0;opacity:.92;font-size:.95em}}
  .cards{{padding:14px;display:grid;gap:12px;max-width:46em;margin:0 auto}}
  a.card{{display:block;background:#fff;border:1px solid #e3d9bd;border-radius:14px;
    padding:14px 16px;text-decoration:none;color:#153;box-shadow:0 1px 3px rgba(0,0,0,.06)}}
  a.card b{{display:block;font-size:1.12em;margin-bottom:4px;color:#0f4d3a}}
  a.card span{{font-size:.9em;color:#556}}
  .foot{{text-align:center;padding:16px;font-size:.82em;color:#667}}
</style>
</head>
<body>
<div class="hdr">
  <h1>رفيق الأزهري</h1>
  <p>أدوات ومراجعات لطالب الأزهر الثانوي — تعمل دون إنترنت</p>
</div>
<div class="cards">
{cards}
</div>
<div class="foot">محتوى تعليمي من إعداد الموقع، شروح أصلية، ولا ننسخ نصوص الكتب الدراسية.</div>
</body>
</html>
"""


def main():
    if os.path.isdir(OUT):
        shutil.rmtree(OUT)
    os.makedirs(OUT)
    have_js = ''.join('"%s":1,' % p[0] for p in PAGES)
    cards = []
    for fn, short, desc in PAGES:
        raw = open(os.path.join(SRC, fn), encoding='utf-8').read()
        title = title_of(raw) or short
        html = SHELL.format(title=title, short=short, body=strip_fm(raw), have_js=have_js)
        open(os.path.join(OUT, fn), 'w', encoding='utf-8').write(html)
        cards.append('<a class="card" href="%s"><b>%s</b><span>%s</span></a>' % (fn, short, desc))
    open(os.path.join(OUT, 'index.html'), 'w', encoding='utf-8').write(INDEX.format(cards='\n'.join(cards)))
    for a in ASSETS:
        src = os.path.join(SRC, a)
        if os.path.exists(src):
            shutil.copy2(src, os.path.join(OUT, a))
        else:
            print('missing asset:', a)
    total = sum(os.path.getsize(os.path.join(OUT, f)) for f in os.listdir(OUT))
    print('pages=%d files=%d bytes=%d' % (len(PAGES), len(os.listdir(OUT)), total))


main()
