"""Plain cutouts of Flow portraits (flat background), many at once: same mask model and edge cleaning as comic_cutout.py +
plain_cutout.py, without the slow comic filter that was only used for its mask. No filter touches the person.
Usage (from QuillAndKingdom/): py -3.11 -X utf8 tools/flow_cutouts.py <name>-clean.png ... [--key <name>-clean.png ...]
Writes cutouts/<name>-cut.png next to each picture, cropped to the subject. --key = thin parts (rigging, masts): what differs from the
flat background colour is kept too. One picture at a time (low memory)."""
import os, sys, time, cv2, numpy as np
from PIL import Image
from rembg import new_session, remove
from pymatting import estimate_foreground_ml
a = sys.argv[1:]; i = a.index("--key") if "--key" in a else len(a); jobs = [(p, False) for p in a[:i]] + [(p, True) for p in a[i + 1:]]
s = new_session("isnet-general-use", providers=["CPUExecutionProvider"])
for p, key in jobs:
    t = time.time(); im = Image.open(p).convert("RGB"); m = np.asarray(remove(im, session=s, only_mask=True)).astype(np.float64) / 255
    m[m < 24 / 255] = 0; src = np.asarray(im).astype(np.float64) / 255
    m = cv2.erode(m, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))); m = np.clip((cv2.GaussianBlur(m, (0, 0), 1.0) - .12) / .8, 0, 1)
    if key:
        bg = np.median(np.vstack([src[:60].reshape(-1, 3), src[-60:].reshape(-1, 3)]), 0); d = np.abs(src - bg).max(2)
        near = cv2.dilate((m > .5).astype(np.uint8), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (301, 301)))
        m = np.maximum(m * (d > .03), np.clip((d - .10) / .30, 0, 1) * near)
    ys, xs = np.where(m > .16); x0, x1, y0, y1 = xs.min(), xs.max() + 1, max(0, ys.min() - 4), ys.max() + 1
    m, src = m[y0:y1, x0:x1], src[y0:y1, x0:x1]; fg = estimate_foreground_ml(src, m)
    o = os.path.join(os.path.dirname(p), "cutouts", os.path.basename(p).replace("-clean.png", "-cut.png")); os.makedirs(os.path.dirname(o), exist_ok=True)
    Image.fromarray((np.dstack([np.clip(fg, 0, 1), m]) * 255).round().astype(np.uint8)).save(o, compress_level=3); print(os.path.basename(o), x1 - x0, y1 - y0, f"{time.time() - t:.1f}s", flush=True)
