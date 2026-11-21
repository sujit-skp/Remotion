"""Second BGM for Promo1 ("groove" version): the Wohna promo 2 drop groove (120 BPM, D - A - Bm - G, sidechained pads,
claps, open hats, off-beat bass, 16th FM plucks with dotted echo, bells). Instruments + master copied from
BazingaReality/Stories/00 Wohna/promo2/scripts/music.py; arrangement re-timed to this promo's timeline.json (same VO
timing as the chhath-geet mix, so one video fits both audios):
  0 s bells + pad, light groove from the hook  ->  drops out on "और अब..."  ->  riser  ->  full drop on
  "इलेक्ट्रॉनिक्स"  ->  clap roll into the closing line  ->  resolve (final chord, boom, rising bells) on "माँ महथिन...".
    python -X utf8 music.py   -> media/audio/music-groove.wav ; then  python -X utf8 mix.py groove"""
import json, os, wave
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve

ROOT = os.path.dirname(os.path.abspath(__file__))
SR = 48000
TL = json.load(open(os.path.join(ROOT, "timeline.json"), encoding="utf8"))
DUR = TL["total"]
B = TL["blocks"]
words = TL["words"]
ai = next(i for i, w in enumerate(words) if w["word"] == "अब...")
AUR = B[2]["start"]                 # "और अब..." : music drops out
HOME = words[ai + 1]["start"]       # "इलेक्ट्रॉनिक्स" : the drop (bar grid anchor)
FIRST = B[0]["start"]               # first word
WOHNA = B[5]["start"]               # closing line : resolve
BEAT = 0.5
BAR = 4 * BEAT
rng = np.random.default_rng(7)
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
def grid(start, end, step):
    k0 = int(np.floor((start - HOME) / step)) - 1
    out = []
    for k in range(k0, k0 + 600):
        t = HOME + k * step
        if t >= end - 1e-6: break
        if t >= start - 1e-6: out.append(t)
    return out


def pump(b, depth=0.65):
    i, n = int(b * SR), int(0.32 * SR)
    if i < 0 or i >= N: return
    n = min(n, N - i)
    duck[i:i + n] = np.minimum(duck[i:i + n], 1 - depth * np.exp(-np.arange(n) / SR / 0.09))


CHORDS = [(50, [62, 66, 69, 74]), (45, [61, 64, 69, 73]), (47, [62, 66, 71, 74]), (43, [62, 67, 71, 74])]  # D A Bm G
ARP = [0, 1, 2, 3, 2, 1, 2, 3]
INTRO_END = AUR - 0.05

# opening: bells + soft pad, small riser into the first word
for k, m in enumerate([74, 78, 81, 86]):
    put(bell(m, 2.0), 0.15 + k * 0.18, 0.28, -0.4 + k * 0.27, rev=0.7)
put(riser(1.2), FIRST - 1.2, 0.25, rev=0.3)
put(boom(1.8), FIRST, 0.45, rev=0.3)

# light groove (pads, kick on 1 and 3, shaker, off-beat hats + bass, 8th plucks) from the start to "और अब..."
for b0 in grid(-BAR, INTRO_END, BAR):
    k = int(round((b0 - HOME) / BAR)) % 4
    root, notes = CHORDS[k]
    ln = min(BAR + 0.05, INTRO_END - max(b0, 0))
    if ln <= 0.05: continue
    p = pad(notes, ln, bright=1800)
    put(p[0], max(b0, 0), 0.36, -0.6, rev=0.35); put(p[1], max(b0, 0), 0.36, 0.6, rev=0.35)
for b in grid(FIRST - BAR, INTRO_END, BEAT):
    q = int(round((b - HOME) / BEAT)) % 4
    if q in (0, 2): put(kick(0.8), b, 0.6); pump(b)
    if q in (1, 3): put(shaker(), b, 0.9, 0.2)
    if b + BEAT / 2 < INTRO_END: put(hat(), b + BEAT / 2, 0.3, 0.25)
    root, notes = CHORDS[int(np.floor((b - HOME) / BAR)) % 4]
    if b + BEAT / 2 < INTRO_END: put(bass(root, 0.22), b + BEAT / 2, 0.5)
