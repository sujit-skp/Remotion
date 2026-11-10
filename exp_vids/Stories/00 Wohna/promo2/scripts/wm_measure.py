"""Measure the white sparkle overlays on Flow/Veo clips.
For each clip: median frame of the bottom-right region (locked camera, so the median is the clean-ish scene + the
static overlay), a smooth background estimate (median blur), and the bright difference that is the sparkle.
Writes a visual sheet and alpha estimates (npz) for wm_clean.py."""
import subprocess, sys, os
import numpy as np, cv2

SRC = sys.argv[1]; OUT = sys.argv[2]
X0, Y0, W, H = 1500, 700, 420, 380
os.makedirs(OUT, exist_ok=True)

def frames(path):
    cmd = ["ffmpeg", "-v", "error", "-i", path, "-vf", f"crop={W}:{H}:{X0}:{Y0}", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"]
    raw = subprocess.run(cmd, capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.uint8).reshape(-1, H, W, 3)

meds, rows = {}, []
for i in range(1, 11):
    f = frames(os.path.join(SRC, f"s{i}.mp4"))
    med = np.median(f, axis=0).astype(np.float32)
    meds[i] = med
    gray = cv2.cvtColor(med.astype(np.uint8), cv2.COLOR_RGB2GRAY).astype(np.float32)
    bg = cv2.medianBlur(gray.astype(np.uint8), 31).astype(np.float32)
    diff = np.clip(gray - bg, 0, 255)
    vis = np.hstack([med.astype(np.uint8), cv2.cvtColor(np.clip(diff * 4, 0, 255).astype(np.uint8), cv2.COLOR_GRAY2RGB)])
    rows.append(vis)
    print(f"s{i}: frames {len(f)}, max bright diff {diff.max():.0f}")
sheet = np.vstack(rows[:5]); sheet2 = np.vstack(rows[5:])
cv2.imwrite(os.path.join(OUT, "measure.jpg"), cv2.cvtColor(np.hstack([sheet, sheet2]), cv2.COLOR_RGB2BGR))
np.savez_compressed(os.path.join(OUT, "medians.npz"), **{f"s{i}": m for i, m in meds.items()})
