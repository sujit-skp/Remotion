"""Music beds for 06 Mongol Empire (Quill & Kingdom): four seamless loops in a steppe colour, its own score.

    python QuillAndKingdom/tools/mongolmusic.py --out "QuillAndKingdom/Stories/06_MongolEmpire/media/audio/bgm"

Moods (bar-aligned loops that tile with no seam, about -24 LUFS, for ducking under the voice):
  steppe  E minor pentatonic, 96 bpm 6/8: horse-head fiddle (bowed, vibrato) over a low overtone drone, a soft
          gallop rhythm on a frame drum (long-short-short) — the steppe, riding, the Mongols
  court   D, 76 bpm 4/4: santoor arpeggios over a drone, slow frame-drum (daf) pulse — Khwarazm, Persia, Baghdad
  dark    C minor, 60 bpm 4/4: low strings, slow cello line, timpani pulses — ruins, sieges, plague
  war     A minor, 112 bpm 4/4: war drums, low drone, two-note horn calls — campaigns, battles
Instruments are synthesised here (fiddle = bowed harmonic stack with vibrato and bow noise; overtone drone = buzzy
low saw with a slowly sweeping whistle formant); pads, santoor, membranes, reverb, loudness and WAV writing come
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
def fiddle(m, dur, seed=0, vib=0.0045):
    """Morin khuur-like bowed note: harmonic stack, delayed vibrato, bow noise, soft attack."""
    rng = np.random.default_rng(seed)
    f = float(km.midi_hz(m))
    n = int(dur * SR)
    t = np.arange(n) / SR
    vdepth = vib * smooth(np.clip((t - 0.25) / 0.4, 0, 1))
    freq = f * (1 + vdepth * np.sin(2 * np.pi * rng.uniform(5.0, 5.8) * t))
    ph = 2 * np.pi * np.cumsum(freq) / SR
    s = sum((0.9 ** h) / h * np.sin(h * ph + rng.uniform(0, 6)) for h in range(1, 12))
    s += 0.05 * km.band_noise(n, 1500, 5000, seed)
    env = smooth(np.clip(t / 0.18, 0, 1)) * smooth(np.clip((dur - t) / 0.25, 0, 1))
    return s * env


def overtone_drone(m, dur, seed=0):
    """Low buzzy drone with a whistling overtone that sweeps slowly between harmonics 8-12 (throat-singing colour)."""
    f = float(km.midi_hz(m))
    n = int(dur * SR)
    t = np.arange(n) / SR
    ph = 2 * np.pi * f * t
    base = sum(np.sin(h * ph) / h for h in range(1, 18)) * 0.6
    h = 10 + 2 * np.sin(2 * np.pi * t / dur * 2)  # whole cycles per loop -> seamless
    whistle = np.sin(2 * np.pi * np.cumsum(f * h) / SR) * 0.12
    env = smooth(np.clip(t / 1.0, 0, 1)) * smooth(np.clip((dur - t) / 1.0, 0, 1))
    return (base + whistle) * env


def frame_drum(soft=True):
    return km.membrane(95 if soft else 70, 0.5, [1, 1.6, 2.3], [1, 0.4, 0.2], [0.18, 0.08, 0.05])


def war_drum():
    return km.membrane(52, 1.2, [1, 1.5, 2.1], [1, 0.5, 0.25], [0.45, 0.2, 0.1], bend=-0.15)


def pluck_bass(m, dur=0.6):
    f = float(km.midi_hz(m))
    n = int(dur * SR)
    t = np.arange(n) / SR
    s = np.sin(2 * np.pi * f * t) + 0.4 * np.sin(4 * np.pi * f * t) * np.exp(-t / 0.08)
    return s * smooth(t / 0.004) * np.exp(-t / 0.3) * smooth((dur - t) / 0.03)


def timpani(m, dur=2.2, seed=0):
    f = float(km.midi_hz(m))
    n = int(dur * SR)
    t = np.arange(n) / SR
    s = np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 1.5 * t) * np.exp(-t / 0.5)
    s += 0.25 * km.band_noise(n, 60, 900, seed) * np.exp(-t / 0.04)
    return s * smooth(t / 0.006) * np.exp(-t / 0.9) * smooth((dur - t) / 0.1)


# ---------------------------------------------------------------- moods
MOODS = {}


def mood(name, bpm, bpb, bars, wet):
    def deco(fn):
        MOODS[name] = dict(bpm=bpm, bpb=bpb, bars=bars, wet=wet, fn=fn)
        return fn
    return deco


@mood("steppe", 96, 6, 16, 0.38)
def m_steppe(L):
    L.add(overtone_drone(L.sa - 24, L.secs, seed=1), 0.0, 0.16, 0.0, "drone", lo=True)
    L.add(overtone_drone(L.sa - 17, L.secs, seed=2), 0.0, 0.06, 0.2, "drone5", lo=True)
    for bar in range(L.bars):
        for beat, g in ((0, 0.20), (3, 0.12), (4, 0.10)):  # long-short-short gallop on the eighths
            L.add(frame_drum(), L.at(bar, beat), g, -0.1, "drum")
    # E minor pentatonic phrase (semitones above E), (bar, beat, semi, beats); rests leave room for the voice
    tune = [(0, 0, 12, 5), (1, 0, 10, 3), (1, 3, 7, 3), (2, 0, 10, 6), (3, 0, 15, 4), (3, 4, 12, 2), (4, 0, 10, 6),
            (8, 0, 7, 3), (8, 3, 10, 3), (9, 0, 12, 6), (10, 0, 15, 3), (10, 3, 17, 3), (11, 0, 15, 6), (12, 0, 12, 4), (12, 4, 10, 2), (13, 0, 12, 9)]
    for bar, beat, semi, d in tune:
        L.add(fiddle(L.sa - 12 + semi, d * L.beat * 0.98, seed=bar * 7 + beat), L.at(bar, beat), 0.12, 0.15, "fiddle")


@mood("court", 76, 4, 16, 0.34)
def m_court(L):
    km.part_tanpura(L, 2, 0.10)
    arp = [0, 7, 12, 14, 12, 7]
    prog = [0, 0, -2, -2, 3, 3, -2, 0]
    for bar in range(L.bars):
        r = prog[bar % 8]
        for i in range(8):
            if bar % 4 == 3 and i > 3:
                continue
            L.add(km.santoor(L.sa + r + arp[i % len(arp)]), L.at(bar, i * 0.5), 0.06, 0.3 * (1 if i % 2 else -1), "santoor")
        L.add(frame_drum(), L.at(bar, 0), 0.16, 0, "daf")
        L.add(frame_drum(), L.at(bar, 2.5), 0.08, 0, "daf")
        L.add(pluck_bass(L.sa - 24 + r, 1.4), L.at(bar), 0.12, -0.1, "bass")


@mood("dark", 60, 4, 12, 0.42)
def m_dark(L):
    chords = [[0, 3, 7, 12], [-4, 0, 3, 8], [-5, -1, 2, 7], [0, 3, 7, 12]]
    km.part_pad(L, chords, 3, 0.20, fc=800, attack=3.0, release=3.0)
    line = [(0, 0, 0, 4), (2, 0, -2, 4), (3, 0, -4, 4), (5, 0, -5, 4), (6, 0, 0, 4), (8, 0, 3, 4), (9, 0, 2, 4), (11, 0, -5, 4)]
    for bar, beat, o, d in line:
        L.add(km.pad_note(L.sa - 12 + o, d * L.beat, 0.6, 1.4, "saw", 650, voices=2, seed=bar * 4 + beat), L.at(bar, beat), 0.15, -0.2, "cello", lo=True)
    for bar in range(0, L.bars, 2):
        L.add(timpani(L.sa - 24, 2.2, seed=bar), L.at(bar), 0.18, 0, "timp")


@mood("war", 112, 4, 8, 0.32)
def m_war(L):
    L.add(overtone_drone(L.sa - 24, L.secs, seed=5), 0.0, 0.14, 0.0, "drone", lo=True)
    for bar in range(L.bars):
        for beat, g in ((0, 0.30), (1.5, 0.16), (2, 0.24), (3, 0.16), (3.5, 0.12)):
            L.add(war_drum(), L.at(bar, beat), g, -0.05, "drums")
    for bar in (1, 3, 5, 7):
        L.add(km.brass(L.sa - 12, 1.2 * L.beat, seed=bar), L.at(bar, 0), 0.10, 0.2, "horn")
        L.add(km.brass(L.sa - 12 + 7, 1.6 * L.beat, seed=bar + 9), L.at(bar, 1.5), 0.09, 0.2, "horn")


KEYS = {"steppe": 4, "court": 2, "dark": 0, "war": 9}  # E, D, C, A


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
