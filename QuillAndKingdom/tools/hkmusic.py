"""Music beds for 09 Hong Kong (Quill & Kingdom): nine seamless loops with a score of their own — a harbour city
between south China and the British empire. New colours next to China's plucked/bowed instruments (imported from
chinamusic.py): hammered dulcimer (yangqin), harbour bell, a low ship's horn, brass, pizzicato strings, a ticking clock.

    python -P -X utf8 QuillAndKingdom/tools/hkmusic.py --out "QuillAndKingdom/Stories/09_HongKong/media/audio/bgm"

Moods (bar-aligned loops, about -24 LUFS like the other Quill beds, ducked under the voice in film.tsx):
  harbour   Eb gong, 64 bpm: yangqin arpeggios, harbour bell, soft pad, far ship horn — the missing shore, the ending
  coast     A yu, 56 bpm: dizi over wind and lapping water, soft hand drum — fishing coast, clans, boat people
  pirate    D shang, 104 bpm, 3/4: dagu + woodblock gallop, pipa riff, erhu cry — the Red Flag Fleet
  opium     B yu, 50 bpm: dark pad, ticking block, low guzheng, erhu — silver, smoke, the flag
  colony    F major, 78 bpm: pizzicato strings, soft brass chords, pipa answers — Victoria, the free port
  lease     G yu, 60 bpm: a clock tick, low pulse, sparse guzheng, high bell — 99 years, the walled city
  unrest    E yu, 72 bpm: pulsing low strings, taut drum, erhu — plague, strikes, 1967
  war       C yu, 44 bpm: drone, gong, slow drums, low brass — Black Christmas
  boom      A gong, 100 bpm: yangqin + synth arpeggio, bass pulse, shaker — refugees to factories, the golden years
  midnight  D gong, 54 bpm: pad, slow bell tolls, warm brass line — the bargain, the handover
Reverb, loudness and WAV writing come from tools/kathamusic.py. Needs numpy.
"""
import argparse
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, "..", "..", "tools"))
import kathamusic as km  # noqa: E402
from chinamusic import GONG, SHANG, YU, dagu, deg, dizi, erhu, gong, guzheng, pipa, woodblock, synth  # noqa: E402

SR = km.SR
smooth = km.smooth
MAJOR = [0, 2, 4, 5, 7, 9, 11]


def yangqin(m):
    """Hammered dulcimer: the santoor model (three strings a few cents apart)."""
    return km.santoor(m)


def harbour_bell(m):
    return km.bell(m)


def ship_horn(m, dur=4.0):
    """A distant ship's horn: two low detuned tones, slow swell, soft lowpass by mixing few partials."""
    f = float(km.midi_hz(m))
    n = int(dur * SR)
    t = np.arange(n) / SR
    s = np.zeros(n)
    for c in (-8, 8):
        ff = f * 2 ** (c / 1200)
        for k, a in ((1, 1.0), (2, 0.45), (3, 0.22), (4, 0.1)):
            s += a * np.sin(2 * np.pi * ff * k * t + k)
    return s * smooth(t / 0.8) * smooth((dur - t) / 1.2)


def water(n, seed):
    """Lapping water: slow-modulated band noise."""
    t = np.arange(n) / SR
    lap = 0.55 + 0.45 * np.sin(2 * np.pi * 0.23 * t + seed) * np.sin(2 * np.pi * 0.11 * t)
    return km.band_noise(n, 180, 900, seed) * lap


def tick(seed=0):
    """A clock tick: very short bright woodblock."""
    return woodblock(seed, 91)


def pizz(m, seed=0):
    return km.strike_note(m, 0.5, fc=1400, attack=0.004, decay=0.12, seed=seed)


def shaker(seed=0):
    n = int(0.12 * SR)
    t = np.arange(n) / SR
    return km.band_noise(n, 4000, 9000, seed) * smooth(t / 0.01) * np.exp(-t / 0.035)


# ---------------------------------------------------------------- moods
MOODS = {}


