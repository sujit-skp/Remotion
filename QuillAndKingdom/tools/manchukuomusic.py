"""Music beds for 11 Manchukuo (Quill & Kingdom): nine seamless loops, one per chapter — a score of its own (instruments
shared with chinamusic.py / japanmusic.py / hkmusic.py; new melodies, keys, tempi and textures).

    python -P -X utf8 QuillAndKingdom/tools/manchukuomusic.py --out "QuillAndKingdom/Stories/11_Manchukuo/media/audio/bgm"

Moods (about -24 LUFS like the other Quill beds, ducked under the voice in film.tsx):
  tarmac    D minor, 54 bpm: low drone, cello-like ostinato pulse, distant thunder drum — the Shenyang airfield (cold open)
  vacuum    A yu, 50 bpm: cold wind pad, an iron rail-spike strike every bar, lone erhu — three empires and an empty land
  track     E minor, 72 bpm: pocket-watch ticks + train-clack 8ths, low pizzicato, taiko — Mukden, five feet of rail
  emperor   G minor, 63 bpm: a slow 3/4 yangqin waltz, soft pizz, muted brass — Tianjin, the smuggled emperor, Geneva
  utopia    C major, 100 bpm: bright march — snare, brass chords, pizz bass, koto riff — Xinjing and the Asia Express
  settler   F# yu, 46 bpm: winter wind pad, creaking woodblock, a shakuhachi-like dizi — the settlers on the frontier
  pingfang  B minor, 40 bpm: one hollow note, faint ticks, a slow bell — Unit 731 (sober, almost silent)
  august    C# minor, 104 bpm: heavy taiko + dagu, low pulse, brass stabs — eleven days in August
  garden    A major, 58 bpm: warm pad, slow guzheng / yangqin like a solo piano, bells — Prisoner 981 and the garden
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
from chinamusic import GONG, YU, dagu, deg, dizi, erhu, gong, guzheng, woodblock  # noqa: E402
from hkmusic import pizz, shaker, tick, yangqin  # noqa: E402
from japanmusic import koto, snare, taiko  # noqa: E402

SR = km.SR
MOODS = {}


def mood(name, bpm, bpb, bars, wet):
    def deco(fn):
        MOODS[name] = dict(bpm=bpm, bpb=bpb, bars=bars, wet=wet, fn=fn)
        return fn
    return deco


@mood("tarmac", 54, 4, 8, 0.42)
def m_tarmac(L):
    km.part_pad(L, [[0, 7], [-4, 3], [-2, 5], [-5, 2]], 2, 0.09, fc=420, attack=2.5, release=3.0)
    km.part_pad(L, [[-12]], 4, 0.08, fc=200, attack=4.0, release=4.0, tag="sub")
    for bar in range(L.bars):
        for k in range(8):
            note = L.sa - 24 + (0 if k % 4 != 3 else 3 if bar % 2 else -2)
            L.add(km.strike_note(note, 0.42, fc=520, attack=0.02, decay=0.16, seed=bar * 8 + k + 100), L.at(bar, k * 0.5), 0.05, 0.0, "cello")
        if bar % 4 == 2:
            L.add(dagu(0.9, bar + 120), L.at(bar, 3), 0.05, 0.0, "thunder")
    L.add(km.bell(L.sa + 12), L.at(4, 0), 0.01, 0.25, "bell")


@mood("vacuum", 50, 4, 8, 0.48)
def m_vacuum(L):
    km.part_pad(L, [[0, 7, 12], [-2, 5, 10], [3, 10], [0, 7]], 2, 0.08, fc=520, attack=3.5, release=3.5)
    for bar in range(L.bars):
        L.add(km.strike_note(L.sa + 19, 0.5, fc=3200, attack=0.002, decay=0.18, seed=bar + 200), L.at(bar, 0), 0.02, -0.3, "spike")
        L.add(km.strike_note(L.sa + 19, 0.4, fc=3200, attack=0.002, decay=0.12, seed=bar + 210), L.at(bar, 0.5), 0.012, -0.3, "spike")
    s = L.sa
    L.add(erhu([(0, 3, s + 7), (3, 1, s + 5), (4, 4, s + 3)], L.beat, 221), L.at(1), 0.03, 0.2, "erhu")
    L.add(erhu([(0, 2, s + 10), (2, 2, s + 7), (4, 6, s + 5)], L.beat, 222), L.at(5), 0.03, -0.2, "erhu")


@mood("track", 72, 4, 8, 0.32)
def m_track(L):
    km.part_pad(L, [[0, 7], [0, 8], [-2, 5], [-1, 6]], 2, 0.07, fc=520, attack=1.5, release=2.0)
    for bar in range(L.bars):
        for b in range(8):
            L.add(tick(bar * 8 + b + 300), L.at(bar, b * 0.5), 0.012 if b % 2 else 0.018, 0.4, "watch")
            L.add(shaker(bar * 8 + b + 310), L.at(bar, b * 0.5 + 0.25), 0.008, -0.3, "clack")
        for i, off in enumerate([0, 0, 7, 3] if bar % 2 == 0 else [0, 0, 8, 7]):
            L.add(pizz(L.sa - 12 + off, bar * 4 + i + 320), L.at(bar, i), 0.04, -0.1, "pizz")
        L.add(taiko(0.7, bar + 330), L.at(bar, 0), 0.05, 0.0, "taiko")


@mood("emperor", 63, 3, 16, 0.4)
def m_emperor(L):
    prog = [[0, 3, 7], [-4, 0, 3], [-2, 2, 5], [-5, -1, 2]]
    km.part_pad(L, prog, 4, 0.05, fc=760, attack=2.0, release=2.4)
    for bar in range(L.bars):
        ch = prog[(bar // 4) % 4]
        L.add(pizz(L.sa - 12 + ch[0], bar + 400), L.at(bar, 0), 0.045, 0.0, "bass")
        for i in (1, 2):
            L.add(pizz(L.sa + ch[i], bar * 2 + i + 410), L.at(bar, i), 0.025, 0.2 if i == 1 else -0.2, "pizz")
        if bar % 2 == 0:
            line = [ch[2] + 12, ch[1] + 12, ch[0] + 12] if bar % 4 == 0 else [ch[0] + 12, ch[1] + 12, ch[2] + 14]
            for i, m in enumerate(line):
                L.add(yangqin(L.sa + m), L.at(bar, i), 0.03, -0.15, "yq")
        if bar % 8 == 7:
            for j, off in enumerate(ch):
                L.add(km.brass(L.sa + off - 12, 2.5 * L.beat, 450 + bar + j), L.at(bar, 0), 0.012, 0.0, "brass")


@mood("utopia", 100, 4, 16, 0.26)
def m_utopia(L):
    prog = [[0, 4, 7], [5, 9, 12], [7, 11, 14], [0, 4, 7]]
    km.part_pad(L, prog, 4, 0.05, fc=1100, attack=0.8, release=1.2)
    for bar in range(L.bars):
        ch = prog[(bar // 4) % 4]
        for i in range(4):
            L.add(snare(bar * 4 + i + 500, soft=0.6 if i % 2 else 1.0), L.at(bar, i), 0.02, 0.25, "snare")
            L.add(pizz(L.sa - 12 + (ch[0] if i % 2 == 0 else ch[2] - 12), bar * 4 + i + 510), L.at(bar, i), 0.04, -0.15, "bass")
        L.add(snare(bar + 520, soft=0.5), L.at(bar, 3.5), 0.012, 0.25, "snare")
        riff = [0, 2, 4, 2] if bar % 2 == 0 else [4, 3, 2, 0]
        for i, d in enumerate(riff):
            L.add(koto(L.sa + deg(GONG, d), 0.9, seed=bar * 4 + i + 530), L.at(bar, i + 0.5), 0.025, 0.2, "koto")
        if bar % 4 == 0:
            for j, off in enumerate(ch):
                L.add(km.brass(L.sa + off - 12, 3.5 * L.beat, 560 + bar + j), L.at(bar, 0), 0.016, 0.0, "brass")


@mood("settler", 46, 4, 8, 0.5)
def m_settler(L):
    km.part_pad(L, [[0, 7], [3, 10], [-2, 5], [0, 7]], 2, 0.08, fc=460, attack=3.5, release=3.5)
    for bar in range(L.bars):
        L.add(woodblock(bar + 600, 62), L.at(bar, 0), 0.018, -0.3, "cart")
        L.add(woodblock(bar + 610, 60), L.at(bar, 2.5), 0.012, -0.3, "cart")
    s = L.sa + 12
    L.add(dizi([(0, 3, s + 7), (3, 1, s + 10), (4, 4, s + 7), (8, 4, s + 3)], L.beat, 621), L.at(1), 0.028, 0.15, "flute")
    L.add(dizi([(0, 2, s + 5), (2, 2, s + 3), (4, 8, s)], L.beat, 622), L.at(5), 0.028, -0.15, "flute")


@mood("pingfang", 40, 4, 8, 0.55)
def m_pingfang(L):
    km.part_pad(L, [[0], [0], [1], [0]], 2, 0.1, fc=300, attack=4.0, release=4.0)
    km.part_pad(L, [[-12]], 4, 0.06, fc=160, attack=5.0, release=5.0, tag="sub")
    for bar in range(L.bars):
        L.add(tick(bar + 700), L.at(bar, 0), 0.006, 0.4, "tick")
        L.add(tick(bar + 710), L.at(bar, 2), 0.004, -0.4, "tick")
    L.add(km.bell(L.sa), L.at(3, 0), 0.01, 0.0, "bell")
    L.add(km.bell(L.sa + 1), L.at(7, 0), 0.008, 0.0, "bell")


@mood("august", 104, 4, 16, 0.26)
def m_august(L):
    prog = [[0, 7], [-4, 3], [-2, 5], [-5, 2]]
    km.part_pad(L, prog, 4, 0.06, fc=620, attack=0.8, release=1.4)
    for bar in range(L.bars):
        L.add(taiko(1.0, bar + 800), L.at(bar, 0), 0.08, 0.0, "taiko")
        L.add(taiko(0.8, bar + 810), L.at(bar, 1.5), 0.055, -0.1, "taiko")
        L.add(dagu(0.7, bar + 820), L.at(bar, 2), 0.06, 0.1, "dagu")
        L.add(taiko(0.6, bar + 830), L.at(bar, 3), 0.045, 0.0, "taiko")
        for k in range(8):
            L.add(km.strike_note(L.sa - 24 + prog[(bar // 4) % 4][0], 0.25, fc=500, attack=0.01, decay=0.09, seed=bar * 8 + k + 840),
                  L.at(bar, k * 0.5), 0.04, 0.0, "pulse")
        if bar % 4 == 3:
            for j, off in enumerate(prog[(bar // 4) % 4]):
                L.add(km.brass(L.sa + off - 12, 1.0 * L.beat, 860 + bar + j), L.at(bar, 2), 0.022, 0.0, "brass")


@mood("garden", 58, 4, 12, 0.46)
def m_garden(L):
    chords = [[0, 4, 7], [-3, 0, 4], [5, 9, 12], [-5, 2, 7]]
    km.part_pad(L, chords, 3, 0.05, fc=820, attack=3.0, release=3.0)
    for bar in range(L.bars):
        ch = chords[(bar // 3) % 4]
        for i, m in enumerate([ch[0], ch[1], ch[2], ch[1]]):
            L.add(guzheng(L.sa + m - 12, 2.4, seed=900 + bar * 4 + i), L.at(bar, i), 0.03, -0.15 if i % 2 else 0.15, "zheng")
        if bar % 3 == 1:
            L.add(yangqin(L.sa + ch[2] + 12), L.at(bar, 2.5), 0.025, 0.2, "yq")
    L.add(km.bell(L.sa + 24), L.at(5, 0), 0.01, 0.3, "bell")
    L.add(km.bell(L.sa + 19), L.at(11, 2), 0.01, -0.3, "bell")


KEYS = {"tarmac": 2, "vacuum": 9, "track": 4, "emperor": 7, "utopia": 0, "settler": 6, "pingfang": 11, "august": 1, "garden": 9}


def render(name, seed=61):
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
