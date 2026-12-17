"""Shared text helpers for the highlight tools: Hebrew-aware normalisation and tokens."""
import re
import unicodedata

HEB = re.compile(r"[\u0590-\u05FF]")
NIQQUD = re.compile(r"[\u0591-\u05C7]")
PREFIX = "והבלמשכ"


def logical(text):
    """pdfplumber returns Hebrew lines in visual order: reverse them, keeping digit runs readable."""
    if not HEB.search(text):
        return text
    r = text[::-1]
    return re.sub(r"\d[\d.,/:]*\d|\d", lambda m: m.group(0)[::-1], r)


def tokens(text):
    text = NIQQUD.sub("", unicodedata.normalize("NFKC", text).lower()).replace("״", '"').replace("׳", "'")
    out = []
    for w in re.findall(r"[a-z]{3,}|[\u05d0-\u05ea\"']{2,}|\d+(?:[.,]\d+)?", text):
        w = w.strip("\"'")
        if len(w) >= 2:
            out.append(w)
    return out


def same(a, b):
    """Token match that tolerates one or two Hebrew prefix letters and English plurals."""
    if a == b:
        return True
    for x, y in ((a, b), (b, a)):
        if HEB.search(x) and len(y) >= 3:
            for k in (1, 2):
                if len(x) - k >= 2 and x.endswith(y) and all(ch in PREFIX for ch in x[:k]) and len(x) - len(y) == k:
                    return True
        if x.endswith("s") and x[:-1] == y:
            return True
    return False
