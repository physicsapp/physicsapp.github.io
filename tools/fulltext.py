"""Extract the full text of University Physics Volume 1 (CNXML source) for the app's book reader.

Usage: python3 -I fulltext.py <book_bundle_dir> <out_dir> [chapter ...]

Writes <out_dir>/chNN/text.json for every chapter (or only the ones named), plus the figures that
chapter uses, resized for phones, into the same folder. Also writes <out_dir>/contents.json, the
list of chapters and sections with the size of each chapter's folder. In it, "photos" names the
credited photos of a chapter, so phones that saved the book before they were added can get just those,
and "text" is a fingerprint of its text.json, so phones can tell when their saved copy is out of date.

Every section's full text is kept: headings, paragraphs, figures, tables, numbered equations,
worked examples, problem solving strategies, interactive links and Check Your Understanding.
The chapter review keeps key terms, key equations, the summary, and all end of chapter questions
and problems, with the published answers (odd numbers). All math is LaTeX inside \\( \\) or \\[ \\].
Photos keep their full credit lines in the captions. The few that may not be openly licensed
(photos.py) are left out; a note with a link to the online book takes their place.
"""
import hashlib
import html
import json
import os
import re
import sys
import xml.etree.ElementTree as ET

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mathml2tex import to_tex as _to_tex  # noqa: E402
from photos import is_credited, may_include  # noqa: E402


def to_tex(m):
    # a superscript right after a superscript (like 10^{-6}^{\circ} in the source) is an error in TeX
    return re.sub(r"(\^\{[^{}]*\}|\^\w)\^", r"\1{}^", _to_tex(m))

C = "{http://cnx.rice.edu/cnxml}"
M = "{http://www.w3.org/1998/Math/MathML}"
MD = "{http://cnx.rice.edu/mdml}"
COL = {"col": "http://cnx.rice.edu/collxml", "md": "http://cnx.rice.edu/mdml"}
ONLINE = "https://openstax.org/books/university-physics-volume-1/pages/"
KINDS = [("conceptual-questions", "Conceptual Questions"), ("problems", "Problems"),
         ("additional-problems", "Additional Problems"), ("challenge", "Challenge Problems")]
MAX_W = 760


def tag(el):
    return el.tag.replace(C, "").replace(M, "m:") if isinstance(el.tag, str) else ""


def esc(s):
    return html.escape(s or "", quote=False)


def attr(s):
    return html.escape(s or "", quote=True)


def slug(num, title):
    t = re.sub(r"['’]", "", title.lower())
    return num.replace(".", "-") + "-" + re.sub(r"[^a-z0-9]+", "-", t).strip("-")


def is_review(el):
    return tag(el) == "section" and (el.get("class") or "").startswith("review-")


def is_skipped(el):
    return tag(el) == "section" and (el.get("class") or "") in ("key-concepts", "key-equations")


# ---------- book structure ----------

def chapters(bundle):
    root = ET.parse(os.path.join(bundle, "collections", "university-physics-volume-1.collection.xml")).getroot()
    out = []

    def walk(el):
        for sc in el.findall("col:content/col:subcollection", COL):
            mods = [m.get("document") for m in sc.findall("col:content/col:module", COL)]
            if mods:
                out.append((sc.find("md:title", COL).text.strip(), mods))
            walk(sc)
    walk(root)
    return out


