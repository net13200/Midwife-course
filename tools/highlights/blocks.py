"""Split a source PDF into lines and paragraphs with page coordinates.
Usage: python3 tools/highlights/blocks.py <SOURCE ID> <path/to/source.pdf>
   e.g. python3 tools/highlights/blocks.py SYL materials/syllabus.pdf
Writes build/blocks-<ID>.json (git-ignored). Needs: pip install pdfplumber

Boxes are fractions of the page's CropBox (what pdf.js shows): [x0, y0, x1, y1]."""
import json
import os
import sys

import pdfplumber

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import logical  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
if len(sys.argv) != 3:
    raise SystemExit(__doc__)
SRC, PDF = sys.argv[1], sys.argv[2]
pdf = pdfplumber.open(PDF)
pages = []
for pi, pg in enumerate(pdf.pages):
    cx0, ctop, cx1, cbot = pg.cropbox  # pdfplumber: top-left origin, same as MediaBox top
    W, H = cx1 - cx0, cbot - ctop
    lines = []
    for ln in pg.extract_text_lines(layout=False, strip=True, return_chars=False, x_tolerance=1.2):
        t = logical(ln["text"]).strip()
        if not t:
            continue
        lines.append(dict(t=t, r=[round((ln["x0"] - cx0) / W, 4), round((ln["top"] - ctop) / H, 4),
                                  round((ln["x1"] - cx0) / W, 4), round((ln["bottom"] - ctop) / H, 4)]))
    lines.sort(key=lambda l: (l["r"][1], -l["r"][2]))
    # paragraphs: consecutive lines with a small vertical gap and overlapping columns
    paras = []
    for i, l in enumerate(lines):
        p = paras[-1] if paras else None
        if p and l["r"][1] - p["r"][3] < 0.012 and l["r"][0] < p["r"][2] and l["r"][2] > p["r"][0]:
            p["r"] = [min(p["r"][0], l["r"][0]), p["r"][1], max(p["r"][2], l["r"][2]), max(p["r"][3], l["r"][3])]
            p["l"].append(i)
        else:
            paras.append(dict(r=list(l["r"]), l=[i]))
        l["para"] = len(paras) - 1
    pages.append(dict(p=pi + 1, lines=lines, paras=paras))
os.makedirs(os.path.join(ROOT, "build"), exist_ok=True)
out = os.path.join(ROOT, "build", "blocks-%s.json" % SRC)
json.dump(dict(src=SRC, pages=pages, n=len(pdf.pages)), open(out, "w", encoding="utf-8"), ensure_ascii=False)
print("%s: %d pages, %d lines -> %s" % (SRC, len(pages), sum(len(p["lines"]) for p in pages), os.path.relpath(out, ROOT)))
