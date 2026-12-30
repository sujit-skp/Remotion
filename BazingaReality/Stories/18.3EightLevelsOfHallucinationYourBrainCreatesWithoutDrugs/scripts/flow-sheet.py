"""Contact sheet of the cleaned stills + zoomed star corners (brightened) -> renders/. usage: flow-sheet.py FROM TO"""
import sys
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image, ImageDraw, ImageEnhance
S = Path(__file__).resolve().parents[1]
a, b = int(sys.argv[1]), int(sys.argv[2])
F = [(n, S / f"media/images/flow/scene{n:03}-CLEAN.png") for n in range(a, b + 1)]
F = [x for x in F if x[1].exists()]
def load(x):
    im = Image.open(x[1]).convert("RGB"); w, h = im.size
    c = im.crop((w - 405, h - 405, w - 105, h - 105)); m = max(1.0, 110 / (np.asarray(c.convert("L")).mean() + 1))
    return x[0], im.resize((640, 357)), ImageEnhance.Brightness(c).enhance(min(m, 5))
with ThreadPoolExecutor(4) as ex: L = list(ex.map(load, F))
def sheet(k, cols, w, h, out):
    rows = -(-len(L) // cols); o = Image.new("RGB", (cols * w, rows * h)); d = ImageDraw.Draw(o)
    for i, t in enumerate(L):
        p = (i % cols * w, i // cols * h); o.paste(t[k], p); d.rectangle((*p, p[0] + 30, p[1] + 14), fill=0); d.text((p[0] + 4, p[1] + 1), str(t[0]), fill="white")
    o.save(S / "renders" / out, quality=88)
sheet(1, 3, 640, 357, f"flow-sheet-{a}-{b}.jpg"); sheet(2, 6, 300, 300, f"flow-stars-{a}-{b}.jpg")
