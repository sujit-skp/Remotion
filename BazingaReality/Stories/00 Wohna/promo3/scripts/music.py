"""Modern energetic electronic music with a subtle winter/festive crystal sparkle (125 BPM, D - A - Bm - G).
Every bar is 1.92 s (4 x 0.48 s), grid-locked so ROOM1..ROOM5 each land squarely on a bar downbeat!
Run: python -X utf8 scripts/music.py -> media/audio/music.wav
"""
import json, os, wave
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR = 48000
W = json.load(open(os.path.join(ROOT, "src", "words.json"), encoding="utf8"))
DUR = W["duration"]
T = {w["i"]: w["start"] for w in W["words"]}

STILL = T[4]               # "Still no room?" — brief tension drop
HOME = T[10]               # "Let's get you somewhere..." — warm lifestyle groove enters
ROOM1 = T[24] - 0.16       # 11.754 s — Bar downbeat for ROOM 01..05 (each 1 bar = 1.92 s)
BOOK = ROOM1 + 5 * 1.92    # 21.354 s — Booking made simple
CTA = T[58] - 0.25         # Don't miss your December move
WOHNA = T[67]              # Final resolve

BEAT = 0.48                # 125 BPM
BAR = 4 * BEAT             # 1.92 s per bar
rng = np.random.default_rng(12)
N = int(DUR * SR) + SR
dry = np.zeros((2, N))
send = np.zeros((2, N))
duck = np.ones(N)


def hz(midi): return 440.0 * 2 ** ((midi - 69) / 12)
def tt(sec): return np.arange(int(sec * SR)) / SR
def filt(x, kind, f, order=2):
    return sosfilt(butter(order, f, kind, fs=SR, output="sos"), x)


def put(sig, at, gain=1.0, pan=0.0, rev=0.0, bus=None):
    i = int(at * SR)
    if i >= N or i + len(sig) <= 0: return
    if i < 0: sig, i = sig[-i:], 0
    sig = sig[: N - i]
    l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
    for ch, g in ((0, l), (1, r)):
        (bus if bus is not None else dry)[ch, i:i + len(sig)] += sig * gain * g * 1.414
        if rev: send[ch, i:i + len(sig)] += sig * gain * g * rev


def kick(punch=1.0):
    t = tt(0.45)
    f = 46 + 125 * np.exp(-t * 34)
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 7.0)
    click = filt(rng.standard_normal(len(t)), "highpass", 1600) * np.exp(-t * 420) * 0.35
    return np.tanh((body + click) * 1.6 * punch) * 0.88


def clap():
    t = tt(0.32)
    n = rng.standard_normal(len(t))
    env = sum(np.where(t >= d, np.exp(-(t - d) * (170 if d < 0.02 else 20)), 0) for d in (0, 0.011, 0.022))
    return filt(n, "bandpass", [950, 4400]) * env * 0.58


def hat(open_=False):
    t = tt(0.22 if open_ else 0.055)
    return filt(rng.standard_normal(len(t)), "highpass", 7800) * np.exp(-t * (15 if open_ else 75)) * 0.34


def shaker():
    t = tt(0.085)
    return filt(rng.standard_normal(len(t)), "bandpass", [5500, 11500]) * np.sin(np.pi * t / 0.085) ** 2 * 0.16


def saw(f, t):
    k = np.arange(1, max(2, int(9000 / f)))
    k = k[k < 60]
    return (2 / np.pi) * np.sum(np.sin(2 * np.pi * np.outer(k, f * t)) / k[:, None], axis=0)


def bass(midi, length):
    t = tt(length)
    f = hz(midi)
    s = filt(saw(f, t), "lowpass", 560) * 0.52 + np.sin(2 * np.pi * f * t) * 0.72
    env = np.minimum(1, t / 0.008) * np.exp(-t * 3.4)
    return np.tanh(s * env * 1.4) * 0.56


def pad(midis, length, bright=2600):
    t = tt(length)
    out = np.zeros((2, len(t)))
    for m in midis:
        for v, det in enumerate((-0.13, -0.06, 0, 0.06, 0.13)):
            out[v % 2] += saw(hz(m) * 2 ** (det / 12), t + rng.random())
    out = np.stack([filt(c, "lowpass", bright) for c in out]) / (len(midis) * 3)
    env = np.minimum(1, t / 0.10) * np.minimum(1, (length - t) / 0.22).clip(0)
    return out * env


def pluck(midi, length=0.38, index=2.5):
    t = tt(length)
    f = hz(midi)
    mod = np.sin(2 * np.pi * f * 2 * t) * index * np.exp(-t * 14)
    return np.sin(2 * np.pi * f * t + mod) * np.exp(-t * 7.8) * np.minimum(1, t / 0.003) * 0.32


