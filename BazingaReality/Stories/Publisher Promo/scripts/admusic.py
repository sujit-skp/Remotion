"""Upbeat tech-ad bed for the Publisher promo: 120 bpm, C - Am - F - G, drop on "Meet Publisher".

    py -3.11 "BazingaReality/Stories/Publisher Promo/scripts/admusic.py" <out.wav>

Bars are 2 s and start at OFF = 0.6 s, so bar 8 (the drop) lands at 16.6 s, just before "Meet" (16.68 s).
Intro (bars 0-3): pad + pluck arp. Build (4-7): bass, hats, clap, riser, a beat of silence. Full (8-23): kick,
clap, bass, arp, pad with sidechain pump. Breakdown (48.6 s), final hit on "Publisher." (50.0 s), tail to 57 s.
"""
import sys
import wave

import numpy as np

SR = 48000
BPM = 120
BEAT = 60 / BPM
BAR = 4 * BEAT
OFF = 0.6
TOTAL = 57.0
DROP = OFF + 8 * BAR
BREAK = OFF + 24 * BAR
HIT = 50.0
rng = np.random.default_rng(7)

N = int(TOTAL * SR)
L = np.zeros(N)
R = np.zeros(N)


def hz(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def add(sig, t, pan=0.0, gain=1.0):
    i = int(t * SR)
    if i >= N:
        return
    sig = sig[: N - i] * gain
    L[i : i + len(sig)] += sig * np.sqrt(0.5 * (1 - pan))
    R[i : i + len(sig)] += sig * np.sqrt(0.5 * (1 + pan))


def lowpass(x, cut):
    a = np.exp(-2 * np.pi * cut / SR)
    y = np.empty_like(x)
    acc = 0.0
    for k in range(len(x)):
        acc = (1 - a) * x[k] + a * acc
        y[k] = acc
    return y


def env(n, att, rel_tau):
    t = np.arange(n) / SR
    return np.minimum(1, t / att) * np.exp(-t / rel_tau)


def pad_note(m, dur):
    t = np.arange(int(dur * SR)) / SR
    s = sum(np.sign(np.sin(2 * np.pi * hz(m) * d * t)) * 0.3 + np.sin(2 * np.pi * hz(m) * d * t) for d in (0.997, 1.0, 1.004))
    e = np.minimum(1, t / 0.35) * np.minimum(1, (dur - t) / 0.4).clip(0)
    return lowpass(s * e, 1400) / 3


def pluck(m, dur=0.45):
    t = np.arange(int(dur * SR)) / SR
    s = np.sin(2 * np.pi * hz(m) * t) + 0.4 * np.sin(2 * np.pi * 2 * hz(m) * t) * np.exp(-t / 0.06)
    return s * env(len(t), 0.003, 0.14)


def kick():
    t = np.arange(int(0.4 * SR)) / SR
    f = 45 + 95 * np.exp(-t / 0.04)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.001, 0.16)


def clap():
    n = int(0.25 * SR)
    x = rng.standard_normal(n)
    x = x - lowpass(x, 900)
    return x * env(n, 0.002, 0.05) * 0.5


def hat():
    n = int(0.06 * SR)
    x = rng.standard_normal(n)
    return (x - lowpass(x, 6000)) * env(n, 0.001, 0.015) * 0.35


def bass(m, dur=0.22):
    t = np.arange(int(dur * SR)) / SR
    s = np.sin(2 * np.pi * hz(m) * t) + 0.25 * np.sin(2 * np.pi * 2 * hz(m) * t)
    return s * np.minimum(1, t / 0.005) * np.minimum(1, (dur - t) / 0.03).clip(0)


# C, Am, F, G (roots in octave 3; chord tones for pad and arp)
CHORDS = [(48, [60, 64, 67, 72]), (45, [57, 60, 64, 69]), (41, [53, 57, 60, 65]), (43, [55, 59, 62, 67])]

