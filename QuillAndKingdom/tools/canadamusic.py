"""Music beds for 002 Every Time America Tried to Take Canada (Quill & Kingdom): twelve seamless loops, a score of its own:
a small northern band (fiddle, plucked strings, piano, bass, field drum) whose tunes follow the letters: courtly in 1774, a
march in 1812, a cold air for the windmill, a silly walk for the pig, a jig for the Fenians, a train for the railway, a rag for
1911, tiptoe for the war plans, a sea air for Newfoundland, a restless pulse for the phone, and a wide hymn at the Peace Arch.
All melodies are new (no quoted folk tune, no motif from another film). Voices come from kathamusic.py and sibling generators.

    python -P -X utf8 tools/canadamusic.py --out Stories/002_AmericaTriedToTakeCanada/media/audio/bgm   (from QuillAndKingdom/)

About -24 LUFS like the other Quill beds, ducked under the voice in film.tsx.
"""
import argparse, os, sys
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE); sys.path.insert(0, os.path.join(HERE, "..", "..", "tools"))
import kathamusic as km  # noqa: E402
from americamusic import brush, fiddle, piano, pluck, snare, ubass  # noqa: E402
from francemusic import harpsichord, timpani  # noqa: E402
from hkmusic import pizz, shaker, tick, water  # noqa: E402
SR = km.SR
MOODS = {}


def mood(name, key, bpm, bpb, bars, wet):
    def deco(fn):
        MOODS[name] = dict(key=key, bpm=bpm, bpb=bpb, bars=bars, wet=wet, fn=fn); return fn
    return deco


def line(L, inst, notes, bar, gain, pan, seed, tag):
    for i, (b, d, m) in enumerate(notes):
        L.add(inst(L.sa + m, d * L.beat * 1.04, seed=seed + i), L.at(bar) + b * L.beat, gain, pan, tag)