def crystal(midi, length=1.2):
    # Subtle crystalline winter sparkle (pure high bell overtone, not sleigh bells)
    t = tt(length)
    f = hz(midi)
    mod = np.sin(2 * np.pi * f * 3.5 * t) * 1.4 * np.exp(-t * 5)
    return np.sin(2 * np.pi * f * t + mod) * np.exp(-t * 3.2) * np.minimum(1, t / 0.002) * 0.20


def boom(length=2.0):
    t = tt(length)
    f = 34 + 44 * np.exp(-t * 4.2)
    sub = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 1.7)
    noise = filt(rng.standard_normal(len(t)), "lowpass", 2400) * np.exp(-t * 9) * 0.45
    return np.tanh((sub + noise) * 1.5) * 0.85


def riser(length):
    t = tt(length)
    x = t / length
    out = np.zeros(len(t))
    noise = rng.standard_normal(len(t))
    block, zi = 512, np.zeros((1, 2))
    for b in range(0, len(t), block):
        c = 320 + 8800 * x[b] ** 2.1
        sos = butter(1, [c * 0.7, min(c * 1.6, 20000)], "bandpass", fs=SR, output="sos")
        out[b:b + block], zi = sosfilt(sos, noise[b:b + block], zi=zi)
    f = 190 * 2 ** (x * 2.4)
    tone = np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.35 * np.sin(4 * np.pi * np.cumsum(f) / SR)
    return (out * 0.48 + tone * 0.16) * x ** 2.3


def reverse_swell(length=1.0):
    t = tt(length)
    return (filt(rng.standard_normal(len(t)), "highpass", 3200) * np.exp(-t * 3.8))[::-1] * 0.42


def grid(start, end, step):
    k0 = int(np.floor((start - ROOM1) / step)) - 1
    out = []
    for k in range(k0, k0 + 400):
        t = ROOM1 + k * step
        if t >= end - 1e-6: break
        if t >= start - 1e-6: out.append(t)
    return out


def pump(b):
    i, n = int(b * SR), int(0.30 * SR)
    if i < 0 or i >= N: return
    n = min(n, N - i)
    duck[i:i + n] = np.minimum(duck[i:i + n], 1 - 0.62 * np.exp(-np.arange(n) / SR / 0.085))


CHORDS = [
    (50, [62, 66, 69, 74]),  # D
    (45, [61, 64, 69, 73]),  # A
    (47, [62, 66, 71, 74]),  # Bm
    (43, [62, 67, 71, 74]),  # G
]
ARP = [0, 1, 2, 3, 2, 1, 2, 3]

# 1) INTRO (0 -> "Still no room?"): warm winter pad + delicate crystal sparkles
p_intro = pad(CHORDS[0][1], STILL, bright=1700)
put(p_intro[0], 0.0, 0.34, -0.5, rev=0.45)
put(p_intro[1], 0.0, 0.34, 0.5, rev=0.45)
for k, m in enumerate([78, 81, 86, 81, 86, 90]):
    at = 0.25 + k * BEAT
    if at < STILL - 0.2:
        put(crystal(m, 1.3), at, 0.42, -0.35 + (k % 3) * 0.35, rev=0.65)

# Brief swell from "Not so magical." into Lifestyle ("Let's get you...")
put(reverse_swell(0.85), HOME - 0.85, 0.55, 0.0, rev=0.25)
put(riser(0.85), HOME - 0.85, 0.28, 0.0, rev=0.3)

# 2) LIFESTYLE + BIG REVEAL (HOME -> ROOM1): building house pulse + clap/riser into Room 1
for b0 in grid(HOME - BAR, ROOM1, BAR):
    k = int(round((b0 - ROOM1) / BAR)) % 4
    root, notes = CHORDS[k]
    t_a = max(b0, HOME)
    ln = min(b0 + BAR, ROOM1) - t_a
    if ln > 0.05:
        p = pad(notes, ln, bright=2200)
        put(p[0], t_a, 0.36, -0.6, rev=0.35)
        put(p[1], t_a, 0.36, 0.6, rev=0.35)
for b in grid(HOME, ROOM1, BEAT):
    q = int(round((b - ROOM1) / BEAT)) % 4
    if q in (0, 2):
        put(kick(0.82), b, 0.62)
        pump(b)
    if q in (1, 3):
        put(shaker(), b, 0.85, 0.2)
    if b + BEAT / 2 < ROOM1:
        put(hat(), b + BEAT / 2, 0.32, 0.25)
        k = int(np.floor((b - ROOM1) / BAR)) % 4
        put(bass(CHORDS[k][0], 0.22), b + BEAT / 2, 0.55)
