"""Story 11 Shorts soundtrack: the Bazinga promo reel's music.py (Stories/00 Bazinga Promo/scripts), locked to each Short's VO.
Tense D-minor intro (hook + story, a hit on "Why?") -> calm D-major pads from the reveal line -> riser -> drop on "Follow"
(120 BPM, I-V-vi-IV) -> resolve on the CTA's last word ("story.").
    python -X utf8 "Stories/11 howScammersStealYourMoney/shorts/scripts/music.py" 1   -> media/audio/shorts/s1/music.wav
"""
import json, os, sys, wave
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve

SHORTS = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STORY = os.path.dirname(SHORTS)
EXP = os.path.dirname(os.path.dirname(STORY))
NS = int(sys.argv[1])
SR = 48000
W = json.load(open(os.path.join(EXP, "src", "ScamShorts", f"s{NS}-words.json"), encoding="utf8"))
DUR = W["duration"]
T = {w["i"]: w["start"] for w in W["words"]}
E = {w["i"]: w["end"] for w in W["words"]}
# markers from the script lines: hit on "Why?", the story line, calm from the reveal line, the lift on the last body
# line, the drop on "Follow", resolve on the CTA's last word
LS = W["lineStarts"]
WHY = next(w["i"] for w in W["words"] if w["word"].startswith(("Why", "How")))
REVEAL = {1: 3, 2: 4, 3: 4}[NS]  # S1 "That made it feel real", S2 "No system was hacked", S3 "Scams don't target your brain"
CTA_LAST = max(w["i"] for w in W["words"] if w["word"].startswith("story"))
FREEZE, PSYCH, TRY, WANT, FOLLOW, REALITY = T[WHY], T[LS[1]], T[LS[REVEAL]], T[LS[-2]], T[LS[-1]], T[CTA_LAST]
BEAT = 0.5
BAR = 4 * BEAT
rng = np.random.default_rng(7)
N = int(DUR * SR) + SR
dry = np.zeros((2, N))   # main bus
send = np.zeros((2, N))  # reverb send
duck = np.ones(N)        # sidechain pump for pads/bass (driven by the kick)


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


# ---------- instruments
def kick(punch=1.0):
    t = tt(0.5)
    f = 46 + 120 * np.exp(-t * 32)
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 6.5)
    click = filt(rng.standard_normal(len(t)), "highpass", 1500) * np.exp(-t * 400) * 0.35
    return np.tanh((body + click) * 1.6 * punch) * 0.9

def clap():
    t = tt(0.35)
    n = rng.standard_normal(len(t))
    env = sum(np.where(t >= d, np.exp(-(t - d) * (160 if d < 0.02 else 18)), 0) for d in (0, 0.011, 0.022))
    return filt(n, "bandpass", [900, 4200]) * env * 0.6

def hat(open_=False):
    t = tt(0.25 if open_ else 0.06)
    return filt(rng.standard_normal(len(t)), "highpass", 7500) * np.exp(-t * (14 if open_ else 70)) * 0.35

def shaker():
    t = tt(0.09)
    return filt(rng.standard_normal(len(t)), "bandpass", [5000, 11000]) * np.sin(np.pi * t / 0.09) ** 2 * 0.18

def saw(f, t):
    # band-limited saw from harmonics (no aliasing, warm)
    k = np.arange(1, max(2, int(9000 / f)))
    k = k[k < 60]
    return (2 / np.pi) * np.sum(np.sin(2 * np.pi * np.outer(k, f * t)) / k[:, None], axis=0)

def bass(midi, length):
    t = tt(length)
    f = hz(midi)
    s = filt(saw(f, t), "lowpass", 520) * 0.5 + np.sin(2 * np.pi * f * t) * 0.7
    env = np.minimum(1, t / 0.008) * np.exp(-t * 3.2)
    return np.tanh(s * env * 1.4) * 0.55

def pad(midis, length, bright=2600):
    t = tt(length)
    out = np.zeros((2, len(t)))
    for m in midis:
        for v, det in enumerate((-0.14, -0.07, 0, 0.07, 0.14)):
            s = saw(hz(m) * 2 ** (det / 12), t + rng.random())
            out[v % 2] += s
    out = np.stack([filt(c, "lowpass", bright) for c in out]) / (len(midis) * 3)
    env = np.minimum(1, t / 0.12) * np.minimum(1, (length - t) / 0.25).clip(0)
    return out * env

