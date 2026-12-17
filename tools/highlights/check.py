"""Draw the highlight boxes of some citations onto their pages, to eyeball them.
Usage: python3 tools/highlights/check.py <path/to/source.pdf> <refs key> [<refs key> ...]  -> build/check.png
   e.g. python3 tools/highlights/check.py materials/syllabus.pdf "SYL|13|||חוזרי מינהל הסיעוד המתפרסמים מעת לעת"
   With only a source id instead of keys (e.g. SYL), draws every key of that source.
Needs poppler-utils (pdftoppm) and Pillow. Renders the CropBox, as the in-app viewer (pdf.js) does."""
import os
import subprocess
import sys

from PIL import Image, ImageDraw

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, ROOT)
import build  # noqa: E402

if len(sys.argv) < 3:
    raise SystemExit(__doc__)
PDF, keys = sys.argv[1], sys.argv[2:]
refs = build.load_data()["REFS"]
if len(keys) == 1 and "|" not in keys[0]:
    keys = [k for k in refs if k.startswith(keys[0] + "|")]
PG = os.path.join(ROOT, "build", "pages")
os.makedirs(PG, exist_ok=True)
tiles = []
for k in keys:
    r = refs[k]
    for p in sorted({s[0] for s in r["s"] + r["f"]})[:2]:
        fn = os.path.join(PG, "%s-p%d.png" % (os.path.basename(PDF), p))
        if not os.path.exists(fn):
            subprocess.run(["pdftoppm", "-cropbox", "-f", str(p), "-l", str(p), "-r", "60", "-png", "-singlefile", PDF, fn[:-4]], check=True)
        im = Image.open(fn).convert("RGB")
        W, H = im.size
        d = ImageDraw.Draw(im, "RGBA")
        for s in r["s"]:
            if s[0] == p:
                d.rectangle([s[1] * W, s[2] * H, s[3] * W, s[4] * H], fill=(255, 200, 0, 50), outline=(200, 150, 0, 255))
        for s in r["f"]:
            if s[0] == p:
                d.rectangle([s[1] * W, s[2] * H, s[3] * W, s[4] * H], outline=(220, 0, 0, 255), width=3)
        tiles.append(im)
cols = min(4, len(tiles))
w, h = tiles[0].size
M = Image.new("RGB", (w * cols, h * ((len(tiles) + cols - 1) // cols)), "white")
for i, t in enumerate(tiles):
    M.paste(t, ((i % cols) * w, (i // cols) * h))
M.save(os.path.join(ROOT, "build", "check.png"))
print(len(tiles), "pages ->", "build/check.png")
