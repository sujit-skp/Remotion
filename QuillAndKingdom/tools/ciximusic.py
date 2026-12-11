"""Music beds for 12 Cixi (Quill & Kingdom): eleven seamless loops, one per chapter — a score of its own (instruments
shared with chinamusic.py / japanmusic.py / hkmusic.py; new melodies, keys, tempi and textures).

    python -P -X utf8 QuillAndKingdom/tools/ciximusic.py --out "QuillAndKingdom/Stories/12_Cixi/media/audio/bgm"

Moods (about -24 LUFS like the other Quill beds, ducked under the voice in film.tsx):
  lab       C# minor, 52 bpm: low drone, clinical clock ticks, soft heartbeat, a sparse guzheng — the 2008 lab (cold open)
  orchid    F gong, 60 bpm: gentle guzheng arpeggios, dizi line, soft pad — Noble Lady Lan enters the palace
  gardens   D minor, 66 bpm: erhu over a dark pad, dagu rolls, crackle-like shaker — war and the burning gardens
  seals     A minor, 84 bpm: tense pizzicato ostinato, woodblock hooves, taiko on the bar — the Xinyou coup
  curtain   E-flat gong, 56 bpm: stately 3/4 yangqin over a warm pad, bells — behind the yellow silk screen
  marble    G minor, 76 bpm: lake-water pad, shipyard hammer strikes, low brass swells — the Marble Boat and the navy
  hundred   B minor, 96 bpm: brisk ticks + pizz 8ths, rising brass — the Hundred Days and the island cage
  flight    F minor, 100 bpm: drum chant (dagu + taiko), low pulse, erhu cries — the Boxers and the flight west
  glass     B-flat major, 64 bpm: bright guzheng, koto sparkle, bells — the glass-plate empress
  arsenic   C minor, 48 bpm: heartbeat pulse, hollow pad, sparse yangqin — twenty-four hours and the lab
  tomb      E minor, 44 bpm: deep sub, slow bell, wind pad, a closing guzheng — dynamite in the eastern hills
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
from chinamusic import GONG, dagu, deg, dizi, erhu, guzheng, woodblock  # noqa: E402
from hkmusic import pizz, shaker, tick, yangqin  # noqa: E402
from japanmusic import koto, taiko  # noqa: E402

SR = km.SR
MOODS = {}


def mood(name, bpm, bpb, bars, wet):
    def deco(fn):
        MOODS[name] = dict(bpm=bpm, bpb=bpb, bars=bars, wet=wet, fn=fn)
        return fn
    return deco


def heart(L, bar, beat, seed, g=0.05):
    L.add(km.strike_note(L.sa - 31, 0.22, fc=180, attack=0.004, decay=0.08, seed=seed), L.at(bar, beat), g, 0.0, "heart")
    L.add(km.strike_note(L.sa - 31, 0.18, fc=160, attack=0.004, decay=0.06, seed=seed + 1), L.at(bar, beat + 0.33), g * 0.7, 0.0, "heart")


@mood("lab", 52, 4, 8, 0.44)
def m_lab(L):
    km.part_pad(L, [[0, 7], [0, 8], [-4, 3], [-2, 5]], 2, 0.08, fc=380, attack=3.0, release=3.0)
    km.part_pad(L, [[-12]], 4, 0.07, fc=180, attack=4.0, release=4.0, tag="sub")
    for bar in range(L.bars):
        for b in range(4):
            L.add(tick(bar * 4 + b + 100), L.at(bar, b), 0.012, 0.35, "clock")
        heart(L, bar, 0, 120 + bar * 2)
        if bar % 2 == 1:
            L.add(guzheng(L.sa + [7, 3, 8, 12][bar // 2 % 4], 2.6, seed=140 + bar), L.at(bar, 2), 0.028, -0.2, "zheng")


@mood("orchid", 60, 4, 12, 0.42)
def m_orchid(L):
    chords = [[0, 4, 7], [-3, 0, 4], [2, 5, 9], [0, 4, 7]]
    km.part_pad(L, chords, 3, 0.05, fc=900, attack=2.5, release=2.5)
    for bar in range(L.bars):
        ch = chords[(bar // 3) % 4]
        for i, m in enumerate([ch[0], ch[2], ch[1] + 12, ch[2]]):
            L.add(guzheng(L.sa + m - 12, 2.0, seed=200 + bar * 4 + i), L.at(bar, i), 0.026, 0.15 if i % 2 else -0.15, "zheng")
    s = L.sa + 12
    L.add(dizi([(0, 2, s + deg(GONG, 4)), (2, 1, s + deg(GONG, 3)), (3, 3, s + deg(GONG, 2)), (6, 2, s + deg(GONG, 1)), (8, 4, s)], L.beat, 221), L.at(2), 0.026, 0.1, "dizi")
    L.add(dizi([(0, 3, s + deg(GONG, 2)), (3, 1, s + deg(GONG, 4)), (4, 6, s + deg(GONG, 5) )], L.beat, 222), L.at(8), 0.024, -0.1, "dizi")


@mood("gardens", 66, 4, 8, 0.4)
def m_gardens(L):
    km.part_pad(L, [[0, 3, 7], [-2, 2, 5], [-4, 0, 3], [-5, -1, 2]], 2, 0.07, fc=520, attack=2.0, release=2.4)
    for bar in range(L.bars):
        L.add(dagu(0.8, bar + 300), L.at(bar, 0), 0.05, 0.0, "dagu")
        if bar % 2 == 1:
            L.add(dagu(0.6, bar + 310), L.at(bar, 2.5), 0.035, 0.1, "dagu")
        for b in range(8):
            L.add(shaker(bar * 8 + b + 320), L.at(bar, b * 0.5 + 0.25), 0.005, -0.4, "crackle")
    s = L.sa
    L.add(erhu([(0, 2, s + 7), (2, 2, s + 8), (4, 4, s + 7), (8, 2, s + 3), (10, 6, s + 2)], L.beat, 331), L.at(1), 0.03, 0.2, "erhu")
    L.add(erhu([(0, 3, s + 5), (3, 1, s + 3), (4, 8, s)], L.beat, 332), L.at(5), 0.028, -0.2, "erhu")


@mood("seals", 84, 4, 8, 0.3)
def m_seals(L):
    prog = [[0, 3, 7], [0, 3, 8], [-2, 2, 5], [-4, 0, 3]]
    km.part_pad(L, prog, 2, 0.05, fc=600, attack=1.2, release=1.6)
    for bar in range(L.bars):
        ch = prog[(bar // 2) % 4]
        for b in range(8):
            L.add(pizz(L.sa - 12 + [ch[0], ch[1], ch[2], ch[1]][b % 4] + (12 if b == 6 else 0), bar * 8 + b + 400), L.at(bar, b * 0.5), 0.032, 0.1 if b % 2 else -0.1, "pizz")
        for b in (0, 0.75, 2, 2.75):
            L.add(woodblock(bar * 4 + int(b * 4) + 410, 64 if b in (0, 2) else 60), L.at(bar, b), 0.014, -0.3, "hooves")
        L.add(taiko(0.75, bar + 430), L.at(bar, 0), 0.045, 0.0, "taiko")


@mood("curtain", 56, 3, 16, 0.42)
def m_curtain(L):
    prog = [[0, 4, 7], [5, 9, 12], [-3, 0, 4], [7, 11, 14]]
    km.part_pad(L, prog, 4, 0.05, fc=820, attack=2.2, release=2.6)
    for bar in range(L.bars):
        ch = prog[(bar // 4) % 4]
        L.add(pizz(L.sa - 12 + ch[0], bar + 500), L.at(bar, 0), 0.04, 0.0, "bass")
        line = [ch[2] + 12, ch[1] + 12, ch[0] + 12] if bar % 2 == 0 else [ch[1] + 12, ch[2] + 12, ch[2] + 14]
        for i, m in enumerate(line):
            L.add(yangqin(L.sa + m), L.at(bar, i), 0.026, -0.15 if i == 1 else 0.15, "yq")
    L.add(km.bell(L.sa + 24), L.at(3, 0), 0.008, 0.3, "bell")
    L.add(km.bell(L.sa + 19), L.at(11, 0), 0.008, -0.3, "bell")


@mood("marble", 76, 4, 8, 0.36)
def m_marble(L):
    km.part_pad(L, [[0, 7, 10], [-4, 3, 7], [-2, 5, 9], [-5, 2, 7]], 2, 0.06, fc=600, attack=1.8, release=2.2)
    for bar in range(L.bars):
        for b in (0, 1.5, 2):
            L.add(km.strike_note(L.sa + 7, 0.3, fc=2600, attack=0.002, decay=0.1, seed=bar * 3 + int(b * 2) + 600), L.at(bar, b), 0.016, 0.3, "hammer")
        L.add(pizz(L.sa - 12 + [0, -4, -2, -5][(bar // 2) % 4], bar + 610), L.at(bar, 0), 0.04, 0.0, "bass")
        L.add(pizz(L.sa - 12 + [7, 3, 5, 2][(bar // 2) % 4], bar + 615), L.at(bar, 2), 0.03, 0.0, "bass")
        if bar % 4 == 3:
            for j, off in enumerate([0, 7]):
                L.add(km.brass(L.sa + off - 12, 3.0 * L.beat, 620 + bar + j), L.at(bar, 0), 0.016, 0.0, "brass")


@mood("hundred", 96, 4, 8, 0.28)
def m_hundred(L):
    prog = [[0, 3, 7], [-2, 2, 5], [-4, 0, 3], [-5, -1, 2]]
    km.part_pad(L, prog, 2, 0.05, fc=640, attack=1.0, release=1.4)
    for bar in range(L.bars):
        ch = prog[(bar // 2) % 4]
        for b in range(8):
            L.add(tick(bar * 8 + b + 700), L.at(bar, b * 0.5), 0.012 if b % 2 else 0.018, 0.4, "tick")
            L.add(pizz(L.sa - 12 + ch[b % 3] + (12 if b >= 6 else 0), bar * 8 + b + 710), L.at(bar, b * 0.5), 0.026, -0.1, "pizz")
        if bar % 2 == 1:
            for j, off in enumerate(ch[:2]):
                L.add(km.brass(L.sa + off - 12 + bar // 2, 1.5 * L.beat, 730 + bar + j), L.at(bar, 2), 0.014, 0.0, "brass")


@mood("flight", 100, 4, 8, 0.28)
def m_flight(L):
    prog = [[0, 7], [-4, 3], [-5, 2], [-2, 5]]
    km.part_pad(L, prog, 2, 0.06, fc=560, attack=0.9, release=1.4)
    for bar in range(L.bars):
        L.add(dagu(1.0, bar + 800), L.at(bar, 0), 0.07, 0.0, "dagu")
        L.add(dagu(0.7, bar + 805), L.at(bar, 1), 0.04, 0.1, "dagu")
        L.add(taiko(0.8, bar + 810), L.at(bar, 2), 0.06, -0.1, "taiko")
        L.add(dagu(0.7, bar + 815), L.at(bar, 3), 0.04, 0.1, "dagu")
        L.add(dagu(0.5, bar + 818), L.at(bar, 3.5), 0.03, 0.1, "dagu")
        for k in range(4):
            L.add(km.strike_note(L.sa - 24 + prog[(bar // 2) % 4][0], 0.3, fc=480, attack=0.01, decay=0.1, seed=bar * 4 + k + 820), L.at(bar, k), 0.035, 0.0, "pulse")
    s = L.sa + 12
    L.add(erhu([(0, 2, s + 3), (2, 2, s + 1), (4, 4, s)], L.beat, 851), L.at(2), 0.026, 0.2, "erhu")
    L.add(erhu([(0, 2, s + 5), (2, 2, s + 3), (4, 4, s + 1)], L.beat, 852), L.at(6), 0.024, -0.2, "erhu")


@mood("glass", 64, 4, 12, 0.4)
def m_glass(L):
    chords = [[0, 4, 7], [5, 9, 12], [-3, 0, 4], [7, 11, 14]]
    km.part_pad(L, chords, 3, 0.045, fc=1000, attack=2.4, release=2.4)
    for bar in range(L.bars):
        ch = chords[(bar // 3) % 4]
        for i, m in enumerate([ch[0], ch[1], ch[2], ch[1] + 12]):
            L.add(guzheng(L.sa + m - 12, 2.2, seed=900 + bar * 4 + i), L.at(bar, i), 0.026, -0.15 if i % 2 else 0.15, "zheng")
        if bar % 2 == 0:
            for i, d in enumerate([4, 2, 3, 1]):
                L.add(koto(L.sa + 12 + deg(GONG, d), 0.7, seed=bar * 4 + i + 930), L.at(bar, i + 0.5), 0.014, 0.25, "koto")
    L.add(km.bell(L.sa + 24), L.at(5, 0), 0.009, 0.3, "bell")


@mood("arsenic", 48, 4, 8, 0.5)
def m_arsenic(L):
    km.part_pad(L, [[0, 7], [0, 8], [-1, 7], [0, 7]], 2, 0.08, fc=340, attack=3.5, release=3.5)
    km.part_pad(L, [[-12]], 4, 0.06, fc=160, attack=5.0, release=5.0, tag="sub")
    for bar in range(L.bars):
        heart(L, bar, 0, 1000 + bar * 4, 0.06)
        heart(L, bar, 2, 1002 + bar * 4, 0.045)
        if bar % 2 == 0:
            L.add(yangqin(L.sa + [12, 15, 11, 12][bar // 2 % 4]), L.at(bar, 1), 0.02, 0.2, "yq")


@mood("tomb", 44, 4, 8, 0.55)
def m_tomb(L):
    km.part_pad(L, [[0, 7], [-4, 3], [-2, 5], [0, 7]], 2, 0.08, fc=420, attack=4.0, release=4.0)
    km.part_pad(L, [[-12]], 4, 0.07, fc=150, attack=5.0, release=5.0, tag="sub")
    L.add(km.bell(L.sa), L.at(0, 0), 0.012, 0.0, "bell")
    L.add(km.bell(L.sa - 5), L.at(4, 0), 0.01, 0.0, "bell")
    for bar in range(1, L.bars, 2):
        L.add(guzheng(L.sa + [7, 3, 5, 0][bar // 2 % 4], 3.0, seed=1100 + bar), L.at(bar, 1), 0.026, 0.15, "zheng")


KEYS = {"lab": 1, "orchid": 5, "gardens": 2, "seals": 9, "curtain": 3, "marble": 7, "hundred": 11, "flight": 5,
        "glass": 10, "arsenic": 0, "tomb": 4}


def render(name, seed=71):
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
