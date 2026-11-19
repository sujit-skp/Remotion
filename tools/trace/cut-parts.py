"""Cut a character reference into movable parts, extend hidden edges (inpaint), trace each part with vtracer.

usage: cut.py <view> <src image> <out dir> [--preview]
Writes <out>/<view>.json: { w, h, parts: [{name, pivot, svg}] } (svg = the part's <path> list in crop coords)
and <out>/<view>-labels.png (debug: each part tinted).
"""
import json
import re
import sys

import cv2
import numpy as np
import vtracer

VIEW, SRC, OUT = sys.argv[1], sys.argv[2], sys.argv[3]

# Part order = back to front. Polygons are in crop coordinates. "rest" takes every remaining pixel.
VIEWS = {
    "lion-front": dict(
        crop=(60, 230, 1060, 1820),
        head="mane",  # head = mane components + everything they enclose
        headZone=[(0, 0), (1000, 0), (1000, 700), (760, 720), (700, 820), (487, 880), (270, 820), (214, 720), (0, 700)],
        parts=[
            ("tail", [(700, 1235), (1000, 1235), (1000, 1430), (700, 1430)], (705, 1300)),
            ("legL", [(230, 1218), (494, 1232), (494, 1600), (180, 1600)], (370, 1240)),
            ("legR", [(494, 1232), (706, 1222), (712, 1300), (760, 1600), (494, 1600)], (610, 1240)),
            ("body", "rest", (487, 1000)),
            ("armL", [(0, 660), (232, 700), (284, 838), (248, 1005), (222, 1090), (232, 1240), (0, 1240)], (250, 790)),
            ("armR", [(1000, 660), (742, 700), (690, 838), (726, 1005), (752, 1090), (742, 1240), (1000, 1240)], (724, 790)),
            ("head", "head", (487, 760)),
        ],
        exclude=[],
    ),
    "lion-side": dict(
        crop=(1100, 230, 2000, 1820),
        head="mane",
        headZone=[(0, 0), (900, 0), (900, 640), (640, 700), (540, 760), (300, 790), (200, 860), (80, 860), (0, 600)],
        headExtra=[(0, 380), (130, 250), (250, 215), (370, 230), (395, 560), (300, 650), (150, 662), (30, 656), (0, 560)],
        parts=[
            ("tail", [(500, 1130), (900, 1130), (900, 1440), (560, 1440), (500, 1240)], (540, 1170)),
            ("legB", [(232, 1195), (318, 1195), (318, 1562), (136, 1562), (136, 1398), (232, 1398)], (276, 1200)),
            ("legF", [(312, 1228), (512, 1212), (512, 1586), (232, 1586), (226, 1500), (250, 1462), (302, 1442)], (400, 1215)),
            ("body", "rest", (330, 1000)),
            ("head", "head", (330, 760)),
        ],
        exclude=[],
    ),
    "mouse-front": dict(
        outline=(16, 23, 86),
        crop=(55, 170, 520, 800),
        head="poly",
        parts=[
            ("tail", [(0, 520), (130, 520), (150, 600), (0, 600)], (140, 540)),
            ("legL", [(140, 525), (232, 525), (232, 625), (130, 625)], (190, 530)),
            ("legR", [(232, 525), (320, 525), (330, 625), (232, 625)], (275, 530)),
            ("body", "rest", (232, 440)),
            ("armL", [(0, 336), (118, 338), (158, 352), (156, 400), (140, 520), (0, 520)], (146, 370)),
            ("armR", [(465, 336), (346, 338), (306, 352), (308, 400), (324, 520), (465, 520)], (318, 370)),
            ("head", [(0, 0), (465, 0), (465, 300), (380, 300), (345, 335), (290, 356), (232, 362), (175, 356), (120, 335), (85, 300), (0, 300)], (232, 350)),
        ],
        exclude=[[(378, 482), (395, 455), (465, 455), (465, 630), (378, 630)]],
    ),
    "mouse-side": dict(
        outline=(16, 23, 86),
        crop=(540, 170, 990, 800),
        head="poly",
        parts=[
            ("tail", [(0, 355), (180, 355), (175, 520), (0, 520)], (165, 470)),
            ("legB", [(190, 515), (262, 515), (262, 630), (176, 630)], (230, 515)),
            ("legF", [(262, 515), (302, 515), (312, 568), (322, 630), (244, 630), (244, 590), (262, 574)], (280, 515)),
            ("body", "rest", (250, 450)),
            ("head", [(0, 0), (450, 0), (450, 330), (330, 345), (260, 352), (190, 348), (130, 330), (0, 330)], (240, 345)),
        ],
        exclude=[[(0, 480), (48, 480), (48, 630), (0, 630)]],
    ),
}
cfg = VIEWS[VIEW]
x0, y0, x1, y1 = cfg["crop"]
img = cv2.imread(SRC, cv2.IMREAD_COLOR)[y0:y1, x0:x1].copy()
h, w = img.shape[:2]

