"""Remove the static semi-transparent sparkle overlays from Flow/Veo clips by reverse alpha blending.

Model per pixel p (per channel): O = a*c + (1-a)*B   (B = true scene, c = mark colour, a = mark opacity)
The marks sit at the same pixels in every clip, so with the clips' median frames O_v and an inpainted background
estimate B_v we fit, per pixel, O_v - B_v = k - a*B_v  (k = a*c) by least squares over the clips that carry the mark.
Each frame is then restored with B = (O - k) / (1 - a).
usage: wm_clean.py <src dir with s1..sN.mp4> <out dir> <work dir> [N]"""
import subprocess, sys, os, json
import numpy as np, cv2

SRC, OUT, WORK = sys.argv[1], sys.argv[2], sys.argv[3]
N = int(sys.argv[4]) if len(sys.argv) > 4 else 10
X0, Y0, W, H = 1500, 700, 420, 380
os.makedirs(OUT, exist_ok=True)
med = np.load(os.path.join(WORK, "medians.npz"))
clips = [f"s{i}" for i in range(1, N + 1)]
O = np.stack([med[c] for c in clips]).astype(np.float32)          # (N,H,W,3)

# 1. template of the marks: bright detail common to all clips
L = []
for o in O:
    g = o.mean(axis=2)
    L.append(g - cv2.GaussianBlur(g, (0, 0), 12))                      # local brightness lift
