"""Scan borders in photographs (user, 2 Jan 2027: "we should not make these mistakes in future, strict rule"; the king's photo in 1.1 Norway showed a
black strip of the scan at 3:19). For every <Photo …> in a story's shots this takes the piece of the file that is visible at the START of the shot
(zoom 1, the widest view: that is when a border shows), and tests the four edges for a strip that is flat black, flat white or a ruler, with a hard line behind it.
Usage (from QuillAndKingdom/):  python -X utf8 tools/photo_edges.py <src/stories/NAME> <Stories/FOLDER>      exit code 1 = a border was found
A photo that is really dark at its edge: look at it at full size, then list its key after --ok (comma separated)."""
import glob, re, sys
import numpy as np
from PIL import Image
src, story = sys.argv[1:3]
ok = set(sys.argv[sys.argv.index("--ok") + 1].split(",")) if "--ok" in sys.argv else set()
num = r"-?[\d.]+"


def val(tag, k, d):
    m = re.search(rf"\b{k}=\{{({num})\}}", tag)
    return float(m[1]) if m else d


def arr(tag, k, n):
    m = re.search(rf"\b{k}=\{{\[({num}(?:, {num}){{{n - 1}}})\]\}}", tag)
    return [float(x) for x in m[1].split(",")] if m else None


def view(im, tag):
    """the visible piece at zoom 1, as Photo in draw.tsx shows it: crop, or objectFit cover with objectPosition = focus"""
    W, H = im.size; w, h = val(tag, "w", 1240), val(tag, "h", 840); c = arr(tag, "crop", 4)
    if c: return im.crop((round(c[0] * W), round(c[1] * H), round(c[2] * W), round(c[3] * H)))
    fx, fy = arr(tag, "focus", 2) or [0.5, 0.45]; s = max(w / W, h / H); vw, vh = w / s, h / s; x, y = (W - vw) * fx, (H - vh) * fy
    return im.crop((round(x), round(y), round(x + vw), round(y + vh)))


def border(a):
    """a = grey picture turned so that the edge to test is row 0. Width of the strip in rows, or 0"""
    n = a.shape[0]; rows = a.astype(float); med = np.median(rows, axis=1); flat = np.mean(np.abs(rows - med[:, None]) < 16, axis=1)
    k = 0
    while k < n * 0.14 and flat[k] > 0.8 and (med[k] < 46 or med[k] > 226): k += 1  # rows that are one flat black or white
    if k < 3 or k >= n * 0.14: return 0
    line = np.mean(np.abs(rows[min(n - 1, k + 4)] - rows[max(0, k - 2)]) > 30)      # a hard line along most of the edge, not a slow shadow
    return k if line > 0.45 else 0


bad = seen = 0
for f in sorted(glob.glob(f"{src}/shots/c*.tsx")):
    for m in re.finditer(r'<Photo c=\{c\} n="([^"]+)"(.*?)host=\{', open(f, encoding="utf-8").read()):
        key = m[1].rsplit(".", 1)[0]; seen += 1
        im = view(Image.open(f"{story}/media/images/archive/{m[1]}").convert("L"), m[2]); im.thumbnail((900, 900)); a = np.asarray(im)
        hits = [f"{side} {k / b.shape[0]:.1%}" for side, b in (("top", a), ("bottom", a[::-1]), ("left", a.T), ("right", a.T[::-1])) if (k := border(b))]
        if hits and key not in ok: bad += 1; print(f"BORDER {f.split('/')[-1].split(chr(92))[-1]} {m[1]}: {', '.join(hits)}")
print(f"{seen} photos, {bad} with a scan border"); sys.exit(1 if bad else 0)
