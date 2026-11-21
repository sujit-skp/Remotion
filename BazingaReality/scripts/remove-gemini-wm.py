"""Remove the Gemini sparkle watermark from Google Flow images (bottom-right corner) by copying nearby texture over it (Poisson blend).

  py -3.11 -X utf8 BazingaReality/scripts/remove-gemini-wm.py [--up|--left] <in.jpg> <out.png> [<in2> <out2> ...]   (--up: take the patch from above)

The sparkle (landscape) sits 75 px from the right and 70 px from the bottom of a 2752×1536 Flow image, about 75×70 px; the box scales
with the image width for other sizes.
"""
import sys

import cv2
import numpy as np


def clean(src: str, dst: str, from_dir: str = "left") -> None:
    img = cv2.imread(src, cv2.IMREAD_COLOR)
    if img is None:
        raise SystemExit(f"cannot read {src}")
    h, w = img.shape[:2]
    if h > w:  # portrait 1536×2752 (9:16): a smaller sparkle, ~50 px, centred ~113 px from the right and ~116 from the bottom
        k = w / 1536
        bw, bh, mr, mb = round(56 * k), round(56 * k), round(85 * k), round(88 * k)
    else:  # landscape 2752×1536
        k = w / 2752
        bw, bh, mr, mb = round(75 * k), round(70 * k), round(75 * k), round(70 * k)
    x, y = w - mr - bw, h - mb - bh
    pad = round(10 * k)
    x0, y0, x1, y1 = x - pad, y - pad, x + bw + pad, y + bh + pad
    pw, ph = x1 - x0, y1 - y0
    # copy a same-size patch of real texture from just left of the mark, then Poisson-blend it in (keeps the grain,
    # unlike plain inpainting, which leaves a smooth smudge on fabric or concrete)
    if from_dir == "up":
        src_patch = img[y0 - ph - pad : y1 - ph - pad, x0:x1].copy()
    else:
        src_patch = img[y0:y1, x0 - pw - pad : x1 - pw - pad].copy()
    mask = np.full((ph, pw), 255, np.uint8)
    out = cv2.seamlessClone(src_patch, img, mask, (x0 + pw // 2, y0 + ph // 2), cv2.NORMAL_CLONE)
    cv2.imwrite(dst, out)
    print(f"{dst}  (cleaned {bw}×{bh} at {x},{y})")


if __name__ == "__main__":
    args = sys.argv[1:]
    d = "left"
    if args and args[0] in ("--up", "--left"):
        d, args = args[0][2:], args[1:]
    if not args or len(args) % 2:
        raise SystemExit(__doc__)
    for i in range(0, len(args), 2):
        clean(args[i], args[i + 1], d)
