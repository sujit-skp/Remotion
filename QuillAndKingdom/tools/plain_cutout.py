"""Plain cutout: the original picture with only its background removed, no filter on the person (user, 2026-12-29: the painted look
was "not looking good"). The mask comes from comic_cutout.py; background colour is taken out of the hair and edges (pymatting);
the hair (top H px of the crop, optional 5th argument) gets a real alpha matte so no strip of the old background stays round it.
Usage: py -3.11 -X utf8 tools/plain_cutout.py <thumbnails folder> <name> <crop x> <crop y> [hair H] [from x]   (crop = what comic_cutout.py printed)
Reads <name>-clean.png + cutouts/<name>-comic.png, writes cutouts/<name>-cut.png (same crop)."""
import sys, cv2, numpy as np
from PIL import Image
from pymatting import estimate_alpha_cf, estimate_foreground_ml
T, N, X, Y = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
m = np.asarray(Image.open(f"{T}/cutouts/{N}-comic.png"))[..., 3].astype(np.float64) / 255; h, w = m.shape
src = np.asarray(Image.open(f"{T}/{N}-clean.png").convert("RGB"))[Y:Y + h, X:X + w].astype(np.float64) / 255
m = cv2.erode(m, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))); m = np.clip((cv2.GaussianBlur(m, (0, 0), 1.0) - .12) / .8, 0, 1)
if len(sys.argv) > 5:
    H = int(sys.argv[5]); pad = 60; s = np.pad(np.asarray(Image.open(f"{T}/{N}-clean.png").convert("RGB")).astype(np.float64) / 255, ((0, 0), (0, 0), (0, 0)))[Y - pad:Y + H, X:X + w]
    raw = np.vstack([np.zeros((pad, w)), m[:H]]); k = lambda n: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (n, n)); b = (raw > .5).astype(np.uint8)
    tri = np.full(raw.shape, .5); tri[cv2.erode(b, k(111)) > 0] = 1; tri[cv2.dilate(b, k(41)) == 0] = 0
    lum = cv2.GaussianBlur(s, (0, 0), 2.0) @ [.3, .59, .11]; sat = s.max(2) - s.min(2)
    wood = (tri == .5) & (lum < .40) & (cv2.GaussianBlur(sat, (0, 0), 2.0) > .16)      # dark brown = wall, never blond hair
    tri[(cv2.erode(wood.astype(np.uint8), k(5)) > 0)] = 0
    ys, xs = np.where(tri > 0); x0, x1 = max(0, xs.min() - 20), min(w, xs.max() + 20); a = np.zeros(raw.shape)
    a[:, x0:x1] = estimate_alpha_cf(s[:, x0:x1], tri[:, x0:x1])
    a = np.clip((a - .1) / .85, 0, 1)[pad:]; r = np.clip((H - 60 - np.arange(H)) / 60, 0, 1)[:, None]      # blend into the plain mask below the hair
    if len(sys.argv) > 6: r = r * np.clip((np.arange(w) - int(sys.argv[6])) / 90, 0, 1)[None, :]      # only right of x (the plain mask was right on the left)
    m[:H] = a * r + m[:H] * (1 - r)
fg = estimate_foreground_ml(src, m)
Image.fromarray((np.dstack([np.clip(fg, 0, 1), m]) * 255).round().astype(np.uint8)).save(f"{T}/cutouts/{N}-cut.png")
