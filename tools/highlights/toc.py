"""Extract a source book's headings into src/toc.js, for the coverage check.
Usage: python3 tools/highlights/toc.py <SOURCE ID> <path/to/source.pdf> [--from N] [--to N]
Uses the PDF's bookmarks (outline) when it has them. Otherwise it lists the lines set in a
larger font than the body text, which needs a manual review before committing.
Headings only: never body text. Re-running replaces that source's entry in src/toc.js."""
import json
import os
import re
import statistics
import sys

import pdfplumber

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, ROOT)
import build  # noqa: E402

args = sys.argv[1:]
if len(args) < 2:
    raise SystemExit(__doc__)
SRC, PDF = args[0], args[1]
lo = int(args[args.index("--from") + 1]) if "--from" in args else 1
hi = int(args[args.index("--to") + 1]) if "--to" in args else 10 ** 6
pdf = pdfplumber.open(PDF)
heads = []
try:
    from pypdf import PdfReader  # optional, for bookmarks
    rd = PdfReader(PDF)

    def walk(items, level):
        for it in items:
            if isinstance(it, list):
                walk(it, level + 1)
            else:
                p = rd.get_destination_page_number(it) + 1
                if lo <= p <= hi:
                    heads.append(dict(h=it.title.strip(), p=p, l=level))
    walk(rd.outline, 1)
except Exception as e:  # no pypdf or no outline
    print("bookmarks not used:", e)
if not heads:
    sizes = [c["size"] for pg in pdf.pages[lo - 1:min(hi, len(pdf.pages))] for c in pg.chars[::20]]
    body = statistics.median(sizes)
    for pi in range(lo - 1, min(hi, len(pdf.pages))):
        for ln in pdf.pages[pi].extract_text_lines(return_chars=True):
            size = statistics.median(c["size"] for c in ln["chars"])
            t = ln["text"].strip()
            if size >= body * 1.25 and len(t) > 2 and not re.fullmatch(r"[\d\s]+", t):
                heads.append(dict(h=t, p=pi + 1, l=1 if size >= body * 1.6 else 2))
    print("no bookmarks: %d candidate headings by font size; review src/toc.js before committing" % len(heads))
toc = build.load_data()["TOC"]
toc[SRC] = heads
with open(os.path.join(ROOT, "src", "toc.js"), "w", encoding="utf-8") as f:
    f.write("/* TOC: the headings of each source book, extracted from the PDF by tools/highlights/toc.py.\n"
            "   { [source id]: [ { h: heading, p: PDF page, l: level } ] }. Headings only, never body text.\n"
            "   build.py checks that every heading is covered by some lesson section (`covers`), and writes\n"
            "   build/coverage.txt. An unmapped heading fails the build. */\nconst TOC = {\n")
    f.write(",\n".join("  %s: [\n%s\n  ]" % (k, ",\n".join("    " + json.dumps(h, ensure_ascii=False) for h in v)) for k, v in toc.items()))
    f.write("\n};\n")
print("%s: %d headings -> src/toc.js" % (SRC, len(heads)))
