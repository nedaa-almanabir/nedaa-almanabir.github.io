#!/usr/bin/env python3
"""Build the standalone HTML page for a sermon from its _sermons/<id>.md file.

The page is fully static: the whole sermon text is in the HTML, readable with
JavaScript off. The Article and BreadcrumbList JSON-LD blocks are emitted after
</article>, inside the related-links block, exactly where the hand-written pages
put them.

Usage: build_sermon_pages.py <sermon-id> [<sermon-id> ...] | --all
Writes khutba-<id>.html at the repo root.
"""
import html
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SERMONS = os.path.join(ROOT, "_sermons")
TEMPLATE = os.path.join(ROOT, ".github", "sermon-template.html")
SITE = "https://nedaa-almanabir.github.io/"
TOPIC_SLUGS = {"المناسبات": "munasabat", "الأخلاق": "akhlaq", "الإيمان": "iman", "الأسرة": "usra"}


def read_front_matter(path):
    text = open(path, encoding="utf-8").read()
    if not text.startswith("---"):
        raise SystemExit("no front matter: " + path)
    end = text.index("\n---", 3)
    head, body = text[3:end], text[end + 4:]
    data = {}
    for line in head.splitlines():
        line = line.strip()
        if not line or ":" not in line:
            continue
        key, value = line.split(":", 1)
        value = value.strip()
        if value.startswith('"') and value.endswith('"'):
            value = value[1:-1]
        data[key.strip()] = value
    return data, body.strip("\n")


def arabic_id(text):
    keep = []
    for ch in text:
        if ch.isalnum() or ch.isspace() or ch in "-_":
            keep.append(ch)
        elif ch in "،.:؛؟!()«»\"'":
            keep.append(" ")
    return re.sub(r"\s+", "-", "".join(keep).strip())


def inline(text):
    return re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", html.escape(text, quote=False))


def markdown_to_html(body):
    """Only what the sermons use: '### '/'## ' headings, blank-line paragraphs, '- ' lists."""
    out, paragraph, items = [], [], []

    def flush():
        if paragraph:
            out.append("<p>" + inline(" ".join(paragraph)) + "</p>")
            paragraph.clear()
        if items:
            out.append("<ul>" + "".join("<li>" + inline(i) + "</li>" for i in items) + "</ul>")
            items.clear()

    for raw in body.splitlines():
        line = raw.rstrip()
        if not line.strip():
            flush()
            continue
        if line.startswith("### "):
            flush()
            title = line[4:].strip()
            out.append('<h3 id="%s">%s</h3>' % (arabic_id(title), inline(title)))
        elif line.startswith("## "):
            flush()
            title = line[3:].strip()
            out.append('<h2 id="%s">%s</h2>' % (arabic_id(title), inline(title)))
        elif line.startswith("- "):
            if paragraph:
                flush()
            items.append(line[2:].strip())
        else:
            if items:
                flush()
            paragraph.append(line.strip())
    flush()
    return "\n".join(out)


def related_block(topic, slug, title, summary, all_sermons):
    # Every sermon with a page belongs in the related list, including the ones marked
    # app: false (that flag only keeps a sermon out of the apps, not off the site) and
    # the ones marked noindex (a noindex page can still be linked from here).
    same = [s for s in all_sermons if s["topic"] == topic and s["slug"] != slug]
    same.sort(key=lambda s: s["slug"])
    links = "".join(
        '<li><a href="%s.html">%s</a></li>' % (s["slug"], html.escape(s["title"])) for s in same
    )
    page_url = SITE + slug + ".html"
    # Field for field the same shape as the hand-written pages carry.
    article = {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": title,
        "description": summary,
        "inLanguage": "ar",
        "url": page_url,
        "mainEntityOfPage": {"@type": "WebPage", "@id": page_url},
        "about": {"@type": "Thing", "name": topic},
        "image": SITE + "og-image.png",
        "articleSection": topic,
        "isAccessibleForFree": True,
        "isPartOf": {"@id": SITE + "#website"},
        "publisher": {"@id": SITE + "#organization"},
    }
    topic_slug = TOPIC_SLUGS.get(topic)
    crumb = [{"@type": "ListItem", "position": 1, "name": "نداء المنابر", "item": SITE}]
    if topic_slug:
        crumb.append({"@type": "ListItem", "position": 2, "name": topic, "item": SITE + "topic-" + topic_slug + ".html"})
    crumb.append({"@type": "ListItem", "position": len(crumb) + 1, "name": title, "item": page_url})
    breadcrumb = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": crumb}
    slugs = sorted(s["slug"] for s in all_sermons)
    index = slugs.index(slug)
    next_slug = slugs[index + 1] if index + 1 < len(slugs) else slugs[0]
    bar = ('<div class="bar"><a class="btn" href="index.html">كل الخطب</a>'
           '<a class="btn" href="%s.html">الخطبة التالية</a></div>' % next_slug)
    return (
        "<h2>خطب أخرى في " + html.escape(topic) + '</h2><ul class="links">' + links + "</ul>\n"
        + bar + "\n"
        '<script type="application/ld+json">\n' + json.dumps(article, ensure_ascii=False) + "\n</script>\n"
        '<script type="application/ld+json">\n' + json.dumps(breadcrumb, ensure_ascii=False) + "\n</script>",
        bar,
    )


