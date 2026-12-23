"""Music beds for 14 Ottoman Empire (Quill & Kingdom): ten seamless loops, one mood per chapter — a score of its own
(synth voices shared with chinamusic.py / japanmusic.py / hkmusic.py, played here in Ottoman modes: Hijaz, Kurdi, Rast,
with new melodies, keys, tempi and textures — the flute stands in for a ney, the bowed voice for a kemençe, the
hammered strings for a santur, the plucked strings for a kanun).

    python -P -X utf8 QuillAndKingdom/tools/ottomanmusic.py --out "QuillAndKingdom/Stories/14_OttomanEmpire/media/audio/bgm"

Moods (about -24 LUFS like the other Quill beds, ducked under the voice in film.tsx):
  dome     D Hijaz, 56 bpm: warm pad, slow ney phrases, santur glints, a far bell — Hagia Sophia (open + close)
  steppe   A Kurdi, 74 bpm: open-fifth drone, frame-drum pulse, kemençe — riders, the frontier, the bridge to Europe
  mehter   G Hijaz, 104 bpm: davul hits, zurna-like brass, cymbal bells — sieges and battles (1402, 1453, 1683)
  court    C Rast, 80 bpm: kanun arpeggios, soft frame drum, ney — the boy sultan, Suleiman's court
  grim     E Kurdi, 60 bpm: low pulse, bare pad, kemençe lament — Selim, the Cage, Abdul Hamid
  sea      B-flat Hijaz, 66 bpm (6/8 feel): rolling kanun, wave shaker, ney — galleys and corsairs
  tulip    F Rast, 92 bpm: light santur, plucked strings, finger-cymbal ticks — the Tulip Era and the press
  reform   C-sharp Kurdi, 86 bpm: clock ticks, nervous pizzicato, brass swells — the sick man and his creditors
  war      F-sharp minor, 50 bpm: dark drone, distant thuds, sparse bowed line — 1914–1922
  legacy   A-flat major, 64 bpm: warm kanun arpeggios, rising brass, bells — the map they left, the empire on screen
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
from chinamusic import dagu, dizi, erhu, guzheng, woodblock  # noqa: E402
from hkmusic import pizz, shaker, tick, yangqin  # noqa: E402
from japanmusic import koto, taiko  # noqa: E402

SR = km.SR
MOODS = {}
HIJAZ = [0, 1, 4, 5, 7, 8, 10]
KURDI = [0, 1, 3, 5, 7, 8, 10]
RAST = [0, 2, 4, 5, 7, 9, 10]


def sc(scale, d):
    """scale degree d (0-based, may run past an octave) -> semitones"""
    return scale[d % 7] + 12 * (d // 7)


def mood(name, bpm, bpb, bars, wet):
    def deco(fn):
        MOODS[name] = dict(bpm=bpm, bpb=bpb, bars=bars, wet=wet, fn=fn)
        return fn
    return deco


def thud(L, bar, beat, seed, g=0.05):
    L.add(km.strike_note(L.sa - 36, 0.5, fc=120, attack=0.006, decay=0.22, seed=seed), L.at(bar, beat), g, 0.0, "thud")


def frame(L, bar, pattern, seed, g=0.03):
    """frame drum / darbuka: (beat, low?) hits — low = dum (dagu), high = tek (woodblock)"""
    for k, (b, low) in enumerate(pattern):
        if low:
            L.add(dagu(0.55, seed + k), L.at(bar, b), g, 0.0, "dum")
        else:
            L.add(woodblock(seed + k, 76), L.at(bar, b), g * 0.45, 0.25, "tek")


@mood("dome", 56, 4, 8, 0.55)
def m_dome(L):
    km.part_pad(L, [[0, 7], [1, 8], [0, 5], [-2, 5]], 2, 0.07, fc=420, attack=3.0, release=3.2)
    km.part_pad(L, [[-12]], 4, 0.05, fc=150, attack=4.5, release=4.5, tag="sub")
    s = L.sa + 12
    ney = [(0, 3, s + sc(HIJAZ, 4)), (3, 1, s + sc(HIJAZ, 3)), (4, 2, s + sc(HIJAZ, 2)), (6, 2, s + sc(HIJAZ, 1)), (8, 6, s)]
    L.add(dizi(ney, L.beat, 4101), L.at(1), 0.02, 0.1, "ney")
    L.add(dizi([(0, 2, s + sc(HIJAZ, 2)), (2, 2, s + sc(HIJAZ, 4)), (4, 6, s + sc(HIJAZ, 5))], L.beat, 4102), L.at(5), 0.018, -0.1, "ney")
    for bar in range(0, L.bars, 2):
        for i, d in enumerate([7, 9, 8, 7]):
            L.add(yangqin(L.sa + sc(HIJAZ, d)), L.at(bar + 1, i * 0.75), 0.012, 0.25 if i % 2 else -0.25, "santur")
    L.add(km.bell(L.sa + 24), L.at(0, 0), 0.007, 0.3, "bell")
    L.add(km.bell(L.sa + 19), L.at(4, 0), 0.006, -0.3, "bell")


@mood("steppe", 74, 4, 8, 0.4)
def m_steppe(L):
    km.part_pad(L, [[0, 7], [0, 7], [-2, 5], [-4, 3]], 2, 0.06, fc=380, attack=2.0, release=2.4)
    for bar in range(L.bars):
        frame(L, bar, [(0, True), (1.5, False), (2, True), (3, False), (3.5, False)], 4200 + bar * 8)
    s = L.sa
    kem = [(0, 2, s + sc(KURDI, 4)), (2, 1, s + sc(KURDI, 3)), (3, 1, s + sc(KURDI, 2)), (4, 4, s + sc(KURDI, 1)), (8, 2, s + sc(KURDI, 2)), (10, 6, s)]
    L.add(erhu(kem, L.beat, 4231), L.at(1), 0.026, 0.12, "kemence")
    L.add(erhu([(0, 3, s + sc(KURDI, 5)), (3, 1, s + sc(KURDI, 4)), (4, 8, s + sc(KURDI, 2))], L.beat, 4232), L.at(5), 0.022, -0.12, "kemence")


@mood("mehter", 104, 4, 8, 0.26)
def m_mehter(L):
    prog = [[0, 7], [1, 8], [-2, 5], [0, 7]]
    km.part_pad(L, prog, 2, 0.05, fc=560, attack=0.8, release=1.2)
    for bar in range(L.bars):
        L.add(taiko(1.0, bar + 4300), L.at(bar, 0), 0.07, 0.0, "davul")
        L.add(taiko(0.7, bar + 4305), L.at(bar, 2), 0.05, 0.0, "davul")
        L.add(dagu(0.5, bar + 4310), L.at(bar, 3.5), 0.03, 0.15, "nakkare")
        L.add(dagu(0.5, bar + 4315), L.at(bar, 1), 0.03, -0.15, "nakkare")
        if bar % 2 == 0:
            L.add(km.bell(L.sa + 31), L.at(bar, 0), 0.004, 0.35, "zil")
        if bar % 2 == 1:
            ch = prog[(bar // 2) % 4]
            for j, off in enumerate([0, 7]):
                L.add(km.brass(L.sa + ch[0] + off - 12, 3.0 * L.beat, 4340 + bar + j), L.at(bar, 0), 0.014, 0.0, "zurna")
    s = L.sa + 12
    zurna = [(0, 1, s + sc(HIJAZ, 4)), (1, 1, s + sc(HIJAZ, 5)), (2, 2, s + sc(HIJAZ, 4)), (4, 1, s + sc(HIJAZ, 2)), (5, 1, s + sc(HIJAZ, 1)), (6, 2, s)]
    L.add(dizi(zurna, L.beat, 4351), L.at(2), 0.016, 0.1, "zurna")
    L.add(dizi(zurna, L.beat, 4352), L.at(6), 0.016, -0.1, "zurna")


@mood("court", 80, 4, 8, 0.38)
def m_court(L):
    chords = [[0, 4, 7], [5, 9, 12], [-3, 0, 4], [7, 10, 14]]
    km.part_pad(L, chords, 2, 0.045, fc=820, attack=1.8, release=2.0)
    for bar in range(L.bars):
        ch = chords[(bar // 2) % 4]
        for i, m in enumerate([ch[0], ch[1], ch[2], ch[1] + 12, ch[2], ch[1]]):
            L.add(guzheng(L.sa + m - 12, 1.6, seed=4400 + bar * 6 + i), L.at(bar, i * 0.66), 0.02, -0.15 if i % 2 else 0.15, "kanun")
        frame(L, bar, [(0, True), (2.5, False), (3, False)], 4420 + bar * 4, 0.022)
    s = L.sa + 12
    L.add(dizi([(0, 2, s + sc(RAST, 4)), (2, 2, s + sc(RAST, 5)), (4, 4, s + sc(RAST, 6)), (8, 2, s + sc(RAST, 4)), (10, 6, s + sc(RAST, 2))], L.beat, 4451), L.at(2), 0.016, 0.1, "ney")


@mood("grim", 60, 4, 8, 0.48)
def m_grim(L):
    prog = [[0, 3, 7], [1, 5, 8], [-2, 3, 5], [0, 3, 7]]
    km.part_pad(L, prog, 2, 0.065, fc=380, attack=2.6, release=2.8)
    km.part_pad(L, [[-12]], 4, 0.05, fc=140, attack=4.0, release=4.0, tag="sub")
    for bar in range(L.bars):
        L.add(km.strike_note(L.sa - 24 + prog[(bar // 2) % 4][0], 0.4, fc=380, attack=0.01, decay=0.16, seed=bar + 4500), L.at(bar, 0), 0.04, 0.0, "pulse")
        if bar % 2 == 1:
            thud(L, bar, 2.5, 4510 + bar, 0.035)
    s = L.sa
    L.add(erhu([(0, 4, s + sc(KURDI, 4)), (4, 2, s + sc(KURDI, 3)), (6, 6, s + sc(KURDI, 1)), (12, 4, s)], L.beat, 4531), L.at(1), 0.024, 0.1, "kemence")


@mood("sea", 66, 6, 8, 0.42)
def m_sea(L):
    prog = [[0, 7], [1, 8], [0, 5], [-2, 5]]
    km.part_pad(L, prog, 2, 0.055, fc=520, attack=2.0, release=2.4)
    for bar in range(L.bars):
        ch = prog[(bar // 2) % 4]
        for i, m in enumerate([ch[0], ch[1], 12 + ch[0], ch[1], 12 + ch[0], ch[1]]):
            L.add(koto(L.sa + m - 12, 0.9, seed=4600 + bar * 6 + i), L.at(bar, i), 0.018, 0.2 if i % 2 else -0.2, "kanun")
        for b in range(6):
            L.add(shaker(bar * 6 + b + 4620), L.at(bar, b + 0.5), 0.004 + 0.002 * (b in (2, 3)), 0.4, "waves")
        L.add(dagu(0.5, bar + 4640), L.at(bar, 0), 0.03, 0.0, "dum")
    s = L.sa + 12
    L.add(dizi([(0, 3, s + sc(HIJAZ, 2)), (3, 3, s + sc(HIJAZ, 4)), (6, 6, s + sc(HIJAZ, 5)), (12, 6, s + sc(HIJAZ, 4))], L.beat, 4651), L.at(2), 0.016, 0.1, "ney")


@mood("tulip", 92, 4, 8, 0.32)
def m_tulip(L):
    chords = [[0, 4, 7], [2, 5, 9], [5, 9, 12], [7, 10, 14]]
    km.part_pad(L, chords, 2, 0.04, fc=900, attack=1.2, release=1.6)
    for bar in range(L.bars):
        ch = chords[(bar // 2) % 4]
        for i, m in enumerate([ch[2] + 12, ch[1] + 12, ch[0] + 12, ch[1] + 12]):
            L.add(yangqin(L.sa + m), L.at(bar, i), 0.016, 0.2 if i % 2 else -0.2, "santur")
        for b in (0.5, 1.5, 2.5, 3.5):
            L.add(tick(bar * 4 + int(b) + 4700), L.at(bar, b), 0.008, 0.35, "zil")
        L.add(guzheng(L.sa + ch[0] - 12, 1.4, seed=4720 + bar), L.at(bar, 0), 0.02, -0.1, "oud")


@mood("reform", 86, 4, 8, 0.28)
def m_reform(L):
    prog = [[0, 3, 7], [1, 5, 8], [-2, 2, 5], [0, 3, 7]]
    km.part_pad(L, prog, 2, 0.05, fc=600, attack=1.2, release=1.5)
    for bar in range(L.bars):
        ch = prog[(bar // 2) % 4]
        for b in range(8):
            L.add(pizz(L.sa - 12 + [ch[0], ch[2], ch[1], ch[2]][b % 4], bar * 8 + b + 4800), L.at(bar, b * 0.5), 0.024, 0.1 if b % 2 else -0.1, "pizz")
        for b in range(4):
            L.add(tick(bar * 4 + b + 4820), L.at(bar, b), 0.012, 0.45, "clock")
        if bar % 4 == 3:
            for j, off in enumerate([0, 3]):
                L.add(km.brass(L.sa + off - 12, 3.5 * L.beat, 4850 + bar + j), L.at(bar, 0), 0.013, 0.0, "brass")


@mood("war", 50, 4, 8, 0.55)
def m_war(L):
    km.part_pad(L, [[0, 7], [0, 8], [-1, 7], [-3, 4]], 2, 0.075, fc=320, attack=3.6, release=3.6)
    km.part_pad(L, [[-12]], 4, 0.06, fc=130, attack=5.0, release=5.0, tag="sub")
    for bar in range(L.bars):
        thud(L, bar, 0, 4900 + bar * 3, 0.045)
        if bar % 2 == 1:
            thud(L, bar, 2.5, 4901 + bar * 3, 0.03)
    s = L.sa
    L.add(erhu([(0, 6, s + 7), (6, 2, s + 5), (8, 8, s + 3)], L.beat, 4931), L.at(2), 0.02, 0.1, "kemence")


@mood("legacy", 64, 4, 12, 0.42)
def m_legacy(L):
    chords = [[0, 4, 7], [-3, 0, 4], [5, 9, 12], [7, 11, 14]]
    km.part_pad(L, chords, 3, 0.05, fc=960, attack=2.2, release=2.4)
    for bar in range(L.bars):
        ch = chords[(bar // 3) % 4]
        for i, m in enumerate([ch[0], ch[2], ch[1] + 12, ch[2] + 12]):
            L.add(guzheng(L.sa + m - 12, 2.0, seed=5000 + bar * 4 + i), L.at(bar, i), 0.024, -0.15 if i % 2 else 0.15, "kanun")
        if bar % 6 == 5:
            for j, off in enumerate([0, 4, 7]):
                L.add(km.brass(L.sa + ch[0] + off - 12, 3.5 * L.beat, 5050 + bar + j), L.at(bar, 0), 0.012, 0.0, "brass")
    s = L.sa + 12
    L.add(dizi([(0, 2, s + sc(RAST, 2)), (2, 2, s + sc(RAST, 4)), (4, 6, s + sc(RAST, 6)), (12, 4, s + sc(RAST, 7))], L.beat, 5061), L.at(3), 0.014, 0.1, "ney")
    L.add(km.bell(L.sa + 24), L.at(6, 0), 0.008, 0.3, "bell")


KEYS = {"dome": 2, "steppe": 9, "mehter": 7, "court": 0, "grim": 4, "sea": 10, "tulip": 5, "reform": 1, "war": 6, "legacy": 8}


def render(name, seed=114):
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
