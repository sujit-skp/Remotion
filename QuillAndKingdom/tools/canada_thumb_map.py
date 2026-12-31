"""Canada + USA in a Lambert conic for the 002 thumbnails: satellite base (public/maps/ca-thumb.jpg, covers x -700..2420, y -300..1380) and outlines
(public/maps/ca-thumb.json, in 1920x1080 px). Usage (QuillAndKingdom): python -X utf8 tools/canada_thumb_map.py"""
import json, math, sys
import numpy as np
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
P1, P2, L0 = map(math.radians, (49, 77, -92))
n = math.log(math.cos(P1) / math.cos(P2)) / math.log(math.tan(math.pi / 4 + P2 / 2) / math.tan(math.pi / 4 + P1 / 2))
F = math.cos(P1) * math.tan(math.pi / 4 + P1 / 2) ** n / n
def fwd(lo, la):
    r = F / math.tan(math.pi / 4 + math.radians(min(la, 89.9)) / 2) ** n
    t = n * (math.radians(lo) - L0)
    return r * math.sin(t), r * math.cos(t)          # y grows to the south
g = json.load(open("public/maps/ne_50m_admin_0_countries.geojson", encoding="utf8"))
def rings(name):
    for f in g["features"]:
        if f["properties"].get("ADMIN") == name:
            c = f["geometry"]["coordinates"]
            return [r for p in (c if f["geometry"]["type"] == "MultiPolygon" else [c]) for r in p]
    sys.exit("not found: " + name)
ca = [[fwd(*p[:2]) for p in r] for r in rings("Canada")]
xs = [p[0] for r in ca for p in r]; ys = [p[1] for r in ca for p in r]
BOX = (150, 34, 1130, 716)                            # Canada fits inside this box (x0, y0, x1, y1)
k = min((BOX[2] - BOX[0]) / (max(xs) - min(xs)), (BOX[3] - BOX[1]) / (max(ys) - min(ys)))
ox = (BOX[0] + BOX[2]) / 2 - k * (max(xs) + min(xs)) / 2; oy = BOX[1] - k * min(ys)
def path(rs):
    out = []
    for r in rs:
        q = [(ox + k * x, oy + k * y) for x, y in r]
        if max(p[0] for p in q) - min(p[0] for p in q) < 3: continue
        out.append("".join(f"{'L' if i else 'M'}{x:.1f} {y:.1f}" for i, (x, y) in enumerate(q)) + "Z")
    return "".join(out)
usa = [r for r in rings("United States of America") if all(p[0] < 0 for p in r)]
json.dump({"canada": path(ca), "usa": path([[fwd(*p[:2]) for p in r] for r in usa]),
           "box": [ox + k * min(xs), oy + k * min(ys), ox + k * max(xs), oy + k * max(ys)]}, open("public/maps/ca-thumb.json", "w"))
W, H = 6240, 3360
X, Y = np.meshgrid(((np.arange(W) + .5) / 2 - 700 - ox) / k, ((np.arange(H) + .5) / 2 - 300 - oy) / k)
r = np.hypot(X, Y); lat = np.degrees(2 * np.arctan((F / r) ** (1 / n)) - math.pi / 2); lon = np.degrees(L0 + np.arctan2(X, Y) / n)
src = Image.open("public/maps/bluemarble-topo-bathy-21600.jpg").convert("RGB"); w, h = src.size; a = np.asarray(src)
out = a[np.clip(((90 - lat) / 180 * h).astype(int), 0, h - 1), (((lon + 180) / 360 * w).astype(int)) % w]
Image.fromarray(out).save("public/maps/ca-thumb.jpg", quality=92)
print(json.load(open("public/maps/ca-thumb.json"))["box"], (w, h))
