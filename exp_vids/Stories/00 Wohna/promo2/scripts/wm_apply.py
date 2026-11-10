"""Clean one more Flow/Veo clip with the overlay model already fitted by wm_clean.py (alpha.npz: A = opacity, K = opacity*colour,
over the region x 1500..1920, y 700..1080). Only the marks the clip actually carries are removed (detected per clip).
usage: python -X utf8 scripts/wm_apply.py <in.mp4> <out.mp4> <alpha.npz>"""
import subprocess, sys
import numpy as np, cv2

SRC, OUT, ALPHA = sys.argv[1], sys.argv[2], sys.argv[3]
X0, Y0, W, H = 1500, 700, 420, 380
FW, FH = 1920, 1080
d = np.load(ALPHA)
A, K = d["A"].astype(np.float32), d["K"].astype(np.float32)

raw = subprocess.run(["ffmpeg", "-v", "error", "-i", SRC, "-vf", f"crop={W}:{H}:{X0}:{Y0}", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True, check=True).stdout
reg = np.frombuffer(raw, np.uint8).reshape(-1, H, W, 3)
med = np.median(reg, axis=0).astype(np.float32)

# split the model into its marks and keep the ones this clip shows (brighter inside the star than around it)
core = (A[..., 0] > 0.05).astype(np.uint8)
n, lab = cv2.connectedComponents(cv2.morphologyEx(core, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8)))
Ac, Kc, rim = np.zeros_like(A), np.zeros_like(K), np.zeros((H, W), np.uint8)
g = med.mean(axis=2)
for i in range(1, n):
    m = (lab == i).astype(np.uint8)
    if m.sum() < 300: continue
    ring = (cv2.dilate(m, np.ones((15, 15), np.uint8)) - cv2.dilate(m, np.ones((5, 5), np.uint8))).astype(bool)
    lift = float(g[m.astype(bool)].mean() - g[ring].mean())
    ys, xs = np.nonzero(m)
    print(f"mark at ({xs.mean() + X0:.0f},{ys.mean() + Y0:.0f}), area {m.sum()}, lift {lift:+.1f}", "-> removing" if lift > 4 else "-> not in this clip")
    if lift <= 4: continue
    region = cv2.dilate(m, np.ones((19, 19), np.uint8)).astype(bool)[..., None]
    Ac = np.where(region, A, Ac); Kc = np.where(region, K, Kc)
    rim |= cv2.dilate(m, np.ones((9, 9), np.uint8)) - cv2.erode(m, np.ones((5, 5), np.uint8))
Ac = np.minimum(Ac, 0.7)


def unblend(r):
    x = np.clip(np.where(Ac > 0.01, (r - Kc) / np.maximum(1 - Ac, 0.15), r), 0, 255).astype(np.uint8)
    return cv2.inpaint(x, rim, 4, cv2.INPAINT_TELEA) if rim.any() else x


# per-clip low-frequency residual (what the shared model leaves behind)
first = unblend(med)
star = (Ac[..., 0] > 0.01).astype(np.uint8)
corr = np.zeros((H, W, 3), np.float32)
if star.any():
    guess = cv2.inpaint(first, cv2.dilate(star, np.ones((5, 5), np.uint8)), 9, cv2.INPAINT_TELEA).astype(np.float32)
    corr = cv2.GaussianBlur(first.astype(np.float32) - guess, (0, 0), 4) * cv2.GaussianBlur(star.astype(np.float32), (0, 0), 2)[..., None]

rate = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=r_frame_rate", "-of", "csv=p=0", SRC], capture_output=True, text=True).stdout.strip()
dec = subprocess.Popen(["ffmpeg", "-v", "error", "-i", SRC, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE)
enc = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{FW}x{FH}", "-r", rate, "-i", "-",
                        "-an", "-c:v", "libx264", "-preset", "slow", "-crf", "14", "-g", "12", "-keyint_min", "12", "-pix_fmt", "yuv420p", "-movflags", "+faststart", OUT], stdin=subprocess.PIPE)
nfr = 0
while True:
    buf = dec.stdout.read(FW * FH * 3)
    if len(buf) < FW * FH * 3: break
    f = np.frombuffer(buf, np.uint8).reshape(FH, FW, 3).copy()
    r = unblend(f[Y0:Y0 + H, X0:X0 + W].astype(np.float32))
    f[Y0:Y0 + H, X0:X0 + W] = np.clip(r.astype(np.float32) - corr, 0, 255).astype(np.uint8)
    enc.stdin.write(f.tobytes()); nfr += 1
enc.stdin.close(); enc.wait(); dec.wait()
print(f"{nfr} frames -> {OUT}")