T = np.median(np.stack(L), axis=0)                                     # what all clips share = the marks
mask = (T > 9).astype(np.uint8)
soft = (T > 4).astype(np.uint8)  # reaches the thin star tips
mask = cv2.morphologyEx(mask, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
n, lab, stats, cent = cv2.connectedComponentsWithStats(mask)
comps = sorted([(stats[i, cv2.CC_STAT_AREA], i) for i in range(1, n)], reverse=True)[:2]   # big + small sparkle
marks = []
for area, i in comps:
    m = (lab == i).astype(np.uint8)
    # fill the star solid (its dim interior can fall under the threshold)
    cnts, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    m = np.zeros_like(m); cv2.drawContours(m, cnts, -1, 1, thickness=cv2.FILLED)
    m = cv2.dilate(m, np.ones((3, 3), np.uint8)) | (cv2.dilate(m, np.ones((9, 9), np.uint8)) & soft)  # add the tips
    area = int(m.sum())
    marks.append({"area": int(area), "cx": float(cent[i][0]) + X0, "cy": float(cent[i][1]) + Y0, "m": m})
print("marks:", [(round(k["cx"]), round(k["cy"]), k["area"]) for k in marks])

A = np.zeros((H, W, 3), np.float32); K = np.zeros((H, W, 3), np.float32)
present = {}
for k, mk in enumerate(marks):
    region = cv2.dilate(mk["m"], np.ones((15, 15), np.uint8))            # where the mark (incl. soft edge) can be
    hole = cv2.dilate(mk["m"], np.ones((13, 13), np.uint8))                 # what we inpaint for the background guess
    ring = (cv2.dilate(hole, np.ones((9, 9), np.uint8)) - hole).astype(bool)
    Bs, use = [], []
    for v, o in enumerate(O):
        b = cv2.inpaint(o.astype(np.uint8), hole, 9, cv2.INPAINT_TELEA).astype(np.float32)
        Bs.append(b)
        g = o.mean(axis=2); gb = b.mean(axis=2)
        lift = float((g - gb)[mk["m"].astype(bool)].mean())             # how much brighter inside the mark
        use.append(lift > 6)
    present[k] = [clips[v] for v in range(len(O)) if use[v]]
    idx = [v for v in range(len(O)) if use[v]]
    if len(idx) < 3:
        print(f"mark {k}: only in {len(idx)} clips, skipped"); continue
    Bv = np.stack([Bs[v] for v in idx]); Ov = O[idx]
    # least squares per pixel with ONE opacity for all three channels (per-channel fits gave colour specks:
    # video chroma is half resolution, so channels disagree at edges):  (O - B) = a*c - a*B
    Bv = np.stack([Bs[v] for v in idx]); Ov = O[idx]
    # first a single mark colour c from the strongest pixels, then a per pixel from all channels at once
    x = Bv.reshape(len(idx), -1, 3); y = (Ov - Bv).reshape(len(idx), -1, 3)
    core = (mk["m"].reshape(-1) > 0)
    # with c unknown: y = a*(c - B). Estimate c as the colour that makes a consistent across channels:
    # start from near-white and refine twice
    c = np.array([250.0, 240.0, 228.0])
    for _ in range(3):
        d = c[None, None, :] - x                                             # (n,P,3)
        a_pix = (y * d).sum((0, 2)) / np.maximum((d * d).sum((0, 2)), 1e-3)  # (P,)
        a_pix = np.clip(a_pix, 0, 0.85)
        sel_c = core & (a_pix > 0.2)
        if sel_c.sum() > 20:
            c = np.median((y[:, sel_c, :] / a_pix[sel_c][None, :, None] + x[:, sel_c, :]).reshape(-1, 3), axis=0)
    a = a_pix.reshape(H, W)
    a = np.where(region.astype(bool), a, 0)
    a = cv2.GaussianBlur(a, (3, 3), 0) * region
    a = np.repeat(a[..., None], 3, axis=2)
    print(f"mark {k} @({mk['cx']:.0f},{mk['cy']:.0f}): in {len(idx)}/{len(O)} clips, max opacity {a.max():.2f}, colour {np.round(c)}")
    K = np.where(a > 0, a * c, K)
    A = np.maximum(A, a)
np.savez_compressed(os.path.join(WORK, "alpha.npz"), A=A, K=K)
json.dump({str(k): v for k, v in present.items()}, open(os.path.join(WORK, "present.json"), "w"))

# 2. clean every frame of every clip
fw, fh = 1920, 1080
for ci, c in enumerate(clips):
    src = os.path.join(SRC, f"{c}.mp4")
    rate = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=r_frame_rate",
                           "-of", "csv=p=0", src], capture_output=True, text=True).stdout.strip()
    has_audio = bool(subprocess.run(["ffprobe", "-v", "error", "-select_streams", "a", "-show_entries", "stream=index",
                                     "-of", "csv=p=0", src], capture_output=True, text=True).stdout.strip())
    # only the marks this clip actually carries
    Ac = np.zeros_like(A); Kc = np.zeros_like(K)
    rim = np.zeros((H, W), np.uint8)
    for k, mk in enumerate(marks):
        if c in present.get(k, []):
            reg = cv2.dilate(mk["m"], np.ones((15, 15), np.uint8)).astype(bool)[..., None]
            Ac = np.where(reg, A, Ac); Kc = np.where(reg, K, Kc)
            # the sharp bright outline can't be un-blended exactly (compression smears it): inpaint a thin band
            rim |= cv2.dilate(mk["m"], np.ones((7, 7), np.uint8)) - cv2.erode(mk["m"], np.ones((5, 5), np.uint8))
    Ac = np.minimum(Ac, 0.7)
    # per-clip low-frequency residual inside the stars (what the shared fit left behind), from the clip's median
    mclip = med[c].astype(np.float32)
    first = np.clip(np.where(Ac > 0.01, (mclip - Kc) / np.maximum(1 - Ac, 0.15), mclip), 0, 255).astype(np.uint8)
    if rim.any(): first = cv2.inpaint(first, rim, 4, cv2.INPAINT_TELEA)
    starmask = (Ac[..., 0] > 0.01).astype(np.uint8)
    corr = np.zeros((H, W, 3), np.float32)
    if starmask.any():
        guess = cv2.inpaint(first, cv2.dilate(starmask, np.ones((5, 5), np.uint8)), 9, cv2.INPAINT_TELEA).astype(np.float32)
        D = first.astype(np.float32) - guess
        D = cv2.GaussianBlur(D, (0, 0), 4)                               # low frequencies only: keeps real texture
        w = cv2.GaussianBlur(starmask.astype(np.float32), (0, 0), 2)[..., None]
        corr = D * w
    dec = subprocess.Popen(["ffmpeg", "-v", "error", "-i", src, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE)
    out = os.path.join(OUT, f"{c}.mp4")
    enc_cmd = ["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{fw}x{fh}", "-r", rate, "-i", "-"]
    if has_audio: enc_cmd += ["-i", src, "-map", "0:v", "-map", "1:a", "-c:a", "copy"]
    enc_cmd += ["-c:v", "libx264", "-preset", "slow", "-crf", "14", "-pix_fmt", "yuv420p", "-movflags", "+faststart", out]
    enc = subprocess.Popen(enc_cmd, stdin=subprocess.PIPE)
    nfr = 0
    while True:
        buf = dec.stdout.read(fw * fh * 3)
        if len(buf) < fw * fh * 3: break
        f = np.frombuffer(buf, np.uint8).reshape(fh, fw, 3).copy()
        r = f[Y0:Y0 + H, X0:X0 + W].astype(np.float32)
        fixed = (r - Kc) / np.maximum(1 - Ac, 0.15)
        reg = np.clip(np.where(Ac > 0.01, fixed, r), 0, 255).astype(np.uint8)
        if rim.any(): reg = cv2.inpaint(reg, rim, 4, cv2.INPAINT_TELEA)
        reg = np.clip(reg.astype(np.float32) - corr, 0, 255).astype(np.uint8)
        f[Y0:Y0 + H, X0:X0 + W] = reg
        enc.stdin.write(f.tobytes()); nfr += 1
    enc.stdin.close(); enc.wait(); dec.wait()
    print(f"{c}: {nfr} frames -> {out}  (marks: {[k for k in present if c in present[k]]}, audio: {has_audio})")
