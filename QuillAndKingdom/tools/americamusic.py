"""Music beds for 05 America (Quill & Kingdom): six seamless loops with a documentary feel and an American score of
its own (not Russia's, France's, Israel's or India's beds — new instruments: fife, snare, fiddle, banjo, piano).

    py -3.11 QuillAndKingdom/tools/americamusic.py --out "QuillAndKingdom/Stories/05_America/media/audio/bgm"

Moods (bar-aligned loops that tile with no seam, about -24 LUFS like the other Quill beds, for ducking under the voice):
  colonial  D mixolydian-ish, 92 bpm 4/4: a soft fife tune over brushed snare rudiments and a low string drone —
            the colonies, the Revolution, the founding
  frontier  G major, 84 bpm 4/4: banjo/guitar finger-picking, a fiddle with long bowed notes, upright bass —
            the West, Louisiana, the gold rush, the railroads
  industry  F major, 100 bpm 4/4: a light ragtime-style piano (stride bass + syncopated right hand), brushes —
            the Gilded Age, inventions, the Roaring Twenties
  modern    A minor, 90 bpm 4/4: a soft synth arpeggio, warm pad, sub bass pulse — the Cold War to today
  dark      D minor, 52 bpm: low string drone, slow piano notes, a far-off muffled drum — slavery, war, Depression,
            9/11, text cards
  hope      C major, 66 bpm 4/4: a hymn-like piano and string pad, a high fiddle line — the Moon, civil rights, the end
Instruments are built here (fiddle = bowed saw with vibrato and bow noise; fife = km.flute_phrase an octave up;
banjo/guitar = Karplus-Strong pluck; piano = decaying inharmonic partials; snare = filtered noise rolls); pads, reverb,
loudness and WAV writing come from tools/kathamusic.py. Needs numpy + ffmpeg.
"""
import argparse
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "tools"))
import kathamusic as km  # noqa: E402

SR = km.SR
smooth = km.smooth


# ---------------------------------------------------------------- instruments
def pluck(m, dur=1.4, bright=0.6, seed=0):
    """Karplus-Strong string (banjo when bright, guitar when darker)."""
    f = float(km.midi_hz(m))
    n = int(dur * SR)
    p = max(2, int(round(SR / f)))
    rng = np.random.default_rng(seed)
    buf = rng.uniform(-1, 1, p)
    out = np.zeros(n)
    damp = 0.5 * (0.996 if bright > 0.5 else 0.992)
    prev = 0.0
    idx = 0
    for i in range(n):
        v = buf[idx]
        out[i] = v
        nv = damp * (v + buf[(idx + 1) % p])
        buf[idx] = bright * nv + (1 - bright) * prev
        prev = nv
        idx = (idx + 1) % p
    t = np.arange(n) / SR
    out *= smooth(t / 0.002) * smooth((dur - t) / 0.05)
    return out / (np.max(np.abs(out)) + 1e-9)


def piano(m, dur=1.6, seed=0):
    f = float(km.midi_hz(m))
    n = int(dur * SR)
    t = np.arange(n) / SR
    rng = np.random.default_rng(seed)
    s = np.zeros(n)
    for k in range(1, 12):
        fk = f * k * np.sqrt(1 + 0.0004 * k * k)
        if fk > 8000:
            break
        s += (k ** -1.3) * np.exp(-t * (0.9 + 0.55 * k)) * np.sin(2 * np.pi * fk * t + rng.uniform(0, 6))
    s += 0.04 * km.band_noise(n, 2000, 6000, seed) * np.exp(-t / 0.004)  # hammer
    s *= smooth(t / 0.003) * smooth((dur - t) / 0.1)
    return s / (np.max(np.abs(s)) + 1e-9)