def pluck(midi, length=0.42, index=2.6):
    # FM pluck: bright attack, mellow tail
    t = tt(length)
    f = hz(midi)
    mod = np.sin(2 * np.pi * f * 2 * t) * index * np.exp(-t * 14)
    s = np.sin(2 * np.pi * f * t + mod) * np.exp(-t * 7.5) * np.minimum(1, t / 0.003)
    return s * 0.32

def bell(midi, length=1.6):
    t = tt(length)
    f = hz(midi)
    mod = np.sin(2 * np.pi * f * 3.5 * t) * 1.8 * np.exp(-t * 4)
    return np.sin(2 * np.pi * f * t + mod) * np.exp(-t * 2.6) * np.minimum(1, t / 0.002) * 0.25

def boom(length=2.2):
    t = tt(length)
    f = 32 + 45 * np.exp(-t * 4)
    sub = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 1.6)
    noise = filt(rng.standard_normal(len(t)), "lowpass", 2500) * np.exp(-t * 9) * 0.5
    return np.tanh((sub + noise) * 1.5) * 0.9

def riser(length):
    t = tt(length)
    x = t / length
    out = np.zeros(len(t))
    noise = rng.standard_normal(len(t))
    block, zi = 512, np.zeros((1, 2))
    for b in range(0, len(t), block):  # sweeping band-pass; filter state carried across blocks (no clicks)
        c = 300 + 9000 * x[b] ** 2.2
        sos = butter(1, [c * 0.7, min(c * 1.6, 20000)], "bandpass", fs=SR, output="sos")
        out[b:b + block], zi = sosfilt(sos, noise[b:b + block], zi=zi)
    f = 180 * 2 ** (x * 2.5)
    tone = np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.4 * np.sin(4 * np.pi * np.cumsum(f) / SR)
    return (out * 0.5 + tone * 0.18) * x ** 2.4

def reverse_swell(length=1.4):
    t = tt(length)
    return (filt(rng.standard_normal(len(t)), "highpass", 3000) * np.exp(-t * 3.5))[::-1] * 0.45



# ---------- arrangement
MEET = FOLLOW  # beat grid anchored on the drop
beats_after = lambda start, end: [MEET + k * BEAT for k in range(-80, 80) if start - 1e-6 <= MEET + k * BEAT < end - 1e-6]

# INTRO (0 -> TRY): cold open hit, low D-minor drone, ticking hats; a heartbeat pulse from "Psychologists"
put(boom(1.4), 0.0, 0.45, rev=0.25)
drone_len = TRY - 0.2
t = tt(drone_len)
drone = (np.sin(2 * np.pi * hz(38) * t) + 0.5 * filt(saw(hz(50), t), "lowpass", 380))         * np.minimum(1, t / 1.0) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.25 * t)) * np.minimum(1, (drone_len - t) / 0.4).clip(0)
put(drone * 0.22, 0.0, rev=0.2)
p = pad([62, 65, 69], drone_len, bright=900)
put(p[0] * 0.5, 0.0, 0.5, -0.4, rev=0.4); put(p[1] * 0.5, 0.0, 0.5, 0.4, rev=0.4)
put(boom(1.2) * 0.5, FREEZE, 0.5, rev=0.4)
for b in beats_after(0.3, TRY - 0.3):
    for s in (0, BEAT / 2):
        put(hat() * (0.5 if s else 0.8), b + s, 0.5, pan=0.3 if s else -0.3)
for k, b in enumerate(beats_after(PSYCH - 0.1, TRY - 0.4)):
    put(kick(0.7), b, 0.5 if k % 2 == 0 else 0.3)
    put(bass(38, 0.22), b + BEAT / 2, 0.5)

# CALM (TRY -> FOLLOW): warm D-major pads, slow plucks, shaker; lifts on "Want to understand"
CHORDS = [(50, [62, 66, 69, 74]), (45, [61, 64, 69, 73]), (47, [62, 66, 71, 74]), (43, [62, 67, 71, 74])]
ARP = [0, 1, 2, 3, 2, 1, 2, 3]
bar0 = TRY
k = 0
while bar0 < FOLLOW - 0.1:
    root, notes = CHORDS[k % 4]
    blen = min(BAR, FOLLOW - bar0)
    p = pad(notes, blen + 0.05, bright=1600)
    put(p[0], bar0, 0.36, -0.6, rev=0.45); put(p[1], bar0, 0.36, 0.6, rev=0.45)
    put(bass(root, min(1.2, blen)), bar0, 0.45)
    for s in range(8):
        at = bar0 + s * BEAT / 2 * (1 if bar0 >= WANT - 0.3 else 2)
        if at < bar0 + blen and at < FOLLOW - 0.15:
            put(pluck(notes[ARP[s % 8]]), at, 0.38, -0.4 if s % 2 else 0.4, rev=0.35)
    for q in range(4):
        if bar0 + q * BEAT < FOLLOW - 0.2: put(shaker(), bar0 + q * BEAT + BEAT / 2, 0.7, 0.2)
    bar0 += BAR; k += 1
