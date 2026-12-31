"""Cut a person out of a portrait and redraw it in a flat comic / ink style, for map thumbnails (first: 001 Cuba).
The result is clearly a drawing, never a photo-like edit.
Usage: py -3.11 -X utf8 tools/comic_cutout.py <out folder> <image> [<image> ...]      (runs on the CPU)
Writes <out>/<name>-comic.png (RGBA, cropped to the person) and prints the crop offset."""
import json, os, sys
import cv2, numpy as np
from PIL import Image
from rembg import new_session, remove

def comic(rgb, mask):
    img = cv2.cvtColor(rgb, cv2.COLOR_RGB2BGR)
    f = img
    for _ in range(6): f = cv2.bilateralFilter(f, 11, 34, 11)
    f = cv2.edgePreservingFilter(f, flags=1, sigma_s=26, sigma_r=0.30)
    lab = cv2.cvtColor(f, cv2.COLOR_BGR2LAB).astype(np.float32)
    L = lab[..., 0]
    L = np.clip((L - 118) * 1.18 + 126, 0, 255)                       # contrast
    n = 11; q = L / 255 * n; b = np.floor(q); t = q - b
    L = (b + 1 / (1 + np.exp(-(t - 0.5) * 11))) / n * 255             # soft-edged tone steps
    lab[..., 0] = L; lab[..., 1:] = (lab[..., 1:] - 128) * 1.28 + 128
    out = cv2.cvtColor(np.clip(lab, 0, 255).astype(np.uint8), cv2.COLOR_LAB2BGR).astype(np.float32)
    g = cv2.cvtColor(cv2.bilateralFilter(img, 9, 30, 9), cv2.COLOR_BGR2GRAY).astype(np.float32)
    d = cv2.GaussianBlur(g, (0, 0), 1.5) - 0.985 * cv2.GaussianBlur(g, (0, 0), 3.6)   # ink lines (XDoG)
    ink = np.where(d > -1.2, 1.0, 1 + np.tanh(0.55 * (d + 1.2)))
    n, lab_i, st, _ = cv2.connectedComponentsWithStats((ink < 0.8).astype(np.uint8), connectivity=8)     # drop specks
    small = np.zeros(n, bool); small[1:] = (st[1:, cv2.CC_STAT_AREA] < 150) & (np.maximum(st[1:, 2], st[1:, 3]) < 34)
    ink = np.where(cv2.dilate(small[lab_i].astype(np.uint8), np.ones((5, 5), np.uint8)) > 0, 1.0, ink)
    ink = cv2.GaussianBlur(ink.astype(np.float32), (0, 0), 0.7)[..., None]
    out = out * (0.12 + 0.88 * ink)
    m = mask.astype(np.float32) / 255
    inner = cv2.erode(m, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (9, 9)))
    k = np.clip((m - inner) * 1.0, 0, 1)[..., None]                    # a dark contour round the figure
    out = out * (1 - 0.8 * k) + np.array([22, 16, 14], np.float32) * 0.8 * k
    return cv2.cvtColor(np.clip(out, 0, 255).astype(np.uint8), cv2.COLOR_BGR2RGB)

out = sys.argv[1]; os.makedirs(out, exist_ok=True)
s = new_session(os.environ.get("CUT_MODEL", "isnet-general-use"), providers=["CPUExecutionProvider"])   # birefnet-general-lite needs ~8 GB free RAM
for p in sys.argv[2:]:
    im = Image.open(p).convert("RGB"); mask = np.asarray(remove(im, session=s, only_mask=True))
    mask = np.where(mask < 24, 0, mask).astype(np.uint8)
    edge = os.path.splitext(p)[0] + ".edge.json"            # optional: the figure's left outline [[x, y], …]; what lies left of it goes
    if os.path.exists(edge):
        e = np.array(json.load(open(edge)), float); a = cv2.cvtColor(np.asarray(im), cv2.COLOR_RGB2BGR); gc = np.where(mask > 128, 3, 2).astype(np.uint8)
        y0, y1 = int(e[0, 1]), int(e[-1, 1])
        for y in range(y0, y1):
            x = int(np.interp(y, e[:, 1], e[:, 0])); gc[y, : x - 26] = 0; gc[y, x + 34 : x + 200] = 1
        w = int(e[:, 0].max()) + 260; roi = a[y0:y1, :w].copy(); g2 = gc[y0:y1, :w].copy()
        cv2.grabCut(roi, g2, None, np.zeros((1, 65)), np.zeros((1, 65)), 4, cv2.GC_INIT_WITH_MASK)
        fg = cv2.morphologyEx(((g2 == 1) | (g2 == 3)).astype(np.uint8), cv2.MORPH_OPEN, np.ones((13, 13), np.uint8))
        fg = (cv2.GaussianBlur(fg.astype(np.float32), (0, 0), 3) > 0.5).astype(np.float32)
        for y in range(y0, y1): fg[y - y0, int(np.interp(y, e[:, 1], e[:, 0])) + 34 :] = 1      # no holes inside the figure
        mask[y0:y1, :w] = np.minimum(mask[y0:y1, :w], (cv2.GaussianBlur(fg, (0, 0), 1.2) * 255).astype(np.uint8))
    rgba = np.dstack([comic(np.asarray(im), mask), mask])
    ys, xs = np.where(mask > 40); x0, x1, y0, y1 = xs.min(), xs.max() + 1, max(0, ys.min() - 4), ys.max() + 1
    n = os.path.join(out, os.path.splitext(os.path.basename(p))[0].replace("-clean", "") + "-comic.png")
    Image.fromarray(rgba[y0:y1, x0:x1]).save(n); print(n, "crop", x0, y0, "size", x1 - x0, y1 - y0)
