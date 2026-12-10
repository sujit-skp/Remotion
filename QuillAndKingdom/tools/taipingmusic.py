"""Music beds for 10 Taiping (Quill & Kingdom): seven seamless loops, one per chapter — a score of its own (instruments
shared with chinamusic.py / hkmusic.py, new melodies, keys, tempi and textures).

    python -P -X utf8 QuillAndKingdom/tools/taipingmusic.py --out "QuillAndKingdom/Stories/10_Taiping/media/audio/bgm"

Moods (about -24 LUFS like the other Quill beds, ducked under the voice in film.tsx):
  tunnel    C# yu, 48 bpm: sub drone, slow heartbeat dagu, a fuse-like tick, low erhu — the mine under Nanjing (cold open)
  exam      F gong, 66 bpm: guzheng and yangqin like brush strokes, soft woodblock, a shimmer for the vision — Act I
  thistle   A yu, 76 bpm: dizi over hand drums and a low pulse, rising — the God Worshippers in the mountains
  march     D shang, 96 bpm: marching clappers + dagu, pipa riff, brass swell — the march to Nanjing, Tianjing
  purge     B yu, 58 bpm: tense pulsing low strings, muffled drum, erhu cry, gong — the 1856 bloodbath
  army      G yu, 84 bpm: steady dagu + snare-like shaker, pizzicato, brass chords — Zeng's army, Ward, Gordon
  ledger    E yu, 46 bpm: gong, drone pad, slow bell tolls, a lone dizi — the fall of Heaven and the final ledger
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
from chinamusic import GONG, SHANG, YU, dagu, deg, dizi, erhu, gong, guzheng, pipa, woodblock  # noqa: E402
from hkmusic import pizz, shaker, tick, yangqin  # noqa: E402

SR = km.SR
MOODS = {}


def mood(name, bpm, bpb, bars, wet):
    def deco(fn):
        MOODS[name] = dict(bpm=bpm, bpb=bpb, bars=bars, wet=wet, fn=fn)
        return fn
    return deco


@mood("tunnel", 48, 4, 8, 0.44)
def m_tunnel(L):
    km.part_pad(L, [[0, 7], [1, 8], [0, 7], [-2, 5]], 2, 0.1, fc=380, attack=3.0, release=3.0)
    km.part_pad(L, [[-12]], 4, 0.09, fc=200, attack=4.0, release=4.0, tag="sub")
    for bar in range(L.bars):
        L.add(dagu(0.7, bar + 600), L.at(bar, 0), 0.07, 0.0, "beat")
        L.add(dagu(0.45, bar + 610), L.at(bar, 0.45), 0.045, 0.0, "beat")
        for b in range(8):
            L.add(tick(bar * 8 + b + 600), L.at(bar, b * 0.5), 0.008, 0.35 if b % 2 else -0.35, "tick")
    s = L.sa
    L.add(erhu([(0, 4, s + 3), (4, 2, s + 1), (6, 6, s)], L.beat, 611), L.at(2), 0.03, -0.2, "erhu")
    L.add(gong(L.sa - 24, 6.0, 612), L.at(6), 0.03, 0.0, "gong")


@mood("exam", 66, 4, 12, 0.4)
def m_exam(L):
    chords = [[0, 4, 7], [2, 7, 9], [-3, 0, 4], [-5, 0, 2]]
    km.part_pad(L, chords, 3, 0.06, fc=760, attack=2.5, release=2.5)
    for bar in range(L.bars):
        L.add(woodblock(bar + 700, 80), L.at(bar, 0), 0.016, -0.3, "block")
        if bar % 2 == 0:
            for i, d in enumerate([0, 2, 4, 2]):
                L.add(guzheng(L.sa + deg(GONG, d) - 12, 2.2, seed=700 + bar * 4 + i), L.at(bar, i), 0.04, 0.2, "zheng")
        else:
            for i, d in enumerate([4, 3, 1]):
                L.add(yangqin(L.sa + deg(GONG, d)), L.at(bar, i * 1.3), 0.03, -0.2, "yq")
    L.add(km.bell(L.sa + 24), L.at(5, 2), 0.012, 0.3, "bell")
    L.add(km.bell(L.sa + 19), L.at(11, 0), 0.012, -0.3, "bell")


@mood("thistle", 76, 4, 12, 0.36)
def m_thistle(L):
    km.part_pad(L, [[0, 7], [3, 10], [-2, 5], [0, 7]], 3, 0.07, fc=560, attack=2.0, release=2.0)
    for bar in range(L.bars):
        L.add(dagu(0.5, bar + 800), L.at(bar, 0), 0.05, -0.1, "drum")
        L.add(dagu(0.4, bar + 810), L.at(bar, 1.5), 0.035, 0.1, "drum")
        L.add(dagu(0.45, bar + 820), L.at(bar, 3), 0.04, 0.0, "drum")
        L.add(km.bass_pulse(L.sa - 24, 0.8), L.at(bar, 0), 0.05, 0.0, "bass")
    s = L.sa + 12
    L.add(dizi([(0, 1, s + 3), (1, 1, s + 5), (2, 2, s + 7), (4, 2, s + 10), (6, 6, s + 7)], L.beat, 831), L.at(1), 0.035, -0.2, "dizi")
    L.add(dizi([(0, 2, s + 12), (2, 2, s + 10), (4, 8, s + 7)], L.beat, 832), L.at(7), 0.035, 0.2, "dizi")


@mood("march", 96, 4, 16, 0.28)
def m_march(L):
    prog = [[0, 7], [-2, 5], [3, 10], [0, 7]]
    km.part_pad(L, prog, 4, 0.06, fc=700, attack=1.2, release=1.6)
    for bar in range(L.bars):
        for b in range(4):
            L.add(woodblock(bar * 4 + b + 900, 84), L.at(bar, b), 0.03 if b % 2 == 0 else 0.02, 0.25, "clap")
        L.add(dagu(0.9, bar + 900), L.at(bar, 0), 0.09, 0.0, "drum")
        L.add(dagu(0.6, bar + 910), L.at(bar, 2), 0.06, 0.0, "drum")
        riff = [0, 1, 2, 4] if bar % 2 == 0 else [4, 2, 1, 0]
        for i, d in enumerate(riff):
            L.add(pipa(L.sa - 12 + deg(SHANG, d), 0.45, seed=bar * 4 + i + 900, trem=False), L.at(bar, i), 0.035, -0.2, "pipa")
        if bar % 4 == 3:
            ch = prog[(bar // 4) % 4]
            for j, off in enumerate(ch):
                L.add(km.brass(L.sa + off - 12, 2.0 * L.beat, 950 + bar + j), L.at(bar, 2), 0.02, 0.0, "brass")


@mood("purge", 58, 4, 8, 0.36)
def m_purge(L):
    km.part_pad(L, [[0, 7], [1, 8], [-1, 6], [0, 7]], 2, 0.09, fc=460, attack=1.8, release=2.2)
    for bar in range(L.bars):
        for k in range(8):
            L.add(km.strike_note(L.sa - 24 + (1 if k % 4 == 3 else 0), 0.32, fc=640, attack=0.01, decay=0.11, seed=bar * 8 + k + 1000),
                  L.at(bar, k * 0.5), 0.045, 0.0, "pulse")
        L.add(dagu(0.5, bar + 1010), L.at(bar, 0), 0.05, 0.0, "drum")
    s = L.sa + 12
    L.add(erhu([(0, 2, s + 1), (2, 2, s), (4, 4, s - 2)], L.beat, 1021), L.at(2), 0.035, -0.25, "erhu")
    L.add(erhu([(0, 3, s + 3), (3, 5, s + 1)], L.beat, 1022), L.at(6), 0.035, 0.25, "erhu")
    L.add(gong(L.sa - 24, 5.0, 1023), L.at(4), 0.03, 0.0, "gong")


@mood("army", 84, 4, 16, 0.3)
def m_army(L):
    prog = [[0, 7, 12], [-2, 5, 10], [-4, 3, 8], [-5, 2, 7]]
    km.part_pad(L, prog, 4, 0.05, fc=900, attack=1.2, release=1.6)
    for bar in range(L.bars):
        ch = prog[(bar // 4) % 4]
        L.add(dagu(0.7, bar + 1100), L.at(bar, 0), 0.07, 0.0, "drum")
        L.add(dagu(0.5, bar + 1110), L.at(bar, 2), 0.05, 0.0, "drum")
        for i in range(8):
            L.add(shaker(bar * 8 + i + 1100), L.at(bar, i * 0.5), 0.012 if i % 2 else 0.018, 0.3, "snare")
        for i in range(4):
            L.add(pizz(L.sa - 12 + ch[i % 3], bar * 4 + i + 1100), L.at(bar, i), 0.04, -0.2 if i % 2 else 0.2, "pizz")
        if bar % 4 == 1:
            for j, off in enumerate(ch):
                L.add(km.brass(L.sa + off - 12, 3.0 * L.beat, 1150 + bar + j), L.at(bar, 0), 0.018, 0.0, "brass")


@mood("ledger", 46, 4, 8, 0.48)
def m_ledger(L):
    km.part_pad(L, [[0, 7, 12], [-4, 3, 8], [-2, 5, 10], [0, 7]], 2, 0.1, fc=520, attack=3.5, release=3.5)
    L.add(gong(L.sa - 24, 7.0, 1200), L.at(0), 0.04, 0.0, "gong")
    for bar in (1, 3, 5, 7):
        L.add(km.bell(L.sa + 12), L.at(bar, 0), 0.016, -0.2 if bar % 4 == 1 else 0.2, "bell")
    s = L.sa + 12
    L.add(dizi([(0, 3, s + 7), (3, 1, s + 5), (4, 4, s + 3), (8, 8, s)], L.beat, 1211), L.at(2), 0.03, -0.15, "dizi")


KEYS = {"tunnel": 1, "exam": 5, "thistle": 9, "march": 2, "purge": 11, "army": 7, "ledger": 4}


def render(name, seed=53):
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