# ---- foreground (flood the white border)
near_white = (img.min(axis=2) > 232).astype(np.uint8) * 255
ff = np.zeros((h + 2, w + 2), np.uint8)
for sx in range(0, w, 7):
    for sy in (0, h - 1):
        if near_white[sy, sx] and not ff[sy + 1, sx + 1]:
            cv2.floodFill(near_white, ff, (sx, sy), 128)
for sy in range(0, h, 7):
    for sx in (0, w - 1):
        if near_white[sy, sx] and not ff[sy + 1, sx + 1]:
            cv2.floodFill(near_white, ff, (sx, sy), 128)
fg = ff[1:-1, 1:-1] == 0
# peel the soft anti-aliased rim (outline blended with the white page): light pixels touching the background
lum = img.astype(np.int32).mean(axis=2)
for _ in range(4):
    bg_ = (~fg).astype(np.uint8)
    touch = cv2.dilate(bg_, np.ones((3, 3), np.uint8)) > 0
    peel = fg & touch & (lum > 150)
    if not peel.any():
        break
    fg &= ~peel
for poly in cfg["exclude"]:
    m = np.zeros((h, w), np.uint8)
    cv2.fillPoly(m, [np.array(poly, np.int32)], 1)
    fg &= m == 0


def poly_mask(poly):
    m = np.zeros((h, w), np.uint8)
    cv2.fillPoly(m, [np.array(poly, np.int32)], 1)
    return m.astype(bool)


def fill_holes(mask):
    m = mask.astype(np.uint8) * 255
    ff2 = np.zeros((h + 2, w + 2), np.uint8)
    inv = m.copy()
    cv2.floodFill(inv, ff2, (0, 0), 255)
    holes = cv2.bitwise_not(inv)
    return (m | holes) > 0


# ---- head mask
if cfg["head"] == "mane":
    b, g, r = [img[:, :, i].astype(int) for i in range(3)]
    mane = (np.abs(r - 120) < 36) & (np.abs(g - 56) < 24) & (np.abs(b - 28) < 22) & (b >= 15) & (g > 0.4 * r) & fg & poly_mask(cfg['headZone'])
    # keep mane components that touch the upper half (not the tail tuft)
    n, lab, stats, _ = cv2.connectedComponentsWithStats(mane.astype(np.uint8), 8)
    keep = np.zeros_like(mane)
    for i in range(1, n):
        ys = np.where(lab == i)[0]
        if ys.min() < h * 0.5 and stats[i, cv2.CC_STAT_AREA] > 30:
            keep |= lab == i
    keep = cv2.morphologyEx(keep.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8)) > 0
    head = fill_holes(cv2.dilate(keep.astype(np.uint8), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (21, 21))) > 0) & fg & poly_mask(cfg['headZone'])
    if 'headExtra' in cfg:
        head |= poly_mask(cfg['headExtra']) & fg
else:
    head = None

# ---- partition
labels = np.full((h, w), -1, np.int32)
names = [p[0] for p in cfg["parts"]]
taken = np.zeros((h, w), bool)
# resolve front-most first so overlaps go to the part in front
order = list(range(len(cfg["parts"])))[::-1]
masks = {}
for i in order:
    name, shape, _ = cfg["parts"][i]
    if shape == "rest":
        continue
    m = (head if shape == "head" else poly_mask(shape)) & fg & ~taken
    masks[name] = m
    taken |= m
for i, (name, shape, _) in enumerate(cfg["parts"]):
    if shape == "rest":
        masks[name] = fg & ~taken
for name in names:
    mm = masks[name].astype(np.uint8)
    n_, lab_, st_, _ = cv2.connectedComponentsWithStats(mm, 8)
    if n_ > 2:
        big = st_[1:, cv2.CC_STAT_AREA].max()
        keep_ = np.zeros_like(masks[name])
        for c in range(1, n_):
            if st_[c, cv2.CC_STAT_AREA] >= 0.04 * big:
                keep_ |= lab_ == c
        masks[name] = keep_
for i, name in enumerate(names):
    labels[masks[name]] = i

