"""Join check: does the picture jump where two rendered parts meet?

  python -X utf8 tools/join-check.py <part.mp4>              compares it with its neighbours (…Part12… ↔ …Part11/13…, or …-12.mp4)
  python -X utf8 tools/join-check.py <a.mp4|still> <b.mp4|still>   last frame of a against the first frame of b (a full-frame still
                                                             of part N's first frame can be checked BEFORE N is rendered)

Boxer (Quill 13) shipped with a size jump at 30:00: a shot that STARTED in finished Part 12 was zoomed while preparing Part 13.
Verdicts per join: SMOOTH (same picture) · CUT (another scene: fine if a cut is meant there) · JUMP (same scene, moved or resized).
Exit code 2 when any join is a JUMP. qc-video.sh runs this for every part.
"""
import os
import re
import subprocess
import sys

import numpy as np

W, H = 480, 270


def grab(path, last, every=False):
    """last (or first) frame as float RGB, W x H; every=True: all frames of the last half second"""
    args = ['ffmpeg', '-v', 'error']
    if path.lower().endswith('.mp4'):
        args += ['-hwaccel', 'cuda']  # ffmpeg falls back to the CPU by itself
    if path.lower().endswith(('.png', '.jpg', '.jpeg')):
        args += ['-i', path]
    elif last:
        args += ['-sseof', '-0.5', '-i', path]
    else:
        args += ['-i', path]
    args += ['-an', '-vf', f'scale={W}:{H}:flags=area', '-f', 'rawvideo', '-pix_fmt', 'rgb24']
    if not (last and '-sseof' in args):
        args += ['-frames:v', '1']
    raw = subprocess.run(args + ['-'], capture_output=True).stdout
    n = W * H * 3
    if len(raw) < n:
        raise SystemExit(f'join-check: no frame from {path}')
    pic = lambda k: np.frombuffer(raw[k * n:][:n], np.uint8).reshape(H, W, 3).astype(float)
    return [pic(k) for k in range(len(raw) // n)] if every else pic(len(raw) // n - 1)


def motion(path):
    """how much the picture changes from frame to frame anyway just before the join (figures walking, a camera on the move)"""
    if not path.lower().endswith('.mp4'):
        return 0.0
    f = grab(path, True, every=True)[-6:]
    return float(np.median([(np.abs(x - y).max(axis=2) > 40).mean() for x, y in zip(f, f[1:])])) if len(f) > 1 else 0.0


def verdict(a, b):
    """changed = share of pixels that differ clearly; hist = how alike the colours are (1 = the same scene)"""
    changed = float((np.abs(a - b).max(axis=2) > 40).mean())
    q = lambda im: np.bincount((im.astype(int) // 32 @ np.array([64, 8, 1])).ravel(), minlength=512) / (W * H)
    hist = float(np.minimum(q(a), q(b)).sum())
    v = 'SMOOTH' if changed < 0.02 else 'JUMP' if hist > 0.80 else 'CUT'
    return v, changed, hist


def neighbours(path):
    d, f = os.path.split(path)
    m = re.search(r'(?i)(part)(\d+)', f) or re.search(r'(-)(\d+)(?=\.mp4$)', f)
    if not m:
        return []
    n, w = int(m[2]), len(m[2])
    name = lambda k: os.path.join(d, f[:m.start(2)] + str(k).zfill(w if m[2][0] == '0' else 1) + f[m.end(2):])
    if m[1] == '-':
        name = lambda k: os.path.join(d, f[:m.start(2)] + str(k).zfill(w) + f[m.end(2):])
    if m[1] != '-' and w > 1 and not os.path.exists(name(n - 1)):
        plain = name  # part10 next to part09: "10" has no leading zero, its neighbour does
        name = lambda k: plain(k) if len(str(k)) >= w else os.path.join(d, f[:m.start(2)] + str(k).zfill(w) + f[m.end(2):])
    out = []
    if os.path.exists(name(n - 1)):
        out.append((name(n - 1), path, f'{n - 1}|{n}'))
    if os.path.exists(name(n + 1)):
        out.append((path, name(n + 1), f'{n}|{n + 1}'))
    return out


def main():
    args = sys.argv[1:]
    joins = [(args[0], args[1], 'a|b')] if len(args) == 2 else neighbours(args[0])
    bad = 0
    for a, b, label in joins:
        v, c, h = verdict(grab(a, True), grab(b, False))
        note = ''
        if v == 'JUMP':  # no jump when the picture was already changing this much on every frame (Quill 003 at 10:00)
            m = motion(a)
            if c <= 1.5 * m:
                v, note = 'SMOOTH', f', normal motion here {m * 100:.1f}% a frame'
        bad += v == 'JUMP'
        print(f'join {label}: {v} (changed {c * 100:.1f}% of the picture, colours {h * 100:.0f}% alike{note})')
    if not joins:
        print('join: no neighbouring part to compare')
    sys.exit(2 if bad else 0)


if __name__ == '__main__':
    main()
