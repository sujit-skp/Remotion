"""Music beds for 004 Kaliningrad (Quill & Kingdom): seventeen seamless loops, one per chapter.
One new violin tune (WALK) goes through the film: a Sunday stroll, practised at home by a boy, broken in the fire, hummed in Lithuania,
played on an accordion at a farewell, and at the end walked to its last note without coming back to the first. Solo violin, cello, piano,
accordion, low drums. All melodies are new.

    python -P -X utf8 tools/kaliningradmusic.py --out Stories/004_KaliningradWhereDidEveryoneGo/media/audio/bgm [--only walk]
"""
import argparse, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import finlandmusic as fm  # noqa: E402  instruments, helpers and the renderer; its own moods are dropped
from finlandmusic import SR, accordion, bass, brush, cello, comp, drums, fiddle, km, line, mood, np, pn, pz, reed, shaker, ticks, timp  # noqa: E402
fm.MOODS.clear()
# the walk: seven steps out, and it never lands where it began (starts on 0, ends on 7)
WALK = [(0, 1, 0), (1, 1, 4), (2, 1.5, 7), (3.5, .5, 9), (4, 1, 7), (5, 1, 4), (6, 2, 2), (8, 1, 4), (9, 1, 7), (10, 1.5, 11), (11.5, .5, 12), (12, 1, 11), (13, 1, 9), (14, 2, 7)]
BACK = [(0, 2, 12), (2, 1, 11), (3, 1, 9), (4, 2, 7), (6, 2, 5), (8, 1, 4), (9, 1, 5), (10, 2, 9), (12, 1.5, 7), (13.5, .5, 5), (14, 2, 4)]
MJ = [[0, 4, 7], [-3, 0, 4], [5, 9, 12], [-5, -1, 2]]; MN = [[0, 3, 7], [-4, 0, 3], [5, 8, 12], [-5, -1, 2]]


@mood("line", 2, 84, 4, 8, .44)
def a(L):  # D minor: a question; pizzicato steps, one violin
    km.part_pad(L, MN, 2, .036, fc=620, attack=1.4, release=1.6); bass(L, MN, 2, ((0, 0), (2.5, 2)), .04); comp(L, MN, 2, pz, (0, 1, 2, 3), .02, 10); line(L, fiddle, WALK, 0, .012, .12, 30, "vln", minor=True); line(L, cello, BACK, 4, .012, -.15, 60, "cel", up=-12, minor=True)
@mood("bridges", 7, 104, 3, 16, .34)
def b(L):  # G major: the Sunday stroll, a small waltz
    bass(L, MJ, 2, ((0, 0),), .045); comp(L, MJ, 2, pz, (1, 2), .02, 100); km.part_pad(L, MJ, 2, .02, fc=800, attack=.8, release=1); line(L, fiddle, [(i * .75, d * .75, m) for i, d, m in WALK], 0, .013, .12, 120, "vln"); line(L, accordion, [(i * .75, d * .75, m) for i, d, m in BACK], 4, .012, -.15, 150, "acc"); line(L, fiddle, [(i * .75, d * .75, m) for i, d, m in WALK], 8, .013, .12, 180, "vln"); line(L, pn, [(i * .75, d * .75, m) for i, d, m in BACK], 12, .02, .1, 200, "pno", up=12)
@mood("star", 9, 66, 4, 8, .5)
def c(L):  # A minor: a boy practising next door to something terrible
    km.part_pad(L, MN, 2, .045, fc=480, attack=2, release=2.4); line(L, fiddle, WALK, 0, .012, .15, 220, "vln", minor=True); line(L, cello, [(0, 4, 0), (4, 4, -4), (8, 4, -7), (12, 4, -5)], 0, .014, -.1, 250, "cel"); line(L, cello, [(0, 4, 0), (4, 4, -4), (8, 6, -5)], 4, .014, -.1, 260, "cel"); line(L, pn, [(6, 1, 15), (14, 1, 14)], 4, .014, .3, 270, "pno")
@mood("fire", 4, 96, 4, 8, .4)
def e(L):  # E minor: far engines, then heat
    km.part_pad(L, MN, 2, .05, fc=440, attack=1, release=1.4); timp(L, range(8), 0, .04, 300); timp(L, range(1, 8, 2), 2.5, .03, 310, -5)
    for bar in range(L.bars):
        for j, q in enumerate((0, .5, 1, 1.5, 2, 2.5, 3, 3.5)): L.add(km.strike_note(L.sa - 24 + (1 if j % 4 == 3 else 0), .3, fc=300, attack=.01, decay=.14, seed=320 + bar * 8 + j), L.at(bar, q), .03, 0, "low")
    line(L, cello, [(0, 3, 0), (3, 1, 1), (4, 4, 3), (8, 3, 8), (11, 1, 7), (12, 4, 5), (16, 3, 3), (19, 1, 2), (20, 4, 1), (24, 8, -1)], 0, .014, .1, 390, "cel")
