"""Story 18.1 (from 17.2/17.3): remove the Gemini sparkle from a 2752x1536 Flow still by plain un-blending (white star at alpha A over
the picture: orig = c*(1-a) + 255*a  ->  c = (orig - 255*a)/(1-a)), then smooth only the star's thin rim.
Why not tools/gemini-dewm.py as is: with --size 100 it always runs its "interior matching" step (shift the star's
inside to the median colour of the ring around it), and where the star sits across two areas (dark sleeve + skin,
scene 15; a bar edge, scene 27) that painted a DARK star. Same star box as gemini-dewm: (N+2P) px at w-M-N-P, h-M-N-P.
ALPHA 0.30 (checked 2026-12-20 on all 36 stills of this batch, zoomed star grids): 0.34 left dark stars on most,
0.32 dark stars on the dark images, 0.27 light stars; 0.30 left no visible star on any. A per-image fit (least edge
contrast) was tried and picked 0.23–0.29 (light stars), so the fixed value stays.
    python -X utf8 still_dewm.py <in.png> <out.png> [--alpha A]
"""
import os
import sys

import cv2
import numpy as np

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "..", "..")
SHAPE = cv2.imread(os.path.join(ROOT, "tools", "gemini-wm-shape.png"), cv2.IMREAD_GRAYSCALE).astype(np.float64) / 255
N, M, P = 100, 205, 4
A = float(sys.argv[sys.argv.index("--alpha") + 1]) if "--alpha" in sys.argv else 0.30


def clean(src, dst):
    im = cv2.imdecode(np.fromfile(src, np.uint8), cv2.IMREAD_COLOR).astype(np.float64)
    h, w = im.shape[:2]
    s = N + 2 * P
    x0, y0 = w - M - N - P, h - M - N - P
    # 18.1: measured on 13 dark stills: the star sits 1 px up-left of the 17.2 box and is 2 % larger (the old box left a
    # light arc top-left and a dark one bottom-right); its centre alpha is 0.30
    k = s * 1.02 / SHAPE.shape[0]
    m = np.float64([[k, 0, s / 2 - 1.5 - k * (SHAPE.shape[1] / 2 - 0.5)], [0, k, s / 2 - 1.5 - k * (SHAPE.shape[0] / 2 - 0.5)]])
    sh = cv2.warpAffine(SHAPE, m, (s, s), flags=cv2.INTER_LINEAR).clip(0, 1)
    c = im[y0:y0 + s, x0:x0 + s].copy()
    al = (sh * A)[..., None]
    im[y0:y0 + s, x0:x0 + s] = np.clip((c - al * 255) / (1 - al), 0, 255)
    # the anti-aliased rim never un-blends exactly: replace a thin band around it with a local median
    Q = 12
    big = np.ascontiguousarray(im[y0 - Q:y0 + s + Q, x0 - Q:x0 + s + Q].clip(0, 255).astype(np.uint8))
    shb = np.zeros(big.shape[:2]); shb[Q:-Q, Q:-Q] = sh
    # 18.1: a median left a thin dark trace on dark stills -> fill the band from the pixels around it, then put the
    # picture's own fine grain back so the filled band does not look smooth
    ke = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))
    rim = cv2.dilate(((shb > 0.02) & (shb < 0.97)).astype(np.uint8), ke)
    fill = cv2.inpaint(big, rim, 5, cv2.INPAINT_TELEA).astype(np.float64)
    f = big.astype(np.float64); hp = f - cv2.GaussianBlur(f, (0, 0), 1.5)
    out = rim == 0
    sd = np.median(np.abs(hp[out])) * 1.48
    g = np.random.default_rng(1).normal(0, 1, big.shape[:2])
    r = rim.astype(bool)
    big[r] = np.clip(fill + (g * sd)[..., None], 0, 255)[r].astype(np.uint8)
    im[y0 - Q:y0 + s + Q, x0 - Q:x0 + s + Q] = big
    ok, buf = cv2.imencode(".png", im.clip(0, 255).astype(np.uint8))
    buf.tofile(dst)


if __name__ == "__main__":
    clean(sys.argv[1], sys.argv[2])
