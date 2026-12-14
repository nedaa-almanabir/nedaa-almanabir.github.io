import os, re

STUB = '''---
permalink: /{name}
sitemap: false
---
<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>انتقلت هذه الصفحة إلى {target_label}</title>
<link rel="canonical" href="https://nedaa-almanabir.github.io/{target}">
<meta http-equiv="refresh" content="0; url={target}">
<meta name="robots" content="noindex, follow">
<!-- redirect-stub -->
<link rel="manifest" href="/manifest.json">
</head>
<body>
<h1 style="font-size:1.25em;margin:0 0 12px">انتقلت هذه الصفحة إلى {target_label}</h1>
<p>تجد المحتوى على <a href="{target}">{target_label}</a>.</p>
</body>
</html>
'''

MOVES = [
    ('ahadith-dayifa-ala-almanabir.html', 'ahadith-dayifa-lilkhateeb.html',
     'أشهر الأحاديث الضعيفة والموضوعة التي يتداولها الخطباء'),
    ('khutba-awqaf-2026-12-04-ministry-khutba.html', 'awqaf.html',
     'موضوع خطبة الأوقاف الأسبوعي'),
    ('khutba-awqaf-2026-12-04-ministry-text.html', 'awqaf.html',
     'موضوع خطبة الأوقاف الأسبوعي'),
]

def main():
    os.makedirs('redirects', exist_ok=True)
    for name, target, target_label in MOVES:
        stub_path = os.path.join('redirects', name)
        if os.path.exists(name):
            os.remove(name)
            print('deleted %s' % name)
        body = STUB.format(name=name, target=target, target_label=target_label)
        old = open(stub_path, encoding='utf-8').read() if os.path.exists(stub_path) else None
        if old != body:
            open(stub_path, 'w', encoding='utf-8').write(body)
            print('redirect %s -> %s' % (name, target))

    # the Eid card on the home page pointed at a noindex page: send it to the real section
    if os.path.exists('index.html'):
        t = open('index.html', encoding='utf-8').read()
        if 'href="khutba-occasion-adha.html"' in t:
            t2 = t.replace('href="khutba-occasion-adha.html"', 'href="khutab-alaayad.html"')
            open('index.html', 'w', encoding='utf-8').write(t2)
            print('home: Eid card now points at khutab-alaayad.html')

if __name__ == '__main__':
    main()
