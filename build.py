"""Build the app: python3 build.py  ->  dist/ (index.html, manifest, icons, service worker)
and build/coverage.txt.

The page is one self-contained HTML file. src/template.html holds the markup, styles and
app code; the data files below are inlined where the template says /*DATA*/, in this order.

Before writing anything, the build checks the content (see check()) and the coverage of every
source heading in src/toc.js. Any problem stops the build with a list of what to fix.
"""
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))
PARTS = [
    "src/sources.js",   # approved sources (SOURCES)
    "src/units.js",     # the 12 syllabus units (UNITS)
    "src/content.js",   # chapters, lessons, quiz questions, examples (MODULES, EX)
    "src/glossary.js",  # one term per concept (GLOSSARY)
    "src/toc.js",       # source headings, for the coverage check (TOC)
    "src/figures.js",   # original diagrams (FIG)
    "src/refs.js",      # generated highlight boxes (REFS)
]

# Dump the data as JSON with node, so Python can check it.
DUMP = """
const fs=require('fs');let src='';
for(const p of %s) src+=fs.readFileSync(p,'utf8')+'\\n';
src+=';process.stdout.write(JSON.stringify({SOURCES,UNITS,MODULES,EX,GLOSSARY,TOC,REFS}))';
new Function('require','process',src)(require,process);
"""


def load_data():
    out = subprocess.run(["node", "-e", DUMP % json.dumps([os.path.join(ROOT, p) for p in PARTS])],
                         capture_output=True, text=True)
    if out.returncode:
        raise SystemExit("could not read the data files:\n" + out.stderr)
    return json.loads(out.stdout)


def pdf_page(source, printed):
    """Printed page -> PDF page, from the source's map of [first PDF page, its printed page] segments."""
    seg = [s for s in source["pdf"].get("map") or [[1, 1]] if s[1] <= printed]
    return seg[-1][0] + printed - seg[-1][1] if seg else printed


def printed_page(source, pdf):
    seg = [s for s in source["pdf"].get("map") or [[1, 1]] if s[0] <= pdf]
    return seg[-1][1] + pdf - seg[-1][0] if seg else pdf


def cites_of(D):
    """Every (where, citation) pair in the content."""
    for m in D["MODULES"]:
        for c in (m.get("concept") or {}).get("c", []):
            yield "%s concept" % m["id"], c
        for s in m["lesson"]:
            for i, p in enumerate(s["pts"]):
                if not p.get("c"):
                    yield "%s|%s point %d" % (m["id"], s["h"], i), None
                for c in p.get("c", []):
                    yield "%s|%s point %d" % (m["id"], s["h"], i), c
        for i, q in enumerate(m["quiz"]):
            if not q.get("c"):
                yield "%s-%d" % (m["id"], i), None
            for c in q.get("c", []):
                yield "%s-%d" % (m["id"], i), c
    for k, e in D["EX"].items():
        for c in e.get("c", []):
            yield "example " + k, c
    # citations the unit pages and the hours figure draw (keep in step with src/template.html)
    yield "units list", {"s": "SYL", "p": 3, "q": "שם הקורס שעות יחידות לימוד"}
    for u in D["UNITS"]:
        yield "unit %d" % u["n"], {"s": "SYL", "p": 3, "q": u["name"]}
        yield "unit %d topics" % u["n"], {"s": "SYL", "p": u["p"], "q": u.get("pq") or u["name"]}
    # citations drawn by the diagrams in src/figures.js (read from the code: FIG holds functions)
    for m in re.finditer(r'\{ s: "(\w+)", p: (\d+)(?:, (fig|tab|q): "([^"]*)")? \}', open(os.path.join(ROOT, "src", "figures.js"), encoding="utf8").read()):
        c = {"s": m.group(1), "p": int(m.group(2))}
        if m.group(3):
            c[m.group(3)] = m.group(4)
        yield "figure", c
    for g in D["GLOSSARY"]:
        if not g.get("c"):
            yield "glossary " + g.get("he", "?"), None
        for c in g.get("c", []):
            yield "glossary " + g.get("he", "?"), c


