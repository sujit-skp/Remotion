"""Music beds for 15 Persia / Iran (Quill & Kingdom): nine seamless loops, one mood per chapter — a score of its own in
Persian modes (12-tone approximations of the dastgahs: Mahur, Shur, Chahargah, Homayun, Esfahan), with new melodies,
keys, tempi and textures. The hammered strings stand in for a santur, the plucked strings for a tar, the bowed voice
for a kamancheh, the flute for a ney, the frame drum for a daf and the goblet drum for a tombak. Synth voices are shared
with chinamusic.py / japanmusic.py / hkmusic.py (as in ottomanmusic.py).

    python -P -X utf8 QuillAndKingdom/tools/persiamusic.py --out "QuillAndKingdom/Stories/15_Persia/media/audio/bgm"

Moods (about -24 LUFS like the other Quill beds, ducked under the voice in film.tsx):
  clay       E Chahargah, 58 bpm: santur tremolo, soft pad, far bell — the nine-inch ghost (open)
  empire     B-flat Mahur, 84 bpm: daf pulse, stately tar arpeggios, brass swells — Cyrus, Darius, the Royal Road
  iron       D Shur, 102 bpm: tombak + daf battle rhythm, kamancheh cries — Alexander, Carrhae, Valerian
  amnesia    F Homayun, 62 bpm: ney lament, sparse tar, low drone — the Arab conquest, Ferdowsi, the forgotten king
  scribes    A Esfahan, 88 bpm: tar ostinato, quill ticks, tombak — Seljuks, Mongols, the chancery
  isfahan    G Chahargah, 94 bpm: bright santur runs, tombak, finger cymbals — Safavids, Isfahan, Nader, the Qajars
  oil        C-sharp Shur, 86 bpm: clock ticks, nervous pizzicato, low brass — the dig, oil, 1906, 1935, 1953
  crown      F-sharp minor, 54 bpm: dark drone, distant thuds, bowed line — 1971 to 1979
  return     A-flat Mahur, 66 bpm: warm santur and tar, ney, bells — the cylinder comes back (close)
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
MAHUR = [0, 2, 4, 5, 7, 9, 11]
SHUR = [0, 1, 3, 5, 7, 8, 10]
CHAHARGAH = [0, 1, 4, 5, 7, 8, 11]
HOMAYUN = [0, 1, 4, 5, 7, 8, 10]
ESFAHAN = [0, 2, 3, 5, 7, 8, 11]


def sc(scale, d):
    """scale degree d (0-based, may run past an octave or below 0) -> semitones"""
    return scale[d % 7] + 12 * (d // 7)


def mood(name, bpm, bpb, bars, wet):
    def deco(fn):
        MOODS[name] = dict(bpm=bpm, bpb=bpb, bars=bars, wet=wet, fn=fn)
        return fn
    return deco


def thud(L, bar, beat, seed, g=0.05):
    L.add(km.strike_note(L.sa - 36, 0.5, fc=120, attack=0.006, decay=0.22, seed=seed), L.at(bar, beat), g, 0.0, "thud")


def tombak(L, bar, pattern, seed, g=0.028):
    """tombak / daf: (beat, low?) hits — low = 'tom' (dagu), high = 'bak' (woodblock)"""
    for k, (b, low) in enumerate(pattern):
        if low:
            L.add(dagu(0.5, seed + k), L.at(bar, b), g, 0.0, "tom")
        else:
            L.add(woodblock(seed + k, 82), L.at(bar, b), g * 0.42, -0.2, "bak")


def santur_run(L, bar, beat, degrees, scale, step, g, seed, octave=12):
    for i, d in enumerate(degrees):
        L.add(yangqin(L.sa + octave + sc(scale, d)), L.at(bar, beat + i * step), g, 0.3 if i % 2 else -0.3, "santur")


@mood("clay", 58, 4, 8, 0.56)
def m_clay(L):
    km.part_pad(L, [[0, 7], [1, 8], [0, 4], [-1, 7]], 2, 0.065, fc=400, attack=3.2, release=3.4)
    km.part_pad(L, [[-12]], 4, 0.05, fc=140, attack=4.5, release=4.5, tag="sub")
    for bar in range(0, L.bars, 2):
        # santur tremolo: a fast repeated note that swells, then a falling answer
        for i in range(8):
            L.add(yangqin(L.sa + 12 + sc(CHAHARGAH, 4)), L.at(bar, 1 + i * 0.125), 0.006 + 0.0012 * i, 0.2, "santur")
        santur_run(L, bar + 1, 0, [5, 4, 2, 1, 0], CHAHARGAH, 0.5, 0.011, 6100 + bar)
    s = L.sa + 12
    L.add(dizi([(0, 4, s + sc(CHAHARGAH, 2)), (4, 2, s + sc(CHAHARGAH, 1)), (6, 6, s)], L.beat, 6131), L.at(4), 0.016, -0.1, "ney")
    L.add(km.bell(L.sa + 26), L.at(0, 0), 0.006, 0.3, "bell")
    L.add(km.bell(L.sa + 19), L.at(5, 2), 0.005, -0.3, "bell")


@mood("empire", 84, 4, 8, 0.36)
def m_empire(L):
    chords = [[0, 4, 7], [5, 9, 12], [7, 11, 14], [0, 4, 7]]
    km.part_pad(L, chords, 2, 0.045, fc=780, attack=1.6, release=1.8)
    for bar in range(L.bars):
        ch = chords[(bar // 2) % 4]
        for i, m in enumerate([ch[0], ch[2], ch[1] + 12, ch[2], ch[1], ch[2]]):
            L.add(guzheng(L.sa + m - 12, 1.5, seed=6200 + bar * 6 + i), L.at(bar, i * 0.66), 0.019, -0.18 if i % 2 else 0.18, "tar")
        tombak(L, bar, [(0, True), (1, False), (2, True), (2.5, False), (3.5, False)], 6220 + bar * 5, 0.024)
        if bar % 4 == 3:
            for j, off in enumerate([0, 7]):
                L.add(km.brass(L.sa + ch[0] + off - 12, 3.5 * L.beat, 6250 + bar + j), L.at(bar, 0), 0.012, 0.0, "brass")
    s = L.sa + 12
    L.add(dizi([(0, 2, s + sc(MAHUR, 4)), (2, 2, s + sc(MAHUR, 5)), (4, 4, s + sc(MAHUR, 4)), (8, 2, s + sc(MAHUR, 2)), (10, 6, s + sc(MAHUR, 0))], L.beat, 6261), L.at(2), 0.014, 0.1, "ney")


@mood("iron", 102, 4, 8, 0.28)
def m_iron(L):
    prog = [[0, 7], [1, 8], [-2, 5], [0, 7]]
    km.part_pad(L, prog, 2, 0.05, fc=540, attack=0.8, release=1.2)
    for bar in range(L.bars):
        L.add(taiko(0.9, bar + 6300), L.at(bar, 0), 0.06, 0.0, "daf")
        tombak(L, bar, [(0.5, False), (1, True), (1.75, False), (2.5, True), (3, False), (3.5, False)], 6310 + bar * 6, 0.03)
        if bar % 2 == 1:
            thud(L, bar, 2, 6340 + bar, 0.03)
    s = L.sa
    kam = [(0, 1, s + sc(SHUR, 4)), (1, 1, s + sc(SHUR, 3)), (2, 2, s + sc(SHUR, 2)), (4, 1, s + sc(SHUR, 1)), (5, 3, s)]
    L.add(erhu(kam, L.beat, 6351), L.at(2), 0.024, 0.12, "kamancheh")
    L.add(erhu([(0, 2, s + sc(SHUR, 5)), (2, 2, s + sc(SHUR, 4)), (4, 4, s + sc(SHUR, 2))], L.beat, 6352), L.at(6), 0.022, -0.12, "kamancheh")


@mood("amnesia", 62, 4, 8, 0.52)
def m_amnesia(L):
    prog = [[0, 4, 7], [1, 5, 8], [-2, 1, 5], [0, 4, 7]]
    km.part_pad(L, prog, 2, 0.06, fc=380, attack=2.8, release=3.0)
    km.part_pad(L, [[-12]], 4, 0.045, fc=140, attack=4.0, release=4.0, tag="sub")
    for bar in range(L.bars):
        if bar % 2 == 0:
            for i, d in enumerate([0, 2, 4]):
                L.add(koto(L.sa + sc(HOMAYUN, d), 1.6, seed=6400 + bar * 3 + i), L.at(bar, 2 + i * 0.5), 0.016, 0.15, "tar")
    s = L.sa + 12
    ney = [(0, 3, s + sc(HOMAYUN, 5)), (3, 1, s + sc(HOMAYUN, 4)), (4, 2, s + sc(HOMAYUN, 2)), (6, 2, s + sc(HOMAYUN, 1)), (8, 8, s)]
    L.add(dizi(ney, L.beat, 6431), L.at(1), 0.019, 0.1, "ney")
    L.add(dizi([(0, 2, s + sc(HOMAYUN, 1)), (2, 2, s + sc(HOMAYUN, 2)), (4, 8, s + sc(HOMAYUN, 4))], L.beat, 6432), L.at(5), 0.017, -0.1, "ney")


@mood("scribes", 88, 4, 8, 0.32)
def m_scribes(L):
    prog = [[0, 3, 7], [-4, 0, 3], [-2, 2, 5], [-5, -1, 2]]
    km.part_pad(L, prog, 2, 0.045, fc=640, attack=1.4, release=1.6)
    for bar in range(L.bars):
        ch = prog[(bar // 2) % 4]
        for b in range(8):
            L.add(koto(L.sa - 12 + [ch[0], ch[1], ch[2], ch[1]][b % 4] + 12, 0.7, seed=6500 + bar * 8 + b), L.at(bar, b * 0.5), 0.015, 0.15 if b % 2 else -0.15, "tar")
        for b in (0.75, 2.25, 3.25):
            L.add(tick(bar * 4 + int(b) + 6520), L.at(bar, b), 0.007, 0.4, "quill")
        tombak(L, bar, [(0, True), (2, True), (3, False)], 6540 + bar * 3, 0.02)
    s = L.sa + 12
    L.add(erhu([(0, 4, s + sc(ESFAHAN, 2)), (4, 2, s + sc(ESFAHAN, 4)), (6, 6, s + sc(ESFAHAN, 3))], L.beat, 6561), L.at(4), 0.016, 0.1, "kamancheh")


@mood("isfahan", 94, 4, 8, 0.34)
def m_isfahan(L):
    chords = [[0, 4, 7], [1, 5, 8], [0, 4, 7], [-1, 5, 7]]
    km.part_pad(L, chords, 2, 0.04, fc=880, attack=1.2, release=1.5)
    for bar in range(L.bars):
        seq = [0, 2, 4, 5, 4, 2, 1, 0] if bar % 2 == 0 else [4, 5, 7, 5, 4, 2, 4, 1]
        santur_run(L, bar, 0, seq, CHAHARGAH, 0.5, 0.012, 6600 + bar * 8)
        tombak(L, bar, [(0, True), (0.75, False), (1.5, False), (2, True), (3, False), (3.5, False)], 6620 + bar * 6, 0.024)
        for b in (1, 3):
            L.add(tick(bar * 4 + b + 6650), L.at(bar, b + 0.5), 0.006, 0.35, "zang")
    s = L.sa + 12
    L.add(dizi([(0, 2, s + sc(CHAHARGAH, 7)), (2, 2, s + sc(CHAHARGAH, 5)), (4, 4, s + sc(CHAHARGAH, 4)), (8, 8, s + sc(CHAHARGAH, 2))], L.beat, 6661), L.at(4), 0.013, -0.1, "ney")


@mood("oil", 86, 4, 8, 0.28)
def m_oil(L):
    prog = [[0, 3, 7], [1, 5, 8], [-2, 3, 5], [0, 3, 7]]
    km.part_pad(L, prog, 2, 0.05, fc=600, attack=1.2, release=1.5)
    for bar in range(L.bars):
        ch = prog[(bar // 2) % 4]
        for b in range(8):
            L.add(pizz(L.sa - 12 + [ch[0], ch[1], ch[2], ch[1]][b % 4], bar * 8 + b + 6700), L.at(bar, b * 0.5), 0.022, 0.1 if b % 2 else -0.1, "pizz")
        for b in range(4):
            L.add(tick(bar * 4 + b + 6720), L.at(bar, b), 0.011, 0.45, "clock")
        if bar % 4 == 3:
            for j, off in enumerate([0, 3, 7]):
                L.add(km.brass(L.sa + off - 12, 3.5 * L.beat, 6750 + bar + j), L.at(bar, 0), 0.011, 0.0, "brass")
    s = L.sa + 12
    L.add(erhu([(0, 6, s + sc(SHUR, 4)), (6, 2, s + sc(SHUR, 3)), (8, 8, s + sc(SHUR, 1))], L.beat, 6761), L.at(4), 0.014, -0.1, "kamancheh")


@mood("crown", 54, 4, 8, 0.55)
def m_crown(L):
    km.part_pad(L, [[0, 7], [0, 8], [-2, 5], [-4, 3]], 2, 0.072, fc=320, attack=3.6, release=3.6)
    km.part_pad(L, [[-12]], 4, 0.06, fc=130, attack=5.0, release=5.0, tag="sub")
    for bar in range(L.bars):
        thud(L, bar, 0, 6800 + bar * 3, 0.042)
        if bar % 2 == 1:
            thud(L, bar, 2.5, 6801 + bar * 3, 0.028)
        if bar % 4 == 2:
            L.add(shaker(6820 + bar), L.at(bar, 1.5), 0.004, 0.4, "wind")
    s = L.sa
    L.add(erhu([(0, 6, s + 7), (6, 2, s + 8), (8, 8, s + 3)], L.beat, 6831), L.at(2), 0.02, 0.1, "kamancheh")
    L.add(km.bell(L.sa + 12), L.at(6, 0), 0.006, -0.3, "bell")


@mood("return", 66, 4, 12, 0.44)
def m_return(L):
    chords = [[0, 4, 7], [-3, 0, 4], [5, 9, 12], [7, 11, 14]]
    km.part_pad(L, chords, 3, 0.05, fc=940, attack=2.2, release=2.4)
    for bar in range(L.bars):
        ch = chords[(bar // 3) % 4]
        for i, m in enumerate([ch[0], ch[2], ch[1] + 12, ch[2] + 12]):
            L.add(guzheng(L.sa + m - 12, 2.0, seed=6900 + bar * 4 + i), L.at(bar, i), 0.02, -0.15 if i % 2 else 0.15, "tar")
        if bar % 3 == 2:
            santur_run(L, bar, 2, [7, 6, 4, 2], MAHUR, 0.5, 0.009, 6930 + bar)
    s = L.sa + 12
    L.add(dizi([(0, 2, s + sc(MAHUR, 2)), (2, 2, s + sc(MAHUR, 4)), (4, 6, s + sc(MAHUR, 5)), (12, 4, s + sc(MAHUR, 4))], L.beat, 6961), L.at(3), 0.014, 0.1, "ney")
    L.add(km.bell(L.sa + 24), L.at(6, 0), 0.008, 0.3, "bell")


KEYS = {"clay": 4, "empire": 10, "iron": 2, "amnesia": 5, "scribes": 9, "isfahan": 7, "oil": 1, "crown": 6, "return": 8}


def render(name, seed=115):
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
