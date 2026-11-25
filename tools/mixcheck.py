"""mixcheck.py <video-or-audio> <voice.wav> <start_s> — music+SFX level against the voice in a rendered part or film.

residual = mix - g*voice, measured in 400 ms RMS windows; "speech" = windows where the voice is above -40 dBFS.
The voice is aligned per 30 s block to the exact sample (16 kHz): the joined films are rendered as audio chunks that can
sit a fraction of a millisecond apart, and even a 0.5 ms misalignment leaves most of the voice in the residual (that
made the 04 India film read "-3 dB" when it was really ~27 dB under; fixed 2026-11-20).
"""
import subprocess
import sys

import numpy as np

R = 16000
mp4, voice, start = sys.argv[1], sys.argv[2], float(sys.argv[3])


def pcm(args):
    raw = subprocess.run(["ffmpeg", "-v", "error"] + args + ["-ac", "1", "-ar", str(R), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).astype(np.float64)


m = pcm(["-i", mp4, "-map", "0:a"])
PAD = int(0.05 * R)  # voice read with 50 ms either side so every block can slide
v = pcm(["-ss", str(max(0.0, start - 0.05)), "-t", str(len(m) / R + 0.1), "-i", voice])
lead = PAD if start >= 0.05 else int(start * R)

BLOCK = 30 * R
W = int(0.4 * R)
dv_all, dr_all, lags, corrs = [], [], [], []
for b0 in range(0, len(m) - W, BLOCK):
    a = m[b0:b0 + BLOCK]
    a = a[: (len(a) // W) * W]
    if len(a) < W:
        break

    def corr_at(lag):
        i = lead + b0 + lag
        if i < 0:
            return -1.0
        b = v[i:i + len(a)]
        if len(b) < W:
            return -1.0
        b = np.pad(b, (0, len(a) - len(b)))
        return float(np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b) + 1e-12))

    coarse = max(range(-int(0.04 * R), int(0.04 * R) + 1, 16), key=corr_at)
    lag = max(range(coarse - 16, coarse + 17), key=corr_at)
    i = lead + b0 + lag
    b = v[i:i + len(a)]
    n = (len(b) // W) * W  # the film runs ~3.5 s past the last word: compare only where there is voice
    if n < W:
        break
    a, b = a[:n], b[:n]
    g = np.dot(a, b) / (np.dot(b, b) + 1e-12)
    r = a - g * b
    k = len(a) // W
    db = lambda x: 20 * np.log10(np.sqrt(np.mean(x.reshape(k, W) ** 2, axis=1)) + 1e-9)
    dv_all.append(db(g * b))
    dr_all.append(db(r))
    lags.append(lag * 1000 / R)
    corrs.append(corr_at(lag))

dv, dr = np.concatenate(dv_all), np.concatenate(dr_all)
sp = dv > -40
diff = dv[sp] - dr[sp]
level = np.median(dv[sp])
print(f"lag {np.median(lags):.2f} ms (blocks {min(lags):.2f}..{max(lags):.2f}), corr {np.median(corrs):.3f} (min {min(corrs):.3f})")
print(f"speech windows {sp.sum()}/{len(dv)}; music+SFX under voice (median) {np.median(diff):.1f} dB; 5th pct {np.percentile(diff, 5):.1f} dB")
print(f"loudest residual window vs speech level: {level - dr.max():.1f} dB under (at {dr.argmax() * 0.4:.1f} s)")
# EVERY window whose music+SFX is less than 10 dB under the speech level (2026-11-25: printing only the loudest one
# made each fix round reveal the next spot), merged into spots, loudest first
loud = np.where(level - dr < 10)[0]
spots = []
for i in loud:
    if spots and i - spots[-1][1] <= 2:
        spots[-1][1] = i
        spots[-1][2] = max(spots[-1][2], dr[i])
    else:
        spots.append([i, i, dr[i]])
print(f"spots under 10 dB: {len(spots)}" + ("" if spots else " (clean)"))
for s0, s1, m in sorted(spots, key=lambda s: -s[2])[:40]:
    t = s0 * 0.4
    print(f"  {int(t // 60):02d}:{t % 60:04.1f} ({t:.1f} s) {level - m:.1f} dB under")
print(f"in gaps: residual median {np.median(dr[~sp]):.1f} dBFS vs speech level {level:.1f} -> {level - np.median(dr[~sp]):.1f} dB under")
