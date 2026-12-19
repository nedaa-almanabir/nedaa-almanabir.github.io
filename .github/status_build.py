import json, glob, re, urllib.request, datetime

def fetch(url, method="GET"):
    req = urllib.request.Request(url, method=method, headers={"User-Agent": "status-bot"})
    return urllib.request.urlopen(req, timeout=20)

def locs_from(url):
    xml = fetch(url).read().decode("utf-8", "replace")
    return re.findall(r"<loc>([^<]+)</loc>", xml)

pages = len(glob.glob("*.html"))
sermons = len(glob.glob("_sermons/*.md"))
site = "https://nedaa-almanabir.com/"
locs = []
try:
    top = locs_from(site + "sitemap.xml")
    if any(u.endswith(".xml") for u in top):
        for child in top:
            try:
                locs.extend(locs_from(child))
            except Exception:
                pass
    else:
        locs = top
except Exception:
    pass

broken = []
checked = 0
for url in locs[:80]:
    try:
        code = fetch(url, "HEAD").status
    except Exception as exc:
        code = getattr(exc, "code", None) or "error"
    checked += 1
    if isinstance(code, int) and code >= 400:
        broken.append({"url": url, "code": code})
    elif code == "error":
        broken.append({"url": url, "code": "error"})

data = {
    "generated_at": datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds"),
    "pages": pages,
    "sermons": sermons,
    "sitemap_urls": len(locs),
    "checked": checked,
    "broken": len(broken),
    "broken_list": broken[:20],
}
with open("status.json", "w", encoding="utf-8") as fh:
    json.dump(data, fh, ensure_ascii=False, indent=1)
    fh.write("\n")
print(json.dumps(data, ensure_ascii=False)[:500])
