"""Music beds for 005 Austria (Quill & Kingdom): seventeen seamless loops, one per chapter.
One new zither waltz (HEURIG) goes through the film: hummed in a plane, lost in a cell, played by a brass-like reed as a march behind a
gramophone, and at the end slow and whole on the piano. Plucked strings (zither colour), accordion, cello, violin, piano, low drums. All melodies are new.

    python -P -X utf8 tools/austriamusic.py --out Stories/005_RedArmyLeavesAustria/media/audio/bgm [--only cost]
"""
import argparse, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import finlandmusic as fm  # noqa: E402  instruments, helpers and the renderer; its own moods are dropped
from finlandmusic import accordion, bass, cello, comp, drums, fiddle, km, line, mood, np, pn, pz, reed, shaker, ticks, timp  # noqa: E402
zi = fm.kantele
fm.MOODS.clear()
# the wine-garden waltz (3/4, 8 bars = 24 beats) and its answer
HEU = [(0, 2, 7), (2, 1, 9), (3, 1, 12), (4, 1, 11), (5, 1, 9), (6, 2, 7), (8, 1, 4), (9, 3, 5), (12, 2, 9), (14, 1, 11), (15, 1, 14), (16, 1, 12), (17, 1, 9), (18, 2, 11), (20, 1, 7), (21, 3, 12)]
ANT = [(0, 3, 4), (3, 3, 9), (6, 3, 2), (9, 2, 5), (11, 1, 4), (12, 3, 9), (15, 2, 7), (17, 1, 5), (18, 3, 2), (21, 3, 4)]
# the same tune straightened into 4/4
MAR = [(0, 1, 7), (1, .5, 7), (1.5, .5, 9), (2, 1, 12), (3, 1, 9), (4, 1.5, 7), (5.5, .5, 4), (6, 2, 5), (8, 1, 9), (9, .5, 9), (9.5, .5, 11), (10, 1, 14), (11, 1, 11), (12, 1, 12), (13, 1, 7), (14, 2, 0)]
MJ = [[0, 4, 7], [5, 9, 12], [-5, -1, 2], [0, 4, 7]]; MN = [[0, 3, 7], [5, 8, 12], [-5, -1, 2], [0, 3, 7]]; DN = [[0, 3, 7], [-4, 0, 3], [-2, 2, 5], [-5, -1, 2]]
sc = lambda m, k: [(a * k, b * k, c) for a, b, c in m]


def zither(L, pr, seed, g=.02, up=12):
    bass(L, pr, 2, ((0, 0),), .042); comp(L, pr, 2, zi, (1, 2), g, seed, up)
@mood("plane", 7, 126, 3, 16, .36)
def a(L):  # G major: four men, one hum; light waltz over an engine
    zither(L, MJ, 100); km.part_pad(L, MJ, 2, .024, fc=640, attack=1, release=1.2); line(L, zi, HEU, 0, .03, .12, 120, "zit", up=12); line(L, accordion, ANT, 0, .008, -.15, 140, "acc"); line(L, fiddle, HEU, 8, .011, .12, 160, "vln"); line(L, cello, ANT, 8, .01, -.15, 180, "cel", up=-12)
@mood("liberators", 2, 72, 4, 8, .46)
def b(L):  # D minor: guns going quiet, people looking up
    km.part_pad(L, DN, 2, .046, fc=500, attack=1.8, release=2); timp(L, range(0, 8, 2), 0, .034, 200); line(L, cello, [(0, 3, 0), (3, 1, 3), (4, 4, 2), (8, 3, 5), (11, 1, 3), (12, 4, -1), (16, 3, 8), (19, 1, 7), (20, 4, 5), (24, 7, 2)], 0, .015, -.1, 220, "cel"); line(L, pn, [(2, 1, 15), (6, 1, 14), (10, 1, 12), (14, 1, 11)], 0, .014, .25, 240, "pno"); line(L, pn, [(2, 1, 20), (6, 1, 17), (10, 1, 14), (14, 1, 11)], 4, .014, .25, 250, "pno")