def fiddle(m, dur, seed=0, vib=5.2):
    """Bowed string: band-limited saw, delayed vibrato, a little bow noise, slow swell."""
    f = float(km.midi_hz(m))
    n = int(dur * SR)
    t = np.arange(n) / SR
    rng = np.random.default_rng(seed)
    v = 1 + 0.006 * np.sin(2 * np.pi * vib * t + rng.uniform(0, 6)) * smooth((t - 0.25) / 0.4)
    ph = 2 * np.pi * np.cumsum(f * v) / SR
    s = np.zeros(n)
    for k in range(1, 18):
        if f * k > 7000:
            break
        s += ((-1) ** (k + 1)) / k * np.sin(k * ph) * (1.0 if k < 6 else 0.7)
    s += 0.05 * km.band_noise(n, 1500, 6000, seed)
    env = smooth(t / 0.18) * smooth((dur - t) / 0.25)
    return s * env / (np.max(np.abs(s)) + 1e-9)


def snare(seed=0, dur=0.18, soft=1.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    s = km.band_noise(n, 1800, 7000, seed) * np.exp(-t / 0.05) + 0.4 * np.sin(2 * np.pi * 190 * t) * np.exp(-t / 0.03)
    return soft * s / (np.max(np.abs(s)) + 1e-9)


def brush(seed=0, dur=0.3):
    n = int(dur * SR)
    t = np.arange(n) / SR
    s = km.band_noise(n, 2500, 9000, seed) * smooth(t / 0.03) * np.exp(-t / 0.09)
    return s / (np.max(np.abs(s)) + 1e-9)


def kick(dur=0.4):
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = 55 + 70 * np.exp(-t / 0.04)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.18)
    return s / (np.max(np.abs(s)) + 1e-9)


def ubass(m, dur=0.7):
    f = float(km.midi_hz(m))
    n = int(dur * SR)
    t = np.arange(n) / SR
    s = np.sin(2 * np.pi * f * t) + 0.3 * np.sin(4 * np.pi * f * t) * np.exp(-t / 0.1)
    return s * smooth(t / 0.006) * np.exp(-t / 0.35) * smooth((dur - t) / 0.05)


def synth(m, dur, seed=0):
    f = float(km.midi_hz(m))
    n = int(dur * SR)
    t = np.arange(n) / SR
    s = np.sin(2 * np.pi * f * t) + 0.25 * np.sin(2 * np.pi * 2 * f * t + 0.5) + 0.1 * np.sin(2 * np.pi * 3 * f * t)
    return s * smooth(t / 0.01) * np.exp(-t / 0.35) * smooth((dur - t) / 0.05)


def tune(L, inst, notes, start_bar, gain, pan, seed, tag):
    """notes = [(beat, beats, midi)] played on fiddle."""
    for i, (b, d, m) in enumerate(notes):
        L.add(inst(m, d * L.beat * 1.05, seed=seed + i), L.at(start_bar) + b * L.beat, gain, pan, tag)


# ---------------------------------------------------------------- moods
MOODS = {}


def mood(name, bpm, bpb, bars, wet):
    def deco(fn):
        MOODS[name] = dict(bpm=bpm, bpb=bpb, bars=bars, wet=wet, fn=fn)
        return fn
    return deco


@mood("colonial", 92, 4, 16, 0.3)
def m_colonial(L):
    km.part_pad(L, [[0, 7, 12], [0, 5, 9], [-2, 5, 10], [0, 7, 12]], 4, 0.06, fc=800, attack=2.0, release=2.0)
    for bar in range(L.bars):
        # soft snare rudiment: flam on 1, light taps, a short roll into the next bar every 4th bar
        L.add(snare(bar, soft=1.0), L.at(bar, 0), 0.07, 0.1, "snare")
        for b in (1, 2, 2.5, 3):
            L.add(snare(bar * 7 + int(b * 2), soft=0.6), L.at(bar, b), 0.04, 0.1, "snare")
        if bar % 4 == 3:
            for k in range(8):
                L.add(snare(bar * 13 + k, 0.08, 0.5), L.at(bar, 3 + k / 8), 0.035, 0.1, "snare")
        L.add(ubass(L.sa - 24, 0.8), L.at(bar, 0), 0.12, -0.1, "bass")
    s = L.sa + 12
    fife = [(0, 1, s), (1, 1, s + 2), (2, 1, s + 4), (3, 1, s + 7), (4, 2, s + 9), (6, 2, s + 7), (8, 1, s + 4),
            (9, 1, s + 2), (10, 2, s + 4), (12, 4, s)]
    for rep in (2, 10):
        sig = km.flute_phrase(tuple(tuple(x) for x in fife), L.beat, 70 + rep, 0.02)
        L.add(sig, L.at(rep), 0.06, -0.2, "fife")