@mood("stay", 0, 92, 4, 8, .3)
def f(L):  # C minor: a stubborn office; reed and clock
    km.part_pad(L, MN, 2, .034, fc=560, attack=1, release=1.2); bass(L, MN, 1, ((0, 0), (1.5, 1), (3, 2)), .044); ticks(L, (0, 1, 2, 3), .008, 400); line(L, reed, [(0, 1, 7), (1, .5, 8), (1.5, .5, 7), (2, 2, 3), (4, 1, 5), (5, .5, 7), (5.5, .5, 5), (6, 2, 2), (8, 1, 7), (9, .5, 8), (9.5, .5, 10), (10, 2, 12), (12, 1, 8), (13, 1, 5), (14, 2, 2)], 0, .013, .12, 420, "reed"); line(L, pz, [(0, .5, 12), (1, .5, 15), (2, .5, 19), (4, .5, 14), (5, .5, 17), (6, .5, 11), (8, .5, 15), (9, .5, 12), (10, .5, 8), (12, .5, 14), (13, .5, 11), (14, 1, 7)], 4, .028, -.2, 450, "pz")
@mood("ice", 11, 58, 4, 8, .62)
def g(L):  # B minor: wagons on ice; long bows, air, a very slow drum
    km.part_pad(L, MN, 2, .05, fc=520, attack=2.8, release=3); timp(L, range(0, 8, 2), 0, .026, 500); line(L, fiddle, [(i * 2, dd * 2, m) for i, dd, m in WALK], 0, .011, .15, 510, "vln", minor=True); line(L, cello, [(0, 8, 0), (8, 8, -4), (16, 8, -7), (24, 8, -5)], 0, .015, -.12, 540, "cel")
