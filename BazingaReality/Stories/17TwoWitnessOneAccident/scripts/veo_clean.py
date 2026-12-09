"""Remove the Gemini sparkle + the small "Veo" text from a 1920x1080 Flow/Veo clip, frame by frame (OpenCV inpaint over a
fixed mask: the star shape from tools/gemini-wm-shape.png, scaled, plus the Veo corner box). Story 16, 2026-12-02.
    python -X utf8 veo_clean.py <frames_in_dir> <frames_out_dir> [--check out.png]
Measured on scene001's clip: star centre (1741, 894), tip to tip ~72 px; "Veo" box x 1860-1920, y 1018-1060.
"""
import os, sys, glob
import numpy as np, cv2
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..', '..')
SHAPE = cv2.imread(os.path.join(ROOT, 'tools', 'gemini-wm-shape.png'), cv2.IMREAD_GRAYSCALE)
CX, CY, TIP = 1741, 894, 72
def mask(h=1080, w=1920):
    m = np.zeros((h, w), np.uint8)
    s = int(round(SHAPE.shape[0] * TIP / 96))
    sh = cv2.resize(SHAPE, (s, s), interpolation=cv2.INTER_LINEAR)
    x0, y0 = CX - s // 2, CY - s // 2
    m[y0:y0 + s, x0:x0 + s] = (sh > 8).astype(np.uint8) * 255
    m = cv2.dilate(m, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (9, 9)))
    m[1016:1062, 1856:1920] = 255
    return m
if __name__ == '__main__':
    src, dst = sys.argv[1], sys.argv[2]
    os.makedirs(dst, exist_ok=True)
    M = mask()
    for f in sorted(glob.glob(os.path.join(src, '*.png'))):
        im = cv2.imread(f)
        out = cv2.inpaint(im, M, 6, cv2.INPAINT_TELEA)
        cv2.imwrite(os.path.join(dst, os.path.basename(f)), out)
    if '--check' in sys.argv:
        f = sorted(glob.glob(os.path.join(dst, '*.png')))[len(glob.glob(os.path.join(dst, '*.png'))) // 2]
        im = cv2.imread(f)[760:1080, 1480:1920]
        cv2.imwrite(sys.argv[sys.argv.index('--check') + 1], cv2.resize(im, None, fx=2, fy=2))
