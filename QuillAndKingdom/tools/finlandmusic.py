"""Music beds for 003 Why Didn't Stalin Just Take Finland? (Quill & Kingdom): seventeen seamless loops, one per chapter.
One new parade tune (PARADE) travels through the film: jaunty at the start, frozen on Raate Road, a stiff waltz for Zhdanov, out in
the open at the 1952 Games, and at last played properly by a small chamber group. Kantele, fiddle, cornet, squeezebox, piano, drums.
All melodies are new: no folk tune, no anthem, nothing from Shostakovich, Sibelius or the march of the men of Pori is quoted.

    python -P -X utf8 tools/finlandmusic.py --out Stories/003_WhyStalinDidNotTakeFinland/media/audio/bgm [--only parade map]

About -24 LUFS like the other Quill beds, ducked under the voice in film.tsx.
"""
import argparse, os, sys
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE); sys.path.insert(0, os.path.join(HERE, "..", "..", "tools"))
import kathamusic as km  # noqa: E402
from americamusic import brush, fiddle, piano, snare, ubass  # noqa: E402
from francemusic import accordion, timpani  # noqa: E402
from hkmusic import pizz, shaker, tick  # noqa: E402
from indiamusic import reed  # noqa: E402
SR = km.SR; sm = km.smooth
MOODS = {}


def mood(name, key, bpm, bpb, bars, wet):
    def deco(fn):
        MOODS[name] = dict(key=key, bpm=bpm, bpb=bpb, bars=bars, wet=wet, fn=fn); return fn
    return deco


def kantele(m, d=0, seed=0):
    """Finnish zither: thin steel strings, a soft finger, a long ring that beats slightly."""
    f = float(km.midi_hz(m)); n = int(2.6 * SR); t = np.arange(n) / SR; s = np.zeros(n); r = np.random.default_rng(seed)
    for k in range(1, 12):
        fk = f * k * (1 + 0.00025 * k * k)
        if fk > 9000: break
        s += (np.sin(2 * np.pi * fk * t + r.uniform(0, 6)) + 0.6 * np.sin(2 * np.pi * fk * 1.0011 * t)) * np.exp(-t * (0.9 + 0.55 * k)) / k ** 1.15
    return s * sm(t / 0.003) * sm((2.6 - t) / 0.3) / 2.2


def cornet(m, d, seed=0):
    """A small bandsman's cornet: warm, a little vibrato, tongued starts."""
    f = float(km.midi_hz(m)); n = int(max(d, 0.12) * SR); t = np.arange(n) / SR
    v = 1 + 0.004 * np.sin(2 * np.pi * 5.4 * t + seed) * sm((t - 0.3) / 0.3)
    s = km.osc(km.table("horn", round(f, 1), 1900), km.phase_of(f * v, 0.0))
    return s * sm(t / 0.025) * (0.72 + 0.28 * np.exp(-t / 0.12)) * sm((t[-1] + 1 / SR - t) / 0.07)


def cello(m, d, seed=0):
    return fiddle(m, d, seed=seed, vib=4.6)


pz = lambda m, d=0, seed=0: pizz(m, seed)
pn = lambda m, d=1.6, seed=0: piano(m, max(d, 1.2), seed)


def line(L, inst, notes, bar, gain, pan, seed, tag, up=0, minor=False):
    q = {4: 3, 9: 8, 11: 10, 16: 15, 21: 20}
    for i, (b, d, m) in enumerate(notes):
        L.add(inst(L.sa + up + (q.get(m, m) if minor else m), d * L.beat * 1.04, seed=seed + i), L.at(bar) + b * L.beat, gain, pan, tag)