def check(D):
    errs = []
    S = D["SOURCES"]
    for where, c in cites_of(D):
        if c is None:
            errs.append("%s: no citation" % where)
        elif c.get("s") not in S:
            errs.append("%s: unknown source %r" % (where, c.get("s")))
        elif not isinstance(c.get("p"), int) or c["p"] < 1:
            errs.append("%s: bad page %r" % (where, c.get("p")))
        elif S[c["s"]]["pdf"].get("pages") and pdf_page(S[c["s"]], c["p"]) > S[c["s"]]["pdf"]["pages"]:
            errs.append("%s: page %d is past the end of %s" % (where, c["p"], c["s"]))
    ids = set()
    for m in D["MODULES"]:
        if m["id"] in ids:
            errs.append("duplicate module id " + m["id"])
        ids.add(m["id"])
        heads = [s["h"] for s in m["lesson"]]
        if len(set(heads)) != len(heads):
            errs.append("%s: duplicate section heading" % m["id"])
        for i, q in enumerate(m["quiz"]):
            if not (0 <= q["a"] < len(q["o"])):
                errs.append("%s-%d: answer index out of range" % (m["id"], i))
            if q.get("sec") not in heads:
                errs.append("%s-%d: sec %r is not a section heading" % (m["id"], i, q.get("sec")))
    for k, e in D["EX"].items():
        mid, h = k.split("|", 1)
        if not any(m["id"] == mid and any(s["h"] == h for s in m["lesson"]) for m in D["MODULES"]):
            errs.append("example %s: no such section" % k)
    terms = [g["he"] for g in D["GLOSSARY"]]
    if len(set(terms)) != len(terms):
        errs.append("glossary: a Hebrew term appears twice")
    return errs


def coverage(D):
    """Map every source heading to the sections that cover it. Returns (report lines, unmapped)."""
    covered = {}
    for m in D["MODULES"]:
        for s in m["lesson"]:
            for h in s.get("covers", []):
                covered.setdefault((m["src"], h), []).append("%s|%s" % (m["id"], s["h"]))
    lines, missing = [], []
    for src, heads in D["TOC"].items():
        scope = D["SOURCES"][src].get("scope", [])
        lines.append("== %s: %d headings; chapters in scope: %s" % (src, len(heads), scope or "none yet"))
        for t in heads:
            where = covered.get((src, t["h"]))
            if t.get("l") == 0:
                lines.append("")
            ins = t.get("ch") in scope
            state = "; ".join(where) if where else ("UNMAPPED" if ins else "(not in scope yet)")
            lines.append("%s%s p.%-4s %s%s -> %s" % ("!! " if ins and not where else "   ", "  " * t.get("l", 1),
                                                    t["p"], "[CC] " if t.get("cc") else "", t["h"], state))
            if ins and not where:
                missing.append("%s p.%s %s" % (src, t["p"], t["h"]))
    known = {(s, t["h"]) for s, hs in D["TOC"].items() for t in hs}
    for (src, h), where in covered.items():
        if src in D["TOC"] and (src, h) not in known:
            missing.append("%s: covers unknown heading %r (%s)" % (src, h, where[0]))
    if not D["TOC"]:
        lines.append("No source headings yet (src/toc.js is empty).")
    return lines, missing


def build():
    D = load_data()
    errs = check(D)
    lines, missing = coverage(D)
    os.makedirs(os.path.join(ROOT, "build"), exist_ok=True)
    with open(os.path.join(ROOT, "build", "coverage.txt"), "w", encoding="utf-8") as f:
        f.write("\n".join(lines) + "\n")
    if missing:
        errs.append("coverage: %d unmapped heading(s), see build/coverage.txt:\n  " % len(missing) + "\n  ".join(missing))
    if errs:
        raise SystemExit("build failed:\n- " + "\n- ".join(errs))

    template = open(os.path.join(ROOT, "src/template.html"), encoding="utf-8").read()
    if "/*DATA*/" not in template:
        raise SystemExit("src/template.html is missing the /*DATA*/ marker")
    data = "\n".join(open(os.path.join(ROOT, p), encoding="utf-8").read() for p in PARTS)
    out = os.path.join(ROOT, "dist")
    os.makedirs(out, exist_ok=True)
    html = template.replace("/*DATA*/", data)
    with open(os.path.join(out, "index.html"), "w", encoding="utf-8") as f:
        f.write(html)
    shutil.copy(os.path.join(ROOT, "src/manifest.webmanifest"), out)
    for name in os.listdir(os.path.join(ROOT, "assets")):
        if not name.endswith(".md"):
            shutil.copy(os.path.join(ROOT, "assets", name), out)
    sw = open(os.path.join(ROOT, "src/sw.js"), encoding="utf-8").read()
    version = hashlib.sha256((html + sw).encode("utf-8")).hexdigest()[:10]
    with open(os.path.join(out, "sw.js"), "w", encoding="utf-8") as f:
        f.write(sw.replace("__VERSION__", version))
    n_q = sum(len(m["quiz"]) for m in D["MODULES"])
    n_c = sum(1 for _ in cites_of(D))
    print("built dist/ (index.html %d KB, version %s): %d chapters, %d questions, %d citations, %d glossary terms"
          % (os.path.getsize(os.path.join(out, "index.html")) // 1024, version, len(D["MODULES"]), n_q, n_c, len(D["GLOSSARY"])))


if __name__ == "__main__":
    build()
