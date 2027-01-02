"""Music beds for 1.1 Norway (Quill & Kingdom): eighteen seamless loops, one per chapter.
One new springar-like tune in 3/4 (HAT, with a raised fourth, as in Norwegian fiddle music) goes through the film: whispered on the piano over a diary, whistled
behind the red hats, broken off at the quay, and whole at the end. Fiddle with drones, langeleik-like plucked strings, low cello, piano, soft drums. All melodies are new.

    python -P -X utf8 tools/norwaymusic.py --out Stories/1.1NaziOccupiedNorway/media/audio/bgm [--only quay]
"""
import argparse, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import finlandmusic as fm  # noqa: E402  instruments, helpers and the renderer; its own moods are dropped
from finlandmusic import accordion, bass, cello, comp, drums, fiddle, km, line, mood, np, pn, pz, reed, shaker, ticks, timp  # noqa: E402
la = fm.kantele
fm.MOODS.clear()
# the hat tune (3/4, 8 bars = 24 beats): raised fourth (6), and its answer
HAT = [(0, 1, 7), (1, .5, 9), (1.5, .5, 7), (2, 1, 6), (3, 1.5, 7), (4.5, .5, 4), (5, 1, 2), (6, 1, 4), (7, .5, 6), (7.5, .5, 7), (8, 1, 9), (9, 3, 7), (12, 1, 12), (13, .5, 11), (13.5, .5, 9), (14, 1, 7), (15, 1.5, 6), (16.5, .5, 7), (17, 1, 9), (18, 1, 7), (19, .5, 4), (19.5, .5, 2), (20, 1, 4), (21, 3, 0)]
ANS = [(0, 3, 0), (3, 3, 4), (6, 2, 2), (8, 1, 6), (9, 3, 4), (12, 3, 9), (15, 3, 6), (18, 2, 4), (20, 1, 2), (21, 3, 0)]
MJ = [[0, 4, 7], [2, 6, 9], [-5, -1, 2], [0, 4, 7]]; MN = [[0, 3, 7], [5, 8, 12], [-5, -1, 2], [0, 3, 7]]; DN = [[0, 3, 7], [-4, 0, 3], [-2, 2, 5], [-5, -1, 2]]


def drone(L, seed, g=.008, every=2):  # the open strings that always ring under a Hardanger fiddle
    for bar in range(0, L.bars, every): line(L, fiddle, [(0, L.sig * every if hasattr(L, "sig") else 3 * every, 0)], bar, g, -.2, seed + bar, "drn", up=-12)
@mood("diary", 9, 66, 3, 16, .54)
def a(L):  # A minor: a pen, a lamp, trams outside
    km.part_pad(L, MN, 2, .04, fc=560, attack=2, release=2.2); comp(L, MN, 2, la, (1, 2), .012, 100, 12); line(L, pn, HAT, 0, .019, .1, 120, "pno", minor=True); line(L, cello, [(0, 6, 0), (6, 6, -4), (12, 6, 5), (18, 6, 0)], 0, .012, -.12, 140, "cel"); line(L, pn, [(2, 1, 12), (8, 1, 15), (14, 1, 14), (20, 1, 12)], 8, .014, .25, 160, "pno"); line(L, fiddle, [(0, 6, 7), (6, 6, 8), (12, 6, 5), (18, 5, 7)], 8, .008, .12, 180, "vln")