class Book:
    """Numbers for figures, tables, equations, examples, Check Your Understanding and end of chapter
    items, so links can say "Figure 3.4" and jump there."""

    def __init__(self, bundle):
        self.bundle = bundle
        self.roots = {}
        self.where = {}      # module id -> (chapter number, section number or "intro", title)
        self.labels = {}     # element id -> (label text, module id)
        self.chs = chapters(bundle)
        for c, (ctitle, mods) in enumerate(self.chs, 1):
            for i, mid in enumerate(mods):
                r = ET.parse(os.path.join(bundle, "modules", mid, "index.cnxml")).getroot()
                self.roots[mid] = r
                title = r.find(f"{C}title").text.strip()
                self.where[mid] = (c, "intro" if i == 0 else f"{c}.{i}", title)
            self.number(c, mods)

    def number(self, c, mods):
        count = {"Figure": 0, "Table": 0, "Equation": 0, "Example": 0, "Check Your Understanding": 0}

        def give(el, kind, mid):
            count[kind] += 1
            self.labels[el.get("id")] = (f"{kind} {c}.{count[kind]}" if kind != "Equation"
                                         else f"Equation {c}.{count[kind]}", mid)
            el.set("_n", f"{c}.{count[kind]}")

        def visit(el, mid, in_review):
            for ch in el:
                t = tag(ch)
                if not in_review and is_review(ch):
                    continue
                cls = ch.get("class") or ""
                if t == "figure" and "unnumbered" not in cls:
                    give(ch, "Figure", mid)
                elif t == "table" and "unnumbered" not in cls:
                    give(ch, "Table", mid)
                elif t == "equation" and "unnumbered" not in cls and not in_review:
                    give(ch, "Equation", mid)
                elif t == "example":
                    give(ch, "Example", mid)
                elif t == "note" and "check-understanding" in cls:
                    give(ch, "Check Your Understanding", mid)
                visit(ch, mid, in_review)

        for mid in mods:
            visit(self.roots[mid].find(f"{C}content"), mid, False)
        # end of chapter material comes after all the sections, in this order
        n = 0
        for kind, _ in KINDS:
            for mid in mods:
                for sec in self.roots[mid].find(f"{C}content").findall(f"{C}section"):
                    if sec.get("class") == "review-" + kind:
                        visit(sec, mid, True)
                        for ex in sec.iter(f"{C}exercise"):
                            n += 1
                            ex.set("_n", str(n))
                            self.labels[ex.get("id")] = (f"Problem {c}.{n}" if kind != "conceptual-questions"
                                                         else f"Question {c}.{n}", mid)

    def online(self, mid):
        c, num, title = self.where[mid]
        return ONLINE + (f"{c}-introduction" if num == "intro" else slug(num, title))

    def route(self, mid):
        c, num, _ = self.where[mid]
        return f"#read/{c}" if num == "intro" else f"#read/{num}"


# ---------- rendering ----------

