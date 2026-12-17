"""Extract a source book's headings into src/toc.js, for the coverage check.
Usage: python3 tools/highlights/toc.py <SOURCE ID> <path/to/source.pdf>
Headings only, never body text. Re-running replaces that source's entry in src/toc.js.

Each book needs a PROFILE below: how its heading levels look (font name and size), which
lines to drop (table captions and labels set in a heading font). Printed pages come from the
source's page map in src/sources.js. Review the result before committing.
Entries: {ch: chapter number, h: heading, p: printed page, l: level (0 chapter, 1 section,
2 subsection, 3 sub-subsection), cc: 1 for a "Clinical Correlates" box title}."""
import json
import os
import re
import sys

import pdfplumber

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, ROOT)
import build  # noqa: E402

PROFILES = {
    # Langman's Medical Embryology, 9th edition (T. W. Sadler)
    "EMB": dict(
        first=7, last=481,
        kinds=lambda f, s: ("CH" if s > 15 and "Bold" in f else
                            "L1" if f == "LucidaSans-Bold" and 9.5 <= s <= 10.5 else
                            "L2" if f == "LucidaSans" and 9.5 <= s <= 10.5 else
                            "CC" if f.startswith("Usherwood-Black") else None),
        drop={"Approximate Age in Days", "Approximate Age in Weeks", "Fetal Period"},
    ),
}

if len(sys.argv) != 3 or sys.argv[1] not in PROFILES:
    raise SystemExit(__doc__ + "\nProfiles: " + ", ".join(PROFILES))
SRC, PDF = sys.argv[1], sys.argv[2]
P = PROFILES[SRC]
pdf = pdfplumber.open(PDF)
rows = []  # (pdf page, kind, text, top, bottom)
for pi in range(P["first"] - 1, min(P["last"], len(pdf.pages))):
    ws = pdf.pages[pi].extract_words(x_tolerance=1.2, extra_attrs=["fontname", "size"])
    lines = {}
    for w in ws:
        lines.setdefault(round(w["top"] / 3), []).append(w)
    for k in sorted(lines):
        r = sorted(lines[k], key=lambda w: w["x0"])
        ks = {P["kinds"](w["fontname"].split("+")[-1], round(w["size"], 1)) for w in r}
        if len(ks) != 1 or None in ks:
            continue
        t = " ".join(w["text"] for w in r).strip()
        if re.fullmatch(r"[\d\sA-H]+", t) or t in P["drop"]:
            continue
        rows.append([pi + 1, ks.pop(), t, r[0]["top"], max(w["bottom"] for w in r)])
# join a heading that wraps onto the next line (same page, same kind, close together)
merged = []
for r in rows:
    m = merged[-1] if merged else None
    if m and m[0] == r[0] and m[1] == r[1] and r[3] - m[4] < 6:
        m[2] += " " + r[2]
        m[4] = r[4]
    else:
        merged.append(r)
D = build.load_data()
heads, ch = [], 0
for pg, k, t, _, _ in merged:
    printed = build.printed_page(D["SOURCES"][SRC], pg)
    if k == "CH":
        ch += 1
        heads.append(dict(ch=ch, h=t, p=printed, l=0))
    elif k == "L1":
        heads.append(dict(ch=ch, h=t, p=printed, l=1))
    elif k == "L2":
        heads.append(dict(ch=ch, h=t, p=printed, l=2 if t.upper() == t else 3))
    else:
        heads.append(dict(ch=ch, h=t, p=printed, l=2, cc=1))
D = build.load_data()
toc = D["TOC"]
toc[SRC] = heads
with open(os.path.join(ROOT, "src", "toc.js"), "w", encoding="utf-8") as f:
    f.write("/* TOC: the headings of each source book, extracted from the PDF by tools/highlights/toc.py.\n"
            "   { [source id]: [ { ch, h, p (printed page), l (0 chapter … 3), cc? (Clinical Correlates box) } ] }.\n"
            "   Headings only, never body text. build.py checks that every heading of a chapter in the\n"
            "   source's `scope` (src/sources.js) is covered by a lesson section (`covers`), and writes\n"
            "   build/coverage.txt. An unmapped heading in scope fails the build. */\nconst TOC = {\n")
    f.write(",\n".join("  %s: [\n%s\n  ]" % (k, ",\n".join("    " + json.dumps(h, ensure_ascii=False) for h in v)) for k, v in toc.items()))
    f.write("\n};\n")
print("%s: %d headings in %d chapters -> src/toc.js" % (SRC, len(heads), ch))