@mood("word", 9, 60, 4, 8, .54)
def c(L):  # A minor: a cell, one word kept warm
    km.part_pad(L, MN, 2, .046, fc=460, attack=2.2, release=2.6)
    for bar in range(L.bars):
        for q, gg in ((0, .036), (.6, .022)): L.add(km.strike_note(L.sa - 24, .4, fc=170, attack=.01, decay=.2, seed=300 + bar), L.at(bar, q), gg, 0, "heart")
    line(L, zi, [(0, 1, 12), (1, 1, 14), (2, 2, 15), (8, 1, 14), (9, 1, 12), (10, 2, 11), (16, 1, 12), (17, 1, 14), (18, 2, 19), (24, 1, 17), (25, 1, 14), (26, 2, 12)], 0, .03, .15, 320, "zit"); line(L, cello, [(4, 4, 0), (12, 4, -4), (20, 4, -5), (28, 4, 0)], 0, .015, -.12, 340, "cel")
@mood("jeep", 0, 138, 3, 16, .3)
def d(L):  # C major with sour corners: the city everybody owns
    pr = [[0, 4, 7], [1, 5, 8], [-5, -1, 2], [0, 4, 7]]; zither(L, pr, 400, .022); line(L, zi, [(0, 1, 12), (1, 1, 11), (2, 1, 12), (3, 2, 16), (5, 1, 12), (6, 1, 13), (7, 1, 12), (8, 1, 13), (9, 3, 17), (12, 1, 14), (13, 1, 13), (14, 1, 14), (15, 2, 19), (17, 1, 17), (18, 1, 16), (19, 1, 14), (20, 1, 11), (21, 3, 12)], 0, .032, .12, 420, "zit"); line(L, accordion, ANT, 8, .012, -.15, 450, "acc"); line(L, zi, HEU, 8, .028, .12, 470, "zit", up=12)
@mood("bill", 5, 96, 4, 8, .32)
def e(L):  # F minor: counting; reed, clock, low plucks
    km.part_pad(L, DN, 2, .03, fc=560, attack=1, release=1.2); bass(L, DN, 1, ((0, 0), (1.5, 1), (3, 2)), .044); ticks(L, (0, 1, 2, 3), .008, 500); line(L, reed, [(0, .5, 7), (.5, .5, 8), (1, 1, 7), (2, 1, 3), (3, 1, 5), (4, .5, 7), (4.5, .5, 5), (5, 1, 3), (6, 2, 0), (8, .5, 8), (8.5, .5, 10), (9, 1, 12), (10, 1, 8), (11, 1, 7), (12, .5, 5), (12.5, .5, 7), (13, 1, 5), (14, 2, 2)], 0, .013, .12, 520, "reed"); line(L, pz, [(0, .5, 12), (1, .5, 19), (2, .5, 15), (4, .5, 12), (5, .5, 20), (6, .5, 15), (8, .5, 14), (9, .5, 17), (10, .5, 22), (12, .5, 11), (13, .5, 14), (14, 1, 19)], 4, .028, -.2, 550, "pz")