def bass(L, prog, each, beats, g):
    for bar in range(L.bars):
        ch = prog[(bar // each) % len(prog)]
        for b, i in beats: L.add(ubass(L.sa - 24 + ch[i], 1.2), L.at(bar, b), g, 0.0, "bass")


def comp(L, prog, each, inst, beats, g, seed, up=0):
    for bar in range(L.bars):
        ch = prog[(bar // each) % len(prog)]
        for j, b in enumerate(beats): L.add(inst(L.sa + up + ch[(j + bar) % 3], 0.8, seed=seed + bar * 9 + j), L.at(bar, b), g, 0.22 if j % 2 else -0.22, "comp")


def drums(L, pat, g, seed, pan=0.15, every=1):
    for bar in range(0, L.bars, every):
        for j, (b, s) in enumerate(pat): L.add(snare(seed + bar * 11 + j, soft=s), L.at(bar, b), g, pan, "drum")


def timp(L, bars, beat, g, seed, m=0):
    for bar in bars: L.add(timpani(L.sa - 24 + m, 2.0, seed + bar), L.at(bar, beat), g, 0.0, "timp")


def ticks(L, beats, g, seed):
    for bar in range(L.bars):
        for j, b in enumerate(beats): L.add(tick(seed + bar * 7 + j), L.at(bar, b), g, 0.3, "tick")


# the parade tune, four bars of four, in the major; line(..., minor=True) darkens it
PARADE = [(0, 1, 7), (1, .5, 4), (1.5, .5, 5), (2, 1, 7), (3, 1, 12), (4, 1, 11), (5, .5, 9), (5.5, .5, 7), (6, 2, 9), (8, 1, 5), (9, .5, 7), (9.5, .5, 9), (10, 1, 7), (11, 1, 4), (12, 1, 2), (13, .5, 4), (13.5, .5, 2), (14, 2, 0)]
ANSWER = [(0, 1.5, 4), (1.5, .5, 5), (2, 2, 7), (4, 1.5, 2), (5.5, .5, 4), (6, 2, 5), (8, 1, 9), (9, 1, 12), (10, 1, 11), (11, 1, 7), (12, 1, 5), (13, 1, 2), (14, 2, 0)]
PP = [[0, 4, 7], [-5, -1, 2], [5, 9, 12], [0, 4, 7]]
PM = [[0, 3, 7], [-5, -2, 2], [5, 8, 12], [0, 3, 7]]


@mood("parade", 0, 104, 4, 16, 0.3)
def m_parade(L):  # C major: music ordered in advance; a small, very sure of itself band
    bass(L, PP, 1, ((0, 0), (2, 2)), 0.05); comp(L, PP, 1, pz, (1, 1.02, 3, 3.02), 0.018, 10); km.part_pad(L, PP, 1, 0.018, fc=800, attack=.5, release=.7)
    drums(L, ((0, .5), (1, .35), (1.5, .3), (2, .5), (3, .35), (3.5, .3)), 0.006, 40)
    line(L, cornet, PARADE, 0, 0.02, 0.1, 80, "cor"); line(L, kantele, ANSWER, 4, 0.03, -0.2, 110, "kan", up=12)
    line(L, cornet, PARADE, 8, 0.02, 0.1, 140, "cor"); line(L, fiddle, ANSWER, 8, 0.008, -0.2, 160, "vln"); line(L, kantele, ANSWER, 12, 0.03, -0.2, 180, "kan", up=12)


@mood("map", 2, 80, 4, 12, 0.46)
def m_map(L):  # D dorian: an old line on a map; kantele over a long low string
    pr = [[0, 3, 7], [-2, 2, 5], [5, 9, 12]]; km.part_pad(L, pr, 2, 0.034, fc=640, attack=2, release=2.2); bass(L, pr, 2, ((0, 0), (2.5, 2)), 0.036)
    comp(L, pr, 2, kantele, (0, .5, 1, 1.5, 2, 2.5, 3, 3.5), 0.015, 200, 12)
    line(L, cello, [(0, 3, 0), (3, 1, 2), (4, 4, 3), (8, 3, 5), (11, 1, 3), (12, 4, 2), (16, 3, 5), (19, 1, 7), (20, 4, 9), (24, 3, 7), (27, 1, 5), (28, 4, 3), (32, 4, 2), (36, 4, 5), (40, 3, 9), (43, 5, 7)], 0, 0.012, 0.12, 230, "cel")


@mood("table", 4, 92, 4, 8, 0.32)
def m_table(L):  # E minor: a list across a table; pizzicato questions, a reed that will not answer
    pr = [[0, 3, 7], [1, 5, 8], [-2, 2, 5], [-5, -1, 2]]; km.part_pad(L, pr, 2, 0.034, fc=560, attack=1.2, release=1.4); bass(L, pr, 2, ((0, 0), (1.5, 1), (3, 2)), 0.042); ticks(L, (0, 1, 2, 3), 0.007, 300)
    line(L, pz, [(0, .5, 12), (.5, .5, 11), (1, 1, 12), (2.5, .5, 15), (3, 1, 14), (8, .5, 13), (8.5, .5, 12), (9, 1, 13), (10.5, .5, 17), (11, 1, 15), (16, .5, 14), (16.5, .5, 12), (17, 1, 14), (18.5, .5, 17), (19, 1, 10), (24, .5, 11), (24.5, .5, 9), (25, 1, 11), (26.5, .5, 14), (27, 1, 7)], 0, 0.034, 0.2, 320, "pz")
    line(L, reed, [(4, 3, 7), (12, 3, 8), (20, 3, 5), (28, 3.5, 2)], 0, 0.012, -0.2, 360, "reed")


@mood("shots", 8, 72, 4, 8, 0.5)
def m_shots(L):  # A-flat minor: seven shells nobody fired; a drum far off, held breath
    pr = [[0, 3, 7], [-4, 0, 3], [1, 5, 8], [-1, 2, 7]]; km.part_pad(L, pr, 2, 0.055, fc=460, attack=2, release=2.4)
    for i, b in enumerate((0, 3, 5.5, 8, 12, 16, 19)): L.add(timpani(L.sa - 24, 2.0, 400 + i), L.at(0, 0) + b * L.beat, 0.036, -0.1, "timp")
    line(L, kantele, [(2, 1, 12), (3, 1, 11), (6, 2, 7), (10, 1, 12), (11, 1, 15), (14, 2, 8), (18, 1, 13), (19, 1, 12), (22, 2, 8), (26, 1, 11), (27, 1, 14), (30, 2, 7)], 0, 0.03, 0.2, 420, "kan")
    line(L, cello, [(0, 8, 0), (8, 8, -1), (16, 8, 1), (24, 8, -1)], 0, 0.012, -0.1, 450, "cel")


@mood("suitcase", 7, 112, 4, 8, 0.24)
def m_suitcase(L):  # G minor: a government that fits in a case; a crooked little polka
    pr = [[0, 3, 7], [-5, -1, 2], [0, 3, 7], [1, 5, 8]]; bass(L, pr, 1, ((0, 0), (2, 2)), 0.05); comp(L, pr, 1, accordion, (1, 3), 0.012, 500); ticks(L, (1, 3), 0.005, 520)
    line(L, accordion, [(0, .5, 7), (.5, .5, 8), (1, .5, 7), (1.5, .5, 3), (2, 1, 0), (3, 1, 3), (4, .5, 2), (4.5, .5, 3), (5, .5, 5), (5.5, .5, 2), (6, 2, -1), (8, .5, 7), (8.5, .5, 8), (9, .5, 10), (9.5, .5, 7), (10, 1, 12), (11, 1, 7), (12, .5, 8), (12.5, .5, 7), (13, .5, 5), (13.5, .5, 1), (14, 2, 5)], 0, 0.016, 0.12, 540, "acc")
    line(L, pz, [(0, .5, 19), (1, .5, 15), (2, 1, 12), (4, .5, 14), (5, .5, 11), (6, 1, 7), (8, .5, 15), (9, .5, 19), (10, 1, 24), (12, .5, 20), (13, .5, 17), (14, 1, 13), (15, .5, 14)], 4, 0.03, -0.2, 580, "pz")


@mood("forest", 6, 120, 4, 8, 0.34)
def m_forest(L):  # F-sharp minor: tanks alone in the trees; a low run of strings, sticks, quick kantele
    pr = [[0, 3, 7], [0, 3, 8], [-2, 2, 5], [-4, 0, 3]]; km.part_pad(L, pr, 2, 0.036, fc=560, attack=.8, release=1)
    for bar in range(L.bars):
        r = pr[(bar // 2) % 4][0]
        for j, (b, m) in enumerate(((0, 0), (.5, 0), (1, 7), (1.5, 0), (2, 3), (2.5, 0), (3, 7), (3.5, 2))): L.add(km.strike_note(L.sa - 24 + r + m, 0.3, fc=420, attack=0.01, decay=0.14, seed=600 + bar * 8 + j), L.at(bar, b), 0.034, -0.1, "low")
        for b in (.5, 1.5, 2.5, 3.5): L.add(shaker(680 + bar * 4 + int(b)), L.at(bar, b), 0.006, 0.3, "shk")
    line(L, kantele, [(0, .5, 12), (.5, .5, 15), (1, 1, 19), (3, .5, 17), (3.5, .5, 15), (4, 2, 14), (8, .5, 12), (8.5, .5, 15), (9, 1, 20), (11, 1, 19), (12, 2, 15), (16, .5, 14), (16.5, .5, 17), (17, 1, 22), (19, 1, 19), (20, 2, 17), (24, .5, 15), (24.5, .5, 14), (25, 1, 12), (27, 1, 8), (28, 3, 7)], 0, 0.032, 0.15, 720, "kan")


@mood("snow", 11, 60, 4, 8, 0.62)
def m_snow(L):  # B minor: the parade tune, frozen; single strings, air, one far cornet
    pr = [[0, 3, 7], [-4, 0, 3], [-2, 2, 5], [0, 3, 7]]; km.part_pad(L, pr, 2, 0.05, fc=520, attack=3, release=3)
    line(L, kantele, [(b * 2, d * 2, m) for b, d, m in PARADE], 0, 0.034, 0.15, 800, "kan", up=12, minor=True)
    line(L, cornet, [(12, 4, 7), (28, 4, 2)], 0, 0.006, -0.35, 850, "cor"); bass(L, pr, 2, ((0, 0),), 0.03)


@mood("hammer", 0, 88, 4, 8, 0.4)
def m_hammer(L):  # C minor: one hammer, one spot; big drums, brass in the dark
    pr = [[0, 3, 7], [-4, 0, 3], [1, 5, 8], [-1, 2, 7]]; km.part_pad(L, pr, 2, 0.04, fc=620, attack=.8, release=1.2)
    timp(L, range(8), 0, 0.045, 900); timp(L, range(8), 1.5, 0.028, 910); timp(L, range(1, 8, 2), 3, 0.036, 920, -5); drums(L, ((2, .7), (3, .4), (3.25, .35), (3.5, .45)), 0.007, 930)
    line(L, cello, [(0, 1.5, 0), (1.5, .5, 2), (2, 2, 3), (4, 1.5, 2), (5.5, .5, 0), (6, 2, -1), (8, 1.5, 0), (9.5, .5, 3), (10, 2, 8), (12, 4, 7), (16, 1.5, 8), (17.5, .5, 7), (18, 2, 5), (20, 4, 1), (24, 2, 2), (26, 2, -1), (28, 4, 7)], 0, 0.014, -0.1, 960, "cel")
    line(L, cornet, [(4, 2, 7), (6, 2, 3), (12, 4, 8), (20, 4, 8), (28, 4, 11)], 0, 0.008, 0.2, 990, "cor", up=-12)


@mood("price", 9, 70, 4, 8, 0.44)
def m_price(L):  # A minor: weighing what it cost; two hands on a piano, a clock
    pr = [[0, 3, 7], [-4, 0, 3], [3, 7, 10], [-2, 2, 5]]; km.part_pad(L, pr, 2, 0.036, fc=700, attack=1.6, release=1.8); bass(L, pr, 2, ((0, 0),), 0.036); comp(L, pr, 2, pn, (0, 1, 2, 3), 0.014, 1000); ticks(L, (1, 3), 0.007, 1030)
    line(L, pn, [(0, 1.5, 12), (1.5, .5, 14), (2, 2, 15), (4, 3, 14), (8, 1.5, 12), (9.5, .5, 10), (10, 2, 8), (12, 3, 7), (16, 1.5, 15), (17.5, .5, 17), (18, 2, 19), (20, 3, 14), (24, 1.5, 17), (25.5, .5, 14), (26, 2, 10), (28, 4, 14)], 0, 0.022, 0.12, 1050, "pno")


@mood("leaving", 3, 63, 3, 16, 0.55)
def m_leaving(L):  # E-flat major leaning to C minor: carts in the snow; fiddle and reed, very plain
    pr = [[0, 4, 7], [-3, 0, 4], [5, 9, 12], [-5, 2, 5]]; km.part_pad(L, pr, 2, 0.035, fc=720, attack=1.8, release=2); comp(L, pr, 2, kantele, (0, 1, 2), 0.018, 1100); bass(L, pr, 2, ((0, 0),), 0.032)
    line(L, fiddle, [(0, 2, 4), (2, 1, 7), (3, 3, 9), (6, 2, 7), (8, 1, 4), (9, 3, 0), (12, 2, 5), (14, 1, 9), (15, 3, 12), (18, 2, 11), (20, 1, 9), (21, 3, 5), (24, 2, 7), (26, 1, 9), (27, 3, 12), (30, 2, 9), (32, 1, 7), (33, 3, 4), (36, 2, 5), (38, 1, 4), (39, 3, 0), (42, 2, 2), (44, 4, 0)], 0, 0.013, 0.1, 1140, "vln")
    line(L, reed, [(12, 6, 0), (18, 5, 2), (36, 6, 0), (42, 5, -1)], 0, 0.007, -0.2, 1180, "reed")


@mood("wrong", 5, 58, 4, 8, 0.56)
def m_wrong(L):  # F minor: the hard part, told plainly; a drone, a cello, a slow heart
    pr = [[0, 3, 7], [1, 5, 8], [0, 3, 7], [-2, 1, 5]]; km.part_pad(L, pr, 2, 0.055, fc=430, attack=2.5, release=2.8)
    for bar in range(L.bars):
        for b, g in ((0, .05), (.6, .032)): L.add(km.strike_note(L.sa - 29, 0.45, fc=150, attack=0.01, decay=0.2, seed=1200 + bar), L.at(bar, b), g, 0.0, "heart")
    line(L, cello, [(0, 5, 0), (5, 1, 1), (6, 2, 3), (8, 6, 1), (14, 2, 0), (16, 5, -5), (21, 1, -4), (22, 2, 0), (24, 7, -2)], 0, 0.016, 0.08, 1230, "cel")
    line(L, pn, [(3, 1, 19), (11, 1, 20), (19, 1, 19), (27, 1, 17)], 0, 0.014, 0.3, 1260, "pno")


@mood("letter", 2, 108, 4, 8, 0.36)
def m_letter(L):  # D minor: a summer with no time; a racing pulse, a pen, a line that climbs
    pr = [[0, 3, 7], [-2, 2, 5], [-4, 0, 3], [-5, -1, 2]]; km.part_pad(L, pr, 2, 0.04, fc=640, attack=.8, release=1)
    for bar in range(L.bars):
        r = pr[(bar // 2) % 4][0]
        for j, b in enumerate((0, .5, 1, 1.5, 2, 2.5, 3, 3.5)): L.add(km.strike_note(L.sa - 24 + r + (7 if j in (3, 6) else 0), 0.3, fc=360, attack=0.008, decay=0.13, seed=1300 + bar * 8 + j), L.at(bar, b), 0.036, 0.0, "pulse")
        for b in (1, 3): L.add(brush(1380 + bar * 2 + b), L.at(bar, b), 0.008, 0.25, "br")
    line(L, fiddle, [(0, 3, 7), (3, 1, 8), (4, 4, 7), (8, 3, 5), (11, 1, 7), (12, 4, 10), (16, 3, 12), (19, 1, 10), (20, 4, 8), (24, 2, 7), (26, 2, 11), (28, 4, 14)], 0, 0.012, 0.1, 1400, "vln")
    line(L, pn, [(0, .5, 24), (1.5, .5, 19), (4, .5, 22), (5.5, .5, 17), (8, .5, 20), (9.5, .5, 15), (12, .5, 19), (13.5, .5, 14)], 4, 0.016, -0.25, 1430, "pno")


@mood("file", 10, 84, 4, 8, 0.4)
def m_file(L):  # B-flat minor: a plan in a drawer for fifty years; tiptoe, page by page
    pr = [[0, 3, 7], [-1, 3, 6], [-4, 0, 3], [-2, 2, 5]]; km.part_pad(L, pr, 2, 0.036, fc=520, attack=1.4, release=1.6); bass(L, pr, 2, ((0, 0), (2, 1), (3.5, 2)), 0.04)
    for bar in range(L.bars): L.add(shaker(1500 + bar), L.at(bar, 3.5), 0.007, 0.3, "page")
    t = [(0, .5, 7), (.5, .5, 8), (1, 1.5, 7), (3, .5, 3), (4, .5, 6), (4.5, .5, 7), (5, 2, 3), (8, .5, 8), (8.5, .5, 7), (9, 1.5, 3), (11, .5, 0), (12, .5, 2), (12.5, .5, 5), (13, 2, 10)]
    line(L, pz, t, 0, 0.03, 0.2, 1520, "pz", up=12); line(L, kantele, t, 4, 0.03, -0.2, 1550, "kan", up=12)


@mood("visitor", 8, 96, 3, 24, 0.36)
def m_visitor(L):  # A-flat minor: the parade tune arrives five years late, as a stiff and very polite waltz
    pr = [[0, 3, 7], [-5, -1, 2], [5, 8, 12], [0, 3, 7]]; bass(L, pr, 2, ((0, 0),), 0.045); comp(L, pr, 2, pz, (1, 2), 0.022, 1600); km.part_pad(L, pr, 2, 0.022, fc=640, attack=.8, release=1)
    w = [(b // 4 * 6 + {0: 0, 1: 2, 1.5: 2.5, 2: 3, 3: 5}[b % 4], 2 if d == 2 else (1.6 if d == 1 else .5), m) for b, d, m in PARADE]
    line(L, accordion, w, 0, 0.013, 0.12, 1620, "acc", minor=True); line(L, cornet, w, 8, 0.012, -0.15, 1660, "cor", minor=True)
    line(L, pn, [(0, 3, 12), (3, 3, 15), (6, 3, 14), (9, 3, 11), (12, 3, 12), (15, 3, 8), (18, 6, 7)], 16, 0.02, 0.15, 1690, "pno")


@mood("ballot", 7, 90, 4, 8, 0.34)
def m_ballot(L):  # G major with a careful fourth chord: spring 1948, step by quiet step
    pr = [[0, 4, 7], [-3, 0, 4], [2, 5, 9], [-5, -1, 5]]; km.part_pad(L, pr, 2, 0.034, fc=760, attack=1.2, release=1.4); bass(L, pr, 2, ((0, 0), (2, 2)), 0.042); comp(L, pr, 2, pn, (.5, 1.5, 2.5, 3.5), 0.012, 1700)
    line(L, kantele, [(0, 1, 12), (1, 1, 14), (2, 2, 16), (4, 1, 19), (5, 1, 16), (6, 2, 14), (8, 1, 12), (9, 1, 9), (10, 2, 12), (12, 3, 16), (16, 1, 14), (17, 1, 17), (18, 2, 21), (20, 1, 19), (21, 1, 17), (22, 2, 14), (24, 1, 11), (25, 1, 14), (26, 2, 17), (28, 3, 14)], 0, 0.034, 0.15, 1730, "kan")
    line(L, cello, [(0, 8, 0), (8, 8, -3), (16, 8, 2), (24, 8, -1)], 0, 0.01, -0.12, 1770, "cel")


@mood("stadium", 5, 100, 4, 16, 0.4)
def m_stadium(L):  # F major: a parade in Helsinki after all; the tune in the open, unarmed
    km.part_pad(L, PP, 1, 0.03, fc=950, attack=.6, release=.8); bass(L, PP, 1, ((0, 0), (1, 2), (2, 0), (3, 2)), 0.036); comp(L, PP, 1, kantele, (0, .5, 1, 1.5, 2, 2.5, 3, 3.5), 0.014, 1800, 12)
    for bar in range(L.bars):
        for b in (1, 3): L.add(brush(1840 + bar * 2 + b), L.at(bar, b), 0.008, 0.2, "br")
    line(L, fiddle, PARADE, 0, 0.012, 0.12, 1880, "vln"); line(L, cornet, ANSWER, 4, 0.016, -0.12, 1910, "cor"); line(L, fiddle, PARADE, 8, 0.012, 0.12, 1940, "vln"); line(L, cornet, PARADE, 8, 0.009, -0.15, 1970, "cor", up=-12); line(L, pn, ANSWER, 12, 0.022, 0.1, 2000, "pno", up=12)


@mood("played", 0, 72, 4, 16, 0.52)
def m_played(L):  # C major, slow: the tune as it should be, a few friends in a small hall
    km.part_pad(L, PP, 1, 0.034, fc=900, attack=1.2, release=1.4); bass(L, PP, 1, ((0, 0),), 0.03); comp(L, PP, 1, pn, (0, 1, 2, 3), 0.012, 2100)
    line(L, fiddle, PARADE, 0, 0.013, 0.12, 2130, "vln"); line(L, cello, [(0, 4, 0), (4, 4, -1), (8, 4, -3), (12, 4, 0)], 0, 0.01, -0.15, 2150, "cel")
    line(L, kantele, ANSWER, 4, 0.034, 0.15, 2160, "kan", up=12); line(L, cello, ANSWER, 4, 0.009, -0.15, 2180, "cel", up=-12)
    line(L, fiddle, PARADE, 8, 0.013, 0.12, 2200, "vln"); line(L, cello, ANSWER, 8, 0.01, -0.15, 2220, "cel"); line(L, pn, PARADE, 12, 0.02, 0.1, 2240, "pno", up=12); line(L, fiddle, ANSWER, 12, 0.009, -0.12, 2260, "vln")


def render(name, seed=503):
    s = MOODS[name]
    L = km.Loop(s["bpm"], s["bpb"], s["bars"], 60 + s["key"] if s["key"] <= 6 else 48 + s["key"], seed * 1000 + sorted(MOODS).index(name))
    s["fn"](L)
    loop = km.post(L.folded(), s["wet"]); loop *= 10 ** ((-24 - km.lufs(loop)) / 20)
    return km.limit(loop, -3.0), L


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--out", required=True); ap.add_argument("--only", nargs="*"); a = ap.parse_args()
    os.makedirs(a.out, exist_ok=True)
    for name in a.only or list(MOODS):
        loop, L = render(name); path = os.path.join(a.out, f"{name}.wav"); km.write_wav(path, loop.astype(np.float32))
        x = loop if loop.shape[0] == 2 else loop.T
        jump = np.abs(x[:, 0] - x[:, -1]).max(); step = np.quantile(np.abs(np.diff(x[0])), .9999)  # loop seam against normal sample steps
        e = sum(L.energy.values()); mix = " ".join(f"{k}:{100 * v / e:.0f}" for k, v in sorted(L.energy.items(), key=lambda q: -q[1])[:5])
        print(f"{name:9s} {L.secs:5.1f} s  lufs {km.lufs(loop):.1f} peak {20 * np.log10(np.abs(loop).max()):.1f} dB  seam {jump:.4f} (step {step:.4f})  {mix}", flush=True)
