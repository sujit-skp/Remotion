"""Music beds for 001 Why the USA Attacked Cuba (Quill & Kingdom): eleven seamless loops, a score of its own: a Cuban colour
(son clave, claves/woodblock, tres-like plucks, congas, habanera bass) that is quiet in the Reason File scenes, dances in
1950s Havana, tightens into clocks and timpani for 1961-62, and thins to piano and sea at the end. New melodies, keys,
tempi and textures (no motif from another film). Voices come from kathamusic.py and the sibling generators.

    python -P -X utf8 tools/cubamusic.py --out Stories/001_WhyUsaAttackedCuba/media/audio/bgm      (from QuillAndKingdom/)

About -24 LUFS like the other Quill beds, ducked under the voice in film.tsx. Clave = 3-2 son clave over two 4/4 bars.
"""
import argparse, os, sys
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE); sys.path.insert(0, os.path.join(HERE, "..", "..", "tools"))
import kathamusic as km  # noqa: E402
from americamusic import fiddle, piano, pluck, snare, ubass  # noqa: E402
from francemusic import timpani  # noqa: E402
from hkmusic import pizz, shaker, ship_horn, tick, water  # noqa: E402
SR = km.SR
MOODS = {}
CLAVE = ((0, 0), (0, 1.5), (0, 3), (1, 1), (1, 2))


def mood(name, bpm, bars, wet):
    def deco(fn):
        MOODS[name] = dict(bpm=bpm, bpb=4, bars=bars, wet=wet, fn=fn); return fn
    return deco


def line(L, inst, notes, bar, gain, pan, seed, tag):
    for i, (b, d, m) in enumerate(notes):
        L.add(inst(L.sa + m, d * L.beat * 1.04, seed=seed + i), L.at(bar) + b * L.beat, gain, pan, tag)


def clave(L, g, seed, pan=0.35):
    for bar in range(0, L.bars, 2):
        for i, (b, t) in enumerate(CLAVE):
            L.add(tick(seed + bar * 5 + i), L.at(bar + b, t), g, pan, "clave")


def conga(L, bar, beat, g, hi, seed):
    L.add(km.strike_note(L.sa - (17 if hi else 24), 0.35, fc=420 if hi else 240, attack=0.004, decay=0.14, seed=seed), L.at(bar, beat), g, -0.25 if hi else 0.2, "conga")


