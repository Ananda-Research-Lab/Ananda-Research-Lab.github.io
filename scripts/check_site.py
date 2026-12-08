"""Check generated portfolio HTML with Python's standard library.
Run after a real Jekyll build: python scripts/check_site.py _site
Fallback preview: python scripts/check_site.py .local-preview/site
"""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
import sys, re, json, hashlib

root = Path(sys.argv[1] if len(sys.argv) > 1 else "_site").resolve()
errors = []
class Page(HTMLParser):
    def __init__(self):
        super().__init__(); self.ids=[]; self.links=[]; self.assets=[]; self.h1=0; self.main=0
        self.description=False; self.canonical=None; self.lang=None; self.title=""
        self.in_title=False; self.headings=[]; self.dialog_stack=[]
    def handle_starttag(self, tag, attrs):
        a=dict(attrs)
        if "id" in a: self.ids.append(a["id"])
        if tag=="a": self.links.append(a.get("href",""))
        if tag=="script" and "src" in a: self.assets.append(a["src"])
        if tag=="link" and a.get("rel")=="stylesheet": self.assets.append(a.get("href",""))
        if tag=="dialog": self.dialog_stack.append("gallery-dialog" in (a.get("class") or "").split())
        if tag=="img":
            # Gallery JS sets the viewer image source when a thumbnail is opened.
            # Only the intentionally source-less decorative viewer placeholder is exempt.
            placeholder = (any(self.dialog_stack) and "src" not in a and a.get("alt") == "")
            if not placeholder: self.assets.append(a.get("src") or "")
        if tag=="button" and "gallery-image" in (a.get("class") or "").split():
            self.assets.append(a.get("data-full") or "")
        if tag=="h1": self.h1+=1
        if tag=="main": self.main+=1
        if re.fullmatch(r"h[1-6]",tag): self.headings.append(int(tag[1]))
        if tag=="html": self.lang=a.get("lang")
        if tag=="title": self.in_title=True
        if tag=="meta" and a.get("name")=="description": self.description=bool(a.get("content"))
        if tag=="link" and a.get("rel")=="canonical": self.canonical=a.get("href")
    def handle_endtag(self, tag):
        if tag=="title": self.in_title=False
        if tag=="dialog" and self.dialog_stack: self.dialog_stack.pop()
    def handle_data(self, data):
        if self.in_title: self.title+=data

files=sorted(root.rglob("*.html"))
if len(files)!=19: errors.append(f"Expected 19 HTML pages, found {len(files)}")
pages={}
for f in files:
    text=f.read_text(encoding="utf-8-sig"); p=Page(); p.feed(text); pages[f]=p
    route="/"+f.relative_to(root).as_posix()
    if route.endswith("index.html"): route=route[:-10]
    if p.h1!=1 or p.main!=1: errors.append(f"{route}: requires one h1 and main")
    if not p.description or not p.title or p.lang!="en": errors.append(f"{route}: incomplete metadata")
    if p.canonical!="https://ananda-research-lab.github.io"+route: errors.append(f"{route}: incorrect canonical")
    if len(set(p.ids))!=len(p.ids): errors.append(f"{route}: duplicate IDs")
    if any(b>a+1 for a,b in zip(p.headings,p.headings[1:])): errors.append(f"{route}: heading level skipped")
    if re.search(r"{[%{]|Ananda-Portfolio-Private-Sources|CLAIM_EVIDENCE_LEDGER|C:\\Users|tel:",text): errors.append(f"{route}: template/private/unapproved contact content")
    if any(urlsplit(x).scheme for x in p.assets): errors.append(f"{route}: external asset")
for f,p in pages.items():
    for kind, link in [("link", x) for x in p.links] + [("asset", x) for x in p.assets]:
        if not link or not link.strip():
            errors.append(f"{f.relative_to(root)}: empty {kind}"); continue
        u=urlsplit(link)
        if u.scheme or u.netloc: continue
        if u.path.startswith("/"): target=root/unquote(u.path.lstrip("/"))
        elif u.path: target=f.parent/unquote(u.path)
        else: target=f
        if target.is_dir(): target/= "index.html"
        target=target.resolve()
        if not target.is_relative_to(root) or not target.exists(): errors.append(f"{f.relative_to(root)}: broken {link}")
        elif u.fragment and target in pages and unquote(u.fragment) not in pages[target].ids: errors.append(f"{f.relative_to(root)}: missing fragment {link}")
for forbidden in ["docs","scripts","Gemfile","README.md",".local-preview"]:
    if (root/forbidden).exists(): errors.append("Excluded content present: "+forbidden)
msc=(root/"projects/binaural-sound-localisation/index.html").read_text(encoding="utf-8")
for value in ["69.7%","89.3%","86.12%","Chapter 6","Chapter 10","like-for-like"]:
    if value not in msc: errors.append("Missing MSc qualification/result: "+value)
if len({p.title for p in pages.values()})!=len(pages): errors.append("Duplicate page titles")
def luminance(color):
    rgb=[int(color[i:i+2],16)/255 for i in (1,3,5)]
    rgb=[v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4 for v in rgb]
    return sum(v*w for v,w in zip(rgb,[.2126,.7152,.0722]))
ratios={}
for fg,bg in [("#172B3A","#FAFAF7"),("#176B68","#FAFAF7"),("#4c605f","#eef2ef"),("#FFFFFF","#176B68"),("#d8e8e1","#172B3A")]:
    ls=sorted([luminance(fg),luminance(bg)])
    ratio=(ls[1]+.05)/(ls[0]+.05);ratios[fg+" on "+bg]=round(ratio,2)
    if ratio<4.5: errors.append("Text contrast below 4.5:1: "+fg+" on "+bg)
manifest=Path(".local-preview/draft-hashes.json")
if manifest.exists() and Path("docs/drafts").is_dir():
    for name,digest in json.loads(manifest.read_text(encoding="utf-8")).items():
        if hashlib.sha256((Path("docs/drafts")/name).read_bytes()).hexdigest()!=digest: errors.append("Approved draft changed: "+name)
print(json.dumps({"output":str(root),"html_pages":len(files),"local_references":sum(len(x.links)+len(x.assets) for x in pages.values()),"text_contrast":ratios,"errors":errors},indent=2))
sys.exit(bool(errors))
