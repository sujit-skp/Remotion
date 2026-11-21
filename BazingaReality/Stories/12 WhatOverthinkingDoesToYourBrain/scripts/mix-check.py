"""Story 12 mix check on the rendered full audio (media/audio/full-audio.wav): residual = mix - voice (music + SFX).
Music: 400 ms RMS where no SFX cue sounds, during speech vs in pauses, against the voice's speech RMS (target ~27 / ~20 dB under).
SFX: each cue's loudest 400 ms residual against the voice speech RMS (bells >= 18 dB under, others >= 10; music included,
so this is conservative). Seams: sample steps at the chunk edges.   py -3.11 -X utf8 "<story>/scripts/mix-check.py" cues.json
"""
import json, subprocess, sys
import numpy as np
STORY = "Stories/12 WhatOverthinkingDoesToYourBrain"
SR = 16000
BELLS = ("ding", "sparkle-twinkle", "heavenly-shimmer", "dingdong", "cash-register", "divine-hit", "singing-bowl", "temple-bell", "gong", "deskbell")
def load(p, sr=SR, ch=1):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-ac", str(ch), "-ar", str(sr), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, ch) if ch > 1 else np.frombuffer(raw, np.float32)
db = lambda x: 20 * np.log10(max(1e-9, float(np.sqrt(np.mean(x * x)))))
SR = 48000
mix = load(f"{STORY}/media/audio/full-audio.wav", SR)
voice = load(f"{STORY}/media/audio/voiceover.wav", SR)
n = min(len(mix), len(voice))
# align the voice block by block (each rendered audio chunk sits a few samples apart; inaudible, but subtraction needs it)
res = np.zeros(n, np.float32); v = np.zeros(n, np.float32); B = 2 * SR; lags = []
for a in range(0, n, B):
    m, w = mix[a:a + B], voice[a:min(n, a + B)]
    m = m[:len(w)]
    X = np.fft.rfft(m, 2 * len(m)); Y = np.fft.rfft(w, 2 * len(w)); c = np.fft.irfft(X * np.conj(Y))
    lag = int(np.argmax(np.r_[c[-64:], c[:64]])) - 64 if np.dot(w, w) > 0 else 0
    lags.append(lag)
    ws = np.roll(w, lag); v[a:a + len(w)] = ws; res[a:a + len(w)] = m - ws
g = 1.0
print(f"voice block lags (samples @48k): {sorted(set(lags))}; residual/mix energy {db(res)-db(mix[:n]):.1f} dB")
vo = json.load(open(f"{STORY}/voiceover.json", encoding="utf8"))
win = int(0.4 * SR)
vlev = np.array([db(g * v[i:i + win]) for i in range(0, n - win, win)])
speech = vlev[vlev > vlev.max() - 30]
V = 20 * np.log10(np.mean(10 ** (speech / 20)))
print(f"voice speech RMS (in mix) {V:.1f} dB")
cues = json.load(open(sys.argv[1], encoding="utf8"))
busy = np.zeros(n, bool)
for c in cues:
    a = int(c["at"] * SR); busy[max(0, a - 1600):a + int(c.get("len", 2.5) * SR) + 1600] = True
talk = np.zeros(n, bool)
for w in vo["words"]:
    talk[int(w["start"] * SR):int(w["end"] * SR)] = True
sk = np.zeros(n, bool)
for s in vo["skits"]:
    sk[int(s["start"] * SR):int(s["end"] * SR)] = True
ms, mp = [], []
for i in range(0, n - win, win):
    if busy[i:i + win].any() or sk[i:i + win].any(): continue
    (ms if talk[i:i + win].mean() > 0.6 else mp if not talk[max(0, i - 4800):i + win + 4800].any() else []).append(db(res[i:i + win]))
for name, arr in (("speech", ms), ("pauses", mp)):
    arr = np.array(arr); arr = arr[arr > -90]
    if not len(arr): print(f'music in {name}: no clean windows'); continue
    print(f"music in {name}: {len(arr)} windows, median {np.median(arr):.1f} dB = {V-np.median(arr):.1f} under the voice, loudest {arr.max():.1f} dB = {V-arr.max():.1f} under")
bad = 0
for c in cues:
    a = int(c["at"] * SR); b = min(n, a + int(min(c.get("len", 2.2), 2.2) * SR))
    seg = res[a:b]
    lvl = max(db(seg[k:k + win]) for k in range(0, max(1, len(seg) - win + 1), win // 4)) if len(seg) >= win else db(seg)
    need = 18 if c["name"].startswith(BELLS) else 10
    if V - lvl < need:
        bad += 1; print(f"  {c['at']:8.2f} {c['name']:22s} {lvl:6.1f} dB {V-lvl:5.1f} under (need {need})  <-- TOO LOUD")
# music in pauses, straight from the bed x the pause level in src/Overthink/music.tsx (PAUSE)
import re
pause = float(re.search(r"const PAUSE = ([0-9.]+)", open("src/Overthink/music.tsx", encoding="utf8").read()).group(1))
bed = load(f"{STORY}/media/audio/bgm/bgm-full.wav", SR)
bl = np.array([db(bed[i:i + win]) for i in range(0, len(bed) - win, win)]); bl = bl[bl > -70]
print(f"music in pauses (bed x {pause}): median {np.median(bl) + 20*np.log10(pause):.1f} dB = {V - np.median(bl) - 20*np.log10(pause):.1f} under, loudest {V - bl.max() - 20*np.log10(pause):.1f} under")
print(f"SFX in the mix: {len(cues)} cues, {bad} too loud")
full = load(f"{STORY}/media/audio/full-audio.wav", 48000, 2)  # seams on the real stereo file
for fr in (14006, 27950):
    i = int(fr / 30 * 48000)
    step = np.abs(full[i] - full[i - 1]).max(); typ = np.median(np.abs(np.diff(full[i - 4800:i + 4800], axis=0)))
    print(f"seam at frame {fr} ({fr/30:.2f} s): step {step:.4f} (median nearby {typ:.4f}), level {db(full[i-4800:i+4800]):.1f} dB")
