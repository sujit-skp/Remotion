"""Music beds for 16 Baltic Fleet 1904–05 (Quill & Kingdom): ten seamless loops, one mood per chapter — a score of its
own: a naval score of low ship's horns, bells, timpani, a small string group, an accordion for the sailors' decks, a
telegraph rhythm that starts as one lost signal and becomes the engine of the battle, a piano for Politovsky's letters.
New melodies, keys, tempi and textures (no motif from another film). Voices come from kathamusic.py and the sibling
generators.

    python -P -X utf8 tools/balticmusic.py --out Stories/16_BalticFleet1904/media/audio/bgm      (from QuillAndKingdom/)

Moods (about -24 LUFS like the other Quill beds, ducked under the voice in film.tsx):
  fog        C minor, 60 bpm: distant ship's horn, lone telegraph dots, bell buoy — the light in the mist
  winter     F-sharp minor, 76 bpm: low strings, timpani, church bells — Port Arthur, the trap
  shipyard   D minor, 92 bpm: a heavy march of plucked bass, anvil ticks, brass — the fleet on paper
  dogger     B minor, 104 bpm: nervous pizzicato, thuds, high string tremble — the night of the trawlers
  coal       G minor, 84 bpm: shovel rhythm, accordion drone, slow bass — the coal chain
  hellville  E-flat dorian, 56 bpm: heat haze pads, limp accordion, water — two months at anchor
  signal     A minor, 112 bpm: ticking ostinato, telegraph figure, pluck — a different century
  tsushima   C-sharp minor, 126 bpm: timpani and snare, brass calls, driving bass — the battle
  aftershock E minor, 70 bpm: piano, bells, bowed line — mutiny, peace, the trials
  letters    A-flat major, 62 bpm: piano, warm strings, one last far horn — the arithmetic, the letters
"""
import argparse
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, "..", "..", "tools"))
import kathamusic as km  # noqa: E402
from americamusic import fiddle, piano, pluck, snare, ubass  # noqa: E402
from francemusic import accordion, timpani  # noqa: E402
from hkmusic import pizz, shaker, ship_horn, tick, water  # noqa: E402

SR = km.SR
MOODS = {}


def mood(name, bpm, bpb, bars, wet):
    def deco(fn):
        MOODS[name] = dict(bpm=bpm, bpb=bpb, bars=bars, wet=wet, fn=fn)
        return fn
    return deco


def line(L, inst, notes, bar, gain, pan, seed, tag):
    """notes = [(beat, beats, semitones above sa)]"""
    for i, (b, d, m) in enumerate(notes):
        L.add(inst(L.sa + m, d * L.beat * 1.04, seed=seed + i), L.at(bar) + b * L.beat, gain, pan, tag)


def morse(L, bar, beat, pattern, g, pan=0.35, m=26, u=0.125):
    """a telegraph sounder in rhythm: '.' and '-' as short soft tones, u beats per dot"""
    b = beat
    for ch in pattern:
        if ch == " ":
            b += 3 * u
            continue
        d = u if ch == "." else 3 * u
        n = int(d * L.beat * SR)
        t = np.arange(n) / SR
        s = np.sin(2 * np.pi * float(km.midi_hz(L.sa + m)) * t) * km.smooth(t / 0.008) * km.smooth((d * L.beat - t) / 0.02)
        L.add(s, L.at(bar, b), g, pan, "morse")
        b += d + u


@mood("fog", 60, 4, 8, 0.6)
def m_fog(L):
    km.part_pad(L, [[0, 7, 12], [-4, 3, 8], [-2, 5, 10], [0, 7, 14]], 2, 0.06, fc=420, attack=3.4, release=3.4)
    km.part_pad(L, [[-12]], 4, 0.05, fc=140, attack=4.5, release=4.5, tag="sub")
    L.add(ship_horn(L.sa - 24, 5.0), L.at(1, 0), 0.03, -0.4, "horn")
    L.add(ship_horn(L.sa - 22, 4.0), L.at(5, 2), 0.02, 0.45, "horn")
    for bar in (0, 3, 6):
        L.add(km.bell(L.sa + 19), L.at(bar, 3), 0.005, 0.3, "bell")
    morse(L, 2, 1, "... .-", 0.006)
    morse(L, 6, 1, "... .-", 0.006)
    L.add(water(int(L.secs * SR), 3), 0, 0.01, 0.0, "sea")


