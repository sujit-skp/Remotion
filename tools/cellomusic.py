"""Procedural dark cinematic cello score (D harmonic minor, 99 bpm) — modelled on the feel of the user's
'cello bgm' (Soundridemusic 'Wrath'), with its own themes: driving spiccato cello ostinato, sub-bass 8th pulse on
the root, taiko hits in a 3-3-2 groove, a legato solo cello theme with vibrato and portamento, low cello/bass
section, a brighter bridge (Bb - C - G - A), a full climax and a D-major ending.

    py -3.11 tools/cellomusic.py --out "DevKathaHQ/bgm/cello-dark-pulse.mp3"
    py -3.11 tools/cellomusic.py --out test.mp3 --bars 16          (first 16 bars only, quick listen)

Form (80 bars of 4/4 = 3:14): intro (drone + ostinato) 0-8, build (low theme, pulse) 8-16, theme A 16-24,
theme B 24-32, theme A + section 32-40, bridge 40-48, riser 48-50, climax A/B 50-66, wind-down 66-72, outro 72-80.
All instruments synthesised (additive bowed string through a cello body-resonance curve, bow noise); drums,
reverb and loudness come from kathamusic.py. Normalised to -16 LUFS, true peak below -1.5 dBTP. Needs numpy, ffmpeg.
"""
import argparse
import os
import subprocess
import sys
import tempfile
import time

import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kathamusic as km  # noqa: E402

SR = km.SR
BPM = 99
BEAT = 60 / BPM
BAR = 4 * BEAT
smooth = km.smooth


def T(bar, beat=0.0):
    return (bar * 4 + beat) * BEAT


# ---------------------------------------------------------------- bowed cello ----
BODY = [(105, .45, .25), (205, 1.0, .20), (290, .75, .15), (580, .9, .22), (1000, .5, .22), (1500, .35, .22),
        (2600, .2, .28)]  # cello body resonances: (Hz, gain, width in octaves)
CTRL = 64  # harmonic amplitudes are computed at SR/64 and interpolated


def body(f):
    lf = np.log2(np.maximum(f, 20))
    return 0.12 + sum(a * np.exp(-((lf - np.log2(h)) / w) ** 2) for h, a, w in BODY)


NOISE = km.band_noise(20 * SR, 1100, 5200, 77)


def bow_noise(n, rng):
    i = int(rng.integers(0, len(NOISE)))
    return np.take(NOISE, np.arange(i, i + n), mode="wrap")


def bowed(pitch, amp, bright, seed, noise=0.05, burst=None):
    """Bowed string: pitch (midi per sample), amp and bright (0..1) envelopes -> mono signal."""
    n = len(pitch)
    rng = np.random.default_rng(seed)
    f = km.midi_hz(pitch)
    ph = np.cumsum(f) / SR + rng.uniform()
    idx = np.arange(0, n, CTRL)
    fc, cut = f[idx], 1500 + 5500 * bright[idx]
    xi = np.arange(n)
    out = np.zeros(n)
    for k in range(1, int(min(48, 8000 / f.min())) + 1):
        fk = k * fc
        a = body(fk) * k ** -0.65 / np.sqrt(1 + (fk / cut) ** 4) * (fk < 9500)
        if a.max() < 2e-4:
            break
        out += np.interp(xi, idx, a) * np.sin(2 * np.pi * k * ph)
    nz = bow_noise(n, rng) * (noise + (0 if burst is None else burst))
    return (out * 0.45 + nz * 0.25) * amp