@mood("april", 5, 112, 4, 8, .34)
def h(L):  # F minor: house by house; running low strings, snare
    km.part_pad(L, MN, 2, .036, fc=600, attack=.6, release=.8); timp(L, range(8), 0, .042, 600); drums(L, ((0, .6), (1, .4), (1.5, .35), (2, .55), (3, .4), (3.25, .3), (3.5, .4)), .006, 610)
    for bar in range(L.bars):
        r = MN[(bar // 2) % 4][0]
        for j, (q, m) in enumerate(((0, 0), (.5, 0), (1, 3), (1.5, 0), (2, 7), (2.5, 0), (3, 8), (3.5, 7))): L.add(km.strike_note(L.sa - 24 + r + m, .28, fc=440, attack=.01, decay=.13, seed=640 + bar * 8 + j), L.at(bar, q), .034, -.1, "low")
    line(L, cello, [(0, 2, 7), (2, 2, 8), (4, 3, 7), (8, 2, 5), (10, 2, 3), (12, 4, 2), (16, 2, 8), (18, 2, 12), (20, 3, 11), (24, 2, 7), (26, 2, 5), (28, 4, 7)], 0, .013, .12, 720, "cel")
@mood("paper", 8, 88, 4, 8, .36)
def i(L):  # A-flat major gone sour: polite men round a table
    pr = [[0, 4, 7], [1, 5, 8], [-3, 0, 4], [-5, -1, 2]]; km.part_pad(L, pr, 2, .032, fc=640, attack=1.2, release=1.4); bass(L, pr, 2, ((0, 0), (2, 2)), .042); comp(L, pr, 2, pn, (1, 3), .015, 800); ticks(L, (0, 2), .006, 820); line(L, pn, [(0, 1, 12), (1, .5, 11), (1.5, .5, 12), (2, 2, 16), (4, 1, 13), (5, .5, 12), (5.5, .5, 13), (6, 2, 17), (8, 1, 16), (9, 1, 12), (10, 2, 9), (12, 1, 11), (13, 1, 14), (14, 2, 7)], 0, .02, .12, 840, "pno"); line(L, reed, [(2, 2, 4), (6, 2, 5), (10, 2, 4), (14, 2, 2)], 4, .01, -.2, 870, "reed")
@mood("ground", 6, 52, 4, 8, .6)
def j(L):  # F-sharp minor: the hardest part; a drone, a heart, almost nothing
    pr = [[0, 3, 7], [1, 5, 8], [0, 3, 7], [-2, 1, 5]]; km.part_pad(L, pr, 2, .055, fc=420, attack=2.6, release=3)
    for bar in range(L.bars):
        for q, gg in ((0, .046), (.6, .03)): L.add(km.strike_note(L.sa - 29, .45, fc=150, attack=.01, decay=.2, seed=900 + bar), L.at(bar, q), gg, 0, "heart")
    line(L, cello, [(0, 6, 0), (6, 2, 1), (8, 6, 3), (14, 2, 1), (16, 6, 0), (22, 2, -4), (24, 7, -2)], 0, .016, .08, 930, "cel"); line(L, fiddle, [(4, 3, 7), (12, 3, 8), (20, 3, 7), (28, 3, 5)], 0, .005, -.25, 950, "vln")
@mood("name", 2, 72, 3, 16, .5)
def k(L):  # D major, plain: a farm, a new name, the walk hummed on a reed
    km.part_pad(L, MJ, 2, .034, fc=720, attack=1.6, release=1.8); bass(L, MJ, 2, ((0, 0),), .034); comp(L, MJ, 2, fm.kantele, (0, 1, 2), .016, 1000, 12); line(L, reed, [(q * .75, dd * .75, m) for q, dd, m in WALK], 0, .012, .1, 1020, "reed"); line(L, cello, [(q * .75, dd * .75, m) for q, dd, m in BACK], 4, .011, -.15, 1050, "cel", up=-12); line(L, fiddle, [(q * .75, dd * .75, m) for q, dd, m in WALK], 8, .011, .15, 1080, "vln"); line(L, reed, [(q * .75, dd * .75, m) for q, dd, m in BACK], 12, .01, -.1, 1110, "reed")
@mood("settlers", 7, 108, 4, 8, .28)
def l(L):  # G minor: bundles, accordions, a strange washing machine
    bass(L, MN, 1, ((0, 0), (2, 2)), .05); comp(L, MN, 1, accordion, (1, 3), .013, 1200); ticks(L, (1, 3), .005, 1220); line(L, accordion, [(0, .5, 7), (.5, .5, 5), (1, .5, 3), (1.5, .5, 5), (2, 1, 7), (3, 1, 12), (4, .5, 10), (4.5, .5, 8), (5, .5, 7), (5.5, .5, 5), (6, 2, 3), (8, .5, 5), (8.5, .5, 7), (9, .5, 8), (9.5, .5, 5), (10, 1, 12), (11, 1, 8), (12, .5, 7), (12.5, .5, 5), (13, .5, 2), (13.5, .5, 3), (14, 2, -1)], 0, .017, .12, 1240, "acc"); line(L, pz, [(0, .5, 19), (1, .5, 15), (2, 1, 12), (4, .5, 20), (5, .5, 15), (6, 1, 12), (8, .5, 17), (9, .5, 20), (10, 1, 24), (12, .5, 14), (13, .5, 17), (14, 1, 19)], 4, .028, -.2, 1290, "pz")
@mood("famine", 3, 60, 4, 8, .54)
def m(L):  # E-flat minor: two peoples, one winter; piano and cello take turns
    km.part_pad(L, MN, 2, .044, fc=500, attack=2, release=2.4); comp(L, MN, 2, pn, (0, 2), .013, 1300); line(L, cello, [(0, 3, 0), (3, 1, 3), (4, 4, 2), (8, 3, 5), (11, 1, 3), (12, 4, -1)], 0, .015, -.12, 1320, "cel"); line(L, pn, [(0, 1.5, 15), (1.5, .5, 14), (2, 2, 12), (4, 3, 8), (8, 1.5, 17), (9.5, .5, 15), (10, 2, 14), (12, 4, 11)], 4, .02, .15, 1350, "pno")
@mood("letters", 1, 100, 4, 8, .36)
def n(L):  # C-sharp minor: a pen that should have stopped; pulse and tick
    km.part_pad(L, MN, 2, .038, fc=600, attack=.8, release=1); ticks(L, (0, 1, 2, 3), .007, 1400)
    for bar in range(L.bars):
        r = MN[(bar // 2) % 4][0]
        for q in range(8): L.add(km.strike_note(L.sa - 24 + r + (7 if q in (3, 6) else 0), .3, fc=340, attack=.008, decay=.13, seed=1410 + bar * 8 + q), L.at(bar, q / 2), .034, 0, "pulse")
    line(L, fiddle, [(0, 3, 7), (3, 1, 8), (4, 4, 7), (8, 3, 5), (11, 1, 3), (12, 4, 2), (16, 3, 8), (19, 1, 10), (20, 4, 12), (24, 3, 11), (27, 1, 8), (28, 4, 7)], 0, .011, .15, 1480, "vln")
@mood("train", 10, 76, 4, 8, .46)
def o(L):  # B-flat major: goodbye on a farm; accordion has the walk, wheels underneath
    km.part_pad(L, MJ, 2, .032, fc=700, attack=1.2, release=1.4); bass(L, MJ, 1, ((0, 0), (2, 2)), .038)
    for bar in range(L.bars):
        for q in (0, .5, 2, 2.5): L.add(shaker(1500 + bar * 4 + int(q * 2)), L.at(bar, q), .007, .25, "shk")
    line(L, accordion, WALK, 0, .015, .1, 1520, "acc"); line(L, cello, BACK, 0, .009, -.15, 1540, "cel", up=-12); line(L, fiddle, BACK, 4, .012, .12, 1560, "vln"); line(L, accordion, [(0, 4, 0), (4, 4, 4), (8, 4, 5), (12, 4, 2)], 4, .009, -.12, 1580, "acc")
@mood("ghosts", 4, 80, 4, 8, .4)
def pq(L):  # E dorian: moving out a dead man's furniture; dry, slightly crooked
    pr = [[0, 3, 7], [-2, 2, 5], [5, 9, 12], [0, 3, 7]]; km.part_pad(L, pr, 2, .03, fc=620, attack=1.2, release=1.4); bass(L, pr, 1, ((0, 0), (1.5, 2), (3, 1)), .042); drums(L, ((1, .35), (3, .35)), .005, 1600); line(L, pz, [(0, .5, 12), (.5, .5, 14), (1, 1, 15), (2.5, .5, 14), (3, 1, 12), (4, .5, 10), (4.5, .5, 12), (5, 1, 14), (6.5, .5, 17), (7, 1, 14), (8, .5, 21), (8.5, .5, 19), (9, 1, 17), (10.5, .5, 14), (11, 1, 17), (12, .5, 15), (12.5, .5, 14), (13, 1, 12), (14, 2, 7)], 0, .032, .2, 1620, "pz"); line(L, reed, WALK, 4, .01, -.15, 1660, "reed", minor=True)
@mood("back", 5, 74, 4, 8, .5)
def qq(L):  # F major: buses, a kettle, names written down again
    km.part_pad(L, MJ, 2, .036, fc=800, attack=1.4, release=1.6); bass(L, MJ, 2, ((0, 0), (2, 1)), .034); comp(L, MJ, 2, pn, (0, 1, 2, 3), .012, 1700); line(L, pn, WALK, 0, .022, .12, 1720, "pno", up=12); line(L, fiddle, BACK, 4, .012, .12, 1750, "vln"); line(L, cello, [(0, 4, 0), (4, 4, -3), (8, 4, 5), (12, 4, 2)], 4, .011, -.15, 1770, "cel", up=-12)
@mood("walk", 0, 66, 4, 16, .54)
def r(L):  # C major, slow: the whole walk; it ends on another island
    km.part_pad(L, MJ, 1, .034, fc=860, attack=1.4, release=1.6); bass(L, MJ, 1, ((0, 0),), .03); comp(L, MJ, 1, pn, (0, 1, 2, 3), .011, 1800); line(L, fiddle, WALK, 0, .013, .12, 1820, "vln"); line(L, cello, BACK, 4, .012, -.15, 1850, "cel", up=-12); line(L, fiddle, WALK, 8, .013, .12, 1880, "vln"); line(L, accordion, BACK, 8, .008, -.18, 1900, "acc"); line(L, pn, BACK, 12, .02, .1, 1920, "pno", up=12); line(L, fiddle, [(0, 6, 7), (8, 6, 7)], 12, .007, .12, 1940, "vln")


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); ap.add_argument("--out", required=True); ap.add_argument("--only", nargs="*"); z = ap.parse_args(); os.makedirs(z.out, exist_ok=True)
    for name in z.only or list(fm.MOODS):
        loop, L = fm.render(name, 604); km.write_wav(os.path.join(z.out, f"{name}.wav"), loop.astype(np.float32)); x = loop if loop.shape[0] == 2 else loop.T
        print(f"{name:9s} {L.secs:5.1f} s  lufs {km.lufs(loop):.1f} peak {20 * np.log10(np.abs(loop).max()):.1f} dB  seam {np.abs(x[:, 0] - x[:, -1]).max():.4f}", flush=True)