def mood(name, bpm, bpb, bars, wet):
    def deco(fn):
        MOODS[name] = dict(bpm=bpm, bpb=bpb, bars=bars, wet=wet, fn=fn)
        return fn
    return deco


@mood("harbour", 64, 4, 12, 0.42)
def m_harbour(L):
    chords = [[0, 4, 7], [-3, 0, 4], [-7, -3, 0], [-5, -1, 2]]
    km.part_pad(L, chords, 3, 0.08, fc=900, attack=2.5, release=2.5)
    for bar in range(L.bars):
        ch = chords[(bar // 3) % 4]
        for i, idx in enumerate([0, 1, 2, 1]):
            L.add(yangqin(L.sa + ch[idx]), L.at(bar, i), 0.045, 0.2 if i % 2 else -0.2, "yq")
    L.add(harbour_bell(L.sa + 12), L.at(0), 0.03, 0.3, "bell")
    L.add(harbour_bell(L.sa + 7), L.at(6), 0.025, -0.3, "bell")
    L.add(ship_horn(L.sa - 24, 4.5), L.at(3, 1), 0.04, -0.2, "horn")
    n = int(L.secs * SR)
    L.add(water(n, 5), 0.0, 0.02, 0.0, "water")


@mood("coast", 56, 4, 12, 0.46)
def m_coast(L):
    km.part_pad(L, [[0, 7], [-2, 5], [0, 7], [3, 10]], 3, 0.08, fc=520, attack=3.0, release=3.0)
    n = int(L.secs * SR)
    L.add(water(n, 9), 0.0, 0.03, 0.0, "water")
    for bar in range(L.bars):
        L.add(dagu(0.4, bar + 7), L.at(bar, 0), 0.035, -0.1, "drum")
        L.add(dagu(0.35, bar + 70), L.at(bar, 2.5), 0.025, 0.1, "drum")
    s = L.sa + 12
    L.add(dizi([(0, 2, s + 7), (2, 2, s + 10), (4, 4, s + 12), (8, 2, s + 10), (10, 6, s + 7)], L.beat, 131), L.at(2), 0.035, -0.25, "dizi")
    L.add(dizi([(0, 3, s + 5), (3, 1, s + 7), (4, 8, s + 3)], L.beat, 132), L.at(8), 0.035, 0.25, "dizi")
    for i, (bar, b, d) in enumerate([(1, 0, 5), (4, 2, 7), (7, 0, 6), (10, 2, 4)]):
        L.add(guzheng(L.sa + deg(YU, d) - 12, 2.8, seed=140 + i), L.at(bar, b), 0.05, 0.2, "zheng")


@mood("pirate", 104, 3, 16, 0.28)
def m_pirate(L):
    km.part_pad(L, [[0, 7], [-2, 5], [0, 7], [-5, 2]], 4, 0.07, fc=520, attack=1.2, release=1.6)
    for bar in range(L.bars):
        L.add(dagu(1.0, bar * 3), L.at(bar, 0), 0.11, 0.0, "drum")
        L.add(dagu(0.55, bar * 3 + 1), L.at(bar, 1), 0.06, -0.15, "drum")
        L.add(dagu(0.55, bar * 3 + 2), L.at(bar, 2), 0.06, 0.15, "drum")
        L.add(woodblock(bar, 82), L.at(bar, 1.5), 0.02, 0.3, "block")
        riff = [0, 2, 3] if bar % 2 == 0 else [3, 2, 1]
        for i, d in enumerate(riff):
            L.add(pipa(L.sa - 12 + deg(SHANG, d), 0.5, seed=bar * 3 + i, trem=False), L.at(bar, i), 0.04, 0.2, "pipa")
    s = L.sa + 12
    L.add(erhu([(0, 3, s + 7), (3, 3, s + 5), (6, 6, s + 2)], L.beat, 151), L.at(4), 0.035, -0.25, "erhu")
    L.add(erhu([(0, 3, s + 5), (3, 3, s + 7), (6, 6, s)], L.beat, 152), L.at(12), 0.035, -0.25, "erhu")


@mood("opium", 50, 4, 10, 0.46)
def m_opium(L):
    km.part_pad(L, [[0, 7, 12], [1, 8], [0, 7, 12], [-2, 5]], 2, 0.1, fc=420, attack=3.0, release=3.0)
    for bar in range(L.bars):
        for b in (1, 3):
            L.add(woodblock(bar * 2 + b, 76), L.at(bar, b), 0.018, 0.25, "block")
    for i, (bar, b, d) in enumerate([(0, 0, 3), (2, 2, 2), (5, 0, 0), (7, 2, 1)]):
        L.add(guzheng(L.sa + deg(YU, d) - 24, 3.2, seed=160 + i, bend=0.025), L.at(bar, b), 0.06, -0.15, "zheng")
    s = L.sa
    L.add(erhu([(0, 4, s + 3), (4, 2, s + 1), (6, 6, s)], L.beat, 171), L.at(3), 0.032, 0.25, "erhu")
    L.add(gong(L.sa - 24, 6.0, 7), L.at(0), 0.035, 0.0, "gong")


@mood("colony", 78, 4, 16, 0.3)
def m_colony(L):
    prog = [[0, 4, 7], [5, 9, 12], [7, 11, 14], [0, 4, 7]]
    km.part_pad(L, prog, 4, 0.05, fc=1100, attack=1.2, release=1.6)
    for bar in range(L.bars):
        ch = prog[(bar // 4) % 4]
        for i, b in enumerate((0, 1, 2, 3)):
            L.add(pizz(L.sa - 12 + ch[i % 3], bar * 4 + i), L.at(bar, b), 0.05, -0.2 if i % 2 else 0.2, "pizz")
        if bar % 2 == 1:
            for j, off in enumerate(ch):
                L.add(km.brass(L.sa + off - 12, 1.4 * L.beat, bar * 3 + j), L.at(bar, 2), 0.018, 0.0, "brass")
        if bar % 4 == 3:
            L.add(pipa(L.sa + 12 + ch[1], 1.0, seed=bar), L.at(bar, 3), 0.035, 0.3, "pipa")


@mood("lease", 60, 4, 12, 0.4)
def m_lease(L):
    km.part_pad(L, [[0, 7], [-2, 5], [-4, 3], [-2, 5]], 3, 0.08, fc=460, attack=2.5, release=2.5)
    for bar in range(L.bars):
        for b in range(4):
            L.add(tick(bar * 4 + b), L.at(bar, b), 0.02 if b % 2 else 0.028, 0.3 if b % 2 else -0.3, "tick")
        L.add(km.bass_pulse(L.sa - 24, 0.9), L.at(bar, 0), 0.06, 0.0, "bass")
    for i, (bar, b, d) in enumerate([(1, 0, 5), (4, 2, 4), (7, 0, 3), (10, 2, 2)]):
        L.add(guzheng(L.sa + deg(YU, d) - 12, 3.0, seed=180 + i), L.at(bar, b), 0.05, 0.15, "zheng")
    L.add(harbour_bell(L.sa + 19), L.at(6), 0.015, 0.3, "bell")


@mood("unrest", 72, 4, 8, 0.3)
def m_unrest(L):
    km.part_pad(L, [[0, 7], [1, 8], [0, 7], [-2, 5]], 2, 0.08, fc=500, attack=1.5, release=2.0)
    for bar in range(L.bars):
        for k in range(8):
            L.add(km.strike_note(L.sa - 24 + (0 if k % 4 else 7), 0.3, fc=700, attack=0.01, decay=0.1, seed=bar * 8 + k),
                  L.at(bar, k * 0.5), 0.05, 0.0, "pulse")
        L.add(dagu(0.6, bar + 200), L.at(bar, 0), 0.06, 0.0, "drum")
        L.add(dagu(0.5, bar + 210), L.at(bar, 2.5), 0.04, 0.1, "drum")
    s = L.sa + 12
    L.add(erhu([(0, 2, s + 3), (2, 2, s + 1), (4, 4, s)], L.beat, 191), L.at(2), 0.035, -0.25, "erhu")
    L.add(erhu([(0, 2, s - 2), (2, 6, s)], L.beat, 192), L.at(6), 0.035, -0.25, "erhu")


@mood("war", 44, 4, 10, 0.46)
def m_war(L):
    km.part_pad(L, [[0, 7, 12], [1, 8, 13], [0, 7, 12], [-4, 3, 8]], 2, 0.11, fc=420, attack=3.0, release=3.0)
    km.part_pad(L, [[-12]], 5, 0.08, fc=220, attack=4.0, release=4.0, tag="sub")
    L.add(gong(L.sa - 24, 7.0, 9), L.at(0), 0.05, 0.0, "gong")
    for bar in (1, 3, 6, 8):
        L.add(dagu(1.0, bar + 300), L.at(bar, 0), 0.08, 0.0, "drum")
    L.add(km.brass(L.sa - 12, 6 * L.beat, 301), L.at(4), 0.03, -0.1, "brass")
    L.add(km.brass(L.sa - 13, 6 * L.beat, 302), L.at(9), 0.03, 0.1, "brass")


@mood("boom", 100, 4, 16, 0.3)
def m_boom(L):
    chords = [[0, 4, 7], [-3, 0, 4], [5, 9, 12], [7, 11, 14]]
    km.part_pad(L, chords, 4, 0.06, fc=1300, attack=1.2, release=1.6)
    for bar in range(L.bars):
        ch = chords[(bar // 4) % 4]
        for i in range(8):
            o = ch[i % 3] + (12 if i >= 4 else 0)
            L.add(synth(L.sa + o, 0.38, seed=bar * 8 + i), L.at(bar, i * 0.5), 0.032, 0.25 if i % 2 else -0.25, "arp")
            L.add(shaker(bar * 8 + i), L.at(bar, i * 0.5 + 0.25), 0.012, 0.35, "shaker")
        L.add(dagu(0.5, bar + 400), L.at(bar, 0), 0.06, 0.0, "kick")
        L.add(dagu(0.5, bar + 410), L.at(bar, 2), 0.05, 0.0, "kick")
        L.add(km.bass_pulse(L.sa - 24 + ch[0], 0.9), L.at(bar, 0), 0.08, 0.0, "bass")
        if bar % 2 == 1:
            L.add(yangqin(L.sa + 12 + ch[2]), L.at(bar, 3), 0.04, 0.3, "yq")


@mood("midnight", 54, 4, 12, 0.48)
def m_midnight(L):
    chords = [[0, 4, 7, 11], [-3, 0, 4, 7], [-7, -3, 0, 4], [-5, -1, 2, 5]]
    km.part_pad(L, chords, 3, 0.08, fc=800, attack=3.0, release=3.0)
    for bar in (0, 3, 6, 9):
        L.add(harbour_bell(L.sa), L.at(bar, 0), 0.022, -0.2 if bar % 2 else 0.2, "bell")
    s = L.sa
    for k, (bar, notes) in enumerate([(1, [(0, 2, s + 7), (2, 2, s + 4), (4, 4, s + 5)]), (7, [(0, 2, s + 4), (2, 2, s + 2), (4, 4, s)])]):
        for j, (b, d, m) in enumerate(notes):
            L.add(km.brass(m - 12, d * L.beat, 500 + k * 5 + j), L.at(bar, b), 0.02, 0.0, "brass")
    for i, (bar, b, d) in enumerate([(2, 2, 4), (5, 0, 2), (8, 2, 3), (11, 0, 1)]):
        L.add(yangqin(L.sa + deg(GONG, d)), L.at(bar, b), 0.035, 0.25, "yq")


KEYS = {"harbour": 3, "coast": 9, "pirate": 2, "opium": 11, "colony": 5, "lease": 7, "unrest": 4, "war": 0,
        "boom": 9, "midnight": 2}


def render(name, seed=47):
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
        print(f"{name:9s} {secs:5.1f} s loop  -> {path}  (lufs {km.lufs(loop):.1f})")


if __name__ == "__main__":
    main()