def legato(notes, vel=0.8, vib=16.0, glide=0.06, attack=0.14, release=0.4, swell=0.18, seed=0, detune=0.0):
    """One bowed phrase. notes = [(t, dur, midi)] in seconds, contiguous. Portamento between notes, a small dip at
    each bow change, delayed vibrato, a gentle swell inside long notes. Returns (signal, start time)."""
    t0 = notes[0][0]
    end = notes[-1][0] + notes[-1][1] - t0
    n = int((end + release) * SR)
    t = np.arange(n) / SR
    rng = np.random.default_rng(seed)
    pitch = np.full(n, float(notes[0][2]))
    vibd = np.zeros(n)
    amp = np.ones(n)
    for i, (s, d, m) in enumerate(notes):
        ts = s - t0
        if i:
            pitch += (m - notes[i - 1][2]) * smooth((t - (ts - glide * 0.6)) / glide)
            amp *= 1 - 0.25 * np.exp(-((t - ts) / 0.035) ** 2)
        loc = t - ts
        inside = (loc >= 0) & (loc < d)
        vibd = np.where(inside, vib * smooth((loc - 0.18) / 0.35), vibd)
        amp *= np.where(inside, 1 - swell + swell * smooth(loc / max(d, 0.4)), 1)
    rate = rng.uniform(5.0, 5.7)
    drift = 2.5 * np.sin(2 * np.pi * rng.uniform(0.1, 0.3) * t + rng.uniform(0, 6))
    pitch = pitch + (vibd * np.sin(2 * np.pi * rate * t + rng.uniform(0, 6)) + drift + detune) / 100
    env = smooth(t / attack) * smooth((end + release - t) / release) * amp * vel
    bright = np.clip(0.2 + 0.6 * env, 0, 1)
    return bowed(pitch, env, bright, seed, burst=0.08 * np.exp(-t / 0.05)), t0


def spiccato(m, vel, seed, dur=0.27):
    """Short driven bow stroke (ostinato note)."""
    n = int(dur * SR)
    t = np.arange(n) / SR
    pitch = m + 0.15 * np.exp(-t / 0.02)
    env = np.minimum(1, t / 0.006) * (0.35 + 0.65 * np.exp(-t / 0.07)) * smooth((dur - t) / 0.06) * vel
    bright = np.clip(0.25 + 0.6 * vel * np.exp(-t / 0.06), 0, 1)
    return bowed(pitch, env, bright, seed, noise=0.03, burst=0.35 * np.exp(-t / 0.012))


# ---------------------------------------------------------------- mix buses ----
class Mix:
    def __init__(self, secs):
        self.n = int(secs * SR)
        self.dry = np.zeros((2, self.n))
        self.send = np.zeros((2, self.n))
        self.rng = np.random.default_rng(11)

    def add(self, sig, t, gain=1.0, pan=0.0, wet=0.3):
        if sig.ndim == 1:
            gl, gr = km.pan_gains(pan)
            sig = np.stack([sig * gl, sig * gr])
        i = int(round(t * SR))
        if i < 0:
            sig, i = sig[:, -i:], 0
        m = min(sig.shape[1], self.n - i)
        if m <= 0:
            return
        self.dry[:, i:i + m] += gain * sig[:, :m]
        self.send[:, i:i + m] += gain * wet * sig[:, :m]

    def render(self):
        """Dry + hall reverb on the send bus, high-pass 30 Hz, soft roll-off above 9 kHz."""
        ir = km.reverb_ir()
        nf = km.fast_len(self.n + ir.shape[1])
        f = np.fft.rfftfreq(nf, 1 / SR)
        W = np.fft.rfft(self.send, nf, axis=1) * np.fft.rfft(ir, nf, axis=1)
        W0 = W[0].copy()
        W[0] += 0.12 * W[1]
        W[1] += 0.12 * W0
        W *= 1 / np.sqrt(1 + (f / 5500) ** 4)
        Y = np.fft.rfft(self.dry, nf, axis=1) + W
        Y *= (f / 30) ** 2 / np.sqrt(1 + (f / 30) ** 4) / np.sqrt(1 + (f / 9000) ** 6)
        Y[:, 0] = 0
        return np.fft.irfft(Y, nf, axis=1)[:, :self.n]


# ---------------------------------------------------------------- material ----
# chords: (bass root midi, triad intervals) ; bass roots kept low and close (D2 Bb1 A1 G1 C2)
CH = {"Dm": (38, (0, 3, 7)), "Bb": (34, (0, 4, 7)), "Gm": (31, (0, 3, 7)), "A": (33, (0, 4, 7)),
      "C": (36, (0, 4, 7)), "G": (31, (0, 4, 7)), "D": (38, (0, 4, 7))}
# 8th-note ostinato per chord (3-3-2 accents on 8ths 0, 3, 6)
OST = {"Dm": [62, 64, 65, 64, 62, 61, 62, 57], "Bb": [62, 65, 64, 62, 60, 62, 65, 58],
       "Gm": [62, 65, 67, 65, 62, 58, 62, 55], "A": [64, 61, 62, 64, 61, 57, 64, 57],
       "C": [64, 67, 65, 64, 60, 64, 67, 60], "G": [62, 59, 62, 67, 62, 59, 55, 59],
       "D": [62, 66, 69, 66, 62, 57, 62, 57]}