# ---- debug preview
tints = [(80, 80, 255), (80, 255, 80), (255, 80, 80), (0, 220, 255), (255, 0, 255), (255, 255, 0), (120, 200, 120)]
dbg = img.copy()
for i, name in enumerate(names):
    dbg[masks[name]] = (0.55 * dbg[masks[name]] + 0.45 * np.array(tints[i % len(tints)])).astype(np.uint8)
    px, py = cfg["parts"][i][2]
    cv2.circle(dbg, (px, py), 7, (0, 0, 0), -1)
cv2.imwrite(f"{OUT}/{VIEW}-labels.png", dbg)
if "--preview" in sys.argv:
    sys.exit(0)

# ---- per part: extend under the parts in front (inpaint), trace
EXT_D = {'head': int(0.08 * max(w, h)), 'body': int(0.05 * max(w, h))}
OUTLINE = cfg.get('outline', (3, 42, 121))
LW = max(3, int(0.0045 * max(w, h)))
out = {"w": w, "h": h, "parts": []}
for i, (name, shape, pivot) in enumerate(cfg["parts"]):
    m = masks[name]
    # hidden edge under each part in front: wide under the head (never seen), narrow under arms (a body side
    # appears when an arm swings out), medium under the body (leg tops)
    ext = np.zeros((h, w), bool)
    keep_orig = np.zeros((h, w), bool)
    hull_side = np.zeros((h, w), bool)
    sides = {}
    SZ = max(w, h)
    for j in range(i + 1, len(names)):
        f = names[j]
        d = EXT_D.get(f, int(0.05 * SZ))
        if name == "tail":
            d = int(0.008 * SZ)
        if name.startswith("arm") and f == "head":
            d = int(0.018 * SZ)
        if f.startswith("arm") and name == "body":
            # the torso's own side under the arm, exported as a vector shape + outline line (drawn by the rig
            # only while that arm is raised), never baked into the body raster
            pts = cv2.findNonZero(m.astype(np.uint8))
            hull = cv2.convexHull(pts).reshape(-1, 2)
            hm = np.zeros((h, w), np.uint8)
            cv2.fillPoly(hm, [hull], 1)
            region = ((hm > 0) & masks[f]).astype(np.uint8)
            cs, _ = cv2.findContours(region, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
            fill_d = " ".join("M " + " L ".join(f"{x} {y}" for x, y in cv2.approxPolyDP(c, 1.5, True).reshape(-1, 2)) + " Z" for c in cs if cv2.contourArea(c) > 40)
            near_m = cv2.dilate(m.astype(np.uint8), np.ones((7, 7), np.uint8)) > 0
            # the side line: points sampled along the hull edges, kept only inside the arm area (away from the body)
            segs, cur = [], []
            n = len(hull)
            for k in range(n):
                a0, a1 = hull[k], hull[(k + 1) % n]
                L = max(1, int(np.hypot(*(a1 - a0)) / 3))
                for q in range(L + 1):
                    x = int(round(a0[0] + (a1[0] - a0[0]) * q / L))
                    y = int(round(a0[1] + (a1[1] - a0[1]) * q / L))
                    ok = 0 <= x < w and 0 <= y < h and masks[f][y, x] and not near_m[y, x]
                    if ok:
                        cur.append((x, y))
                    elif cur:
                        if len(cur) > 2:
                            segs.append(cur)
                        cur = []
            if len(cur) > 2:
                segs.append(cur)
            line_d = " ".join("M " + " L ".join(f"{x} {y}" for x, y in sg) for sg in segs)
            sides[f] = {"fill": fill_d, "line": line_d}
            continue
        piece = (cv2.dilate(m.astype(np.uint8), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * d + 1, 2 * d + 1))) > 0) & masks[f]
        if f == "head":
            hy = np.where(masks["head"])[0]
            cut_y = int(hy.min() + 0.74 * (hy.max() - hy.min()))
            piece[:cut_y, :] = False
        ext |= piece
    # every part overlaps its neighbours by a thin band of original pixels: closes hairline gaps in the outline
    band = (cv2.dilate(m.astype(np.uint8), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (7, 7))) > 0) & fg & ~m
    arms_all = np.zeros((h, w), bool)
    for f in names:
        if f.startswith("arm"):
            arms_all |= masks[f]
    if name == "body":
        band &= ~arms_all
    if name.startswith("leg"):
        band &= ~masks["body"]  # the leg top under the body is flat fur (hidden), never the body's outline
    if name.startswith("arm"):
        sh = np.zeros((h, w), np.uint8)
        cv2.circle(sh, (int(pivot[0]), int(pivot[1])), int(0.06 * SZ), 1, -1)
        band &= (sh > 0) | ~masks["body"]
    keep_orig |= band
    # arms get a rounded shoulder (flat fur, no outline) round the pivot, so a raised arm never shows a cut end
    if name.startswith("arm"):
        disk = np.zeros((h, w), np.uint8)
        cv2.circle(disk, (int(pivot[0]), int(pivot[1])), int(0.045 * SZ), 1, -1)
        ext |= (disk > 0) & fg & ~m
    # keep the extension inside the overall silhouette's convex-ish envelope of this part (no blobs outside)
    layer = img.copy()
    known = m.copy()
    unknown = (~known).astype(np.uint8) * 255
    ys, xs = np.where(m | ext)
    if len(xs) == 0:
        continue
    bx0, bx1, by0, by1 = max(0, xs.min() - 4), min(w, xs.max() + 5), max(0, ys.min() - 4), min(h, ys.max() + 5)
    # hidden edge: flat fill with the part's dominant fur colour (no outlines/shading smeared in)
    pix = img[m]
    # the main fur colour: warm and saturated (not the cream belly, not outlines)
    pi = pix.astype(int)
    bright = pix[(pi.max(axis=1) > 150) & (pi[:, 2] - pi[:, 0] > 80)]
    if len(bright) == 0:
        bright = pix
    q = (bright // 8).astype(np.int32)
    keys = q[:, 0] * 1024 + q[:, 1] * 32 + q[:, 2]
    vals, counts = np.unique(keys, return_counts=True)
    best = vals[counts.argmax()]
    fill = bright[keys == best].mean(axis=0).astype(np.uint8)
    # smooth the fill's outer edge
    if ext.any():
        sm = cv2.GaussianBlur((m | ext).astype(np.float32), (0, 0), max(2.0, LW * 0.9))
        ext = (sm > 0.5) & ~m & (cv2.dilate(ext.astype(np.uint8), np.ones((5, 5), np.uint8)) > 0)
    layer[ext] = fill
    layer[hull_side] = fill
    layer[keep_orig] = img[keep_orig]
    ext |= keep_orig | hull_side
    # outline the new outer edge (where the fill meets nothing of this part)
    full = (m | ext).astype(np.uint8)
    edge = (full - cv2.erode(full, np.ones((2 * LW + 1, 2 * LW + 1), np.uint8))) > 0
    near_m = cv2.dilate(m.astype(np.uint8), np.ones((5, 5), np.uint8)) > 0
    if name == 'body':
        under_arm = np.zeros((h, w), bool)
        for f in names:
            if f.startswith('arm'):
                under_arm |= masks[f]
        # outline along the new body side (hull edge inside the arm area)
        hs = hull_side.astype(np.uint8)
        hedge = (hs - cv2.erode(hs, np.ones((2 * LW + 1, 2 * LW + 1), np.uint8))) > 0
        side_line = hedge & ~(cv2.dilate(m.astype(np.uint8), np.ones((3, 3), np.uint8)) > 0)
        pass  # the body side under each arm is drawn as a vector patch in the React rig
    alpha = (m | ext)
    rgba = cv2.cvtColor(layer, cv2.COLOR_BGR2RGBA)
    rgba[~alpha, 3] = 0
    rgba = rgba[by0:by1, bx0:bx1]
    ph, pw = rgba.shape[:2]
    pixels = [tuple(int(v) for v in p) for p in rgba.reshape(-1, 4)]
    svg = vtracer.convert_pixels_to_svg(pixels, size=(pw, ph), colormode="color", hierarchical="stacked", mode="spline",
                                        filter_speckle=5, color_precision=6, layer_difference=22, corner_threshold=60,
                                        length_threshold=4.0, splice_threshold=45, path_precision=1)
    paths = re.findall(r"<path[^>]*/>", svg)
    body = "".join(paths)
    entry = {"name": name, "pivot": list(pivot), "x": int(bx0), "y": int(by0), "svg": body}
    if sides:
        entry["sides"] = sides
        entry["fill"] = "#%02x%02x%02x" % (int(fill[2]), int(fill[1]), int(fill[0]))
        entry["line"] = "#%02x%02x%02x" % (OUTLINE[2], OUTLINE[1], OUTLINE[0])
        entry["lw"] = LW * 2
    out["parts"].append(entry)
    print(name, "paths", len(paths), "bytes", len(body))
json.dump(out, open(f"{OUT}/{VIEW}.json", "w", encoding="utf8"))