put(riser(1.9), FOLLOW - 1.9, 0.5, rev=0.3)
put(reverse_swell(1.2), FOLLOW - 1.2, 0.5, rev=0.2)

# DROP (FOLLOW -> REALITY): full groove
put(boom(2.4), FOLLOW, 0.75, rev=0.35)
bar = 0
while MEET + bar * BAR < REALITY - 0.2:
    b0 = MEET + bar * BAR
    root, notes = CHORDS[bar % 4]
    p = pad(notes, BAR + 0.05, bright=3200)
    put(p[0], b0, 0.42, -0.6, rev=0.35); put(p[1], b0, 0.42, 0.6, rev=0.35)
    for q in range(4):
        b = b0 + q * BEAT
        if b >= REALITY - 0.1: break
        duck_i = int(b * SR); dlen = int(0.32 * SR)
        duck[duck_i:duck_i + dlen] = np.minimum(duck[duck_i:duck_i + dlen], 1 - 0.65 * np.exp(-np.arange(dlen) / SR / 0.09))
        put(kick(1.0), b, 0.85)
        if q in (1, 3): put(clap(), b, 0.5, 0.05, rev=0.35)
        put(hat(open_=True), b + BEAT / 2, 0.42, 0.25)
        put(bass(root, 0.24), b + BEAT / 2, 0.75)
        put(bass(root + 12, 0.12), b + 0.75 * BEAT, 0.28)
    for s in range(16):
        at = b0 + s * BEAT / 4
        if at >= REALITY - 0.1: break
        m = notes[ARP[s % 8]] + 12
        pan = -0.45 if s % 2 else 0.45
        put(pluck(m), at, 0.4, pan, rev=0.25)
        put(pluck(m) * 0.35, at + 0.375, 0.4, -pan, rev=0.2)
    bar += 1

# RESOLVE on "reality."
end_len = DUR - REALITY + 0.5
p = pad([62, 66, 69, 74, 78], end_len, bright=2400)
fade = np.minimum(1, np.maximum(0, (DUR - 0.1 - (REALITY + tt(end_len))) / 2.4))
put(p[0] * fade, REALITY, 0.5, -0.6, rev=0.5); put(p[1] * fade, REALITY, 0.5, 0.6, rev=0.5)
put(bass(38, 2.5), REALITY, 0.7)
put(kick(1.15), REALITY, 0.9)
put(boom(2.6), REALITY, 0.5, rev=0.4)
for k, m in enumerate([74, 78, 81, 86]):
    put(bell(m, 2.2), REALITY + 0.15 + k * 0.125, 0.22, -0.5 + k * 0.3, rev=0.7)

# ---------- reverb, sidechain, master
ir_t = tt(2.2)
ir = np.stack([filt(rng.standard_normal(len(ir_t)), "lowpass", 6000) * np.exp(-ir_t * 3.0) for _ in range(2)])
ir /= np.sqrt((ir ** 2).sum(axis=1, keepdims=True))
wet = np.stack([fftconvolve(send[c], ir[c])[:N] for c in range(2)]) * 0.5
mix = dry * duck ** 0.6 + filt(wet, "highpass", 180) * duck
mix = filt(mix, "highpass", 28)
mix = np.tanh(mix * 0.9) / 0.9
mix = mix[:, : int(DUR * SR)]
mix /= np.abs(mix).max() / 0.89
_out = os.path.join(STORY, "media", "audio", "shorts", f"s{NS}", "music.wav")
os.makedirs(os.path.dirname(_out), exist_ok=True)
with wave.open(_out, "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix.T * 32767).astype(np.int16).tobytes())
print(f"music.wav {mix.shape[1] / SR:.2f}s  calm from {TRY:.2f}s, drop at {FOLLOW:.2f}s, resolve {REALITY:.2f}s")
