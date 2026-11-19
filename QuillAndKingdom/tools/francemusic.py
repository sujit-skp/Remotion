"""Music beds for 02 France (Quill & Kingdom): four seamless loops in a French colour, its own score (not Russia's).

    py -3.11 QuillAndKingdom/tools/francemusic.py --out "QuillAndKingdom/Stories/02_France/media/audio/bgm"

Moods (each a bar-aligned loop that tiles with no seam, about -24 LUFS like the Russia beds, for ducking under the voice):
  baroque  D major, 84 bpm 4/4: harpsichord broken chords over a soft string pad (D A Bm F#m G D G A) — kings, Versailles
  musette  A minor, 150 bpm 3/4: accordion waltz (three detuned reeds), plucked oom-pah bass, a sparse tune — Paris, wry
  dark     C minor, 64 bpm 4/4: low strings, slow cello line, soft timpani pulses — wars, Terror, occupation
  hope     F major, 70 bpm 4/4: warm string chorale with a horn line (F C/E Dm Bb F C) — republic, liberation, endings
Instruments are synthesised (harpsichord = plucked string with fast-decaying bright partials; accordion = three reeds
at -14/0/+14 cents with bellows tremolo); pads, reverb, loudness and WAV writing come from tools/kathamusic.py.
Needs numpy and ffmpeg.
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
def harpsichord(m, dur=1.6, seed=0):
    """Plucked string: bright partials that die fast, a short pluck noise, slight inharmonicity."""
    f = float(km.midi_hz(m))
    n = int(dur * SR)
    t = np.arange(n) / SR
    rng = np.random.default_rng(seed)
    s = np.zeros(n)
    for k in range(1, 28):
        fk = f * k * (1 + 0.00012 * k * k)
        if fk > 9000:
            break
        amp = k ** -0.85 * (0.6 + 0.4 * abs(np.sin(k * 1.7)))  # plucking point near the end of the string
        s += amp * np.sin(2 * np.pi * fk * t + rng.uniform(0, 6)) * np.exp(-t * (1.1 + 0.55 * k))
    s += 0.15 * km.band_noise(n, 2000, 7000, seed) * np.exp(-t / 0.006)
    s *= smooth(t / 0.002) * smooth((dur - t) / 0.05)
    return s / (np.max(np.abs(s)) + 1e-9)


def accordion(m, dur, seed=0):
    """Musette accordion: three reeds (-14, 0, +14 cents), reedy odd-leaning tone, bellows tremolo."""
    f = float(km.midi_hz(m))
    n = int(dur * SR)
    t = np.arange(n) / SR
    rng = np.random.default_rng(seed)
    tab = km.table("horn", round(f, 1), 2600)
    s = np.zeros(n)
    for c in (-14, 0, 14):
        s += km.osc(tab, km.phase_of(np.full(n, f * 2 ** (c / 1200)), rng.uniform(0, 1)))
    trem = 1 + 0.06 * np.sin(2 * np.pi * 5.2 * t + rng.uniform(0, 6))
    env = smooth(t / 0.035) * smooth((dur - t) / 0.09)
    return s * trem * env / 3


def pluck_bass(m, dur=0.45):
    f = float(km.midi_hz(m))
    n = int(dur * SR)
    t = np.arange(n) / SR
    s = np.sin(2 * np.pi * f * t) + 0.45 * np.sin(4 * np.pi * f * t) * np.exp(-t / 0.08) + 0.15 * np.sin(6 * np.pi * f * t) * np.exp(-t / 0.05)
    return s * smooth(t / 0.004) * np.exp(-t / 0.22) * smooth((dur - t) / 0.03)


def timpani(m, dur=2.2, seed=0):
    f = float(km.midi_hz(m))
    n = int(dur * SR)
    t = np.arange(n) / SR
    s = (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 1.5 * t) * np.exp(-t / 0.5) + 0.3 * np.sin(2 * np.pi * f * 1.98 * t) * np.exp(-t / 0.35))
    s += 0.25 * km.band_noise(n, 60, 900, seed) * np.exp(-t / 0.04)
    return s * smooth(t / 0.006) * np.exp(-t / 0.9) * smooth((dur - t) / 0.1)


# ---------------------------------------------------------------- moods
MOODS = {}


def mood(name, bpm, bpb, bars, wet):
    def deco(fn):
        MOODS[name] = dict(bpm=bpm, bpb=bpb, bars=bars, wet=wet, fn=fn)
        return fn
    return deco


@mood("baroque", 84, 4, 16, 0.30)
def m_baroque(L):
    # D A Bm F#m G D G A — two bars each? no: one chord per bar, the 8-bar progression twice
    roots = [0, 7, 9, 4, 5, 0, 5, 7]
    quals = ["M", "M", "m", "m", "M", "M", "M", "M"]
    km.part_pad(L, [[r, r + (4 if q == "M" else 3) + 12, r + 7 + 12] for r, q in zip(roots, quals)], 1, 0.10, fc=1300, attack=1.2, release=1.6)
    for bar in range(L.bars):
        r = roots[bar % 8]
        third = 4 if quals[bar % 8] == "M" else 3
        tones = [L.sa - 12 + r, L.sa + r, L.sa + r + third, L.sa + r + 7, L.sa + r + 12]
        pattern = [0, 2, 3, 4, 3, 2, 1, 2] if bar % 2 == 0 else [1, 3, 4, 3, 2, 3, 1, 2]
        for e, idx in enumerate(pattern):
            g = (1.0 if e % 4 == 0 else 0.72) * L.rng.uniform(0.92, 1.0)
            L.add(harpsichord(tones[idx], 1.4, seed=bar * 8 + e), L.at(bar, e / 2) + L.rng.uniform(-0.004, 0.004), 0.16 * g, 0.15 if idx > 1 else -0.2, "harpsichord")
        L.add(pluck_bass(L.sa - 24 + r, 1.2), L.at(bar), 0.20, -0.1, "bass")


@mood("musette", 150, 3, 32, 0.24)
def m_musette(L):
    # Am | Am | Dm | E7 | Am | Am | E7 | Am — tune in bars 0-7 and 16-23 only (narration room elsewhere)
    prog = [(0, [0, 3, 7]), (0, [0, 3, 7]), (5, [0, 3, 7]), (7, [0, 4, 7, 10]), (0, [0, 3, 7]), (0, [0, 3, 7]), (7, [0, 4, 7, 10]), (0, [0, 3, 7])]
    for bar in range(L.bars):
        r, ch = prog[bar % 8]
        L.add(pluck_bass(L.sa - 24 + r + (7 if bar % 2 else 0), 0.5), L.at(bar, 0), 0.24, -0.1, "bass")
        for b in (1, 2):
            for o in ch[1:]:
                L.add(accordion(L.sa - 12 + r + o, 0.28, seed=bar * 3 + b + o), L.at(bar, b), 0.050, 0.25, "chords")
    tune = [  # (bar, beat, semitones above A, beats)
        (0, 0, 12, 2), (0, 2, 11, 1), (1, 0, 12, 1), (1, 1, 14, 1), (1, 2, 15, 1), (2, 0, 17, 2), (2, 2, 15, 1),
        (3, 0, 14, 2), (3, 2, 11, 1), (4, 0, 12, 2), (4, 2, 7, 1), (5, 0, 8, 1), (5, 1, 7, 1), (5, 2, 5, 1),
        (6, 0, 4, 2), (6, 2, 8, 1), (7, 0, 9, 3),
    ]
    for rep in (0, 16):
        for bar, beat, semi, d in tune:
            L.add(accordion(L.sa + semi - 12, d * L.beat * 0.95, seed=rep + bar * 5 + beat), L.at(bar + rep, beat), 0.11, -0.15, "tune")


@mood("dark", 64, 4, 12, 0.40)
def m_dark(L):
    chords = [[0, 7, 15], [-4, 3, 12], [-7, 0, 8, 12], [-5, 2, 11]]  # Cm Ab Fm G
    km.part_pad(L, chords, 3, 0.20, fc=800, attack=3.0, release=3.0)
    line = [(0, 0, 0, 4), (1, 0, -1, 2), (1, 2, -2, 2), (2, 0, -4, 4), (3, 0, -5, 4), (5, 0, 3, 2), (5, 2, 2, 2), (6, 0, 0, 4),
            (7, 0, -2, 4), (8, 0, -4, 4), (9, 0, -5, 4), (10, 0, -7, 4), (11, 0, -5, 4)]
    for bar, beat, o, d in line:
        L.add(km.pad_note(L.sa - 12 + o, d * L.beat, 0.6, 1.4, "saw", 650, voices=2, seed=bar * 4 + beat), L.at(bar, beat), 0.17, -0.2, "cello", lo=True)
    for bar in range(L.bars):
        r = [0, -4, -7, -5][(bar // 3) % 4]
        L.add(timpani(L.sa - 24 + r, 2.2, seed=bar), L.at(bar, 0), 0.20 if bar % 3 == 0 else 0.11, 0.0, "timpani")


@mood("hope", 70, 4, 16, 0.36)
def m_hope(L):
    chords = [[0, 7, 16, 19], [-1, 7, 12, 16], [-3, 5, 9, 14], [-7, 5, 10, 14], [0, 7, 12, 16], [-5, 7, 11, 14], [-3, 7, 12, 15], [0, 7, 12, 16]]
    # F C/E Dm Bb F C(sus colour) Dm(add) F
    km.part_pad(L, chords, 2, 0.17, fc=1500, attack=2.2, release=2.5)
    horn = [(1, 0, 12, 3), (3, 0, 14, 2), (3, 2, 12, 2), (5, 0, 10, 4), (7, 0, 9, 3), (9, 0, 12, 3), (11, 0, 16, 2), (11, 2, 14, 2), (13, 0, 14, 4), (15, 0, 12, 4)]
    for bar, beat, o, d in horn:
        L.add(km.pad_note(L.sa - 12 + o, d * L.beat, 0.5, 1.2, "horn", 1100, voices=2, detune=4, seed=bar), L.at(bar, beat), 0.13, 0.2, "horn", lo=True)
    for bar in range(0, L.bars, 2):
        L.add(pluck_bass(L.sa - 24 + chords[(bar // 2) % 8][0], 1.6), L.at(bar), 0.16, -0.1, "bass")


KEYS = {"baroque": 2, "musette": 9, "dark": 0, "hope": 5}  # D, A, C, F


def render(name, seed=7):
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
