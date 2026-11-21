"""Remove Gemini's sparkle watermark (bottom-right) from images, in place or to a folder.

The mark is a white four-point star, 96x96 px, 64 px from the right and bottom edges
(images > 1024 px), alpha-blended at a constant 0.5 inside with an anti-aliased rim:
    marked = a*255 + (1-a)*orig   ->   orig = (marked - a*255) / (1-a)
`gemini-wm-shape.png` (next to this file) is the star's shape (0..1); the rim pixels are
then replaced by a 5x5 median so no hairline outline is left. Pixels outside the
104x104 box are never touched.

Usage:  python -X utf8 tools/gemini-dewm.py <in.png> [<in2.png> ...] --out <folder>
        python -X utf8 tools/gemini-dewm.py <in.png> ... --inplace
        --flow   preset for Google Flow 2752x1536 stills (BazingaReality Story 11, 2026-11-12): a 48 px star, 89 px from the
                 right/bottom edges, alpha 0.34 (measured). Or set --size N --margin M --alpha A yourself.
Built for Cucu Story 9 (2026-11-11); check a zoomed crop afterwards.
"""
import sys, os, numpy as np, cv2
from PIL import Image

N, M, P, A = 96, 64, 4, 0.5
SHAPE = np.asarray(Image.open(os.path.join(os.path.dirname(__file__), 'gemini-wm-shape.png'))).astype(np.float64) / 255

def clean(path, out, N=N, M=M, A=A):
    a = np.asarray(Image.open(path).convert('RGB')).astype(np.float64)
    h, w, _ = a.shape
    x0, y0 = w - M - N - P, h - M - N - P
    c = a[y0:y0 + N + 2 * P, x0:x0 + N + 2 * P]
    shape = SHAPE if N == 96 else np.asarray(Image.fromarray((SHAPE * 255).astype(np.uint8)).resize((N + 2 * P, N + 2 * P), Image.LANCZOS)).astype(np.float64) / 255
    al = (shape * A)[..., None]
    r = np.clip((c - al * 255) / (1 - al), 0, 255)
    if N != 96 or '--match' in sys.argv:
        # JPEG'd sources (Flow): un-blending leaves a slightly dark/bright star. Match the star's inside to the ring of
        # pixels just outside it (per channel), then refill the rim from a wide median. Window Q px around the box.
        Q = 14
        big = a[y0 - Q:y0 + N + 2 * P + Q, x0 - Q:x0 + N + 2 * P + Q].copy()
        big[Q:-Q, Q:-Q] = r
        sh = np.zeros(big.shape[:2]); sh[Q:-Q, Q:-Q] = shape
        star = (sh > 0.02).astype(np.uint8)
        k = lambda n: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (n, n))
        ring = cv2.dilate(star, k(15)).astype(bool) & ~cv2.dilate(star, k(5)).astype(bool)
        inner = sh > 0.6
        for ch in range(3):
            big[..., ch][inner] += np.median(big[..., ch][ring]) - np.median(big[..., ch][inner])
        rim = cv2.dilate(((sh > 0.02) & (sh < 0.95)).astype(np.uint8), k(5)).astype(bool)
        med = cv2.medianBlur(np.ascontiguousarray(np.clip(big, 0, 255).astype(np.uint8)), 9).astype(np.float64)
        big[rim] = med[rim]
        a[y0 - Q:y0 + N + 2 * P + Q, x0 - Q:x0 + N + 2 * P + Q] = big
    else:
        r = r.round().astype(np.uint8)
        band = (shape > 0.03) & (shape < 0.97)
        r[band] = cv2.medianBlur(np.ascontiguousarray(r), 5)[band]
        a[y0:y0 + N + 2 * P, x0:x0 + N + 2 * P] = r
    Image.fromarray(np.clip(a, 0, 255).round().astype(np.uint8)).save(out, **({'quality': 97, 'subsampling': 0} if out.lower().endswith(('.jpg', '.jpeg')) else {}))

if __name__ == '__main__':
    args = sys.argv[1:]
    inplace = '--inplace' in args
    outdir = args[args.index('--out') + 1] if '--out' in args else None
    opt = lambda k, d, t: t(args[args.index(k) + 1]) if k in args else d
    n, m, al = (48, 89, 0.34) if '--flow' in args else (N, M, A)
    n, m, al = opt('--size', n, int), opt('--margin', m, int), opt('--alpha', al, float)
    vals = {str(v) for k in ('--size', '--margin', '--alpha') if k in args for v in [args[args.index(k) + 1]]}
    files = [f for f in args if not f.startswith('--') and f != outdir and f not in vals]
    if not files or not (inplace or outdir):
        sys.exit(__doc__)
    for f in files:
        dst = f if inplace else os.path.join(outdir, os.path.basename(f))
        if outdir: os.makedirs(outdir, exist_ok=True)
        clean(f, dst, n, m, al); print('cleaned', dst)
