import glob

LINK = ('<a href="kalimat-munasabat-ijtimaiya.html">'
        '<img class="ic ic-tw" src="/navicons/tw-1f4c5.svg" alt="" width="24" height="24">'
        '<span>كلمات المناسبات</span></a>')

changed = 0
for path in sorted(glob.glob("*.html")):
    text = open(path, encoding="utf-8").read()
    if "kalimat-munasabat-ijtimaiya.html" in text:
        continue
    if "</nav>" not in text:
        continue
    text = text.replace("</nav>", LINK + "</nav>", 1)
    open(path, "w", encoding="utf-8").write(text)
    changed += 1
print("nav updated in", changed, "pages")