@mood("guns", 2, 92, 4, 8, .44)
def b(L):  # D minor: a ship in the dark, a city with a few hours
    km.part_pad(L, DN, 2, .04, fc=520, attack=1.2, release=1.6); timp(L, range(0, 8, 2), 0, .032, 200)
    for bar in range(L.bars):
        r = DN[(bar // 2) % 4][0]
        for q in range(8): L.add(km.strike_note(L.sa - 24 + r + (12 if q in (3, 6) else 0), .3, fc=320, attack=.008, decay=.13, seed=210 + bar * 8 + q), L.at(bar, q / 2), .03, 0, "pulse")
    line(L, cello, [(0, 3, 0), (3, 1, 3), (4, 4, 2), (8, 3, 8), (11, 1, 7), (12, 4, 3), (16, 3, 5), (19, 1, 3), (20, 4, 2), (24, 7, -5)], 0, .015, -.1, 260, "cel"); line(L, la, [(2, .5, 12), (2.5, .5, 14), (3, 1, 15), (10, .5, 12), (10.5, .5, 11), (11, 1, 12), (18, .5, 14), (18.5, .5, 12), (19, 1, 10), (26, .5, 11), (26.5, .5, 12), (27, 1, 14)], 0, .028, .2, 280, "lan")
@mood("classroom", 5, 84, 3, 16, .38)
def c(L):  # F minor turning dry: crowded rooms, dark streets
    bass(L, MN, 2, ((0, 0),), .044); comp(L, MN, 2, pz, (1, 2), .02, 300); ticks(L, (0, 1, 2), .005, 320); line(L, reed, HAT, 0, .011, .12, 340, "reed", minor=True); line(L, pz, [(a, b, c + 12) for a, b, c in ANS], 0, .02, -.2, 360, "pz", minor=True); line(L, pn, HAT, 8, .016, .1, 380, "pno", minor=True); km.part_pad(L, MN, 2, .022, fc=600, attack=1, release=1.2)
@mood("seat", 7, 104, 3, 16, .34)
def d(L):  # G major with the sharp fourth: silent jokes, red hats
    bass(L, MJ, 2, ((0, 0),), .046); comp(L, MJ, 2, la, (1, 2), .02, 400, 12); line(L, fiddle, HAT, 0, .015, .12, 420, "vln"); line(L, pz, ANS, 0, .024, -.18, 440, "pz", up=12); line(L, la, HAT, 8, .03, .1, 460, "lan", up=12); line(L, accordion, ANS, 8, .01, -.15, 480, "acc")


def pulse(L, pr, seed, pat, g=.03, fc=320, n=8):  # a low, soft heartbeat in eighths
    for bar in range(L.bars):
        r = pr[(bar // 2) % len(pr)][0]
        for q in range(n): L.add(km.strike_note(L.sa - 24 + r + pat.get(q, 0), .3, fc=fc, attack=.008, decay=.14, seed=seed + bar * n + q), L.at(bar, q / 2), g, 0, "pulse")
@mood("queue", 4, 88, 4, 8, .36)
def e(L):  # E minor: shuffling feet, dry plucks, patience
    bass(L, MN, 2, ((0, 0), (2, 2)), .044); comp(L, MN, 2, pz, (1, 3), .022, 500); ticks(L, (0, 2), .006, 520); line(L, reed, [(0, 1, 7), (1, .5, 8), (1.5, .5, 7), (2, 2, 3), (4, 1, 5), (5, .5, 7), (5.5, .5, 5), (6, 2, 2), (8, 1, 3), (9, .5, 5), (9.5, .5, 3), (10, 2, 0), (12, 1, 2), (13, 1, 3), (14, 2, 7)], 0, .012, .12, 540, "reed"); line(L, pz, [(0, .5, 12), (1.5, .5, 15), (4, .5, 14), (5.5, .5, 12), (8, .5, 10), (9.5, .5, 12), (12, .5, 11), (13.5, .5, 14)], 4, .026, -.2, 560, "pz"); line(L, pn, [(0, 1, 15), (2, 2, 12), (4, 1, 14), (6, 2, 11), (8, 1, 12), (10, 2, 8), (12, 4, 7)], 4, .014, .2, 580, "pno")
@mood("berries", 2, 112, 3, 16, .34)
def f(L):  # D major: the forest in autumn, everybody running
    bass(L, MJ, 2, ((0, 0),), .044); comp(L, MJ, 2, la, (1, 2), .02, 600, 12); line(L, fiddle, HAT, 0, .014, .12, 620, "vln"); line(L, reed, ANS, 0, .01, -.15, 640, "reed"); line(L, accordion, HAT, 8, .014, .1, 660, "acc"); line(L, pz, ANS, 8, .024, -.2, 680, "pz", up=12)
    for bar in range(L.bars): L.add(shaker(690 + bar), L.at(bar, 1.5), .006, .25, "shk")
@mood("milk", 10, 76, 4, 8, .48)
def g(L):  # B-flat minor: a factory yard; then the door behind the brass band
    km.part_pad(L, DN, 2, .044, fc=480, attack=1.6, release=2); pulse(L, DN, 700, {3: 7, 6: 12}, .03, 300); timp(L, range(0, 8, 2), 0, .034, 720); line(L, cello, [(0, 4, 0), (4, 4, -1), (8, 4, 3), (12, 4, 2), (16, 4, 5), (20, 4, 3), (24, 7, 0)], 0, .016, -.1, 740, "cel"); line(L, pn, [(2, 1, 12), (6, 1, 11), (10, 1, 15), (14, 1, 14), (18, 1, 17), (22, 1, 15), (26, 1, 11)], 0, .014, .22, 760, "pno")
@mood("actuary", 6, 96, 4, 8, .38)
def h(L):  # F-sharp minor: a careful man counting at night
    km.part_pad(L, DN, 2, .03, fc=560, attack=1, release=1.2); ticks(L, (0, 1, 2, 3), .007, 800); bass(L, DN, 1, ((0, 0), (1.5, 1), (3, 2)), .038); line(L, la, [(0, .5, 12), (.5, .5, 14), (1, 1, 15), (2.5, .5, 14), (3, 1, 12), (8, .5, 11), (8.5, .5, 12), (9, 1, 14), (10.5, .5, 12), (11, 1, 11), (16, .5, 15), (16.5, .5, 17), (17, 1, 19), (18.5, .5, 17), (19, 1, 15), (24, .5, 14), (24.5, .5, 12), (25, 1, 11), (26.5, .5, 12), (27, 1, 14)], 0, .028, .15, 820, "lan"); line(L, cello, [(4, 4, 7), (12, 4, 3), (20, 4, 5), (28, 4, 2)], 0, .013, -.12, 840, "cel")
@mood("letter", 7, 80, 3, 16, .44)
def i(L):  # G minor opening into major: a kitchen table, then a train that sings
    km.part_pad(L, MN, 2, .032, fc=640, attack=1.4, release=1.6); bass(L, MN, 2, ((0, 0),), .034); line(L, pn, HAT, 0, .02, .1, 900, "pno", minor=True); line(L, cello, ANS, 0, .011, -.14, 920, "cel", up=-12, minor=True); line(L, fiddle, HAT, 8, .012, .12, 940, "vln"); line(L, accordion, ANS, 8, .01, -.15, 960, "acc"); comp(L, MJ, 2, la, (1, 2), .012, 980, 12)
@mood("working", 0, 90, 4, 8, .38)
def j(L):  # C minor: money, chocolate, shrugs
    bass(L, MN, 1, ((0, 0), (2, 2)), .044); comp(L, MN, 1, pn, (1, 3), .012, 1000); drums(L, ((1, .25), (3, .25)), .004, 1010); line(L, accordion, [(0, 1.5, 7), (1.5, .5, 8), (2, 2, 7), (4, 1.5, 5), (5.5, .5, 7), (6, 2, 3), (8, 1.5, 2), (9.5, .5, 3), (10, 2, 5), (12, 3, 7)], 0, .013, .1, 1020, "acc"); line(L, pz, [(0, .5, 12), (1, .5, 15), (2, .5, 19), (4, .5, 12), (5, .5, 17), (6, .5, 20), (8, .5, 14), (9, .5, 17), (10, .5, 23), (12, .5, 12), (13, .5, 15), (14, 1, 19)], 4, .024, -.2, 1040, "pz"); line(L, reed, [(0, 2, 3), (2, 2, 7), (4, 2, 8), (6, 2, 5), (8, 2, 2), (10, 2, 5), (12, 3, 3)], 4, .011, .12, 1060, "reed")
@mood("gunvor", 5, 70, 3, 16, .5)
def k(L):  # F major, warm: two friends, a studio, a last autumn
    km.part_pad(L, MJ, 2, .034, fc=760, attack=1.6, release=1.8); comp(L, MJ, 2, la, (1, 2), .013, 1100, 12); line(L, cello, HAT, 0, .014, -.1, 1120, "cel"); line(L, pn, ANS, 0, .016, .15, 1140, "pno", up=12); line(L, fiddle, HAT, 8, .011, .12, 1160, "vln", minor=True); line(L, cello, ANS, 8, .012, -.12, 1180, "cel", up=-12, minor=True)
@mood("taxis", 1, 54, 4, 8, .62)
def m(L):  # C-sharp minor: almost nothing; engines, a low bell, breath
    pr = [[0, 3, 7], [0, 3, 8], [-2, 3, 7], [-1, 2, 7]]; km.part_pad(L, pr, 2, .054, fc=400, attack=2.8, release=3); timp(L, range(0, 8), 0, .02, 1200); line(L, cello, [(0, 7, 0), (8, 7, 3), (16, 7, -2), (24, 7, -1)], 0, .016, .06, 1220, "cel"); line(L, pn, [(3, 1, 12), (11, 1, 8), (19, 1, 7), (27, 1, 11)], 0, .013, .28, 1240, "pno")
@mood("refuse", 9, 72, 4, 8, .46)
def n(L):  # A minor: a man at a desk says no
    km.part_pad(L, MN, 2, .04, fc=540, attack=1.6, release=1.8); pulse(L, MN, 1300, {4: 7}, .026, 280); line(L, fiddle, [(0, 3, 7), (3, 1, 8), (4, 3, 5), (7, 1, 3), (8, 3, 2), (11, 1, 3), (12, 4, 7), (16, 3, 12), (19, 1, 10), (20, 4, 8), (24, 7, 7)], 0, .01, .12, 1320, "vln"); line(L, cello, [(0, 8, 0), (8, 8, -5), (16, 8, 5), (24, 7, 0)], 0, .014, -.12, 1340, "cel")
@mood("pin", 3, 60, 4, 8, .58)
def o(L):  # E-flat minor: a cell; single plucked notes like pin holes
    km.part_pad(L, MN, 2, .044, fc=440, attack=2.4, release=2.6); line(L, la, [(0, .5, 12), (1, .5, 12), (1.5, .5, 14), (3, .5, 15), (4.5, .5, 14), (6, .5, 12), (8, .5, 11), (9, .5, 11), (9.5, .5, 12), (11, .5, 14), (14, .5, 11), (16, .5, 15), (17, .5, 15), (17.5, .5, 17), (19, .5, 19), (20.5, .5, 17), (22, .5, 15), (24, .5, 14), (25, .5, 12), (27, .5, 11), (28, 2, 12)], 0, .028, .16, 1400, "lan"); line(L, cello, [(2, 6, 0), (10, 6, -4), (18, 6, 3), (26, 5, -5)], 0, .014, -.1, 1420, "cel")
@mood("burned", 2, 62, 4, 8, .56)
def q(L):  # D minor, wide and cold: fire on snow, then a cave with a goat
    km.part_pad(L, DN, 2, .05, fc=480, attack=2, release=2.4); timp(L, range(0, 8, 2), 0, .034, 1500); line(L, fiddle, [(0, 4, 7), (4, 4, 8), (8, 4, 10), (12, 4, 7), (16, 4, 12), (20, 4, 10), (24, 7, 7)], 0, .01, .14, 1520, "vln"); line(L, cello, [(0, 4, 0), (4, 4, 3), (8, 4, 2), (12, 4, -2), (16, 4, 5), (20, 4, 3), (24, 7, 0)], 0, .015, -.12, 1540, "cel"); line(L, la, [(2, .5, 12), (6, .5, 15), (10, .5, 14), (14, .5, 10), (18, .5, 17), (22, .5, 15), (26, .5, 12)], 0, .022, .24, 1560, "lan")
@mood("monday", 7, 116, 3, 16, .36)
def r(L):  # G major, everybody at last: the whole hat tune
    bass(L, MJ, 2, ((0, 0),), .046); comp(L, MJ, 2, accordion, (1, 2), .01, 1600); line(L, fiddle, HAT, 0, .017, .12, 1620, "vln"); line(L, la, HAT, 0, .024, -.1, 1640, "lan", up=12); line(L, fiddle, HAT, 8, .016, .12, 1660, "vln"); line(L, accordion, ANS, 8, .013, -.15, 1680, "acc"); line(L, reed, HAT, 8, .01, .18, 1690, "reed"); drums(L, ((0, .3), (1, .2), (2, .2)), .005, 1695)
@mood("saved", 11, 66, 4, 8, .5)
def t(L):  # B minor: what the happy crowd did next
    km.part_pad(L, MN, 2, .042, fc=520, attack=1.8, release=2); comp(L, MN, 2, pn, (0, 2), .011, 1700); line(L, cello, [(0, 3, 0), (3, 1, 2), (4, 4, 3), (8, 3, 5), (11, 1, 3), (12, 4, 2), (16, 3, 7), (19, 1, 5), (20, 4, 3), (24, 7, 0)], 0, .016, -.1, 1720, "cel"); line(L, fiddle, [(0, 8, 7), (8, 8, 8), (16, 8, 10), (24, 7, 7)], 0, .008, .14, 1740, "vln")
@mood("quay", 0, 64, 3, 16, .56)
def u(L):  # C: the hat tune slow and whole; piano alone, then the others, and the sharp fourth stays open
    km.part_pad(L, MJ, 2, .032, fc=780, attack=1.8, release=2); bass(L, MJ, 2, ((0, 0),), .03); line(L, pn, HAT, 0, .023, .1, 1800, "pno"); line(L, cello, ANS, 0, .012, -.14, 1820, "cel", up=-12); line(L, fiddle, HAT, 8, .012, .12, 1840, "vln"); line(L, pn, ANS, 8, .015, .16, 1860, "pno", up=12); comp(L, MJ, 2, la, (1, 2), .01, 1880, 12)


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); ap.add_argument("--out", required=True); ap.add_argument("--only", nargs="*"); z = ap.parse_args(); os.makedirs(z.out, exist_ok=True)
    for nm in z.only or list(fm.MOODS):
        loop, L = fm.render(nm, 1101); km.write_wav(os.path.join(z.out, f"{nm}.wav"), loop.astype(np.float32)); x = loop if loop.shape[0] == 2 else loop.T
        print(f"{nm:11s} {L.secs:5.1f} s  lufs {km.lufs(loop):.1f} peak {20 * np.log10(np.abs(loop).max()):.1f} dB  seam {np.abs(x[:, 0] - x[:, -1]).max():.4f}", flush=True)
