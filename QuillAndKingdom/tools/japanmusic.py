"""Music beds for 07 Japan (Quill & Kingdom): eight seamless loops with a Japanese score of their own (not Russia's,
France's, Israel's, India's, America's or the Mongols' beds — new instruments: koto, shakuhachi, sho, taiko, temple bell).

    python -X utf8 QuillAndKingdom/tools/japanmusic.py --out "QuillAndKingdom/Stories/07_Japan/media/audio/bgm"

Moods (bar-aligned loops that tile with no seam, about -24 LUFS like the other Quill beds, for ducking under the voice):
  ancient  D min-yo pentatonic, 60 bpm: a sparse koto, a low drone, wind-like breath — Jomon, Yayoi, kofun
  court    A in-scale, 56 bpm: a sho-like reed cluster, slow koto notes, a soft hichiriki-ish line — Nara, Heian
  war      D in-scale, 76 bpm: taiko patterns, a low drone, a tense shakuhachi call — Mongols, Sengoku, unifiers
  edo      G yo scale, 72 bpm: koto ostinato, shakuhachi melody, light hand drum — the Tokugawa peace
  meiji    C yo/major, 96 bpm: brisk koto + a soft brass line and a light march snare — Meiji, empire
  dark     D in-scale, 48 bpm: low drone, temple bell, single koto notes, far taiko — the black ships, the war
  modern   A minor pentatonic, 92 bpm: soft synth arpeggio, pad, sub pulse, koto accents — postwar to today
  hope     C yo, 64 bpm: warm pad, koto arpeggios, a high shakuhachi line — the ending
Instruments are built here (koto = plucked partials with a small pitch bend; shakuhachi = km.flute_phrase, breathier;
sho = a cluster pad; taiko = km.membrane); reverb, loudness and WAV writing come from tools/kathamusic.py.
Needs numpy + ffmpeg.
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

# scales (semitones from the tonic)
IN = [0, 1, 5, 7, 8]  # miyako-bushi / in
YO = [0, 2, 5, 7, 9]  # yo
MINYO = [0, 3, 5, 7, 10]  # min'yo


def deg(scale, i):
    """i-th degree of a pentatonic scale, across octaves."""
    return scale[i % 5] + 12 * (i // 5)


# ---------------------------------------------------------------- instruments
def koto(m, dur=2.2, seed=0, bend=0.0):
    """Plucked silk string: bright partials that decay fast (high) and slow (low), a pick click, optional bend."""
    f0 = float(km.midi_hz(m))
    n = int(dur * SR)
    t = np.arange(n) / SR
    rng = np.random.default_rng(seed)
    f = f0 * (1 + bend * km.smooth((t - 0.12) / 0.25)) * (1 + 0.003 * np.exp(-t / 0.05))
    ph = km.phase_of(f)
    s = np.zeros(n)
    for k in range(1, 14):
        if f0 * k > 9000:
            break
        a = (k ** -1.05) * (1.0 if k % 2 else 0.8)
        s += a * np.exp(-t * (1.1 + 0.9 * k)) * np.sin(2 * np.pi * k * ph + rng.uniform(0, 6))
    s += 0.12 * km.band_noise(n, 2500, 8000, seed) * np.exp(-t / 0.006)
    s *= smooth(t / 0.002) * smooth((dur - t) / 0.08)
    return s / (np.max(np.abs(s)) + 1e-9)


def shaku(notes, L, seed):
    """Shakuhachi phrase: notes = [(beat, beats, midi)], breathy."""
    return km.flute_phrase(tuple(tuple(x) for x in notes), L.beat, seed, 0.14)


def taiko(size=1.0, seed=0):
    """Big drum (size 1) to small drum (size 0.4)."""
    f0 = 52 / size
    s = km.membrane(f0, 1.6 * size + 0.3, (1, 1.52, 2.1, 2.8), (1, 0.45, 0.25, 0.12), (3.2 / size, 5, 8, 12), bend=0.35, bend_t=0.04)
    s = s + 0.25 * km.hit_noise(len(s) / SR, 200, 1800, 30, seed)[: len(s)]
    return s / (np.max(np.abs(s)) + 1e-9)


def rim(seed=0):
    n = int(0.12 * SR)
    t = np.arange(n) / SR
    s = km.band_noise(n, 1800, 6500, seed) * np.exp(-t / 0.015)
    return s / (np.max(np.abs(s)) + 1e-9)


def snare(seed=0, dur=0.16, soft=1.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    s = km.band_noise(n, 1800, 7000, seed) * np.exp(-t / 0.045) + 0.35 * np.sin(2 * np.pi * 200 * t) * np.exp(-t / 0.025)
    return soft * s / (np.max(np.abs(s)) + 1e-9)


def horn(m, dur, seed=0):
    """Soft brass (Meiji band)."""
    return km.brass(m, dur, seed)


def synth(m, dur, seed=0):
    f = float(km.midi_hz(m))
    n = int(dur * SR)
    t = np.arange(n) / SR
    s = np.sin(2 * np.pi * f * t) + 0.25 * np.sin(2 * np.pi * 2 * f * t + 0.5) + 0.1 * np.sin(2 * np.pi * 3 * f * t)
    return s * smooth(t / 0.01) * np.exp(-t / 0.35) * smooth((dur - t) / 0.05)


def sub(m, dur):
    return km.bass_pulse(m, dur)


# ---------------------------------------------------------------- moods
MOODS = {}


def mood(name, bpm, bpb, bars, wet):
    def deco(fn):
        MOODS[name] = dict(bpm=bpm, bpb=bpb, bars=bars, wet=wet, fn=fn)
        return fn
    return deco


@mood("ancient", 60, 4, 12, 0.46)
def m_ancient(L):
    km.part_pad(L, [[0, 7], [0, 7, 10], [-2, 5], [0, 7]], 3, 0.1, fc=520, attack=3.0, release=3.0)
    for i, (bar, b, d) in enumerate([(0, 0, 4), (1, 2, 7), (2, 1, 5), (3, 0, 2), (4, 2, 6), (6, 0, 4), (7, 1, 8),
                                     (8, 0, 7), (9, 2, 5), (10, 0, 3), (11, 1, 4)]):
        L.add(koto(L.sa + deg(MINYO, d) - 12, 2.6, seed=10 + i), L.at(bar, b), 0.08, 0.2 if i % 2 else -0.2, "koto")
    for bar in range(0, L.bars, 4):
        L.add(taiko(1.0, bar), L.at(bar, 0), 0.07, 0.0, "taiko")
    for i, bar in enumerate((2, 8)):
        n = int(3.5 * SR)
        tt = np.arange(n) / SR
        wind = km.band_noise(n, 300, 1400, 77 + i) * smooth(tt / 1.5) * smooth((3.5 - tt) / 1.5)
        L.add(wind, L.at(bar, 1), 0.035, 0.3 - 0.6 * i, "wind")


@mood("court", 56, 4, 12, 0.5)
def m_court(L):
    # sho: tone clusters, very slow swells
    km.part_pad(L, [[0, 7, 12, 14, 19], [-2, 5, 10, 12, 17], [0, 5, 7, 12, 17], [-4, 3, 8, 12, 15]], 3, 0.06,
                kind="horn", fc=1400, attack=3.5, release=3.5, voices=2, detune=3.0)
    for i, (bar, b, d) in enumerate([(0, 1, 7), (1, 0, 9), (2, 2, 8), (4, 0, 7), (5, 1, 10), (6, 2, 9), (8, 0, 7),
                                     (9, 2, 6), (11, 0, 5)]):
        L.add(koto(L.sa + deg(IN, d) - 12, 2.8, seed=40 + i, bend=0.012 if i % 3 == 0 else 0.0), L.at(bar, b), 0.07, 0.15, "koto")
    s = L.sa + 12
    L.add(shaku([(0, 4, s), (4, 2, s + 1), (6, 6, s - 4)], L, 51), L.at(2), 0.045, -0.25, "shaku")
    L.add(shaku([(0, 3, s - 5), (3, 3, s - 4), (6, 6, s)], L, 52), L.at(8), 0.045, -0.25, "shaku")


@mood("war", 76, 4, 8, 0.32)
def m_war(L):
    km.part_pad(L, [[0, 7], [1, 8], [0, 7], [-2, 5]], 2, 0.09, fc=460, attack=1.5, release=2.0)
    pat = [(0, 1.0, 0.14), (1.5, 0.6, 0.07), (2, 1.0, 0.11), (3, 0.6, 0.06), (3.5, 0.6, 0.07)]
    for bar in range(L.bars):
        for k, (b, size, g) in enumerate(pat):
            L.add(taiko(size, bar * 5 + k), L.at(bar, b), g, -0.15 if size < 1 else 0.0, "taiko")
        for b in (0.5, 1, 2.5):
            L.add(rim(bar * 3 + int(b * 2)), L.at(bar, b), 0.03, 0.25, "rim")
        L.add(koto(L.sa - 24 + (1 if bar % 4 == 2 else 0), 1.2, seed=bar), L.at(bar, 0), 0.05, 0.1, "koto")
    s = L.sa + 12
    L.add(shaku([(0, 2, s), (2, 1, s + 1), (3, 5, s - 4)], L, 61), L.at(2), 0.04, -0.25, "shaku")
    L.add(shaku([(0, 2, s - 5), (2, 6, s - 4)], L, 62), L.at(6), 0.04, -0.25, "shaku")


@mood("edo", 72, 4, 16, 0.34)
def m_edo(L):
    km.part_pad(L, [[0, 7, 12], [-3, 4, 9], [2, 9, 14], [0, 7, 12]], 4, 0.05, fc=900, attack=2.0, release=2.5)
    ost = [0, 2, 3, 2, 4, 3, 2, 1]
    for bar in range(L.bars):
        shift = [0, 0, 1, 0][(bar // 4) % 4]
        for i, d in enumerate(ost):
            L.add(koto(L.sa + deg(YO, d + shift) - 12, 1.3, seed=bar * 8 + i), L.at(bar, i * 0.5), 0.055 if i else 0.075,
                  0.2, "koto")
        L.add(taiko(0.45, bar), L.at(bar, 0), 0.05, -0.1, "drum")
        L.add(rim(bar), L.at(bar, 2.5), 0.025, -0.2, "rim")
    s = L.sa + 12
    tune = [(0, 2, s + 7), (2, 1, s + 9), (3, 1, s + 7), (4, 4, s + 5), (8, 2, s + 2), (10, 2, s + 5), (12, 4, s)]
    L.add(shaku(tune, L, 71), L.at(4), 0.05, -0.25, "shaku")
    L.add(shaku([(0, 3, s + 9), (3, 1, s + 7), (4, 4, s + 5), (8, 4, s + 2), (12, 4, s)], L, 72), L.at(12), 0.05, -0.25, "shaku")


@mood("meiji", 96, 4, 16, 0.26)
def m_meiji(L):
    prog = [[0, 4, 7], [5, 9, 12], [7, 11, 14], [0, 4, 7]]
    km.part_pad(L, prog, 4, 0.05, fc=1300, attack=1.2, release=1.5)
    for bar in range(L.bars):
        ch = prog[(bar // 4) % 4]
        for i in range(4):
            L.add(koto(L.sa + ch[i % 3] + (12 if i == 3 else 0) - 12, 1.0, seed=bar * 4 + i), L.at(bar, i), 0.05, 0.2, "koto")
        L.add(snare(bar, soft=0.9), L.at(bar, 0), 0.05, -0.1, "snare")
        L.add(snare(bar + 99, soft=0.6), L.at(bar, 2), 0.035, -0.1, "snare")
        L.add(snare(bar + 199, soft=0.5), L.at(bar, 3.5), 0.03, -0.1, "snare")
        L.add(sub(L.sa - 24 + ch[0], 0.6), L.at(bar, 0), 0.1, 0.0, "bass")
    s = L.sa
    for i, (bar, b, d, m) in enumerate([(4, 0, 3, 7), (5, 0, 3, 9), (6, 0, 2, 12), (7, 0, 4, 11), (12, 0, 3, 12),
                                        (13, 0, 3, 9), (14, 0, 6, 7)]):
        L.add(horn(s + m, d * L.beat, seed=80 + i), L.at(bar, b), 0.035, -0.2, "horn")


@mood("dark", 48, 4, 10, 0.48)
def m_dark(L):
    km.part_pad(L, [[0, 7, 12], [1, 8, 13], [0, 7, 12], [-4, 3, 8]], 2, 0.13, fc=480, attack=3.0, release=3.0)
    km.part_pad(L, [[-12]], 5, 0.08, fc=240, attack=4.0, release=4.0, tag="sub")
    L.add(km.bell(L.sa - 12), L.at(0), 0.05, 0.0, "bell")
    L.add(km.bell(L.sa - 7), L.at(5, 2), 0.035, 0.0, "bell")
    for bar in (2, 7):
        L.add(taiko(1.0, bar), L.at(bar, 0), 0.08, 0.0, "taiko")
    for i, (bar, b, d) in enumerate([(1, 0, 5), (1, 2, 6), (3, 0, 4), (4, 1, 3), (6, 0, 5), (8, 0, 6), (9, 2, 2)]):
        L.add(koto(L.sa + deg(IN, d) - 12, 3.0, seed=90 + i, bend=0.01 if i % 2 else 0.0), L.at(bar, b), 0.06, 0.15, "koto")


@mood("modern", 92, 4, 16, 0.32)
def m_modern(L):
    chords = [[0, 3, 7], [-4, 0, 3], [-7, -3, 0], [-5, -2, 2]]
    km.part_pad(L, chords, 4, 0.07, fc=1200, attack=1.5, release=2.0)
    pent = [0, 3, 5, 7, 10]
    for bar in range(L.bars):
        ch = chords[(bar // 4) % 4]
        for i in range(8):
            o = pent[(i * 2 + bar) % 5] + (12 if i >= 4 else 0)
            L.add(synth(L.sa + o, 0.42, seed=bar * 8 + i), L.at(bar, i * 0.5), 0.04, 0.25 if i % 2 else -0.25, "arp")
        L.add(taiko(0.5, bar), L.at(bar, 0), 0.06, 0.0, "kick")
        L.add(sub(L.sa - 24 + ch[0], 1.0), L.at(bar, 0), 0.09, 0.0, "bass")
        if bar % 4 == 3:
            L.add(koto(L.sa + 12 + pent[bar % 5], 1.6, seed=bar), L.at(bar, 3), 0.05, 0.3, "koto")


@mood("hope", 64, 4, 16, 0.4)
def m_hope(L):
    chords = [[0, 4, 7, 12], [5, 9, 12, 17], [-3, 4, 9, 12], [7, 11, 14, 19]]
    km.part_pad(L, chords, 4, 0.09, fc=1500, attack=2.2, release=2.5)
    for bar in range(L.bars):
        ch = chords[(bar // 4) % 4]
        for i, idx in enumerate([0, 1, 2, 3, 2, 1]):
            L.add(koto(L.sa + ch[idx] - 12 + (12 if i == 3 else 0), 1.8, seed=bar * 6 + i), L.at(bar, i * 2 / 3), 0.05, 0.15, "koto")
    s = L.sa + 12
    L.add(shaku([(0, 4, s + 4), (4, 2, s + 2), (6, 2, s + 4), (8, 6, s + 7), (14, 2, s + 9)], L, 121), L.at(4), 0.045, -0.2, "shaku")
    L.add(shaku([(0, 4, s + 9), (4, 4, s + 7), (8, 4, s + 4), (12, 4, s + 2)], L, 122), L.at(12), 0.045, -0.2, "shaku")


KEYS = {"ancient": 2, "court": 9, "war": 2, "edo": 7, "meiji": 0, "dark": 2, "modern": 9, "hope": 0}


def render(name, seed=29):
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
