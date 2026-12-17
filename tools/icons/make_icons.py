"""Draw the app icons: an original mark, a blush curve (a curled early embryo, drawn freely)
around a light-pink dot, on a pink-to-orchid gradient. Usage: python3 tools/icons/make_icons.py -> assets/*.png
(needs Pillow). Outputs are committed."""
import os
from PIL import Image, ImageDraw

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = os.path.join(ROOT, "assets")
TEAL = (207, 58, 134)
DEEP = (154, 70, 170)
CREAM = (255, 244, 250)
CORAL = (255, 182, 220)


def draw(size, pad=0.0, round_=True):
    S = size * 4  # supersample
    im = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    r = int(S * 0.22) if round_ else 0
    # vertical gradient background
    bg = Image.new("RGBA", (S, S))
    for y in range(S):
        t = y / S
        c = tuple(int(TEAL[i] * (1 - t) + DEEP[i] * t) for i in range(3))
        ImageDraw.Draw(bg).line([(0, y), (S, y)], fill=c + (255,))
    mask = Image.new("L", (S, S), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, S - 1, S - 1], r, fill=255)
    im.paste(bg, (0, 0), mask)
    inner = S * (1 - 2 * pad)
    o = S * pad
    cx, cy = o + inner * 0.5, o + inner * 0.52
    R = inner * 0.30
    w = int(inner * 0.11)
    # an open curl: an arc of ~290 degrees with a rounded head at its top end
    d.arc([cx - R, cy - R, cx + R, cy + R], start=160, end=450, fill=CREAM, width=w)
    hx, hy = cx - R * 0.94, cy + R * 0.34
    hr = inner * 0.12
    d.ellipse([hx - hr, hy - hr, hx + hr, hy + hr], fill=CREAM)
    tx, ty = cx, cy + R
    d.ellipse([tx - w / 2, ty - w / 2, tx + w / 2, ty + w / 2], fill=CREAM)
    dr = inner * 0.075
    d.ellipse([cx - dr + R * 0.12, cy - dr + R * 0.05, cx + dr + R * 0.12, cy + dr + R * 0.05], fill=CORAL)
    return im.resize((size, size), Image.LANCZOS)


os.makedirs(OUT, exist_ok=True)
draw(192).save(os.path.join(OUT, "icon-192.png"))
draw(512).save(os.path.join(OUT, "icon-512.png"))
draw(512, pad=0.1, round_=False).save(os.path.join(OUT, "icon-maskable-512.png"))
draw(180, round_=False).convert("RGB").save(os.path.join(OUT, "apple-touch-icon.png"))
draw(64).save(os.path.join(OUT, "favicon-64.png"))
print("icons written to assets/")