@mood("winter", 76, 4, 8, 0.44)
def m_winter(L):
    prog = [[0, 3, 7], [-4, 0, 3], [-7, -4, 0], [-5, -1, 2]]
    km.part_pad(L, prog, 2, 0.055, fc=560, attack=1.8, release=2.0)
    for bar in range(L.bars):
        ch = prog[(bar // 2) % 4]
        for i, m in enumerate([ch[0], ch[2], ch[1], ch[2]]):
            L.add(pizz(L.sa - 12 + m, 700 + bar * 4 + i), L.at(bar, i), 0.024, -0.15 if i % 2 else 0.15, "pizz")
        if bar % 2 == 0:
            L.add(timpani(L.sa - 24 + ch[0], 2.2, 720 + bar), L.at(bar, 0), 0.05, 0.0, "timp")
    line(L, fiddle, [(0, 3, 7), (3, 1, 8), (4, 2, 7), (6, 2, 3), (8, 3, 5), (11, 1, 3), (12, 4, 2)], 2, 0.02, 0.12, 740, "vln")
    for b, m in ((0, 12), (4, 7)):
        L.add(km.bell(L.sa + m), L.at(b, 2), 0.007, -0.3, "bell")


@mood("shipyard", 92, 4, 8, 0.3)
def m_shipyard(L):
    prog = [[0, 3, 7], [-2, 2, 5], [-4, 0, 3], [-5, -1, 2]]
    km.part_pad(L, prog, 2, 0.045, fc=680, attack=1.0, release=1.4)
    for bar in range(L.bars):
        ch = prog[(bar // 2) % 4]
        for b, m in ((0, ch[0]), (1.5, ch[0]), (2, ch[2]), (3, ch[1])):
            L.add(ubass(L.sa - 24 + m), L.at(bar, b), 0.055, 0.0, "bass")
        for b in (1, 3):
            L.add(tick(800 + bar * 4 + int(b)), L.at(bar, b), 0.02, 0.35, "anvil")
        L.add(snare(810 + bar, soft=0.5), L.at(bar, 3.5), 0.012, -0.2, "snare")
        if bar % 4 == 2:
            for j, off in enumerate((0, 7)):
                L.add(km.brass(L.sa - 12 + ch[0] + off, 3.4 * L.beat, 830 + bar + j), L.at(bar, 0), 0.014, 0.1, "brass")
    line(L, pluck, [(0, 1, 12), (1, 1, 14), (2, 2, 15), (4, 1, 14), (5, 1, 10), (6, 2, 12)], 4, 0.018, -0.2, 850, "pl")


@mood("dogger", 104, 4, 8, 0.34)
def m_dogger(L):
    prog = [[0, 7], [1, 8], [0, 6], [-1, 6]]
    km.part_pad(L, prog, 2, 0.05, fc=460, attack=0.9, release=1.2)
    for bar in range(L.bars):
        ch = prog[(bar // 2) % 4]
        for b in range(8):
            L.add(pizz(L.sa - 12 + ch[b % 2] + (12 if b % 4 == 3 else 0), 900 + bar * 8 + b), L.at(bar, b * 0.5), 0.02, 0.2 if b % 2 else -0.2, "pizz")
        L.add(km.strike_note(L.sa - 36, 0.5, fc=120, attack=0.006, decay=0.22, seed=920 + bar), L.at(bar, 0), 0.06, 0.0, "thud")
        if bar % 2:
            L.add(km.strike_note(L.sa - 36, 0.5, fc=120, attack=0.006, decay=0.2, seed=940 + bar), L.at(bar, 2.5), 0.045, 0.0, "thud")
    for k in range(4):  # a trembling high string
        for i in range(8):
            L.add(fiddle(L.sa + 19 + (k % 2), 0.24 * L.beat, seed=960 + i), L.at(k * 2 + 1, 2 + i * 0.25), 0.005 + 0.001 * i, -0.3, "trem")
    L.add(ship_horn(L.sa - 24, 3.2), L.at(6, 0), 0.03, 0.4, "horn")


@mood("coal", 84, 4, 8, 0.3)
def m_coal(L):
    prog = [[0, 3, 7], [0, 5, 8], [-2, 3, 5], [0, 3, 7]]
    km.part_pad(L, prog, 2, 0.04, fc=540, attack=1.4, release=1.6)
    for bar in range(L.bars):
        ch = prog[(bar // 2) % 4]
        for b in (0, 2):  # the shovel: scrape + drop
            L.add(shaker(1000 + bar * 4 + b), L.at(bar, b + 0.5), 0.03, 0.3, "scrape")
            L.add(km.strike_note(L.sa - 30, 0.4, fc=160, attack=0.005, decay=0.16, seed=1010 + bar + b), L.at(bar, b + 1), 0.05, -0.1, "drop")
        L.add(ubass(L.sa - 24 + ch[0], 1.4), L.at(bar, 0), 0.06, 0.0, "bass")
        L.add(ubass(L.sa - 24 + ch[2], 0.9), L.at(bar, 2.5), 0.045, 0.0, "bass")
    line(L, accordion, [(0, 3, 0), (3, 1, 2), (4, 2, 3), (6, 2, 2), (8, 4, -2), (12, 4, 0)], 0, 0.016, -0.15, 1040, "acc")
    line(L, accordion, [(0, 3, 7), (3, 1, 8), (4, 2, 7), (6, 2, 5), (8, 8, 3)], 4, 0.014, 0.15, 1050, "acc")


@mood("hellville", 56, 4, 8, 0.56)
def m_hellville(L):
    km.part_pad(L, [[0, 7, 10], [5, 9, 12], [0, 3, 10], [-2, 5, 9]], 2, 0.06, fc=620, fc_bright=900, attack=3.2, release=3.4)
    km.part_pad(L, [[-12]], 4, 0.045, fc=130, attack=5.0, release=5.0, tag="sub")
    line(L, accordion, [(0, 3, 10), (3, 1, 9), (4, 4, 7), (10, 2, 5), (12, 4, 3)], 1, 0.012, 0.2, 1100, "acc")
    line(L, accordion, [(0, 4, 5), (4, 2, 3), (6, 6, 0)], 5, 0.011, -0.2, 1110, "acc")
    for bar in range(0, L.bars, 2):
        L.add(pluck(L.sa - 12 + [0, 5, 0, -2][bar // 2], 2.2, 0.35, 1120 + bar), L.at(bar, 0), 0.026, 0.1, "pl")
        L.add(pluck(L.sa - 5 + [0, 5, 0, -2][bar // 2], 2.0, 0.35, 1130 + bar), L.at(bar, 1.5), 0.018, -0.1, "pl")
    L.add(water(int(L.secs * SR), 8), 0, 0.012, 0.0, "sea")


@mood("signal", 112, 4, 8, 0.28)
def m_signal(L):
    prog = [[0, 3, 7], [0, 5, 9], [-2, 3, 7], [-4, 0, 3]]
    km.part_pad(L, prog, 2, 0.042, fc=900, attack=0.9, release=1.2)
    for bar in range(L.bars):
        ch = prog[(bar // 2) % 4]
        for b in range(8):
            L.add(pluck(L.sa + [ch[0], ch[2], ch[1], ch[2]][b % 4], 0.5, 0.5, 1200 + b), L.at(bar, b * 0.5), 0.012, 0.25 if b % 2 else -0.25, "ost")
        for b in range(4):
            L.add(tick(1220 + bar * 4 + b), L.at(bar, b), 0.012, 0.4, "clock")
        L.add(ubass(L.sa - 24 + ch[0], 0.9), L.at(bar, 0), 0.05, 0.0, "bass")
        L.add(ubass(L.sa - 24 + ch[0], 0.6), L.at(bar, 2.5), 0.035, 0.0, "bass")
        if bar % 2 == 1:
            morse(L, bar, 0, "... .-", 0.005, 0.35, 24)
    line(L, fiddle, [(0, 6, 12), (6, 2, 14), (8, 8, 15)], 4, 0.012, -0.15, 1260, "vln")


@mood("tsushima", 126, 4, 8, 0.3)
def m_tsushima(L):
    prog = [[0, 3, 7], [1, 5, 8], [-2, 1, 5], [-4, 0, 3]]
    km.part_pad(L, prog, 2, 0.045, fc=640, attack=0.6, release=0.9)
    for bar in range(L.bars):
        ch = prog[(bar // 2) % 4]
        L.add(timpani(L.sa - 24 + ch[0], 1.6, 1300 + bar), L.at(bar, 0), 0.07, 0.0, "timp")
        L.add(timpani(L.sa - 24 + ch[0], 1.0, 1310 + bar), L.at(bar, 2.5), 0.05, 0.0, "timp")
        for b in (1, 1.75, 3, 3.5, 3.75):
            L.add(snare(1320 + bar * 5 + int(b * 4), soft=0.7), L.at(bar, b), 0.014, 0.15, "snare")
        for b in range(8):
            L.add(pizz(L.sa - 24 + ch[0] + (12 if b % 4 == 2 else 0), 1340 + bar * 8 + b), L.at(bar, b * 0.5), 0.022, 0.0, "drive")
        if bar % 4 == 0:
            for j, (b, d, m) in enumerate(((0, 1.5, 0), (1.5, 0.5, 0), (2, 2, 3), (4, 3, 7))):
                L.add(km.brass(L.sa - 12 + m, d * L.beat, 1360 + bar + j), L.at(bar, b), 0.018, -0.1, "brass")
    line(L, fiddle, [(0, 2, 12), (2, 2, 13), (4, 3, 12), (7, 1, 8), (8, 4, 7), (12, 4, 5)], 4, 0.014, 0.2, 1380, "vln")


@mood("aftershock", 70, 4, 8, 0.46)
def m_aftershock(L):
    prog = [[0, 3, 7], [-4, 0, 3], [3, 7, 10], [-2, 2, 5]]
    km.part_pad(L, prog, 2, 0.05, fc=600, attack=2.0, release=2.2)
    for bar in range(L.bars):
        ch = prog[(bar // 2) % 4]
        for i, m in enumerate([ch[0] - 12, ch[1], ch[2], ch[1]]):
            L.add(piano(L.sa + m, 1.8, 1400 + bar * 4 + i), L.at(bar, i), 0.02, 0.15 if i % 2 else -0.15, "pno")
        if bar % 4 == 3:
            L.add(km.bell(L.sa + 7), L.at(bar, 2), 0.007, 0.3, "bell")
            L.add(timpani(L.sa - 24, 2.2, 1440 + bar), L.at(bar, 0), 0.035, 0.0, "timp")
    line(L, fiddle, [(0, 4, 12), (4, 3, 10), (7, 1, 8), (8, 8, 7)], 2, 0.015, 0.1, 1460, "vln")


@mood("letters", 62, 4, 12, 0.48)
def m_letters(L):
    chords = [[0, 4, 7], [-3, 0, 4], [5, 9, 12], [-5, 2, 7]]
    km.part_pad(L, chords, 3, 0.05, fc=900, attack=2.4, release=2.6)
    mel = [(0, 4), (1, 7), (2, 9), (3, 7), (4, 5), (5, 4), (6, 9), (7, 12), (8, 9), (9, 7), (10, 4), (11, 2)]
    for bar in range(L.bars):
        ch = chords[(bar // 3) % 4]
        for i, m in enumerate([ch[0] - 12, ch[1], ch[2], ch[1]]):
            L.add(piano(L.sa + m, 2.2, 1500 + bar * 4 + i), L.at(bar, i), 0.018, 0.12 if i % 2 else -0.12, "pno")
    for bar, m in mel:
        L.add(piano(L.sa + 12 + m, 2.6, 1560 + bar), L.at(bar, 0.5), 0.015, 0.2, "mel")
    line(L, fiddle, [(0, 6, 12), (6, 2, 11), (8, 4, 9), (12, 8, 7)], 6, 0.012, -0.1, 1580, "vln")
    L.add(ship_horn(L.sa - 24, 5.0), L.at(9, 0), 0.016, -0.4, "horn")


KEYS = {"fog": 0, "winter": 6, "shipyard": 2, "dogger": 11, "coal": 7, "hellville": 3, "signal": 9, "tsushima": 1, "aftershock": 4, "letters": 8}


def render(name, seed=116):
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
        print(f"{name:10s} {secs:5.1f} s loop  -> {path}  (lufs {km.lufs(loop):.1f})", flush=True)


if __name__ == "__main__":
    main()