class Render:
    def __init__(self, book, mid, outdir):
        self.book, self.mid, self.outdir = book, mid, outdir
        self.root = book.roots[mid]
        self.ids = {el.get("id"): el for el in self.root.iter() if el.get("id")}
        self.figs = []
        self.photos = []

    # the page of the online book that has this figure
    def online(self, tid):
        m = re.match(r"#read/(\d+)/([a-z-]+)", self.href(tid, None) or "")
        return f"{ONLINE}{m[1]}-{m[2]}" if m else self.book.online(self.mid)

    # where an item lives: same page, another section, or the chapter review
    def href(self, tid, doc):
        lab = self.book.labels.get(tid)
        mid = doc or (lab[1] if lab else self.mid)
        if mid not in self.book.where:
            return None
        base = self.book.route(mid)
        if tid:
            for sec in self.book.roots[mid].find(f"{C}content").findall(f"{C}section"):
                if is_review(sec) and (sec.get("id") == tid or sec.find(f".//*[@id='{tid}']") is not None):
                    # end of chapter items live on their own page, like #read/3/problems
                    base = f"#read/{self.book.where[mid][0]}/" + sec.get("class").replace("review-", "")
        return base + (f":{tid}" if tid else "")

    def link(self, el):
        url = el.get("url")
        txt = "".join(el.itertext()).strip()
        if url:
            return f"<a href=\"{attr(url)}\" target=\"_blank\" rel=\"noopener\">{self.inline(el) or esc(url)}</a>"
        tid, doc = el.get("target-id"), el.get("document")
        if txt:
            label = self.inline(el)
        elif tid and tid in self.book.labels:
            label = esc(self.book.labels[tid][0])
        elif doc and doc in self.book.where:
            c, num, title = self.book.where[doc]
            label = f"Chapter {c}" if num == "intro" else f"Section {num}"
        elif tid and tid in self.ids:
            label = {"figure": "the figure", "equation": "the equation", "table": "the table",
                     "example": "the example"}.get(tag(self.ids[tid]), "the text")
        else:
            label = "the text"
        h = self.href(tid, doc) if (tid or doc) else None
        return f"<a href=\"{h}\">{label}</a>" if h else label

    def inline(self, el, skip_title=True):
        out = [esc(el.text)]
        for ch in el:
            t = tag(ch)
            if t in ("title", "label") and skip_title:
                pass
            elif t == "m:math":
                out.append(r"\(" + to_tex(ch) + r"\)")
            elif t == "emphasis":
                h = {"italics": "i", "bold": "b", "underline": "u"}.get(ch.get("effect", "bold"), "b")
                out.append(f"<{h}>{self.inline(ch)}</{h}>")
            elif t in ("sup", "sub"):
                out.append(f"<{t}>{self.inline(ch)}</{t}>")
            elif t == "term":
                out.append(f"<b>{self.inline(ch)}</b>" if ch.get("class") != "no-emphasis" else self.inline(ch))
            elif t == "newline":
                out.append("<br>")
            elif t == "link":
                out.append(self.link(ch))
            elif t == "list":
                out.append(self.list(ch))
            elif t == "equation":
                out.append(self.equation(ch))
            elif t == "figure":
                out.append(self.figure(ch))
            elif t == "para":
                out.append("<p>" + self.inline(ch) + "</p>")
            elif t == "quote":
                out.append("“" + self.inline(ch) + "”")
            elif t == "footnote":
                pass
            elif t == "media":
                out.append(self.media(ch))
            elif t == "foreign":
                out.append(f"<i>{self.inline(ch)}</i>")
            else:
                out.append(self.inline(ch))
            out.append(esc(ch.tail))
        return re.sub(r"\s+", " ", "".join(out)).strip()

    def anchor(self, el):
        return f" id=\"{attr(el.get('id'))}\"" if el.get("id") else ""

    def equation(self, el):
        m = el.find(f"{M}math")
        if m is None:
            return ""
        n = el.get("_n")
        num = f"<span class='eqn'>({n})</span>" if n else ""
        return f"<div class='eq{' numbered' if n else ''}'{self.anchor(el)}>\\[" + to_tex(m) + r"\]" + num + "</div>"

    def list(self, el):
        ordered = el.get("list-type") == "enumerated"
        style = el.get("number-style", "")
        tg = "ol" if ordered else "ul"
        typ = " type='a'" if "alpha" in style else (" type='i'" if "roman" in style else "")
        items = "".join("<li>" + self.inline(i) + "</li>" for i in el.findall(f"{C}item"))
        title = el.find(f"{C}title")
        head = f"<p><b>{self.inline(title, False)}</b></p>" if title is not None else ""
        return f"{head}<{tg}{typ}>{items}</{tg}>"

    def image(self, img, alt):
        src = os.path.basename(img.get("src", ""))
        self.figs.append(src)
        c = self.book.where[self.mid][0]
        return f"<img src='read/ch{c:02d}/{attr(src)}' alt=\"{attr(alt)}\" loading='lazy'>"

    def figure(self, el):
        img = el.find(f".//{C}image")
        media = el.find(f".//{C}media")
        cap_el = el.find(f"{C}caption")
        cap = self.inline(cap_el) if cap_el is not None else ""
        cap_plain = "".join(cap_el.itertext()) if cap_el is not None else ""
        n = el.get("_n")
        lab = f"<b>Figure {n}</b> " if n else ""
        figcap = f"<figcaption>{lab}{cap}</figcaption>" if (cap or lab) else ""
        if img is None:
            return ""
        name = os.path.basename(img.get("src", ""))
        if not may_include(cap_plain, name):
            alt = media.get("alt", "") if media is not None else ""
            return (f"<figure class='nophoto'{self.anchor(el)}><div class='nophoto-box'>"
                    f"<p>{esc(alt) or 'Photo'}</p>"
                    f"<p class='small'>This picture isn't included in the app because it may not be openly licensed. "
                    f"<a href=\"{self.online(el.get('id'))}\" target=\"_blank\" rel=\"noopener\">See it in the online book</a>.</p>"
                    f"</div>{figcap}</figure>")
        cls = ""
        if is_credited(cap_plain):
            self.photos.append(name)
            cls = " class='photo'"
        alt = media.get("alt", "") if media is not None else ""
        return f"<figure{cls}{self.anchor(el)}>{self.image(img, alt)}{figcap}</figure>"

    def media(self, el):
        fr = el.find(f".//{C}iframe")
        if fr is not None:
            u = fr.get("src", "")
            return (f"<p><a class='ext' href=\"{attr(u)}\" target=\"_blank\" rel=\"noopener\">"
                    f"Open the interactive simulation</a> <span class='muted small'>(needs internet)</span></p>")
        img = el.find(f".//{C}image")
        if img is None:
            return ""
        return f"<figure>{self.image(img, el.get('alt', ''))}</figure>"

    def table(self, el):
        n = el.get("_n")
        title = el.find(f"{C}title")
        cap = (f"<b>Table {n}</b> " if n else "") + (self.inline(title, False) if title is not None else "")
        rows = []
        for part in ("thead", "tbody"):
            for p in el.iter(f"{C}{part}"):
                for row in p.findall(f"{C}row"):
                    cell = "th" if part == "thead" else "td"
                    rows.append("<tr>" + "".join(f"<{cell}>{self.inline(e)}</{cell}>"
                                                for e in row.findall(f"{C}entry")) + "</tr>")
        return (f"<div class='tablewrap'{self.anchor(el)}>" + (f"<div class='tcap'>{cap}</div>" if cap.strip() else "")
                + "<table>" + "".join(rows) + "</table></div>")

    def exercise(self, ex, label, num=None):
        prob = ex.find(f"{C}problem")
        sol = ex.find(f"{C}solution")
        q = "".join(self.block(c) for c in prob) if prob is not None else ""
        a = "".join(self.block(c) for c in sol) if sol is not None else ""
        n = f"<span class='qn'>{num}.</span> " if num else ""
        head = f"<div class='lbl'>{label}</div>" if label else ""
        ans = f"<details class='reveal'><summary>Show answer</summary><div class='ans'>{a}</div></details>" if a else ""
        return f"<div class='bq'{self.anchor(ex)}>{head}<div class='q'>{n}{q}</div>{ans}</div>"

    def example(self, ex):
        parts, title, cur = [], "", None
        for ch in ex:
            t = tag(ch)
            ttl = ch.find(f"{C}title") if t == "para" else None
            if t == "para" and ttl is not None:
                label = re.sub(r"\s+", " ", "".join(ttl.itertext())).strip()
                if not parts and not title:
                    title, cur = label, {"label": "", "html": ""}
                else:
                    cur = {"label": label, "html": ""}
                parts.append(cur)
                cur["html"] += "<p>" + self.inline(ch) + "</p>"
            elif t == "title":
                title = self.inline(ch, False)
            else:
                if cur is None:
                    cur = {"label": "", "html": ""}
                    parts.append(cur)
                cur["html"] += self.block(ch)
        body = "".join((f"<div class='lbl'>{esc(p['label'])}</div>" if p["label"] else "") + p["html"].replace("<p></p>", "")
                       for p in parts)
        return (f"<div class='bex'{self.anchor(ex)}><div class='bexh'>Example {ex.get('_n', '')}</div>"
                f"<h3>{esc(title)}</h3>{body}</div>")

    def note(self, el):
        cls = el.get("class") or ""
        title = el.find(f"{C}title")
        ttl = self.inline(title, False) if title is not None else ""
        body = "".join(self.block(c) for c in el if tag(c) not in ("title", "label"))
        if "check-understanding" in cls:
            exs = el.findall(f".//{C}exercise")
            inner = "".join(self.exercise(e, "") for e in exs) if exs else body
            return (f"<div class='bnote cyu'{self.anchor(el)}><div class='bnoteh'>Check Your Understanding {el.get('_n', '')}</div>"
                    f"{inner}</div>")
        if "problem-solving" in cls:
            return (f"<div class='bnote ps'{self.anchor(el)}><div class='bnoteh'>Problem Solving Strategy</div>"
                    + (f"<h3>{ttl}</h3>" if ttl else "") + body + "</div>")
        if "media-2" in cls:
            return f"<div class='bnote inter'{self.anchor(el)}><div class='bnoteh'>Interactive</div>{body}</div>"
        if "equation-callout" in cls:
            return f"<div class='callout'{self.anchor(el)}>{body}</div>"
        return f"<div class='bnote'{self.anchor(el)}>" + (f"<div class='bnoteh'>{ttl}</div>" if ttl else "") + body + "</div>"

    def block(self, el, depth=2):
        t = tag(el)
        if t == "para":
            title = el.find(f"{C}title")
            head = f"<b>{self.inline(title, False)}</b> " if title is not None else ""
            p = self.inline(el)
            # a para that is only a block (an equation or a figure) shouldn't be wrapped in <p>
            if re.fullmatch(r"(<(div|figure)[^>]*>.*</(div|figure)>\s*)+", p) and not head:
                return p
            return f"<p{self.anchor(el)}>{head}{p}</p>"
        if t == "equation":
            return self.equation(el)
        if t == "list":
            return self.list(el)
        if t == "figure":
            return self.figure(el)
        if t == "media":
            return self.media(el)
        if t == "table":
            return self.table(el)
        if t == "example":
            return self.example(el)
        if t == "note":
            return self.note(el)
        if t == "exercise":
            return self.exercise(el, "")
        if t == "section":
            if is_review(el) or is_skipped(el):
                return ""
            title = el.find(f"{C}title")
            h = f"h{min(depth, 4)}"
            head = f"<{h}{self.anchor(el)}>{self.inline(title, False)}</{h}>" if title is not None else ""
            return head + "".join(self.block(c, depth + 1) for c in el if tag(c) != "title")
        if t in ("title", "label", "glossary"):
            return ""
        if t == "quote":
            return f"<blockquote>{self.inline(el)}</blockquote>"
        if t == "code" or t == "preformat":
            return f"<pre>{esc(''.join(el.itertext()))}</pre>"
        return self.inline(el)

    def content(self):
        return "".join(self.block(c) for c in self.root.find(f"{C}content"))

    def objectives(self):
        md = self.root.find(f"{C}metadata")
        ab = md.find(f"{MD}abstract") if md is not None else None
        lst = ab.find(f"{C}list") if ab is not None else None
        return [self.inline(i) for i in lst.findall(f"{C}item")] if lst is not None else []

    def glossary(self):
        g = self.root.find(f"{C}glossary")
        out = []
        if g is not None:
            for d in g.findall(f"{C}definition"):
                out.append({"t": self.inline(d.find(f"{C}term")), "d": self.inline(d.find(f"{C}meaning"))})
        return out

    def key_concepts(self):
        out = []
        for sec in self.root.find(f"{C}content").findall(f"{C}section"):
            if sec.get("class") == "key-concepts":
                for lst in sec.iter(f"{C}list"):
                    out += [self.inline(i) for i in lst.findall(f"{C}item")]
        return out

    def key_equations(self):
        out = []
        for sec in self.root.find(f"{C}content").findall(f"{C}section"):
            if sec.get("class") == "key-equations":
                for row in sec.iter(f"{C}row"):
                    ents = row.findall(f"{C}entry")
                    if len(ents) == 2:
                        m = ents[1].find(f".//{M}math")
                        name = re.sub(r"\s+", " ", " ".join(ents[0].itertext())).strip()
                        out.append({"name": name, "tex": to_tex(m) if m is not None else self.inline(ents[1])})
        return out

    def review(self, kind):
        out = []
        for sec in self.root.find(f"{C}content").findall(f"{C}section"):
            if sec.get("class") == "review-" + kind:
                for ex in sec.iter(f"{C}exercise"):
                    out.append(self.exercise(ex, "", ex.get("_n")))
        return out