for s, b in enumerate(grid(HOME, ROOM1, BEAT / 2)):
    k = int(np.floor((b - ROOM1) / BAR)) % 4
    m = CHORDS[k][1][ARP[s % 8]]
    put(pluck(m), b, 0.34, -0.45 if s % 2 else 0.45, rev=0.25)

# Pre-drop riser + clap fill into ROOM 01
put(riser(0.96), ROOM1 - 0.96, 0.40, rev=0.3)
for k in range(8):
    put(clap() * (0.35 + 0.65 * k / 8), ROOM1 - 0.96 + k * 0.12, 0.35, 0.0, rev=0.25)

# 3) DROP: 5 ROOMS + BOOKING + TRUST + CTA (ROOM1 -> WOHNA)
put(boom(2.0), ROOM1, 0.72, rev=0.35)
END = WOHNA - 0.02
bars = grid(ROOM1, END, BAR)
for bi, b0 in enumerate(bars):
    root, notes = CHORDS[bi % 4]
    ln = min(BAR + 0.04, END - b0)
    p = pad(notes, ln, bright=3200 if bi < 5 else 2700)
    put(p[0], b0, 0.42, -0.6, rev=0.35)
    put(p[1], b0, 0.42, 0.6, rev=0.35)
    # Festive crystal shimmer on every room bar downbeat (bars 0..4) & trust/CTA
    put(crystal(notes[-1] + 12, 1.4), b0, 0.44 if bi < 5 else 0.32, 0.22, rev=0.6)
    if bi < 5:
        put(crystal(notes[2] + 12, 0.9), b0 + 2 * BEAT, 0.28, -0.25, rev=0.55)
    for q in range(4):
        b = b0 + q * BEAT
        if b >= END: break
        pump(b)
        put(kick(1.0 if bi < 5 else 0.9), b, 0.88)
        if q in (1, 3):
            put(clap(), b, 0.50, 0.05, rev=0.32)
        if b + BEAT / 2 < END:
            put(hat(open_=True), b + BEAT / 2, 0.44, 0.25)
            put(bass(root, 0.23), b + BEAT / 2, 0.74)
        if b + 0.75 * BEAT < END:
            put(bass(root + 12, 0.11), b + 0.75 * BEAT, 0.28)
    for s in range(16):
        t0 = b0 + s * BEAT / 4
        if t0 >= END: break
        m = notes[ARP[s % 8]] + 12
        pan = -0.45 if s % 2 else 0.45
        put(pluck(m), t0, 0.40, pan, rev=0.25)
        if t0 + 0.36 < END:
            put(pluck(m) * 0.34, t0 + 0.36, 0.40, -pan, rev=0.2)
    if CTA - BAR <= b0 < CTA:
        for k in range(16):
            t0 = b0 + k * BAR / 16
            if t0 >= END: break
            put(clap() * (0.4 + 0.6 * k / 16), t0, 0.30, 0.0, rev=0.3)

# 4) FINAL RESOLVE ON "Wohna."
end_len = DUR - WOHNA + 0.4
p = pad([62, 66, 69, 74, 78], end_len, bright=2400)
fade = np.minimum(1, np.maximum(0, (DUR - 0.1 - (WOHNA + tt(end_len))) / 1.6))
put(p[0] * fade, WOHNA, 0.50, -0.6, rev=0.5)
put(p[1] * fade, WOHNA, 0.50, 0.6, rev=0.5)
put(bass(38, 2.2), WOHNA, 0.68)
put(boom(2.2), WOHNA, 0.52, rev=0.4)
for k, m in enumerate([74, 78, 81, 86, 90]):
    put(crystal(m, 1.8), WOHNA + 0.10 + k * 0.12, 0.36, -0.5 + k * 0.25, rev=0.7)

# Reverb, sidechain, master
ir_t = tt(2.0)
ir = np.stack([filt(rng.standard_normal(len(ir_t)), "lowpass", 6200) * np.exp(-ir_t * 3.1) for _ in range(2)])
ir /= np.sqrt((ir ** 2).sum(axis=1, keepdims=True))
wet = np.stack([fftconvolve(send[c], ir[c])[:N] for c in range(2)]) * 0.48
mix = dry * duck ** 0.6 + filt(wet, "highpass", 180) * duck
mix = filt(mix, "highpass", 28)
mix = np.tanh(mix * 0.9) / 0.9
mix = mix[:, : int(DUR * SR)]
mix /= np.abs(mix).max() / 0.89

with wave.open(os.path.join(ROOT, "media", "audio", "music.wav"), "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((mix.T * 32767).astype(np.int16).tobytes())

print(f"music.wav {mix.shape[1]/SR:.2f}s | still {STILL:.2f}s | home {HOME:.2f}s | room1 {ROOM1:.2f}s | book {BOOK:.2f}s | resolve {WOHNA:.2f}s")
