"""Flicker check for 2.5D (kit3d) renders: finds z-fighting / shimmering surfaces before the 4K render.

    python QuillAndKingdom/tools/flickercheck.py <video.mp4> <out folder> [--start 0] [--fps 30] [--min 6] [--area 40]

How: frames are decoded small (240x135, grey). A pixel "flickers" on frame t when its brightness jumps one way and then
straight back (|d| > 18 both times, opposite signs) — the signature of z-fighting, which camera moves and slides don't
make (they change in one direction). Counts are summed per 1-second window; a window is flagged when at least --area
pixels flickered on >= --min frames. For each flagged window a marked frame (red = flicker) is written to the out folder
so you can see WHAT flickers: intended flicker (fire, twinkling stars, snow) is fine, a wall/cushion/prop is a bug.
Prints one line per flagged window and a final "FLICKER: n windows flagged" line.
"""
import argparse
import os
import subprocess

import numpy as np

W, H = 240, 135


def frames(path):
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-i", path, "-vf", f"scale={W}:{H}:flags=area,format=gray", "-f", "rawvideo", "-"], stdout=subprocess.PIPE)
    n = W * H
    while True:
        b = p.stdout.read(n)
        if len(b) < n:
            break
        yield np.frombuffer(b, np.uint8).astype(np.int16)
    p.wait()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video")
    ap.add_argument("out")
    ap.add_argument("--start", type=float, default=0.0, help="film time of the first frame (for the report)")
    ap.add_argument("--fps", type=float, default=30)
    ap.add_argument("--min", type=int, default=6)
    ap.add_argument("--area", type=int, default=40)
    a = ap.parse_args()
    os.makedirs(a.out, exist_ok=True)
    win = int(round(a.fps))
    prev2 = prev1 = None
    count = np.zeros(W * H, np.int16)
    last = None
    flagged = 0
    for i, f in enumerate(frames(a.video)):
        if prev1 is not None and prev2 is not None:
            d1 = f - prev1
            d2 = prev1 - prev2
            fl = (np.abs(d1) > 18) & (np.abs(d2) > 18) & (np.sign(d1) != np.sign(d2))
            count += fl
        prev2, prev1, last = prev1, f, f
        if (i + 1) % win == 0:
            hot = count >= a.min
            n = int(hot.sum())
            if n >= a.area:
                flagged += 1
                t = a.start + (i + 1 - win) / a.fps
                ys, xs = np.nonzero(hot.reshape(H, W))
                print(f"{int(t // 60)}:{t % 60:05.2f}  {n:5d} px flicker  box x {xs.min()}-{xs.max()} y {ys.min()}-{ys.max()} (of {W}x{H})")
                img = np.repeat(last.reshape(H, W, 1).clip(0, 255).astype(np.uint8), 3, axis=2)
                img[hot.reshape(H, W)] = [255, 0, 0]
                big = np.kron(img, np.ones((4, 4, 1), np.uint8))
                fn = os.path.join(a.out, f"flicker_{t:07.2f}.ppm")
                with open(fn, "wb") as fh:
                    fh.write(f"P6 {W * 4} {H * 4} 255\n".encode() + big.tobytes())
            count[:] = 0
    print(f"FLICKER: {flagged} windows flagged")


if __name__ == "__main__":
    main()