# ---------- images ----------

def save_image(bundle, name, out):
    from PIL import Image
    src = os.path.join(bundle, "media", name)
    if not os.path.exists(src):
        return False
    im = Image.open(src)
    if im.mode not in ("RGB", "L"):
        bg = Image.new("RGB", im.size, "white")
        bg.paste(im, mask=im.convert("RGBA").split()[-1])
        im = bg
    if im.width > MAX_W:
        im = im.resize((MAX_W, round(im.height * MAX_W / im.width)), Image.LANCZOS)
    im.save(out, "JPEG", quality=72, progressive=True)
    return True


def main():
    bundle, outdir = sys.argv[1], sys.argv[2]
    only = {int(x) for x in sys.argv[3:]}
    book = Book(bundle)
    contents = []
    for c, (ctitle, mods) in enumerate(book.chs, 1):
        secs = []
        rs = {mid: Render(book, mid, outdir) for mid in mods}
        intro = rs[mods[0]]
        data = {"num": c, "title": ctitle, "online": book.online(mods[0]),
                "intro": {"title": "Introduction", "html": intro.content()}, "sections": []}
        terms, eqs, summary = [], [], []
        groups = {k: [] for k, _ in KINDS}
        for mid in mods:
            r = rs[mid]
            terms += r.glossary()
            eqs += r.key_equations()
            if mid == mods[0]:
                continue
            _, num, title = book.where[mid]
            data["sections"].append({"num": num, "title": title, "online": book.online(mid),
                                     "objectives": r.objectives(), "html": r.content()})
            kc = r.key_concepts()
            if kc:
                summary.append({"num": num, "title": title, "items": kc})
            for k, _ in KINDS:
                items = r.review(k)
                if items:
                    groups[k].append({"num": num, "title": title, "items": items})
            secs.append([num, title])
        terms.sort(key=lambda x: re.sub(r"<[^>]+>", "", x["t"]).lower())
        data["review"] = {"terms": terms, "equations": eqs, "summary": summary,
                          "groups": [{"kind": k, "title": t, "sections": groups[k]} for k, t in KINDS if groups[k]]}
        figs = sorted({f for r in rs.values() for f in r.figs})
        photos = sorted({f for r in rs.values() for f in r.photos})
        d = os.path.join(outdir, f"ch{c:02d}")
        if not only or c in only:
            os.makedirs(d, exist_ok=True)
            for f in figs:
                if not os.path.exists(os.path.join(d, f)):
                    save_image(bundle, f, os.path.join(d, f))
            data["figures"] = figs
            with open(os.path.join(d, "text.json"), "w", encoding="utf-8") as fh:
                json.dump(data, fh, ensure_ascii=False, separators=(",", ":"))
        size = sum(os.path.getsize(os.path.join(d, f)) for f in os.listdir(d)) if os.path.isdir(d) else 0
        with open(os.path.join(d, "text.json"), "rb") as fh:
            fingerprint = hashlib.sha256(fh.read()).hexdigest()[:12]
        nq = sum(len(s["items"]) for g in data["review"]["groups"] for s in g["sections"])
        contents.append({"num": c, "title": ctitle, "sections": secs, "files": ["text.json"] + figs,
                         "photos": photos, "text": fingerprint, "bytes": size})
        print(f"ch{c:02d} sections {len(secs)} figures {len(figs)} questions {nq} size {size/1e6:.1f} MB")
    with open(os.path.join(outdir, "contents.json"), "w", encoding="utf-8") as fh:
        json.dump({"book": "University Physics Volume 1",
                   "bookUrl": "https://openstax.org/details/books/university-physics-volume-1",
                   "chapters": contents}, fh, ensure_ascii=False, separators=(",", ":"))


if __name__ == "__main__":
    main()