P = ["Dm", "Bb", "A", "A", "Dm", "Bb", "A", "Dm"]
PB = ["Dm", "Dm", "Bb", "A", "Dm", "Gm", "A", "Dm"]
BRIDGE = ["Bb", "C", "G", "A", "Bb", "C", "G", "A"]
CHORDS = (["Dm"] * 8 + P + P + PB + P + BRIDGE + ["A", "A"] + P + PB
          + ["Dm", "Bb", "A", "A", "Dm", "Dm"] + ["Bb", "Bb", "Gm", "A", "D", "D", "D", "D"])
assert len(CHORDS) == 80

# themes: per bar a list of (midi, beats)
A = [[(74, 2), (73, 1), (69, 1)], [(70, 1.5), (69, .5), (67, 1), (65, 1)], [(64, 2), (65, 1), (67, 1)], [(69, 4)],
     [(74, 1.5), (76, .5), (77, 2)], [(76, 1), (74, 1), (73, 1), (70, 1)], [(69, 1.5), (67, .5), (65, 1), (64, 1)],
     [(62, 4)]]
B = [[(77, 1.5), (76, .5), (74, 1), (73, 1)], [(74, 2), (69, 2)], [(70, 1), (72, 1), (74, 1), (76, 1)], [(73, 4)],
     [(77, 1), (79, 1), (81, 2)], [(79, 1.5), (77, .5), (76, 1), (74, 1)], [(73, 1), (74, 1), (76, 1), (73, 1)],
     [(74, 4)]]
BR = [[(74, 2), (77, 2)], [(76, 2), (79, 1), (76, 1)], [(74, 3), (71, 1)], [(73, 4)], [(77, 2), (74, 2)],
      [(79, 2), (76, 1), (72, 1)], [(71, 2), (74, 1), (79, 1)], [(81, 2), (76, 1), (73, 1)]]


def phrases(theme, bar0, shift=0, per=4):
    """Theme bars -> legato phrases of `per` bars, (t, dur, midi) in seconds; the last note of each phrase is
    shortened a little so the bow lifts."""
    out = []
    for p0 in range(0, len(theme), per):
        notes, beat = [], 0.0
        for b in range(p0, min(p0 + per, len(theme))):
            beat = (b - p0) * 4
            for m, d in theme[b]:
                notes.append([T(bar0 + b, beat), d * BEAT, m + shift])
                beat += d
        notes[-1][1] -= 0.25 * BEAT
        out.append([tuple(x) for x in notes])
    return out