@mood("frontier", 84, 4, 16, 0.32)
def m_frontier(L):
    prog = [(0, [0, 4, 7]), (5, [0, 4, 7]), (0, [0, 4, 7]), (7, [0, 4, 7])]
    for bar in range(L.bars):
        r, ch = prog[(bar // 2) % 4]
        # finger-picking: root, 5th, 3rd, octave, 5th, 3rd, octave, 5th in eighths
        pat = [0, 7, 4, 12, 7, 4, 12, 7]
        for i, o in enumerate(pat):
            m = L.sa - 12 + r + (o if o != 7 else ch[2])
            L.add(pluck(m, 1.2, 0.7 if i % 2 else 0.5, seed=bar * 8 + i), L.at(bar, i * 0.5), 0.07 * (1.0 if i == 0 else 0.7), 0.2, "banjo")
        L.add(ubass(L.sa - 24 + r, 0.8), L.at(bar, 0), 0.14, -0.1, "bass")
        L.add(ubass(L.sa - 24 + r + 7, 0.6), L.at(bar, 2), 0.1, -0.1, "bass")
    s = L.sa
    line = [(0, 3, s + 7), (3, 1, s + 9), (4, 4, s + 11), (8, 2, s + 12), (10, 2, s + 11), (12, 4, s + 7)]
    tune(L, fiddle, line, 4, 0.05, -0.25, 80, "fiddle")
    line2 = [(0, 2, s + 4), (2, 2, s + 7), (4, 4, s + 9), (8, 4, s + 7), (12, 4, s + 2)]
    tune(L, fiddle, line2, 12, 0.05, -0.25, 90, "fiddle")


@mood("industry", 100, 4, 16, 0.24)
def m_industry(L):
    prog = [(0, [4, 7, 12]), (9, [3, 7, 12]), (2, [3, 7, 10]), (7, [4, 7, 10])]  # I vi ii V (F)
    for bar in range(L.bars):
        r, ch = prog[bar % 4]
        # stride: bass note on 1 and 3, chord on 2 and 4
        L.add(piano(L.sa - 24 + r, 0.8, seed=bar), L.at(bar, 0), 0.09, -0.15, "piano")
        L.add(piano(L.sa - 17 + r, 0.8, seed=bar + 50), L.at(bar, 2), 0.08, -0.15, "piano")
        for beat in (1, 3):
            for j, o in enumerate(ch):
                L.add(piano(L.sa - 12 + r + o, 0.5, seed=bar * 10 + beat + j), L.at(bar, beat), 0.035, -0.05, "piano")
        # syncopated right hand on every other bar
        if bar % 2 == 0:
            for i, (b, o) in enumerate([(0.5, 12), (1.5, 16), (2, 14), (3.5, 19)]):
                L.add(piano(L.sa + r + o - 12, 0.6, seed=bar * 20 + i), L.at(bar, b), 0.05, 0.15, "piano")
        for b in range(4):
            L.add(brush(bar * 4 + b), L.at(bar, b), 0.035, 0.2, "brush")


@mood("modern", 90, 4, 16, 0.34)
def m_modern(L):
    chords = [[0, 3, 7], [-4, 0, 3], [-7, -3, 0], [-5, -1, 2]]  # Am F C G (rel. A)
    km.part_pad(L, chords, 4, 0.08, fc=1200, attack=1.5, release=2.0)
    for bar in range(L.bars):
        ch = chords[(bar // 4) % 4]
        for i in range(8):
            o = ch[i % 3] + (12 if i >= 4 else 0)
            L.add(synth(L.sa + o, 0.45, seed=bar * 8 + i), L.at(bar, i * 0.5), 0.045, 0.25 if i % 2 else -0.25, "arp")
        L.add(kick(), L.at(bar, 0), 0.08, 0.0, "kick")
        L.add(kick(), L.at(bar, 2), 0.05, 0.0, "kick")
        L.add(ubass(L.sa - 24 + ch[0], 1.2), L.at(bar, 0), 0.1, 0.0, "bass")


@mood("dark", 52, 4, 12, 0.44)
def m_dark(L):
    km.part_pad(L, [[0, 7, 12], [1, 8, 13], [0, 7, 12], [-2, 5, 10]], 3, 0.15, fc=520, attack=3.0, release=3.0)
    km.part_pad(L, [[-12]], 6, 0.09, fc=260, attack=4.0, release=4.0, tag="sub")
    for bar in range(0, L.bars, 2):
        L.add(kick(0.6), L.at(bar, 0), 0.1, 0.0, "drum")
    for i, (bar, b, o) in enumerate([(1, 0, 12), (1, 2, 15), (3, 0, 13), (5, 0, 12), (5, 2, 10), (7, 0, 8), (9, 0, 7), (11, 0, 12)]):
        L.add(piano(L.sa + o - 12, 2.6, seed=300 + i), L.at(bar, b), 0.07, 0.15, "piano")


@mood("hope", 66, 4, 16, 0.38)
def m_hope(L):
    chords = [[0, 4, 7, 12], [5, 9, 12, 17], [-3, 4, 9, 12], [7, 11, 14, 19]]  # C F Am G
    km.part_pad(L, chords, 4, 0.1, fc=1500, attack=2.2, release=2.5)
    for bar in range(L.bars):
        ch = chords[(bar // 4) % 4]
        for i, idx in enumerate([0, 2, 1, 3]):
            L.add(piano(L.sa + ch[idx] - 12, 2.0, seed=bar * 4 + i), L.at(bar, i), 0.06 * (1.0 if i == 0 else 0.7), 0.1, "piano")
    s = L.sa + 12
    tune(L, fiddle, [(0, 4, s + 4), (4, 2, s + 5), (6, 2, s + 7), (8, 6, s + 9), (14, 2, s + 7)], 4, 0.04, -0.2, 120, "fiddle")
    tune(L, fiddle, [(0, 4, s + 7), (4, 4, s + 9), (8, 4, s + 7), (12, 4, s + 4)], 12, 0.04, -0.2, 130, "fiddle")


KEYS = {"colonial": 2, "frontier": 7, "industry": 5, "modern": 9, "dark": 2, "hope": 0}  # D G F A D C


def render(name, seed=23):
    spec = MOODS[name]
    key = KEYS[name]
    sa = 60 + key if key <= 6 else 48 + key
    L = km.Loop(spec["bpm"], spec["bpb"], spec["bars"], sa, seed * 1000 + sorted(MOODS).index(name))
    spec["fn"](L)
    loop = km.post(L.folded(), spec["wet"])
    loop *= 10 ** ((-24 - km.lufs(loop)) / 20)
    loop = km.limit(loop, -3.0)
    return loop, L.secs


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--out", required=True, help="folder for <mood>.wav")
    ap.add_argument("--only", nargs="*", default=None)
    a = ap.parse_args()
    os.makedirs(a.out, exist_ok=True)
    for name in a.only or list(MOODS):
        loop, secs = render(name)
        path = os.path.join(a.out, f"{name}.wav")
        km.write_wav(path, loop.astype(np.float32))
        print(f"{name:8s} {secs:5.1f} s loop  -> {path}  (lufs {km.lufs(loop):.1f})")


if __name__ == "__main__":
    main()
