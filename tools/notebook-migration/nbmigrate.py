"""Move a legacy applet notebook (site-banner / page-hero / applet-section markup with
inline CSS) onto the shared Q-Ontic notebook template. Text, equations, applets and
videos are kept as they are; only the page frame and the wrapping markup change."""
import bs4, json, re, sys
from pathlib import Path
from bs4 import NavigableString

def slug(t): return re.sub(r"[^a-z0-9]+", "-", t.lower()).strip("-") or "section"

def migrate(folder):
    folder = Path(folder); src = (folder/"index.html").read_text(encoding="utf-8")
    meta = json.loads((folder/"app.json").read_text(encoding="utf-8"))
    title = meta["title"]
    old = bs4.BeautifulSoup(src, "html.parser")
    desc = old.find("meta", attrs={"name": "description"})
    desc = desc["content"] if desc else meta.get("description", "")
    main = old.find("main")
    new = bs4.BeautifulSoup("", "html.parser")
    T = lambda name, cls=None, **kw: new.new_tag(name, attrs=({"class": cls} if cls else {}) | kw)

    shell = T("main", "shell qn-narrow")
    header = T("header"); d = T("div"); eb = T("p", "eyebrow"); eb.string = "Q-Ontic notebook"; h1 = T("h1"); h1.string = title
    d.append(eb); d.append(h1); header.append(d); shell.append(header)
    intro = T("div", "qn-intro"); shell.append(intro)

    used = set(); last_section = None; first_lead = True
    def new_section(sid, label, full=False):
        nonlocal last_section
        base = sid; i = 2
        while sid in used: sid = f"{base}-{i}"; i += 1
        used.add(sid)
        s = T("section", "section qn-full" if full else "section", id=sid)
        s["data-nav-label"] = label
        shell.append(s); last_section = s; return s

    def fill(section, nodes):
        prose = None
        def flush():
            nonlocal prose
            prose = None
        def to_prose(node):
            nonlocal prose
            if prose is None: prose = T("div", "prose"); section.append(prose)
            prose.append(node)
        for node in nodes:
            if isinstance(node, NavigableString):
                if node.strip(): to_prose(node)
                continue
            cls = node.get("class", [])
            if node.name == "h2" and section.find("div", class_="section-head"):
                node.name = "h3"
                if node.get("id"): del node["id"]
                flush(); to_prose(node)
            elif node.name == "h2":
                head = T("div", "section-head"); h = T("h2"); 
                for c in list(node.contents): h.append(c)
                head.append(h); section.insert(0, head); flush()
            elif "applet-shell" in cls or node.name == "figure" or "caption" in cls:
                section.append(node); flush()
            elif "applet-list" in cls or "applet-demo" in cls:
                fill(section, list(node.contents)); flush()
            elif "applet-actions" in cls or "full-applet-links" in cls:
                node["class"] = ["applet-actions"]; section.append(node); flush()
            elif node.name == "a" and "primary-button" in cls:
                box = T("div", "applet-actions"); box.append(node); section.append(box); flush()
            else:
                to_prose(node)

    for child in list(main.find_all(recursive=False)):
        cls = child.get("class", [])
        if child.name == "nav": continue
        if "page-hero" in cls:
            for p in child.find_all("p", recursive=False):
                if "kicker" in p.get("class", []): continue
                p["class"] = ["lead"] if first_lead else []
                if not p["class"]: del p["class"]
                first_lead = False; intro.append(p)
            continue
        if "intro-grid" in cls:
            for part in child.find_all(recursive=False):
                pc = part.get("class", [])
                if "header-image" in pc or "note-box" in pc or part.name == "aside": continue
                for c in list(part.contents):   # e.g. an introductory card: keep its text
                    if isinstance(c, NavigableString) and not c.strip(): continue
                    intro.append(c)
            continue
        if child.name != "section":
            if last_section is not None: fill(last_section, [child])
            else: intro.append(child)
            continue
        h2 = child.find("h2")
        label = h2.get_text(" ", strip=True) if h2 else (child.get("id") or "Section")
        sid = child.get("id") or (h2.get("id") if h2 and h2.get("id") else None) or slug(label)
        # anchors that pointed at the old section id keep working
        if h2 and h2.get("id"): del h2["id"]
        has_demo = bool(child.select(".applet-shell, video, .primary-button"))
        s = new_section(sid, label, full=not has_demo)
        fill(s, list(child.contents))

    # head
    head_scripts = []
    for sc in old.head.find_all("script"):
        srcattr = sc.get("src", "")
        if "back-link.js" in srcattr: continue
        head_scripts.append(str(sc))
    extra_css = '<link rel="stylesheet" href="notebook.css?v=1">' if (folder/"notebook.css").exists() else ""
    inline = [sc for sc in old.body.find_all("script") if not sc.get("src")]
    keep_inline = "".join(f"<script>{sc.string}</script>\n" for sc in inline if sc.string and "comparison-video" in sc.string)
    body = shell.decode(formatter="minimal")
    page = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{bs4.dammit.EntitySubstitution.substitute_xml(title)} — Q-Ontic Lab</title>
<meta name="description" content="{bs4.dammit.EntitySubstitution.substitute_xml(desc).replace('"', "&quot;")}">
{chr(10).join(head_scripts)}
<link rel="stylesheet" href="../../shared/qontic-shell.css?v=3.7"><link rel="stylesheet" href="../../shared/qontic-notebook.css?v=1.4">{extra_css}<link rel="icon" type="image/svg+xml" href="../../shared/favicon.svg">
</head>
<body class="qontic-notebook">
{body}
<script type="module">
import {{ mountQonticNotebook }} from '../../shared/qontic-notebook.js?v=1.3';
mountQonticNotebook({{
  title: {json.dumps(title, ensure_ascii=False)},
  eyebrow: 'Q-Ontic notebook',
  version: {json.dumps(title + ' notebook 2.0', ensure_ascii=False)},
  purpose: {json.dumps(meta.get("description", desc), ensure_ascii=False)},
  depth: 'brief',
  compactHeader: true,
  homeHref: '../../index.html',
}});
</script>
{keep_inline}</body>
</html>
'''
    (folder/"index.html").write_text(page, encoding="utf-8")
    secs = [(s["id"], s["data-nav-label"], "full" if "qn-full" in s["class"] else "") for s in shell.select("section.section")]
    return secs

if __name__ == "__main__":
    for f in sys.argv[1:]:
        print(f); [print("   ", s) for s in migrate(f)]