# ---------------------------------------------------------------- arrangement ----
def arrange(mix, bars):
    rng = np.random.default_rng(3)
    seed = [1000]

    def nseed():
        seed[0] += 1
        return seed[0]

    def solo(theme, bar0, vel, shift=0, gain=0.75, pan=0.1):
        for ph in phrases(theme, bar0, shift):
            if ph[0][0] >= T(bars):
                continue
            sig, t0 = legato(ph, vel=vel, seed=nseed())
            mix.add(sig, t0, gain, pan, wet=0.38)

    def section(theme, bar0, vel, shift, gain, voices=3):
        for ph in phrases(theme, bar0, shift):
            if ph[0][0] >= T(bars):
                continue
            for v in range(voices):
                c = (v - (voices - 1) / 2) * 7
                sig, t0 = legato(ph, vel=vel, vib=12, seed=nseed(), detune=c, attack=0.2)
                mix.add(sig, t0 + rng.uniform(0, 0.02), gain / voices, (v - 1) * 0.6, wet=0.45)

    def long_note(m, bar0, nbars, vel, gain, voices=3, attack=0.8, release=1.2, pan_w=0.6, vib=8):
        for v in range(voices):
            c = (v - (voices - 1) / 2) * 8
            sig, t0 = legato([(T(bar0), nbars * BAR, m)], vel=vel, vib=vib, attack=attack, release=release,
                             swell=0.25, seed=nseed(), detune=c)
            mix.add(sig, t0 + rng.uniform(0, 0.03), gain / voices, (v - (voices - 1) / 2) * pan_w, wet=0.45)

    # --- level automation per bar (0..1) for each layer
    def lv(table, bar):
        for (a, b), v in table:
            if a <= bar < b:
                return v(bar - a, b - a) if callable(v) else v
        return 0.0

    ramp = lambda lo, hi: (lambda i, n: lo + (hi - lo) * i / max(n - 1, 1))  # noqa: E731
    OST_LV = [((2, 8), ramp(0.35, 0.6)), ((8, 16), ramp(0.6, 0.75)), ((16, 40), 0.8), ((40, 48), 0.6),
              ((48, 50), ramp(0.75, 1.0)), ((50, 66), 1.0), ((66, 72), ramp(0.75, 0.4)), ((72, 74), ramp(0.35, 0.2))]
    PULSE_LV = [((8, 16), ramp(0.55, 0.8)), ((16, 40), 0.9), ((40, 48), 0.45), ((48, 50), ramp(0.6, 1.0)),
                ((50, 66), 1.0), ((66, 70), ramp(0.7, 0.3))]

    # --- spiccato ostinato (+ octave-down double in the climax) and sub pulse
    for bar in range(min(bars, 80)):
        ch = CHORDS[bar]
        o, p = lv(OST_LV, bar), lv(PULSE_LV, bar)
        root = CH[ch][0]
        sub = root
        while sub > 37:
            sub -= 12
        for e in range(8):
            acc = 1.0 if e in (0, 3, 6) else 0.62
            t = T(bar, e / 2) + rng.uniform(-0.006, 0.006)
            if o:
                mix.add(spiccato(OST[ch][e], o * acc, nseed()), t, 0.40, -0.3, wet=0.28)
                if 50 <= bar < 66:
                    mix.add(spiccato(OST[ch][e] - 12, o * acc, nseed()), t + 0.008, 0.22, 0.35, wet=0.28)
            if p:
                mix.add(km.bass_pulse(sub, 0.29), T(bar, e / 2), 0.42 * p * (1.0 if e in (0, 3, 6) else 0.7), 0, wet=0.0)

    # --- low strings: sustained roots (+ octave) per chord span; mid harmony in the full sections
    spans, b = [], 0
    while b < min(bars, 80):
        e = b
        while e < min(bars, 80) and CHORDS[e] == CHORDS[b] and e - b < 4:
            e += 1
        spans.append((b, e - b, CHORDS[b]))
        b = e
    for b0, nb, ch in spans:
        root, tri = CH[ch]
        g = (0.20 if b0 < 8 else 0.26 if b0 < 50 else 0.32 if b0 < 66 else 0.26)
        long_note(root, b0, nb, 0.8, g, voices=2, attack=0.5 if b0 else 2.5)
        long_note(root + 12, b0, nb, 0.7, g * 0.8, voices=3, attack=0.6 if b0 else 3.0)
        if 16 <= b0 < 66 or b0 >= 72:
            for iv in tri[1:]:
                long_note(root + 24 + iv, b0, nb, 0.55, 0.10 if b0 < 50 else 0.13, voices=3, attack=0.9)
    if bars > 76:  # final D major: open voicing with F# on top, long ring
        for m, g in ((50, .14), (54, .14), (57, .12), (62, .10), (66, .09)):
            long_note(m, 76, 4, 0.75, g, voices=3, attack=2.0, release=3.0)

    # --- melody
    section(A, 8, 0.7, -12, 0.42)                      # build: theme low in the cello section
    solo(A, 16, 0.75)
    solo(B, 24, 0.82)
    solo(A, 32, 0.85)
    section(A, 32, 0.6, -12, 0.30)
    solo(BR, 40, 0.8, pan=0.05)
    solo(A, 50, 0.95)
    section(A, 50, 0.8, -12, 0.40)
    solo(B, 58, 1.0)
    section(B, 58, 0.8, -12, 0.40)
    solo(A[:4], 66, 0.6, pan=0.0)
    if bars > 70:
        sig, t0 = legato([(T(70), 2 * BAR - 0.3, 62)], vel=0.5, attack=0.4, release=1.0)
        mix.add(sig, t0, 0.55, 0.0, wet=0.45)
    if bars > 74:  # last words: A4 - C#5 - D5 over A -> D
        sig, t0 = legato([(T(75), BEAT * 2, 69), (T(75, 2), BEAT * 2, 73), (T(76), BAR * 3, 74)], vel=0.65,
                         attack=0.3, release=2.5)
        mix.add(sig, t0, 0.55, 0.05, wet=0.5)

    # --- drums
    taiko, tom = km.drum("taiko"), km.drum("tom")
    boom = (km.membrane(41, 3.2, [1, 1.5, 2.2], [1, .25, .08], [1.4, 3.5, 6], bend=0.7, bend_t=0.06)
            + 0.5 * km.hit_noise(3.2, 30, 420, 14, 31))

    def hit(sig, bar, beat, g, pan=0.0, wet=0.32):
        if bar < bars:
            mix.add(sig, T(bar, beat), g, pan, wet)

    for bar in (0, 4):
        hit(boom, bar, 0, 0.30, wet=0.55)
    for bar in (6, 7):
        hit(taiko, bar, 0, 0.18)
    for bar in range(8, 16):
        hit(taiko, bar, 0, 0.30)
        hit(tom, bar, 2, 0.14, 0.2)
    for i, bt in enumerate([2, 2.5, 3, 3.25, 3.5, 3.75]):
        hit(tom, 15, bt, 0.12 + 0.03 * i, -0.2 if i % 2 else 0.2)
    for sec0, sec1, g in ((16, 40, 0.32), (50, 66, 0.42)):
        for bar in range(sec0, sec1):
            for e in (0, 3, 6):
                hit(taiko, bar, e / 2, g * (1.0 if e == 0 else 0.75), 0.1 if e else 0.0)
            hit(tom, bar, 2, g * 0.4, 0.25)
            if sec0 == 50:
                for e in (1, 5, 7):
                    hit(tom, bar, e / 2, g * 0.28, -0.3)
            if (bar - sec0) % 4 == 3:
                for i, bt in enumerate([3, 3.25, 3.5, 3.75]):
                    hit(tom, bar, bt, g * (0.45 + 0.12 * i), -0.25 if i % 2 else 0.25)
            if (bar - sec0) % 8 == 0:
                hit(boom, bar, 0, 0.34 if sec0 == 16 else 0.42, wet=0.55)
    hit(boom, 40, 0, 0.30, wet=0.6)
    for bar in (42, 44, 46):
        hit(taiko, bar, 0, 0.20)
    for e in range(8):
        hit(taiko, 48, e / 2, 0.16 + 0.02 * e, 0.15 if e % 2 else -0.15)
    for s in range(16):
        hit(tom if s % 2 else taiko, 49, s / 4, 0.18 + 0.016 * s, 0.2 if s % 2 else -0.2)
    hit(boom, 66, 0, 0.45, wet=0.6)
    hit(boom, 72, 0, 0.22, wet=0.6)
    hit(boom, 76, 0, 0.30, wet=0.65)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--out", required=True)
    ap.add_argument("--bars", type=int, default=80, help="render only the first N bars (quick listen)")
    ap.add_argument("--lufs", type=float, default=-16.0)
    a = ap.parse_args()
    t0 = time.time()
    secs = T(a.bars) + (6.0 if a.bars >= 80 else 1.0)
    mix = Mix(secs)
    arrange(mix, a.bars)
    t1 = time.time()
    song = mix.render()
    if a.bars < 80:
        fo = int(1.0 * SR)
        song[:, -fo:] *= np.cos(np.pi / 2 * np.arange(fo) / fo) ** 2
    song *= 10 ** ((a.lufs - km.lufs(song)) / 20)
    ceiling = -2.0
    os.makedirs(os.path.dirname(os.path.abspath(a.out)), exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        wav = os.path.join(tmp, "cello.wav")
        for _ in range(3):
            x = km.limit(song, ceiling)
            km.write_wav(wav, x)
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", wav, "-c:a", "libmp3lame", "-b:a", "320k", a.out],
                           check=True)
            li, tp = km.measure(a.out)
            if abs(a.lufs - li) <= 0.3 and tp <= -1.5:
                break
            song *= 10 ** ((a.lufs - li) / 20)
            if tp > -1.5:
                ceiling -= (tp + 1.5) + 0.3
    print(f"{a.out}  {secs:.1f}s  {li:.1f} LUFS  true peak {tp:.1f} dBTP  (synth {t1 - t0:.0f}s, total {time.time() - t0:.0f}s)")


if __name__ == "__main__":
    main()
