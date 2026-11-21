"""Automatic motion QA on a low-res proxy of a film (memory motion-overlap-qa: stills every 3 s miss jitter, flicker,
abrupt cuts). Reads every frame of the proxy and flags:
  CUT     a frame that changes far more than its neighbours (hard cut / jump / pop of a whole set)
  FLASH   a frame much brighter or darker than both neighbours (one-frame flicker)
  JITTER  the camera's global shift (phase correlation) flips direction back and forth within ~0.5 s
  FREEZE  nothing moves for >= 6 s
Then writes a 0.2 s strip (8 frames, 1.6 s) around each flagged moment and each --at time, so they can be looked at.

  py -3.11 -X utf8 scripts/motion-qa.py <proxy.mp4> <out dir> [--offset 0] [--at 12.3 45.6 ...]
"""
import argparse
import os

import cv2
import numpy as np


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video")
    ap.add_argument("out")
    ap.add_argument("--offset", type=float, default=0.0, help="film time of the proxy's frame 0 (s)")
    ap.add_argument("--at", type=float, nargs="*", default=[], help="extra film times to strip")
    a = ap.parse_args()
    os.makedirs(a.out, exist_ok=True)

    cap = cv2.VideoCapture(a.video)
    fps = cap.get(cv2.CAP_PROP_FPS) or 30
    prev = None
    diffs, lums, shifts, frames_small = [], [], [], []
    win = None
    while True:
        ok, fr = cap.read()
        if not ok:
            break
        g = cv2.cvtColor(cv2.resize(fr, (320, 180), interpolation=cv2.INTER_AREA), cv2.COLOR_BGR2GRAY).astype(np.float32)
        if win is None:
            win = cv2.createHanningWindow(g.shape[::-1], cv2.CV_32F)
        lums.append(float(g.mean()))
        if prev is not None:
            diffs.append(float(np.mean(np.abs(g - prev))))
            (dx, dy), resp = cv2.phaseCorrelate(prev, g, win)
            shifts.append((dx, dy, resp))
        else:
            diffs.append(0.0)
            shifts.append((0.0, 0.0, 0.0))
        prev = g
    cap.release()
    n = len(diffs)
    d = np.array(diffs)
    L = np.array(lums)
    t = lambda i: a.offset + i / fps
    flags = []

    # CUT: diff > 12 grey levels and > 4x the median of the surrounding second (excluding itself)
    for i in range(1, n):
        lo, hi = max(1, i - 15), min(n, i + 16)
        ctx = np.concatenate([d[lo:i], d[i + 1:hi]])
        base = float(np.median(ctx)) if len(ctx) else 0.0
        if d[i] > 12 and d[i] > 4 * max(base, 1.0):
            flags.append((i, "CUT", f"diff {d[i]:.1f} vs {base:.1f}"))
    # FLASH: one frame off from both neighbours by > 10 grey levels in the same direction
    for i in range(1, n - 1):
        a1, a2 = L[i] - L[i - 1], L[i] - L[i + 1]
        if abs(a1) > 10 and abs(a2) > 10 and np.sign(a1) == np.sign(a2):
            flags.append((i, "FLASH", f"lum {L[i - 1]:.0f}->{L[i]:.0f}->{L[i + 1]:.0f}"))
    # JITTER: >= 3 direction flips of a clear (>= 0.4 px at 320 wide, well-correlated) global shift within 15 frames
    sx = np.array([s[0] if s[2] > 0.3 and abs(s[0]) >= 0.4 else 0 for s in shifts])
    sy = np.array([s[1] if s[2] > 0.3 and abs(s[1]) >= 0.4 else 0 for s in shifts])
    last_j = -99
    for i in range(15, n):
        for comp, name in ((sx, "x"), (sy, "y")):
            seg = comp[i - 15:i]
            nz = seg[seg != 0]
            flips = int(np.sum(np.sign(nz[1:]) != np.sign(nz[:-1]))) if len(nz) > 1 else 0
            if flips >= 3 and i - last_j > 30:
                flags.append((i - 8, "JITTER", f"{name} shift flips {flips}x in 0.5 s"))
                last_j = i
    # FREEZE: >= 6 s with every frame diff < 0.05
    run = 0
    for i in range(1, n):
        run = run + 1 if d[i] < 0.05 else 0
        if run == int(6 * fps):
            flags.append((i - run + 1, "FREEZE", "no motion for 6 s+"))

    flags.sort()
    with open(os.path.join(a.out, "flags.txt"), "w", encoding="utf8") as f:
        for i, kind, why in flags:
            m, s = divmod(t(i), 60)
            line = f"{t(i):8.2f}s ({int(m)}:{s:05.2f})  {kind:6s} {why}"
            f.write(line + "\n")
            print(line)
        print(f"{len(flags)} flag(s) over {n / fps:.1f} s ({n} frames)")

    # strips: 8 frames every 0.2 s, centred on each flag / --at time (merge flags closer than 1 s)
    times, lastt = [], -9.0
    for i, _, _ in flags:
        if t(i) - lastt > 1.0:
            times.append(t(i))
            lastt = t(i)
    times += a.at
    cap = cv2.VideoCapture(a.video)
    for T in sorted(set(round(x, 2) for x in times)):
        tiles = []
        for k in range(-4, 4):
            fi = int(round((T - a.offset + k * 0.2) * fps))
            fi = min(max(fi, 0), n - 1)
            cap.set(cv2.CAP_PROP_POS_FRAMES, fi)
            ok, fr = cap.read()
            if not ok:
                continue
            fr = cv2.resize(fr, (480, 270))
            cv2.putText(fr, f"{a.offset + fi / fps:.2f}", (8, 22), cv2.FONT_HERSHEY_SIMPLEX, 0.6, (0, 0, 0), 3)
            cv2.putText(fr, f"{a.offset + fi / fps:.2f}", (8, 22), cv2.FONT_HERSHEY_SIMPLEX, 0.6, (255, 255, 255), 1)
            tiles.append(fr)
        while len(tiles) < 8:
            tiles.append(np.zeros((270, 480, 3), np.uint8))
        sheet = np.vstack([np.hstack(tiles[:4]), np.hstack(tiles[4:])])
        cv2.imwrite(os.path.join(a.out, f"strip-{T:07.2f}.jpg"), sheet, [cv2.IMWRITE_JPEG_QUALITY, 85])
    cap.release()


if __name__ == "__main__":
    main()