def load_all():
    sermons = []
    for name in sorted(os.listdir(SERMONS)):
        if not name.endswith(".md"):
            continue
        data, body = read_front_matter(os.path.join(SERMONS, name))
        sermons.append({
            "slug": "khutba-" + name[:-3],
            "title": data.get("title", ""),
            "topic": data.get("topic", ""),
            "summary": data.get("summary", ""),
            "minutes": data.get("minutes", ""),
            "source": data.get("source", ""),
            "app": data.get("app", "true") != "false",
            "noindex": data.get("noindex", "") == "true",
            "body": body,
        })
    return sermons


def build(sermon, all_sermons):
    topic = sermon["topic"]
    # A topic without its own page (المجتمع, اختبار) still gets a sermon page; it just
    # gets no topic crumb and no topic link, because there is no page to point at and
    # inventing a URL would be worse than leaving it out.

    page = open(TEMPLATE, encoding="utf-8").read()
    page = page.replace("{{PAGE_TITLE}}", html.escape(sermon["title"]))
    page = page.replace("{{TITLE}}", html.escape(sermon["title"]))
    page = page.replace("{{DESCRIPTION}}", html.escape(sermon["summary"], quote=True))
    page = page.replace("{{MINUTES}}", html.escape(str(sermon["minutes"])))
    page = page.replace("{{TOPIC}}", html.escape(topic))
    page = page.replace("{{TOPIC_SLUG}}", TOPIC_SLUGS.get(topic, ""))
    page = page.replace("{{SLUG}}", sermon["slug"])
    page = page.replace("{{BODY}}", markdown_to_html(sermon["body"]))
    related, _bar = related_block(topic, sermon["slug"], sermon["title"], sermon["summary"], all_sermons)
    page = page.replace("{{RELATED}}", related)
    page = page.replace("{{PAGE_BAR}}", "")
    if sermon["noindex"]:
        page = page.replace('<meta name="robots" content="index, follow">', '<meta name="robots" content="noindex, follow">')
    if "{{" in page:
        raise SystemExit("unfilled placeholder in " + sermon["slug"] + ": " + re.findall(r"\{\{[A-Z_]+\}\}", page)[0])
    return page


def main(argv):
    all_sermons = load_all()
    if "--all" in argv:
        targets = all_sermons
    else:
        wanted = set(a for a in argv if not a.startswith("-"))
        targets = [s for s in all_sermons if s["slug"] in wanted or s["slug"][7:] in wanted]
        if not targets:
            raise SystemExit("no such sermon: " + " ".join(wanted))
    for sermon in targets:
        out = os.path.join(ROOT, sermon["slug"] + ".html")
        # A hand-written page always wins. This script only ever creates a page that
        # does not exist yet; regenerating an existing page is a human decision.
        if os.path.exists(out):
            print("skipped (page already exists):", os.path.relpath(out, ROOT))
            continue
        open(out, "w", encoding="utf-8").write(build(sermon, all_sermons))
        print("wrote", os.path.relpath(out, ROOT), len(open(out, encoding="utf-8").read()), "bytes")


if __name__ == "__main__":
    main(sys.argv[1:])