def bass(L, prog, each, beats, g):
    for bar in range(L.bars):
        ch = prog[(bar // each) % len(prog)]
        for b, i in beats:
            L.add(ubass(L.sa - 24 + ch[i], 1.2), L.at(bar, b), g, 0.0, "bass")


def comp(L, prog, each, inst, beats, g, seed, up=0):
    for bar in range(L.bars):
        ch = prog[(bar // each) % len(prog)]
        for j, b in enumerate(beats):
            L.add(inst(L.sa + up + ch[(j + bar) % 3], 0.8, seed=seed + bar * 9 + j), L.at(bar, b), g, 0.22 if j % 2 else -0.22, "comp")


pz = lambda m, d=0, seed=0: pizz(m, seed)


@mood("sign", 2, 84, 4, 8, 0.42)
def m_sign(L):  # D minor: a secret road; walking bass, plucked question, a clock
    prog = [[0, 3, 7], [-2, 2, 5], [-4, 0, 3], [-5, -1, 2]]
    km.part_pad(L, prog, 2, 0.05, fc=600, attack=1.8, release=2.0); bass(L, prog, 2, ((0, 0), (1.5, 2), (3, 1)), 0.045)
    for bar in range(L.bars):
        for b in (1, 3): L.add(tick(100 + bar * 2 + b), L.at(bar, b), 0.009, 0.3, "tick")
    line(L, pluck, [(0, 1, 12), (1, .5, 14), (1.5, 1.5, 15), (4, 1, 14), (5, 2, 10), (8, 1, 8), (9, 1, 12), (10, 2, 15), (12, 3, 14)], 0, 0.019, -0.15, 110, "pl")
    line(L, fiddle, [(0, 3, 19), (3, 1, 17), (4, 4, 14), (8, 3, 15), (11, 1, 12), (12, 4, 11)], 4, 0.012, 0.15, 130, "vln")


@mood("quill", 7, 92, 3, 16, 0.44)
def m_quill(L):  # G major: a polite letter of 1774, a small minuet that sours in the last bars
    prog = [[0, 4, 7], [5, 9, 12], [-3, 0, 4], [-5, 2, 7]]
    km.part_pad(L, prog, 2, 0.03, fc=760, attack=1.0, release=1.2); comp(L, prog, 2, harpsichord, (0, 1, 2), 0.013, 200, -12); bass(L, prog, 2, ((0, 0),), 0.04)
    line(L, harpsichord, [(0, 1, 19), (1, 1, 16), (2, 1, 19), (3, 2, 21), (5, 1, 19), (6, 1, 17), (7, 1, 16), (8, 1, 14), (9, 3, 16), (12, 1, 12), (13, 1, 14), (14, 1, 16), (15, 2, 19), (17, 1, 16), (18, 2, 14), (20, 1, 12), (21, 3, 14)], 0, 0.016, 0.1, 230, "hc")
    line(L, fiddle, [(0, 3, 16), (3, 3, 17), (6, 3, 14), (9, 3, 12), (12, 3, 12), (15, 3, 11), (18, 2, 9), (20, 1, 8), (21, 3, 7)], 8, 0.013, -0.12, 260, "vln")


@mood("march", 9, 104, 4, 8, 0.32)
def m_march(L):  # A minor: a mere matter of marching; field drum, low strings, a fife-like fiddle that stumbles
    prog = [[0, 3, 7], [-2, 2, 5], [0, 3, 7], [-5, -1, 2]]
    km.part_pad(L, prog, 2, 0.042, fc=600, attack=0.9, release=1.2); bass(L, prog, 2, ((0, 0), (2, 2)), 0.05)
    for bar in range(L.bars):
        for b, s in ((0, .8), (1, .45), (1.5, .4), (2, .7), (3, .45), (3.25, .3), (3.5, .4)): L.add(snare(300 + bar * 8 + int(b * 4), soft=s), L.at(bar, b), 0.009, 0.15, "drum")
        if bar % 4 == 0: L.add(timpani(L.sa - 24, 1.8, 360 + bar), L.at(bar, 0), 0.04, 0.0, "timp")
    line(L, fiddle, [(0, 1, 12), (1, .5, 14), (1.5, .5, 15), (2, 1, 19), (3, 1, 15), (4, 1, 14), (5, 1, 10), (6, 2, 14), (8, 1, 12), (9, .5, 14), (9.5, .5, 15), (10, 1, 17), (11, 1, 15), (12, 3, 11)], 0, 0.013, 0.1, 380, "vln")
    line(L, pluck, [(0, 1, 7), (2, 1, 3), (4, 1, 5), (6, 1, 2), (8, 1, 3), (10, 1, 0), (12, 2, -1)], 4, 0.02, -0.2, 400, "pl")


@mood("windmill", 1, 66, 4, 8, 0.56)
def m_windmill(L):  # C-sharp minor: the romantic at the windmill; turning plucks, a lonely fiddle, one bell
    prog = [[0, 3, 7], [-4, 0, 3], [-2, 2, 5], [-5, -2, 2]]
    km.part_pad(L, prog, 2, 0.05, fc=560, attack=2.4, release=2.6); comp(L, prog, 2, pluck, (0, .5, 1, 1.5, 2, 2.5, 3, 3.5), 0.009, 500); bass(L, prog, 2, ((0, 0),), 0.04)
    line(L, fiddle, [(0, 3, 12), (3, 1, 14), (4, 4, 15), (8, 2, 14), (10, 2, 10), (12, 4, 7), (16, 3, 19), (19, 1, 17), (20, 4, 15), (24, 3, 14), (27, 1, 12), (28, 4, 10)], 0, 0.014, 0.1, 540, "vln")
    L.add(km.bell(L.sa + 12), L.at(6, 2), 0.005, 0.35, "bell")


@mood("pig", 5, 112, 4, 8, 0.24)
def m_pig(L):  # F major: one pig against two navies; oom-pah bass, tiptoe pizzicato, cheeky grace notes
    prog = [[0, 4, 7], [-5, 2, 5], [5, 9, 12], [-5, -1, 2]]
    bass(L, prog, 2, ((0, 0), (2, 2)), 0.055); comp(L, prog, 2, pz, (1, 1.02, 3, 3.02), 0.02, 600)
    km.part_pad(L, prog, 2, 0.02, fc=900, attack=0.5, release=0.7)
    line(L, pz, [(0, .5, 12), (.5, .5, 13), (1, 1, 14), (2, 1, 12), (3, 1, 9), (4, .5, 7), (4.5, .5, 9), (5, 1, 11), (6, 2, 7), (8, .5, 17), (8.5, .5, 16), (9, 1, 17), (10, 1, 14), (11, 1, 12), (12, .5, 11), (12.5, .5, 12), (13, 1, 14), (14, 2, 7)], 0, 0.03, 0.1, 640, "pz")
    line(L, pluck, [(0, .5, 24), (1, .5, 21), (2, 1, 19), (4, .5, 23), (5, .5, 19), (6, 1, 17), (8, .5, 21), (9, .5, 24), (10, 1, 21), (12, 1, 19), (13, .5, 18), (13.5, 1.5, 19)], 4, 0.018, -0.2, 660, "pl")


@mood("green", 4, 108, 3, 16, 0.32)
def m_green(L):  # E dorian: an army without a country; a jig in three, drone under it
    prog = [[0, 3, 7], [-2, 2, 5], [0, 3, 7], [3, 7, 10]]
    km.part_pad(L, [[0, 7, 12]], 16, 0.035, fc=520, attack=2, release=2); bass(L, prog, 2, ((0, 0), (1.5, 2)), 0.045); comp(L, prog, 2, pluck, (0, 1, 2), 0.013, 700)
    for bar in range(L.bars): L.add(km.strike_note(L.sa - 30, 0.4, fc=170, attack=0.005, decay=0.18, seed=720 + bar), L.at(bar, 0), 0.05, 0.0, "bodhran")
    line(L, fiddle, [(0, .5, 12), (.5, .5, 14), (1, 1, 15), (2, 1, 19), (3, 1, 17), (4, .5, 15), (4.5, .5, 14), (5, 1, 12), (6, 1, 10), (7, 1, 14), (8, 1, 17), (9, 2, 15), (11, 1, 14), (12, .5, 12), (12.5, .5, 14), (13, 1, 15), (14, 1, 19), (15, 1, 22), (16, 1, 21), (17, 1, 19), (18, 1, 15), (19, 1, 14), (20, 1, 10), (21, 3, 12)], 0, 0.013, 0.12, 740, "vln")
    line(L, pluck, [(0, 2, 7), (2, 1, 10), (3, 3, 12), (6, 2, 10), (8, 1, 5), (9, 3, 7), (12, 2, 7), (14, 1, 10), (15, 3, 15), (18, 2, 14), (20, 1, 10), (21, 3, 7)], 8, 0.018, -0.15, 780, "pl")


@mood("rails", 0, 120, 4, 8, 0.3)
def m_rails(L):  # C major: a hurry to reach the sea; train shuffle, piano ostinato, a rising tune
    prog = [[0, 4, 7], [-3, 0, 4], [5, 9, 12], [-5, 2, 7]]
    km.part_pad(L, prog, 2, 0.032, fc=820, attack=1.0, release=1.2); comp(L, prog, 2, piano, (0, .5, 1, 1.5, 2, 2.5, 3, 3.5), 0.011, 800); bass(L, prog, 2, ((0, 0), (2, 2)), 0.05)
    for bar in range(L.bars):
        for b in range(8): L.add(brush(830 + bar * 8 + b), L.at(bar, b * .5), 0.008 if b % 2 else 0.004, 0.25, "train")
    line(L, fiddle, [(0, 2, 7), (2, 2, 12), (4, 3, 16), (7, 1, 14), (8, 2, 12), (10, 2, 9), (12, 4, 14), (16, 2, 12), (18, 2, 16), (20, 3, 19), (23, 1, 16), (24, 2, 17), (26, 2, 14), (28, 4, 12)], 0, 0.013, 0.1, 880, "vln")


@mood("prairie", 10, 96, 4, 8, 0.26)
def m_prairie(L):  # B-flat major: 1911, wheat and flags; a slow rag on an old piano
    prog = [[0, 4, 7], [-3, 1, 4], [2, 5, 9], [-5, -1, 5]]
    bass(L, prog, 2, ((0, 0), (2, 2)), 0.05); comp(L, prog, 2, piano, (1, 1.01, 3, 3.01), 0.017, 900); km.part_pad(L, prog, 2, 0.02, fc=800, attack=0.6, release=0.9)
    line(L, piano, [(0, .5, 16), (.5, 1, 19), (1.5, .5, 16), (2, 1, 12), (3.5, 1, 13), (4.5, .5, 16), (5, 1.5, 13), (8, .5, 14), (8.5, 1, 17), (9.5, .5, 21), (10, 1, 17), (11.5, 1, 11), (12.5, .5, 14), (13, 2, 17)], 0, 0.022, 0.12, 930, "pno")
    line(L, piano, [(0, .5, 24), (.5, 1, 19), (1.5, .5, 16), (2, 1.5, 19), (4, .5, 21), (4.5, 1, 16), (5.5, 2, 13), (8, .5, 17), (8.5, 1, 14), (9.5, .5, 9), (10, 1.5, 14), (12, 1, 11), (13, 2, 7)], 4, 0.02, -0.12, 960, "pno")


@mood("drawer", 11, 100, 4, 8, 0.3)
def m_drawer(L):  # B minor: two secret plans in two drawers; tiptoe bass, muted pizzicato in canon
    prog = [[0, 3, 7], [1, 5, 8], [-2, 2, 5], [-1, 2, 6]]
    km.part_pad(L, prog, 2, 0.036, fc=520, attack=1.0, release=1.2)
    for bar in range(L.bars):
        r = prog[(bar // 2) % 4][0]
        for b, m in ((0, 0), (1, 7), (2, 3), (3, 6), (3.5, 5)): L.add(pizz(L.sa - 24 + r + m, 1000 + bar * 5 + int(b)), L.at(bar, b), 0.032, 0.0, "bass")
        for b in (.5, 1.5, 2.5, 3.5): L.add(shaker(1040 + bar * 4 + int(b)), L.at(bar, b), 0.006, 0.3, "shk")
    t = [(0, .5, 12), (.5, .5, 14), (1, 1, 15), (2.5, .5, 14), (3, 1, 11), (4, .5, 13), (4.5, .5, 15), (5, 1.5, 17), (8, .5, 14), (8.5, .5, 12), (9, 1, 10), (10.5, .5, 14), (11, 1, 17), (12, 3, 14)]
    line(L, pz, t, 0, 0.026, 0.25, 1060, "pz"); line(L, pluck, [(b + 1, d, m - 12) for b, d, m in t], 4, 0.018, -0.25, 1080, "pl")


@mood("atlantic", 3, 72, 3, 16, 0.5)
def m_atlantic(L):  # E-flat major: an island makes up its mind; a slow sea air
    prog = [[0, 4, 7], [-3, 0, 4], [5, 9, 12], [-5, 2, 5]]
    km.part_pad(L, prog, 4, 0.045, fc=760, attack=2.0, release=2.2); comp(L, prog, 4, pluck, (0, 1, 2), 0.012, 1100); bass(L, prog, 4, ((0, 0),), 0.036)
    line(L, fiddle, [(0, 2, 7), (2, 1, 9), (3, 3, 12), (6, 2, 14), (8, 1, 12), (9, 3, 9), (12, 2, 7), (14, 1, 4), (15, 3, 7), (18, 5, 9), (24, 2, 12), (26, 1, 14), (27, 3, 16), (30, 2, 14), (32, 1, 12), (33, 3, 9), (36, 2, 11), (38, 1, 9), (39, 3, 7), (42, 5, 12)], 0, 0.013, 0.1, 1130, "vln")
    L.add(water(int(L.secs * SR), 12), 0, 0.009, 0.0, "sea")


@mood("phone", 6, 108, 4, 8, 0.36)
def m_phone(L):  # F-sharp minor: the newest letter; a dry pulse, short piano pings, long strings
    prog = [[0, 3, 7], [-4, 0, 3], [-2, 2, 5], [0, 3, 8]]
    km.part_pad(L, prog, 2, 0.045, fc=680, attack=1.0, release=1.3)
    for bar in range(L.bars):
        r = prog[(bar // 2) % 4][0]
        for b in (0, .75, 1.5, 2.5): L.add(km.strike_note(L.sa - 24 + r, 0.4, fc=230, attack=0.006, decay=0.2, seed=1200 + bar * 4 + int(b * 4)), L.at(bar, b), 0.05, 0.0, "pulse")
        for b in (1, 3): L.add(tick(1240 + bar * 2 + b), L.at(bar, b), 0.008, 0.3, "tick")
    line(L, piano, [(0, .5, 24), (.75, .5, 19), (3, .5, 24), (4, .5, 20), (4.75, 1, 15), (8, .5, 22), (8.75, .5, 17), (11, .5, 22), (12, .5, 20), (12.75, 1, 19)], 0, 0.016, 0.2, 1260, "pno")
    line(L, fiddle, [(0, 8, 12), (8, 8, 11), (16, 8, 10), (24, 8, 8)], 0, 0.011, -0.15, 1290, "vln")


@mood("arch", 8, 76, 4, 12, 0.5)
def m_arch(L):  # A-flat major: a white arch with a foot in each country; piano, warm strings, a wide tune
    prog = [[0, 4, 7], [-3, 0, 4], [5, 9, 12], [-5, 2, 7]]
    km.part_pad(L, prog, 3, 0.05, fc=900, attack=2.0, release=2.4); bass(L, prog, 3, ((0, 0),), 0.036)
    comp(L, prog, 3, piano, (0, 1, 2, 3), 0.015, 1300)
    line(L, fiddle, [(0, 3, 7), (3, 1, 9), (4, 4, 12), (8, 4, 11), (12, 3, 9), (15, 1, 7), (16, 4, 4), (20, 4, 7), (24, 3, 12), (27, 1, 14), (28, 4, 17), (32, 4, 16), (36, 4, 14), (40, 8, 12)], 0, 0.014, 0.1, 1360, "vln")


def render(name, seed=311):
    s = MOODS[name]
    L = km.Loop(s["bpm"], s["bpb"], s["bars"], 60 + s["key"] if s["key"] <= 6 else 48 + s["key"], seed * 1000 + sorted(MOODS).index(name))
    s["fn"](L)
    loop = km.post(L.folded(), s["wet"]); loop *= 10 ** ((-24 - km.lufs(loop)) / 20)
    return km.limit(loop, -3.0), L.secs


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--out", required=True); ap.add_argument("--only", nargs="*"); a = ap.parse_args()
    os.makedirs(a.out, exist_ok=True)
    for name in a.only or list(MOODS):
        loop, secs = render(name); path = os.path.join(a.out, f"{name}.wav"); km.write_wav(path, loop.astype(np.float32))
        print(f"{name:10s} {secs:5.1f} s loop (lufs {km.lufs(loop):.1f}, peak {20 * np.log10(np.abs(loop).max()):.1f} dB)", flush=True)
