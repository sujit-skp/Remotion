"""Music beds for 03 Israel (Quill & Kingdom): four seamless loops in a Levantine colour, its own score
(not Russia's or France's).

    py -3.11 QuillAndKingdom/tools/israelmusic.py --out "QuillAndKingdom/Stories/03_Israel/media/audio/bgm"

Moods (bar-aligned loops that tile with no seam, about -24 LUFS like the other Quill beds, for ducking under the voice):
  ancient  D hijaz, 76 bpm 4/4: low drone, oud ostinato, frame drum (daf), two ney phrases — Canaan, kings, empires, Rome
  levant   A nahawand (harmonic minor), 96 bpm 4/4: qanun arpeggios over strings, darbuka maqsum, an oud tune —
           caliphs, Crusades, Ottomans, Napoleon, the 19th century, the Mandate years
  dark     E hijaz, 58 bpm 4/4: low string drone with the hijaz half-step, deep frame-drum pulses, a sparse low ney —
           sieges, massacres, wars, text cards
  hope     G ajam (major), 68 bpm 4/4: warm string chorale, gentle oud, a ney melody — peace moments, the ending
Instruments are synthesised (oud = gut/nylon pluck with darker, slower-dying partials; qanun = three detuned strings per
course, bright and short; ney = the bansuri phrase model with more breath); pads, reverb, loudness and WAV writing come
from tools/kathamusic.py. Needs numpy and ffmpeg.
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
def oud(m, dur=1.8, seed=0):
    """Oud pluck: warm, darker partials than a harpsichord, slower decay, a tiny pitch drop at the pluck."""
    f = float(km.midi_hz(m))
    n = int(dur * SR)
    t = np.arange(n) / SR
    rng = np.random.default_rng(seed)
    bend = 1 + 0.004 * np.exp(-t / 0.03)
    s = np.zeros(n)
    for k in range(1, 18):
        fk = f * k * (1 + 0.00005 * k * k)
        if fk > 4800:
            break
        amp = k ** -1.1 * (0.5 + 0.5 * abs(np.sin(k * 1.1)))  # plucked a little way from the bridge
        s += amp * np.sin(2 * np.pi * np.cumsum(fk * bend) / SR + rng.uniform(0, 6)) * np.exp(-t * (1.6 + 0.8 * k))
    s += 0.08 * km.band_noise(n, 800, 3000, seed) * np.exp(-t / 0.008)
    s *= smooth(t / 0.003) * smooth((dur - t) / 0.06)
    return s / (np.max(np.abs(s)) + 1e-9)


def qanun(m, dur=1.2, seed=0):
    """Qanun: three strings per course (-3, 0, +3 cents), bright, plucked with a plectrum, short."""
    f0 = float(km.midi_hz(m))
    n = int(dur * SR)
    t = np.arange(n) / SR
    rng = np.random.default_rng(seed)
    s = np.zeros(n)
    for c in (-3, 0, 3):
        f = f0 * 2 ** (c / 1200)
        for k in range(1, 22):
            fk = f * k * (1 + 0.00008 * k * k)
            if fk > 8000:
                break
            s += k ** -0.8 * np.sin(2 * np.pi * fk * t + rng.uniform(0, 6)) * np.exp(-t * (2.5 + 0.7 * k))
    s += 0.12 * km.band_noise(n, 2000, 8000, seed) * np.exp(-t / 0.005)
    s *= smooth(t / 0.002) * smooth((dur - t) / 0.05)
    return s / (np.max(np.abs(s)) + 1e-9)


def pluck_bass(m, dur=0.6):
    f = float(km.midi_hz(m))
    n = int(dur * SR)
    t = np.arange(n) / SR
    s = np.sin(2 * np.pi * f * t) + 0.4 * np.sin(4 * np.pi * f * t) * np.exp(-t / 0.09)
    return s * smooth(t / 0.004) * np.exp(-t / 0.3) * smooth((dur - t) / 0.04)


def daf(kind, seed=0):
    """Frame drum: 'dum' (deep centre stroke) or 'tek' (rim slap with a jingle shimmer)."""
    if kind == "dum":
        return km.membrane(68, 1.0, [1, 1.6, 2.3], [1, .35, .15], [5, 9, 14], bend=0.15, bend_t=0.03) \
            + 0.3 * km.hit_noise(1.0, 40, 400, 30, seed)
    return 0.5 * km.membrane(420, 0.3, [1, 1.5, 2.2], [1, .5, .3], [30, 40, 50]) \
        + 0.45 * km.hit_noise(0.3, 1500, 6000, 60, seed) + 0.15 * km.hit_noise(0.3, 5000, 10000, 14, seed + 1)


def darbuka(kind, seed=0):
    """Goblet drum: 'dum' (bass) or 'tek' (crisp edge)."""
    if kind == "dum":
        return km.membrane(95, 0.6, [1, 1.5, 2.0], [1, .3, .12], [9, 14, 20], bend=0.3, bend_t=0.02) \
            + 0.25 * km.hit_noise(0.6, 60, 600, 40, seed)
    return 0.4 * km.membrane(700, 0.15, [1, 1.6], [1, .5], [45, 60]) + 0.6 * km.hit_noise(0.15, 2500, 8000, 90, seed)


def ney(L, notes, start_bar, gain, seed, breath=0.06, pan=-0.15):
    """notes = [(start_beat, beats, midi)] — the bansuri phrase model, breathier, so it reads as a ney."""
    sig = km.flute_phrase(tuple(tuple(x) for x in notes), L.beat, seed, breath)
    L.add(sig, L.at(start_bar) + L.rng.uniform(-0.01, 0.01), gain, pan, "ney")


def triad(r, minor):
    return [r, r + (3 if minor else 4) + 12, r + 7 + 12]


# ---------------------------------------------------------------- moods
MOODS = {}


def mood(name, bpm, bpb, bars, wet):
    def deco(fn):
        MOODS[name] = dict(bpm=bpm, bpb=bpb, bars=bars, wet=wet, fn=fn)
        return fn
    return deco


@mood("ancient", 76, 4, 16, 0.34)
def m_ancient(L):
    # D hijaz: 0 1 4 5 7 8 10 — a low D/A drone, the oud walking the hijaz tetrachord, a daf, two ney phrases
    km.part_pad(L, [[0, 7, 12]], 4, 0.11, fc=700, base=L.sa - 24, attack=2.5, release=2.5)
    pats = [[0, 7, 8, 7, 4, 5, 4, 1], [0, 12, 10, 8, 7, 8, 5, 4]]
    for bar in range(L.bars):
        for e, o in enumerate(pats[bar % 2]):
            g = (1.0 if e % 4 == 0 else 0.7) * L.rng.uniform(0.9, 1.0)
            L.add(oud(L.sa - 12 + o, 1.6, seed=bar * 8 + e), L.at(bar, e / 2) + L.rng.uniform(-0.006, 0.006), 0.15 * g, 0.2, "oud")
        L.add(daf("dum", bar), L.at(bar, 0), 0.22, -0.05, "daf")
        L.add(daf("tek", bar + 50), L.at(bar, 1.5), 0.08, 0.15, "daf")
        L.add(daf("dum", bar + 100), L.at(bar, 2.5), 0.12, -0.05, "daf")
        L.add(daf("tek", bar + 150), L.at(bar, 3), 0.07, 0.15, "daf")
    s = L.sa + 12
    ney(L, [(0, 2, s + 7), (2, 1, s + 8), (3, 1, s + 7), (4, 2, s + 5), (6, 1, s + 4), (7, 1, s + 1), (8, 4, s)], 2, 0.075, 11)
    ney(L, [(0, 1, s), (1, 1, s + 1), (2, 2, s + 4), (4, 1, s + 5), (5, 1, s + 7), (6, 2, s + 8), (8, 1, s + 7),
            (9, 1, s + 5), (10, 2, s + 4), (12, 3, s)], 10, 0.075, 12)


@mood("levant", 96, 4, 16, 0.28)
def m_levant(L):
    # A nahawand (harmonic minor): Am Dm E Am F Dm E Am, one chord a bar, twice
    prog = [(0, True), (5, True), (7, False), (0, True), (-4, False), (5, True), (7, False), (0, True)]
    km.part_pad(L, [triad(r, mi) for r, mi in prog], 1, 0.075, fc=1200, attack=1.0, release=1.5)
    maqsum = [(0, "dum"), (0.5, "tek"), (1.5, "tek"), (2, "dum"), (3, "tek")]
    for bar in range(L.bars):
        r, mi = prog[bar % 8]
        third = 3 if mi else 4
        tones = [L.sa + r, L.sa + r + third, L.sa + r + 7, L.sa + r + 12]
        for e, idx in enumerate([0, 1, 2, 3, 2, 1, 2, 1]):
            g = (1.0 if e % 2 == 0 else 0.75) * L.rng.uniform(0.9, 1.0)
            L.add(qanun(tones[idx], 1.0, seed=bar * 8 + e), L.at(bar, e / 2) + L.rng.uniform(-0.004, 0.004), 0.085 * g, 0.3, "qanun")
        L.add(pluck_bass(L.sa - 24 + r, 0.9), L.at(bar, 0), 0.22, -0.1, "bass")
        L.add(pluck_bass(L.sa - 24 + r + 7, 0.6), L.at(bar, 2), 0.14, -0.1, "bass")
        for beat, k in maqsum:
            L.add(darbuka(k, bar * 10 + int(beat * 2)), L.at(bar, beat), 0.13 if k == "dum" else 0.07, -0.2, "darbuka")
    tune = [(0, 1, 12), (1, 0.5, 11), (1.5, 0.5, 12), (2, 1, 14), (3, 1, 15), (4, 2, 17), (6, 1, 15), (7, 1, 14),
            (8, 1, 12), (9, 1, 11), (10, 1, 8), (11, 1, 7)]
    for rep, last in ((0, 7), (8, 12)):  # first answer ends on the dominant, the second home
        for beat, d, o in tune + [(12, 4, last)]:
            L.add(oud(L.sa + o, max(0.6, d * L.beat * 1.1), seed=rep * 40 + int(beat * 2)), L.at(rep) + beat * L.beat, 0.12, -0.25, "oud")


@mood("dark", 58, 4, 12, 0.42)
def m_dark(L):
    # E hijaz: the drone leans on the half-step above (F) — E5, E with C, F over E, E5
    km.part_pad(L, [[0, 7, 12], [0, 8, 12], [1, 5, 8, 13], [0, 7, 12]], 3, 0.19, fc=600, attack=3.0, release=3.0)
    km.part_pad(L, [[-12]], 6, 0.10, fc=300, attack=4.0, release=4.0, tag="sub")
    for bar in range(0, L.bars, 2):
        L.add(daf("dum", bar), L.at(bar, 0), 0.20, 0.0, "daf")
        L.add(daf("dum", bar + 7), L.at(bar, 0.75), 0.07, 0.0, "daf")
    s = L.sa + 12
    ney(L, [(0, 3, s), (3, 1, s + 1), (4, 4, s + 4), (8, 2, s + 1), (10, 6, s)], 4, 0.06, 21, breath=0.08, pan=0.1)


@mood("hope", 68, 4, 16, 0.38)
def m_hope(L):
    # G ajam: G D/F# Em C G D C D
    roots = [0, 7, -3, 5, 0, 7, 5, 7]
    minor = [False, False, True, False, False, False, False, False]
    chords = [triad(r, mi) for r, mi in zip(roots, minor)]
    chords[1] = [-1, 7 + 12, 14 + 12]  # D over F#
    km.part_pad(L, chords, 2, 0.15, fc=1500, attack=2.2, release=2.5)
    for bar in range(L.bars):
        r, mi = roots[(bar // 2) % 8], minor[(bar // 2) % 8]
        tones = [L.sa - 12 + r, L.sa + r + (3 if mi else 4), L.sa + r + 7, L.sa + r + 12]
        for e, idx in enumerate([0, 2, 1, 3]):
            L.add(oud(tones[idx], 1.8, seed=bar * 4 + e), L.at(bar, e) + L.rng.uniform(-0.006, 0.006), 0.10, 0.2, "oud")
        if bar % 2 == 0:
            L.add(pluck_bass(L.sa - 24 + (-1 if (bar // 2) % 8 == 1 else r), 1.6), L.at(bar), 0.16, -0.1, "bass")
    s = L.sa + 12
    ney(L, [(0, 2, s + 7), (2, 1, s + 9), (3, 1, s + 11), (4, 3, s + 12), (7, 1, s + 11), (8, 2, s + 9), (10, 2, s + 7),
            (12, 4, s + 4)], 4, 0.07, 31, breath=0.05)
    ney(L, [(0, 2, s + 4), (2, 2, s + 7), (4, 2, s + 9), (6, 2, s + 11), (8, 4, s + 12), (12, 3, s + 7)], 12, 0.07, 32, breath=0.05)


KEYS = {"ancient": 2, "levant": 9, "dark": 4, "hope": 7}  # D, A, E, G


def render(name, seed=11):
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