def habanera(L, prog, g, seed):
    for bar in range(L.bars):
        ch = prog[(bar // 2) % len(prog)]
        for b, m in ((0, ch[0]), (1.5, ch[2]), (2, ch[2] + 12 - 12), (3, ch[1])):
            L.add(ubass(L.sa - 24 + m), L.at(bar, b), g, 0.0, "bass")


def montuno(L, prog, g, seed, inst=pluck, span=(0, 0.5, 1.5, 2.5, 3.5)):
    for bar in range(L.bars):
        ch = prog[(bar // 2) % len(prog)]
        for i, b in enumerate(span):
            m = [ch[0] + 12, ch[1], ch[2], ch[1] + 12, ch[2]][(i + bar) % 5]
            L.add(inst(L.sa + m, 0.6, 0.5, seed + bar * 5 + i) if inst is pluck else inst(L.sa + m, 0.7, seed + bar * 5 + i), L.at(bar, b), g, 0.22 if i % 2 else -0.22, "mont")


@mood("file", 72, 8, 0.5)
def m_file(L):  # C minor: a file is opened; soft clave, plucked question, clock
    prog = [[0, 3, 7], [-4, 0, 3], [5, 8, 12], [-5, -1, 2]]
    km.part_pad(L, prog, 2, 0.055, fc=560, attack=2.2, release=2.4)
    clave(L, 0.008, 100)
    for bar in range(L.bars):
        ch = prog[(bar // 2) % 4]
        L.add(ubass(L.sa - 24 + ch[0], 1.6), L.at(bar, 0), 0.045, 0.0, "bass"); L.add(ubass(L.sa - 24 + ch[2], 0.8), L.at(bar, 2.5), 0.03, 0.0, "bass")
    line(L, pluck, [(0, 1, 12), (1, 1, 15), (2, 2, 14), (6, 1, 12), (7, 1, 8), (8, 2, 7), (12, 1, 8), (13, 3, 11)], 0, 0.02, -0.15, 120, "pl")
    line(L, pluck, [(0, 1, 12), (1, 1, 15), (2, 2, 19), (6, 2, 17), (8, 3, 15), (13, 3, 14)], 4, 0.018, 0.15, 140, "pl")


@mood("apple", 80, 8, 0.44)
def m_apple(L):  # G major: a letter of 1823, parlour piano and one violin
    prog = [[0, 4, 7], [-3, 0, 4], [5, 9, 12], [-5, 2, 7]]
    km.part_pad(L, prog, 2, 0.04, fc=800, attack=1.6, release=1.8)
    for bar in range(L.bars):
        ch = prog[(bar // 2) % 4]
        for i, m in enumerate([ch[0] - 12, ch[1], ch[2], ch[1]]):
            L.add(piano(L.sa + m, 1.6, 200 + bar * 4 + i), L.at(bar, i), 0.02, 0.15 if i % 2 else -0.15, "pno")
    line(L, fiddle, [(0, 3, 7), (3, 1, 9), (4, 2, 11), (6, 2, 7), (8, 3, 9), (11, 1, 7), (12, 4, 4)], 0, 0.014, 0.1, 240, "vln")
    line(L, fiddle, [(0, 2, 12), (2, 2, 14), (4, 3, 16), (7, 1, 14), (8, 4, 12), (12, 4, 7)], 4, 0.013, 0.1, 250, "vln")


@mood("harbour", 88, 8, 0.38)
def m_harbour(L):  # D minor: 1898, a warship in port; timpani, pizzicato, a horn
    prog = [[0, 3, 7], [-2, 2, 5], [-4, 0, 3], [-5, -1, 2]]
    km.part_pad(L, prog, 2, 0.05, fc=580, attack=1.3, release=1.6)
    for bar in range(L.bars):
        ch = prog[(bar // 2) % 4]
        for b in range(8):
            L.add(pizz(L.sa - 12 + [ch[0], ch[2], ch[1], ch[2]][b % 4], 300 + bar * 8 + b), L.at(bar, b * 0.5), 0.017, 0.2 if b % 2 else -0.2, "pizz")
        if bar % 2 == 0:
            L.add(timpani(L.sa - 24 + ch[0], 2.0, 340 + bar), L.at(bar, 0), 0.05, 0.0, "timp"); L.add(timpani(L.sa - 24 + ch[0], 1.0, 350 + bar), L.at(bar, 3.5), 0.03, 0.0, "timp")
    L.add(ship_horn(L.sa - 24, 3.6), L.at(3, 0), 0.02, 0.4, "horn")
    line(L, fiddle, [(0, 3, 12), (3, 1, 14), (4, 4, 15), (8, 2, 14), (10, 2, 10), (12, 4, 11)], 4, 0.014, 0.1, 360, "vln")


@mood("habanera", 76, 8, 0.42)
def m_habanera(L):  # A minor: independence with a string attached; slow habanera
    prog = [[0, 3, 7], [5, 8, 12], [-5, -1, 2], [0, 3, 7]]
    km.part_pad(L, prog, 2, 0.045, fc=620, attack=1.8, release=2.0)
    habanera(L, prog, 0.05, 400); clave(L, 0.006, 410)
    line(L, fiddle, [(0, 1.5, 12), (1.5, 0.5, 11), (2, 2, 12), (4, 1.5, 15), (5.5, 0.5, 14), (6, 2, 12), (8, 1.5, 8), (9.5, 0.5, 7), (10, 2, 5), (12, 4, 7)], 0, 0.015, 0.12, 430, "vln")
    line(L, pluck, [(0, 1, 19), (1.5, 0.5, 17), (2, 2, 15), (4, 1, 14), (6, 2, 11), (8, 2, 12)], 4, 0.018, -0.2, 450, "pl")


@mood("playground", 116, 8, 0.24)
def m_playground(L):  # F major: 1950s Havana, a cha-cha with congas and brass
    prog = [[0, 4, 7], [5, 9, 12], [-5, -1, 5], [0, 4, 9]]
    km.part_pad(L, prog, 2, 0.03, fc=900, attack=0.6, release=0.9)
    clave(L, 0.012, 500); montuno(L, prog, 0.016, 520, piano)
    for bar in range(L.bars):
        ch = prog[(bar // 2) % 4]
        for b, m in ((0, ch[0]), (1.5, ch[2]), (3, ch[0] + 12)):
            L.add(ubass(L.sa - 24 + m), L.at(bar, b), 0.05, 0.0, "bass")
        for b, h in ((1, True), (2, True), (3, False), (3.5, False)):
            conga(L, bar, b, 0.04, h, 560 + bar * 4 + int(b * 2))
        for b in range(4):
            L.add(shaker(600 + bar * 4 + b), L.at(bar, b + 0.5), 0.012, 0.3, "shk")
        if bar in (3, 7):
            for j, (b, m) in enumerate(((0, 12), (0.5, 12), (1.5, 16), (2, 14))):
                L.add(km.brass(L.sa - 12 + m, 0.4 * L.beat, 620 + bar + j), L.at(bar, b), 0.012, 0.1, "brass")


@mood("nose", 108, 8, 0.3)
def m_nose(L):  # B minor: 1961, a cover story; sneaking bass, clave as a clock, brushed snare
    prog = [[0, 3, 7], [0, 3, 8], [-2, 3, 5], [-1, 2, 6]]
    km.part_pad(L, prog, 2, 0.042, fc=520, attack=0.9, release=1.2)
    clave(L, 0.011, 700)
    for bar in range(L.bars):
        ch = prog[(bar // 2) % 4]
        for b, m in ((0, 0), (1, 3), (2, 7), (2.5, 6), (3, 5)):
            L.add(pizz(L.sa - 24 + ch[0] + m, 720 + bar * 5 + int(b * 2)), L.at(bar, b), 0.03, 0.0, "bass")
        for b in (1, 3):
            L.add(snare(760 + bar * 2 + b, soft=0.4), L.at(bar, b), 0.008, 0.2, "brush")
    line(L, pluck, [(0.5, 0.5, 12), (1, 0.5, 15), (1.5, 1.5, 18), (4.5, 0.5, 17), (5, 0.5, 15), (5.5, 2, 12)], 2, 0.016, -0.2, 780, "pl")
    line(L, fiddle, [(0, 4, 12), (4, 4, 11), (8, 6, 14)], 4, 0.01, 0.2, 790, "vln")


@mood("october", 120, 8, 0.32)
def m_october(L):  # E minor: thirteen days; ticking, low drum, rising strings
    prog = [[0, 3, 7], [1, 5, 8], [-2, 1, 5], [0, 3, 6]]
    km.part_pad(L, prog, 2, 0.05, fc=700, attack=1.2, release=1.4)
    for bar in range(L.bars):
        ch = prog[(bar // 2) % 4]
        for b in range(8):
            L.add(tick(800 + bar * 8 + b), L.at(bar, b * 0.5), 0.011 if b % 2 == 0 else 0.005, 0.35, "clock")
        for b in (0, 1.5):
            L.add(km.strike_note(L.sa - 36, 0.5, fc=130, attack=0.006, decay=0.24, seed=870 + bar * 2), L.at(bar, b), 0.06, 0.0, "pulse")
        L.add(ubass(L.sa - 24 + ch[0], 1.5), L.at(bar, 2.5), 0.035, 0.0, "bass")
        if bar % 4 == 3:
            L.add(timpani(L.sa - 24 + ch[0], 2.0, 890 + bar), L.at(bar, 2), 0.045, 0.0, "timp")
    line(L, fiddle, [(0, 8, 7), (8, 8, 8), (16, 8, 10), (24, 8, 11)], 0, 0.012, -0.15, 900, "vln")


@mood("drawer", 66, 8, 0.5)
def m_drawer(L):  # E-flat major: the uncashed cheques; wry music-box piano over a slow habanera
    prog = [[0, 4, 7], [-3, 0, 4], [2, 5, 9], [-5, -1, 5]]
    km.part_pad(L, prog, 2, 0.045, fc=760, attack=2.0, release=2.2)
    habanera(L, prog, 0.036, 1000)
    line(L, piano, [(0, 1, 16), (1, 1, 19), (2, 2, 16), (4, 1, 12), (5, 1, 16), (6, 2, 12), (8, 1, 14), (9, 1, 17), (10, 2, 14), (12, 3, 11)], 0, 0.02, 0.15, 1020, "pno")
    line(L, piano, [(0, 1, 19), (1, 1, 24), (2, 2, 19), (4, 2, 16), (6, 2, 12), (8, 2, 17), (10, 2, 14), (12, 4, 12)], 4, 0.018, -0.15, 1040, "pno")


@mood("planes", 92, 8, 0.4)
def m_planes(L):  # F-sharp minor: 1980-1996, boats and small planes; water, plucks, a falling line
    prog = [[0, 3, 7], [-4, 0, 3], [3, 7, 10], [-2, 2, 5]]
    km.part_pad(L, prog, 2, 0.05, fc=640, attack=1.5, release=1.8); montuno(L, prog, 0.012, 1100)
    for bar in range(L.bars):
        L.add(ubass(L.sa - 24 + prog[(bar // 2) % 4][0], 1.8), L.at(bar, 0), 0.05, 0.0, "bass"); conga(L, bar, 2.5, 0.025, False, 1150 + bar)
    line(L, fiddle, [(0, 4, 15), (4, 4, 14), (8, 4, 10), (12, 4, 7)], 4, 0.014, 0.12, 1170, "vln")
    L.add(water(int(L.secs * SR), 5), 0, 0.008, 0.0, "sea")


@mood("blackout", 60, 8, 0.58)
def m_blackout(L):  # C-sharp minor: the lights go out; sub drone, far bell, sparse piano
    km.part_pad(L, [[0, 7, 12], [-4, 3, 8], [-2, 5, 10], [-5, 2, 7]], 2, 0.055, fc=420, attack=3.2, release=3.2)
    km.part_pad(L, [[-12]], 4, 0.045, fc=130, attack=4.5, release=4.5, tag="sub")
    line(L, piano, [(0, 3, 12), (3, 1, 15), (6, 4, 14), (12, 4, 10)], 1, 0.02, 0.15, 1200, "pno")
    line(L, piano, [(0, 3, 7), (3, 1, 8), (6, 6, 3)], 5, 0.018, -0.15, 1210, "pno")
    for bar in (3, 7):
        L.add(km.bell(L.sa + 12), L.at(bar, 2), 0.005, 0.35, "bell")


@mood("ninety", 70, 12, 0.48)
def m_ninety(L):  # A-flat major: ninety miles of water; piano, warm strings, soft clave, sea
    prog = [[0, 4, 7], [-3, 0, 4], [5, 9, 12], [-5, 2, 7]]
    km.part_pad(L, prog, 3, 0.05, fc=880, attack=2.2, release=2.4); clave(L, 0.005, 1300)
    for bar in range(L.bars):
        ch = prog[(bar // 3) % 4]
        for i, m in enumerate([ch[0] - 12, ch[1], ch[2], ch[1]]):
            L.add(piano(L.sa + m, 2.0, 1320 + bar * 4 + i), L.at(bar, i), 0.018, 0.12 if i % 2 else -0.12, "pno")
    line(L, fiddle, [(0, 4, 16), (4, 4, 14), (8, 6, 12), (16, 4, 9), (20, 4, 12), (24, 8, 11), (36, 8, 12)], 0, 0.013, 0.1, 1400, "vln")
    L.add(water(int(L.secs * SR), 9), 0, 0.01, 0.0, "sea")


KEYS = {"file": 0, "apple": 7, "harbour": 2, "habanera": 9, "playground": 5, "nose": 11, "october": 4, "drawer": 3, "planes": 6, "blackout": 1, "ninety": 8}


def render(name, seed=201):
    spec, key = MOODS[name], KEYS[name]
    L = km.Loop(spec["bpm"], spec["bpb"], spec["bars"], 60 + key if key <= 6 else 48 + key, seed * 1000 + sorted(MOODS).index(name))
    spec["fn"](L)
    loop = km.post(L.folded(), spec["wet"]); loop *= 10 ** ((-24 - km.lufs(loop)) / 20)
    return km.limit(loop, -3.0), L.secs


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--out", required=True); ap.add_argument("--only", nargs="*"); a = ap.parse_args()
    os.makedirs(a.out, exist_ok=True)
    for name in a.only or list(MOODS):
        loop, secs = render(name); path = os.path.join(a.out, f"{name}.wav"); km.write_wav(path, loop.astype(np.float32))
        print(f"{name:10s} {secs:5.1f} s loop (lufs {km.lufs(loop):.1f}, peak {20 * np.log10(np.abs(loop).max()):.1f} dB)", flush=True)