side = np.ones(N)  # sidechain gain for pad + bass during the full section

for b in range(25):
    t0 = OFF + b * BAR
    root, tones = CHORDS[b % 4]
    full = 8 <= b < 24
    build = 4 <= b < 8
    if b == 24:  # breakdown: soft pad up to the final hit
        add(pad_note(tones[0], HIT - t0 + 0.2), t0, -0.2, 0.25)
        add(pad_note(tones[2], HIT - t0 + 0.2), t0, 0.2, 0.25)
        continue
    padlen = BAR if b != 7 else BAR - BEAT
    for k, m in enumerate(tones[:3]):
        add(pad_note(m, padlen + 0.15), t0, (-0.4, 0, 0.4)[k], 0.32 if full else 0.24)
    step = BEAT / 2 if (full or build) else BEAT
    for k in range(int(BAR / step)):
        t = t0 + k * step
        if b == 7 and t >= t0 + 3 * BEAT:
            break
        m = tones[[0, 1, 2, 3, 2, 1, 2, 3][k % 8]] + 12
        add(pluck(m), t, 0.35 if k % 2 else -0.35, 0.16 if full else 0.12)
    if build or full:
        for k in range(8):
            t = t0 + k * BEAT / 2
            if b == 7 and t >= t0 + 3 * BEAT:
                break
            add(bass(root + (12 if k % 2 else 0)), t, 0, 0.32 if full else 0.22)
            if k % 2:
                add(hat(), t, 0.3, 0.8 if full else 0.5)
        for k in (1, 3):
            if not (b == 7 and k == 3):
                add(clap(), t0 + k * BEAT, 0, 0.6 if full else 0.35)
    if full:
        for k in range(4):
            add(kick(), t0 + k * BEAT, 0, 0.9)
            i = int((t0 + k * BEAT) * SR)
            n = int(0.25 * SR)
            side[i : i + n] = np.minimum(side[i : i + n], 0.45 + 0.55 * np.linspace(0, 1, n) ** 0.7)

# riser into the drop (bar 7, silent last beat)
n = int((3 * BEAT) * SR)
x = rng.standard_normal(n)
sweep = np.linspace(0, 1, n)
riser = (x - lowpass(x, 300)) * sweep ** 2 * 0.25
add(lowpass(riser, 5000), OFF + 7 * BAR, 0, 1.0)

# crash on the drop
n = int(2.5 * SR)
x = rng.standard_normal(n)
add((x - lowpass(x, 3000)) * env(n, 0.002, 0.6) * 0.35, DROP, 0, 1.0)

L *= side
R *= side

# final hit: C major chord, sub and crash, ringing out
for k, m in enumerate([48, 60, 64, 67, 72, 76]):
    t = np.arange(int(6.5 * SR)) / SR
    s = np.sin(2 * np.pi * hz(m) * t) + 0.3 * np.sign(np.sin(2 * np.pi * hz(m) * t))
    add(lowpass(s * env(len(t), 0.01, 1.8), 2200), HIT, (k - 2.5) / 4, 0.18)
add(kick(), HIT, 0, 1.0)
n = int(4 * SR)
x = rng.standard_normal(n)
add((x - lowpass(x, 3000)) * env(n, 0.002, 1.0) * 0.3, HIT, 0, 1.0)

# gentle fade in and out
fade = np.ones(N)
fi = int(0.3 * SR)
fade[:fi] = np.linspace(0, 1, fi)
fo = int(3 * SR)
fade[-fo:] = np.linspace(1, 0, fo) ** 2
L *= fade
R *= fade

peak = max(np.abs(L).max(), np.abs(R).max())
st = np.stack([L, R], axis=1) / peak * 0.89
with wave.open(sys.argv[1], "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((st * 32767).astype("<i2").tobytes())
print("wrote", sys.argv[1], f"{TOTAL:.1f} s, drop at {DROP:.2f} s, hit at {HIT:.2f} s")
