"""Music beds for 13 Boxer Rebellion (Quill & Kingdom): nine seamless loops, one per chapter — a score of its own
(instruments shared with chinamusic.py / japanmusic.py / hkmusic.py; new melodies, keys, tempi and textures).

    python -P -X utf8 QuillAndKingdom/tools/boxermusic.py --out "QuillAndKingdom/Stories/13_BoxerRebellion/media/audio/bgm"

Moods (about -24 LUFS like the other Quill beds, ducked under the voice in film.tsx):
  silver    E-flat minor, 58 bpm: coin-like bell plinks, ledger ticks, low pad, a questioning dizi — the Tsinghua riddle
  river     G minor, 50 bpm: wind pad, slow water-drum swells, erhu lament — floods, drought and the scramble
  altar     D minor, 92 bpm: wooden clappers + gong on the bar, driving dagu, a chant-like dizi — spirit boxing
  gamble    B-flat minor, 88 bpm: telegraph-key ticks, nervous pizzicato, taiko hits, brass swells — June 1900
  siege     F minor, 72 bpm: snare-like woodblock rolls, low pulse, yangqin — fifty-five days in the legations
  beitang   C-sharp minor, 46 bpm: underground thuds, hollow pad, a lone guzheng — the forgotten siege
  march     A minor, 104 bpm: relentless march (taiko + dagu), low brass, shaker heat — the relief force
  ashes     E minor, 52 bpm: bare pad, distant bell, slow erhu — loot and the road to Xi'an
  ledger    C major, 66 bpm: warm guzheng arpeggios, koto sparkle, rising brass, bells — the ledger and the university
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


def thud(L, bar, beat, seed, g=0.06):
    L.add(km.strike_note(L.sa - 36, 0.5, fc=120, attack=0.006, decay=0.22, seed=seed), L.at(bar, beat), g, 0.0, "thud")


@mood("silver", 58, 4, 8, 0.46)
def m_silver(L):
    km.part_pad(L, [[0, 3, 7], [-4, 0, 3], [-2, 2, 5], [-5, -2, 2]], 2, 0.06, fc=520, attack=2.6, release=2.8)
    km.part_pad(L, [[-12]], 4, 0.05, fc=170, attack=4.0, release=4.0, tag="sub")
    for bar in range(L.bars):
        for b in range(4):
            L.add(tick(bar * 4 + b + 1300), L.at(bar, b + 0.5), 0.010, 0.4, "ledger")
        for i, m in enumerate([15, 19, 22] if bar % 2 == 0 else [14, 17, 22]):
            L.add(km.bell(L.sa + m), L.at(bar, i * 0.5), 0.004, -0.3 + 0.3 * i, "coin")
    s = L.sa + 12
    L.add(dizi([(0, 2, s + 3), (2, 1, s + 5), (3, 3, s + 7), (6, 2, s + 10), (8, 4, s + 7)], L.beat, 1331), L.at(3), 0.022, 0.1, "dizi")


@mood("river", 50, 4, 8, 0.52)
def m_river(L):
    km.part_pad(L, [[0, 7], [-2, 5], [-4, 3], [-5, 2]], 2, 0.08, fc=360, attack=3.2, release=3.4)
    for bar in range(L.bars):
        for b in range(8):
            L.add(shaker(bar * 8 + b + 1400), L.at(bar, b * 0.5), 0.004, 0.5 if b % 2 else -0.5, "wind")
        if bar % 2 == 0:
            L.add(dagu(0.5, bar + 1410), L.at(bar, 0), 0.04, 0.0, "swell")
    s = L.sa
    L.add(erhu([(0, 3, s + 7), (3, 1, s + 5), (4, 4, s + 3), (8, 2, s + 2), (10, 6, s)], L.beat, 1431), L.at(1), 0.03, 0.15, "erhu")
    L.add(erhu([(0, 2, s + 10), (2, 2, s + 8), (4, 8, s + 7)], L.beat, 1432), L.at(5), 0.026, -0.15, "erhu")


@mood("altar", 92, 4, 8, 0.3)
def m_altar(L):
    prog = [[0, 7], [0, 5], [-2, 5], [-4, 3]]
    km.part_pad(L, prog, 2, 0.05, fc=600, attack=1.0, release=1.4)
    for bar in range(L.bars):
        for b in (0, 1, 1.5, 2, 3, 3.5):
            L.add(woodblock(bar * 6 + int(b * 2) + 1500, 70 if b in (0, 2) else 66), L.at(bar, b), 0.016, 0.3 if b % 1 else -0.3, "clap")
        L.add(dagu(0.9, bar + 1520), L.at(bar, 0), 0.06, 0.0, "dagu")
        L.add(dagu(0.6, bar + 1525), L.at(bar, 2.5), 0.04, 0.1, "dagu")
        if bar % 4 == 0:
            L.add(km.bell(L.sa - 12), L.at(bar, 0), 0.01, 0.0, "gong")
    s = L.sa + 12
    chant = [(0, 1, s), (1, 1, s + 3), (2, 2, s + 5), (4, 1, s + 3), (5, 1, s), (6, 2, s - 2)]
    L.add(dizi(chant, L.beat, 1551), L.at(2), 0.022, 0.15, "dizi")
    L.add(dizi(chant, L.beat, 1552), L.at(6), 0.020, -0.15, "dizi")


@mood("gamble", 88, 4, 8, 0.28)
def m_gamble(L):
    prog = [[0, 3, 7], [1, 5, 8], [-2, 2, 5], [0, 3, 7]]
    km.part_pad(L, prog, 2, 0.05, fc=620, attack=1.2, release=1.5)
    for bar in range(L.bars):
        ch = prog[(bar // 2) % 4]
        for b in range(8):
            L.add(pizz(L.sa - 12 + [ch[0], ch[2], ch[1], ch[2]][b % 4], bar * 8 + b + 1600), L.at(bar, b * 0.5), 0.028, 0.1 if b % 2 else -0.1, "pizz")
        for k, b in enumerate((0, 0.25, 0.5, 1.75, 2.0, 3.25)):
            L.add(tick(bar * 8 + k + 1620), L.at(bar, b), 0.014, 0.45, "telegraph")
        if bar % 2 == 1:
            L.add(taiko(0.8, bar + 1640), L.at(bar, 3), 0.05, 0.0, "taiko")
        if bar % 4 == 3:
            for j, off in enumerate([0, 3]):
                L.add(km.brass(L.sa + off - 12, 3.5 * L.beat, 1650 + bar + j), L.at(bar, 0), 0.014, 0.0, "brass")


@mood("siege", 72, 4, 8, 0.34)
def m_siege(L):
    prog = [[0, 3, 7], [-4, 0, 3], [-5, -1, 2], [-2, 2, 5]]
    km.part_pad(L, prog, 2, 0.055, fc=560, attack=1.6, release=2.0)
    for bar in range(L.bars):
        ch = prog[(bar // 2) % 4]
        for k in range(6):
            L.add(woodblock(bar * 8 + k + 1700, 74), L.at(bar, 3 + k / 6), 0.008 + 0.002 * k, -0.2, "roll")
        L.add(km.strike_note(L.sa - 24 + ch[0], 0.4, fc=420, attack=0.01, decay=0.14, seed=bar + 1720), L.at(bar, 0), 0.04, 0.0, "pulse")
        L.add(km.strike_note(L.sa - 24 + ch[0], 0.3, fc=420, attack=0.01, decay=0.1, seed=bar + 1725), L.at(bar, 2), 0.03, 0.0, "pulse")
        if bar % 2 == 0:
            for i, m in enumerate([ch[2] + 12, ch[1] + 12, ch[0] + 12, ch[1] + 12]):
                L.add(yangqin(L.sa + m), L.at(bar, i * 0.5 + 1), 0.022, 0.2 if i % 2 else -0.2, "yq")


@mood("beitang", 46, 4, 8, 0.55)
def m_beitang(L):
    km.part_pad(L, [[0, 7], [0, 8], [-1, 7], [-3, 4]], 2, 0.08, fc=320, attack=3.6, release=3.6)
    km.part_pad(L, [[-12]], 4, 0.06, fc=140, attack=5.0, release=5.0, tag="sub")
    for bar in range(L.bars):
        thud(L, bar, 0, 1800 + bar * 3)
        if bar % 2 == 1:
            thud(L, bar, 2.5, 1801 + bar * 3, 0.04)
            L.add(guzheng(L.sa + [12, 8, 7, 3][bar // 2 % 4], 3.0, seed=1830 + bar), L.at(bar, 1), 0.024, 0.15, "zheng")


@mood("march", 104, 4, 8, 0.26)
def m_march(L):
    prog = [[0, 7], [-4, 3], [-2, 5], [-5, 2]]
    km.part_pad(L, prog, 2, 0.06, fc=540, attack=0.8, release=1.2)
    for bar in range(L.bars):
        L.add(taiko(1.0, bar + 1900), L.at(bar, 0), 0.07, 0.0, "taiko")
        L.add(dagu(0.6, bar + 1905), L.at(bar, 1), 0.035, 0.15, "dagu")
        L.add(taiko(0.8, bar + 1910), L.at(bar, 2), 0.055, 0.0, "taiko")
        L.add(dagu(0.6, bar + 1915), L.at(bar, 3), 0.035, -0.15, "dagu")
        for b in range(8):
            L.add(shaker(bar * 8 + b + 1920), L.at(bar, b * 0.5 + 0.25), 0.005, 0.35, "heat")
        if bar % 2 == 0:
            for j, off in enumerate([0, 7]):
                L.add(km.brass(L.sa + prog[(bar // 2) % 4][0] + off - 12, 2.0 * L.beat, 1940 + bar + j), L.at(bar, 0), 0.015, 0.0, "brass")


@mood("ashes", 52, 4, 8, 0.52)
def m_ashes(L):
    km.part_pad(L, [[0, 7], [-4, 3], [-5, 2], [-2, 5]], 2, 0.07, fc=400, attack=3.0, release=3.2)
    L.add(km.bell(L.sa + 12), L.at(0, 0), 0.008, 0.25, "bell")
    L.add(km.bell(L.sa + 7), L.at(4, 0), 0.007, -0.25, "bell")
    s = L.sa
    L.add(erhu([(0, 4, s + 7), (4, 2, s + 5), (6, 6, s + 4), (12, 4, s)], L.beat, 2031), L.at(1), 0.026, 0.1, "erhu")


@mood("ledger", 66, 4, 12, 0.4)
def m_ledger(L):
    chords = [[0, 4, 7], [-3, 0, 4], [5, 9, 12], [7, 11, 14]]
    km.part_pad(L, chords, 3, 0.05, fc=980, attack=2.2, release=2.4)
    for bar in range(L.bars):
        ch = chords[(bar // 3) % 4]
        for i, m in enumerate([ch[0], ch[2], ch[1] + 12, ch[2] + 12]):
            L.add(guzheng(L.sa + m - 12, 2.2, seed=2100 + bar * 4 + i), L.at(bar, i), 0.026, -0.15 if i % 2 else 0.15, "zheng")
        if bar % 3 == 2:
            for i, d in enumerate([1, 2, 4, 5]):
                L.add(koto(L.sa + 12 + deg(GONG, d), 0.7, seed=bar * 4 + i + 2130), L.at(bar, i + 0.5), 0.013, 0.25, "koto")
        if bar % 6 == 5:
            for j, off in enumerate([0, 4, 7]):
                L.add(km.brass(L.sa + ch[0] + off - 12, 3.5 * L.beat, 2150 + bar + j), L.at(bar, 0), 0.012, 0.0, "brass")
    L.add(km.bell(L.sa + 24), L.at(6, 0), 0.008, 0.3, "bell")


KEYS = {"silver": 3, "river": 7, "altar": 2, "gamble": 10, "siege": 5, "beitang": 1, "march": 9, "ashes": 4, "ledger": 0}


def render(name, seed=113):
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