for s, b in enumerate(grid(0.6, INTRO_END, BEAT / 2)):
    m = CHORDS[int(np.floor((b - HOME) / BAR)) % 4][1][ARP[s % 8]]
    put(pluck(m), b, 0.36, -0.45 if s % 2 else 0.45, rev=0.25)

# "और अब..." : groove stops, swell + riser into the drop
put(reverse_swell(min(1.2, HOME - AUR)), HOME - min(1.2, HOME - AUR), 0.6, 0.0, rev=0.2)
put(riser(HOME - AUR), AUR, 0.35, rev=0.3)

# DROP on "इलेक्ट्रॉनिक्स" -> full groove until the closing line
put(boom(2.4), HOME, 0.75, rev=0.35)
END = WOHNA - 0.02
LIFT = WOHNA
for bi, b0 in enumerate(grid(HOME, END, BAR)):
    root, notes = CHORDS[bi % 4]
    ln = min(BAR + 0.05, END - b0)
    p = pad(notes, ln, bright=3200)
    put(p[0], b0, 0.42, -0.6, rev=0.35); put(p[1], b0, 0.42, 0.6, rev=0.35)
    for q in range(4):
        b = b0 + q * BEAT
        if b >= END: break
        pump(b)
        put(kick(1.0), b, 0.9)
        if q in (1, 3): put(clap(), b, 0.5, 0.05, rev=0.35)
        if b + BEAT / 2 < END:
            put(hat(open_=True), b + BEAT / 2, 0.45, 0.25)
            put(bass(root, 0.24), b + BEAT / 2, 0.75)
        if b + 0.75 * BEAT < END: put(bass(root + 12, 0.12), b + 0.75 * BEAT, 0.28)
    for s in range(16):
        t0 = b0 + s * BEAT / 4
        if t0 >= END: break
        m = notes[ARP[s % 8]] + 12
        pan = -0.45 if s % 2 else 0.45
        put(pluck(m), t0, 0.42, pan, rev=0.25)
        if t0 + 0.375 < END: put(pluck(m) * 0.35, t0 + 0.375, 0.42, -pan, rev=0.2)
    if bi % 4 == 0: put(bell(notes[-1] + 12), b0, 0.35, 0.2, rev=0.6)
# clap roll through the break before the closing line
roll0 = B[4]["end"] + 0.1
for k in range(24):
    t0 = roll0 + k * (END - roll0) / 24
    put(clap() * (0.4 + 0.6 * k / 24), t0, 0.32, 0.0, rev=0.3)

# closing line: resolve (final chord, boom, rising bells), fades out at the end
end_len = DUR - WOHNA + 0.5
p = pad([62, 66, 69, 74, 78], end_len, bright=2400)
fade = np.minimum(1, np.maximum(0, (DUR - 0.1 - (WOHNA + tt(end_len))) / 2.2))
put(p[0] * fade, WOHNA, 0.5, -0.6, rev=0.5); put(p[1] * fade, WOHNA, 0.5, 0.6, rev=0.5)
put(bass(38, 2.5), WOHNA, 0.7)
put(boom(2.6), WOHNA, 0.55, rev=0.4)
for k, m in enumerate([74, 78, 81, 86, 90]):
    put(bell(m, 2.2), WOHNA + 0.12 + k * 0.125, 0.3, -0.5 + k * 0.25, rev=0.7)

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
with wave.open(os.path.join(ROOT, "media", "audio", "music-groove.wav"), "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix.T * 32767).astype(np.int16).tobytes())
print(f"music-groove.wav {mix.shape[1] / SR:.2f}s  drop-out {AUR:.2f}s, drop {HOME:.2f}s, resolve {WOHNA:.2f}s")