@mood("bridge", 4, 64, 4, 8, .52)
def f(L):  # E minor: a car slows down; a held breath
    km.part_pad(L, DN, 2, .05, fc=460, attack=2, release=2.4); timp(L, range(0, 8, 2), 0, .024, 600)
    for bar in range(L.bars):
        for q in range(4): L.add(km.strike_note(L.sa - 24 + DN[(bar // 2) % 4][0], .3, fc=280, attack=.01, decay=.14, seed=610 + bar * 4 + q), L.at(bar, q), .026, 0, "pulse")
    line(L, fiddle, [(0, 4, 7), (4, 4, 8), (8, 4, 7), (12, 4, 3), (16, 4, 5), (20, 4, 10), (24, 3, 7), (27, 1, 6), (28, 4, 7)], 0, .01, .15, 660, "vln"); line(L, cello, [(0, 8, 0), (8, 8, -4), (16, 8, -2), (24, 8, -5)], 0, .014, -.12, 680, "cel")
@mood("half", 10, 104, 4, 8, .32)
def g(L):  # B-flat minor to major: knives over a map, then clubs and a shrug
    bass(L, MN, 1, ((0, 0), (2, 2)), .046); comp(L, MN, 1, pz, (1, 3), .02, 700); drums(L, ((1, .35), (3, .35), (3.5, .25)), .005, 720); km.part_pad(L, MN, 2, .024, fc=600, attack=.8, release=1); line(L, reed, MAR, 0, .012, .12, 740, "reed", minor=True); line(L, zi, MAR, 4, .026, -.1, 760, "zit", up=12, minor=True)
@mood("horse", 6, 50, 4, 8, .62)
def h(L):  # F-sharp minor: snow and a rope; almost nothing
    pr = [[0, 3, 7], [1, 5, 8], [0, 3, 7], [-2, 1, 5]]; km.part_pad(L, pr, 2, .054, fc=420, attack=2.8, release=3); timp(L, range(8), 0, .02, 800)
    line(L, cello, [(0, 6, 0), (6, 2, 3), (8, 6, 1), (14, 2, 0), (16, 6, -2), (22, 2, 1), (24, 7, 0)], 0, .016, .08, 820, "cel"); line(L, zi, [(3, 1, 12), (11, 1, 13), (19, 1, 12), (27, 1, 10)], 0, .022, .3, 840, "zit")
@mood("oldman", 8, 84, 4, 8, .4)
def i(L):  # G-sharp minor opening into major: a funeral drum, then a door
    pr = [[0, 3, 7], [-4, 0, 3], [3, 7, 10], [-2, 2, 5]]; km.part_pad(L, pr, 2, .036, fc=600, attack=1.2, release=1.4); bass(L, pr, 2, ((0, 0), (2, 1)), .04); ticks(L, (0, 2), .006, 900); line(L, pn, [(0, 1.5, 12), (1.5, .5, 10), (2, 2, 7), (4, 1.5, 8), (5.5, .5, 7), (6, 2, 3), (8, 1.5, 10), (9.5, .5, 12), (10, 2, 15), (12, 2, 14), (14, 2, 10)], 0, .02, .12, 920, "pno"); line(L, accordion, [(0, 4, 7), (4, 4, 3), (8, 4, 7), (12, 4, 5)], 4, .01, -.15, 940, "acc"); line(L, pn, [(0, 1.5, 15), (1.5, .5, 14), (2, 2, 12), (4, 2, 8), (6, 2, 12), (8, 1.5, 19), (9.5, .5, 17), (10, 2, 15), (12, 4, 14)], 4, .02, .12, 960, "pno")
@mood("why", 1, 100, 4, 8, .36)
def j(L):  # C-sharp minor: three clues; pulse and tick
    km.part_pad(L, DN, 2, .034, fc=600, attack=.8, release=1); ticks(L, (0, 1, 2, 3), .006, 1000)
    for bar in range(L.bars):
        r = DN[(bar // 2) % 4][0]
        for q in range(8): L.add(km.strike_note(L.sa - 24 + r + (7 if q in (2, 5) else 12 if q == 7 else 0), .3, fc=340, attack=.008, decay=.13, seed=1010 + bar * 8 + q), L.at(bar, q / 2), .032, 0, "pulse")
    line(L, zi, [(0, 1, 15), (1.5, .5, 14), (2, 2, 12), (8, 1, 12), (9.5, .5, 14), (10, 2, 15), (16, 1, 17), (17.5, .5, 15), (18, 2, 14), (24, 1, 14), (25.5, .5, 12), (26, 2, 11)], 0, .03, .15, 1080, "zit"); line(L, cello, [(4, 4, 7), (12, 4, 3), (20, 4, 5), (28, 4, 2)], 0, .013, -.12, 1100, "cel")
@mood("gramophone", 2, 112, 4, 8, .26)
def k(L):  # D major: our own little march on a crackling record
    bass(L, MJ, 1, ((0, 0), (2, 2)), .05); comp(L, MJ, 1, accordion, (1, 3), .014, 1100); drums(L, ((0, .5), (1, .3), (2, .5), (3, .3), (3.5, .25)), .006, 1120); line(L, reed, MAR, 0, .018, .1, 1140, "reed"); line(L, accordion, [(0, 2, 4), (2, 2, 7), (4, 2, 4), (6, 2, 0), (8, 2, 5), (10, 2, 9), (12, 2, 7), (14, 2, 4)], 4, .014, -.15, 1160, "acc"); line(L, reed, MAR, 4, .016, .1, 1180, "reed")
@mood("water", 5, 132, 3, 16, .34)
def l(L):  # F major: a tipsy waltz that is only pretending
    zither(L, MJ, 1200, .022); line(L, accordion, HEU, 0, .017, .12, 1220, "acc"); line(L, pz, [(a, b, c + 12) for a, b, c in ANT], 0, .024, -.2, 1240, "pz"); line(L, zi, HEU, 8, .03, .12, 1260, "zit", up=12); line(L, reed, ANT, 8, .011, -.15, 1280, "reed", up=12)
@mood("sentence", 3, 92, 3, 16, .48)
def m(L):  # E-flat major, grand and slightly too clean
    km.part_pad(L, MJ, 2, .038, fc=780, attack=1.2, release=1.6); bass(L, MJ, 2, ((0, 0),), .044); comp(L, MJ, 2, pn, (1, 2), .012, 1300); line(L, fiddle, HEU, 0, .013, .12, 1320, "vln"); line(L, cello, ANT, 0, .012, -.15, 1340, "cel", up=-12); line(L, fiddle, HEU, 8, .012, .12, 1360, "vln"); line(L, pn, HEU, 8, .017, .1, 1380, "pno", up=12)
@mood("stretcher", 11, 58, 4, 8, .58)
def n(L):  # B minor: a platform, photographs held up
    km.part_pad(L, MN, 2, .044, fc=520, attack=2.2, release=2.6); comp(L, MN, 2, pn, (0, 2), .012, 1400); line(L, fiddle, [(0, 3, 7), (3, 1, 8), (4, 4, 5), (8, 3, 8), (11, 1, 7), (12, 4, 2), (16, 3, 3), (19, 1, 5), (20, 4, 7), (24, 7, 0)], 0, .012, .12, 1420, "vln"); line(L, cello, [(0, 8, 0), (8, 8, 5), (16, 8, -5), (24, 8, 0)], 0, .014, -.12, 1440, "cel")
@mood("evening", 7, 88, 3, 16, .42)
def o(L):  # G major: boxes on a truck, a waltz waving from the gate
    zither(L, MJ, 1500, .018)
    for bar in range(L.bars):
        for q in (0, 1.5): L.add(shaker(1510 + bar * 2 + int(q)), L.at(bar, q), .006, .25, "shk")
    line(L, accordion, HEU, 0, .014, .1, 1520, "acc"); line(L, cello, ANT, 0, .01, -.15, 1540, "cel", up=-12); line(L, reed, HEU, 8, .012, .1, 1560, "reed"); line(L, zi, ANT, 8, .024, -.12, 1580, "zit", up=12)
@mood("later", 4, 78, 4, 8, .46)
def q(L):  # E minor: another capital says the same word
    km.part_pad(L, DN, 2, .042, fc=520, attack=1.6, release=1.8); timp(L, range(1, 8, 2), 2, .03, 1600, -5); bass(L, DN, 2, ((0, 0), (2, 2)), .036); line(L, cello, [(0, 2, 7), (2, 2, 8), (4, 3, 7), (8, 2, 3), (10, 2, 5), (12, 4, 7), (16, 2, 10), (18, 2, 8), (20, 3, 7), (24, 2, 5), (26, 2, 3), (28, 4, 2)], 0, .015, .1, 1620, "cel"); line(L, pn, [(0, 1, 12), (4, 1, 15), (8, 1, 12), (12, 1, 10), (16, 1, 14), (20, 1, 17), (24, 1, 14), (28, 1, 11)], 0, .014, -.2, 1640, "pno")
@mood("cost", 0, 76, 3, 16, .54)
def r(L):  # C major, slow: the whole waltz, piano first, then everybody
    km.part_pad(L, MJ, 2, .034, fc=840, attack=1.6, release=1.8); bass(L, MJ, 2, ((0, 0),), .032); comp(L, MJ, 2, zi, (1, 2), .014, 1700, 12); line(L, pn, HEU, 0, .024, .1, 1720, "pno", up=12); line(L, cello, ANT, 0, .012, -.15, 1740, "cel", up=-12); line(L, fiddle, HEU, 8, .013, .12, 1760, "vln"); line(L, accordion, ANT, 8, .009, -.15, 1780, "acc"); line(L, pn, [(0, 3, 16), (9, 3, 17), (18, 3, 14)], 8, .014, .2, 1800, "pno")


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); ap.add_argument("--out", required=True); ap.add_argument("--only", nargs="*"); z = ap.parse_args(); os.makedirs(z.out, exist_ok=True)
    for nm in z.only or list(fm.MOODS):
        loop, L = fm.render(nm, 605); km.write_wav(os.path.join(z.out, f"{nm}.wav"), loop.astype(np.float32)); x = loop if loop.shape[0] == 2 else loop.T
        print(f"{nm:11s} {L.secs:5.1f} s  lufs {km.lufs(loop):.1f} peak {20 * np.log10(np.abs(loop).max()):.1f} dB  seam {np.abs(x[:, 0] - x[:, -1]).max():.4f}", flush=True)
