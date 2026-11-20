"""Music beds for 04 India (Quill & Kingdom): five seamless loops with a documentary feel and its own score
(not Russia's, France's or Israel's, and not DevKatha's devotional beds — new ragas, talas and a sitar voice).

    py -3.11 QuillAndKingdom/tools/indiamusic.py --out "QuillAndKingdom/Stories/04_India/media/audio/bgm"

Moods (bar-aligned loops that tile with no seam, about -24 LUFS like the other Quill beds, for ducking under the voice):
  ancient  raag Bhupali (pentatonic Sa Re Ga Pa Dha), 72 bpm keherwa (8): tanpura, a sitar ostinato, soft tabla,
           two bansuri phrases — the Indus cities to the Guptas and the Cholas
  court    raag Yaman (sharp Ma), 88 bpm teental-style 4/4: sitar runs over a warm string pad, tabla, santoor —
           sultans, Vijayanagara, the Mughals
  raj      Kafi colour (D dorian), 80 bpm 4/4: harmonium-like reed chords, pizzicato bass, light tabla, a sitar tune —
           the Company, 1857, the Raj, the freedom movement
  dark     Marwa colour (komal Re, tivra Ma), 54 bpm: low tanpura, deep bayan pulses, a sparse low bansuri —
           invasions, massacres, famines, Partition, text cards
  hope     raag Desh-like major, 66 bpm dadra (6): pad, gentle sitar arpeggios, bansuri — independence, the ending
Instruments: sitar = a bright pluck with a jawari buzz that sweeps up the partials, sympathetic-string shimmer and a
small meend into the note; harmonium = a reed pad (square-ish saw, slow attack). Everything else (tanpura, tabla,
santoor, bansuri phrase model, pads, reverb, loudness, WAV writing) comes from tools/kathamusic.py. Needs numpy + ffmpeg.
"""
import argparse
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "tools"))
import kathamusic as km  # noqa: E402

SR = km.SR
smooth = km.smooth


# ---------------------------------------------------------------- instruments
def sitar(m, dur=1.6, seed=0, meend=0.0):
    """Sitar pluck: bright, buzzing (the jawari moves energy up the partials as the note rings), a faint shimmer of
    sympathetic strings, and an optional meend (glide up from `meend` semitones below)."""
    f = float(km.midi_hz(m))
    n = int(dur * SR)
    t = np.arange(n) / SR
    rng = np.random.default_rng(seed)
    glide = 2 ** (-meend * np.exp(-t / 0.06) / 12) if meend else np.ones(n)
    c = 3 + 10 * (1 - np.exp(-t / 0.5))  # buzzing peak's harmonic number
    s = np.zeros(n)
    for k in range(1, 26):
        fk = f * k * (1 + 0.00004 * k * k)
        if fk > 7000:
            break
        jaw = 0.35 + 1.2 * np.exp(-((k - c) / 3.0) ** 2)
        amp = k ** -0.9 * jaw * np.exp(-t * (1.1 + 0.25 * k))
        s += amp * np.sin(2 * np.pi * np.cumsum(fk * glide) / SR + rng.uniform(0, 6))
    s += 0.1 * km.band_noise(n, 1500, 5000, seed) * np.exp(-t / 0.006)  # mizrab click
    # sympathetic strings: a quiet, slow shimmer an octave and a fifth up
    for r, a in ((2.0, 0.05), (3.0, 0.03)):
        s += a * np.sin(2 * np.pi * f * r * t + rng.uniform(0, 6)) * (1 - np.exp(-t / 0.15)) * np.exp(-t / 0.9)
    s *= smooth(t / 0.002) * smooth((dur - t) / 0.08)
    return s / (np.max(np.abs(s)) + 1e-9)


def reed(m, dur, seed=0):
    """Harmonium-like reed note: odd-heavy partials, slow bellows swell, a little beating between two reeds."""
    f = float(km.midi_hz(m))
    n = int(dur * SR)
    t = np.arange(n) / SR
    rng = np.random.default_rng(seed)
    s = np.zeros(n)
    for det in (-4, 4):
        fd = f * 2 ** (det / 1200)
        for k in range(1, 14):
            if fd * k > 5000:
                break
            amp = (1.0 if k % 2 else 0.45) / k
            s += amp * np.sin(2 * np.pi * fd * k * t + rng.uniform(0, 6))
    env = smooth(t / 0.35) * smooth((dur - t) / 0.4) * (0.9 + 0.1 * np.sin(2 * np.pi * 0.5 * t))
    return s * env / (np.max(np.abs(s)) + 1e-9)


def pluck_bass(m, dur=0.6):
    f = float(km.midi_hz(m))
    n = int(dur * SR)
    t = np.arange(n) / SR
    s = np.sin(2 * np.pi * f * t) + 0.35 * np.sin(4 * np.pi * f * t) * np.exp(-t / 0.08)
    return s * smooth(t / 0.004) * np.exp(-t / 0.28) * smooth((dur - t) / 0.04)


def bansuri(L, notes, start_bar, gain, seed, breath=0.02, pan=-0.15):
    """notes = [(start_beat, beats, midi)]"""
    sig = km.flute_phrase(tuple(tuple(x) for x in notes), L.beat, seed, breath)
    L.add(sig, L.at(start_bar) + L.rng.uniform(-0.01, 0.01), gain, pan, "bansuri")


def tabla_cycle(L, bar, bols, gain, accents=(0,)):
    step = L.bpb / len(bols)
    for i, b in enumerate(bols):
        if b == "-":
            continue
        g = (1.0 if i in accents else 0.68) * L.rng.uniform(0.9, 1.05)
        L.add(km.tabla(b, L.sa), L.at(bar, i * step) + L.rng.uniform(-0.005, 0.005), gain * g, 0.12, "tabla")


# ---------------------------------------------------------------- moods
MOODS = {}


def mood(name, bpm, bpb, bars, wet):
    def deco(fn):
        MOODS[name] = dict(bpm=bpm, bpb=bpb, bars=bars, wet=wet, fn=fn)
        return fn
    return deco


BHUP = [0, 2, 4, 7, 9]  # Bhupali: Sa Re Ga Pa Dha


@mood("ancient", 72, 8, 12, 0.36)
def m_ancient(L):
    km.part_tanpura(L, L.bar, 0.17)
    km.part_pad(L, [[0, 7, 12], [0, 9, 16], [0, 7, 14], [0, 4, 12]], 3, 0.08, fc=900, attack=3.0, release=3.0)
    keherwa = ["dha", "ge", "na", "ti", "na", "ka", "dhin", "na"]
    for bar in range(L.bars):
        tabla_cycle(L, bar, keherwa if bar % 4 != 3 else ["dha", "ge", "na", "dha", "ti", "na", "dha", "-"], 0.13, (0, 4))
        # sitar ostinato in Bhupali, sparse: 4 notes a cycle, meend on the first
        pat = [[0, 4, 7, 9], [12, 9, 7, 4], [2, 4, 7, 4], [9, 7, 4, 2]][bar % 4]
        for e, o in enumerate(pat):
            L.add(sitar(L.sa + o, 1.5, seed=bar * 8 + e, meend=1.0 if e == 0 else 0.0), L.at(bar, e * 2), 0.11, 0.25, "sitar")
    s = L.sa + 12
    bansuri(L, [(0, 3, s + 7), (3, 1, s + 9), (4, 2, s + 7), (6, 2, s + 4), (8, 2, s + 2), (10, 6, s)], 2, 0.07, 41)
    bansuri(L, [(0, 2, s + 4), (2, 2, s + 7), (4, 4, s + 9), (8, 2, s + 12), (10, 2, s + 9), (12, 4, s + 7)], 8, 0.07, 42)


@mood("court", 88, 4, 16, 0.3)
def m_court(L):
    # Yaman: Ni Re Ga Ma# Pa Dha Ni; chords as colour only: I, V/7, IV#-ish, I
    km.part_tanpura(L, 2 * L.bar, 0.12)
    km.part_pad(L, [[0, 4, 7, 12], [-1, 2, 7, 11], [-3, 2, 6, 9], [0, 4, 7, 12]], 4, 0.07, fc=1300, attack=1.6, release=2.0)
    teen = ["dha", "dhin", "dhin", "dha", "dha", "dhin", "dhin", "dha"]
    for bar in range(L.bars):
        tabla_cycle(L, bar, teen if bar % 2 == 0 else ["dha", "tin", "tin", "na", "na", "dhin", "dhin", "dha"], 0.12, (0,))
    run = [(0, 11), (0.5, 14), (1, 16), (1.5, 18), (2, 19), (3, 18), (3.5, 16), (4, 14), (5, 16), (5.5, 18), (6, 16),
           (7, 14), (8, 12)]
    for rep in (1, 9):
        for beat, o in run:
            L.add(sitar(L.sa + o - 12, 1.2, seed=rep * 50 + int(beat * 2), meend=1.0 if beat in (2, 8) else 0.0),
                  L.at(rep) + beat * L.beat, 0.12, -0.2, "sitar")
    for bar in list(range(4, 8)) + list(range(12, 16)):
        tones = [L.sa + o for o in (4, 7, 11, 12)]
        for i in range(4):
            L.add(km.santoor(tones[(i + bar) % 4]), L.at(bar, i), 0.11 * (1.0 if i == 0 else 0.7), 0.3, "santoor")


@mood("raj", 80, 4, 16, 0.3)
def m_raj(L):
    # D dorian / Kafi: Dm7 G Am C — reed chords on 1 and 3, pizzicato bass, light tabla, a sitar tune twice
    prog = [(0, [0, 3, 7, 10]), (5, [0, 4, 7]), (7, [0, 3, 7]), (10, [0, 4, 7])]
    for bar in range(L.bars):
        r, ch = prog[(bar // 2) % 4]
        for beat in (0, 2):
            for j, o in enumerate(ch):
                L.add(reed(L.sa - 12 + r + o, 1.9 * L.beat, seed=bar * 10 + beat + j), L.at(bar, beat), 0.035, 0.0, "reed")
        L.add(pluck_bass(L.sa - 24 + r, 0.7), L.at(bar, 0), 0.2, -0.1, "bass")
        L.add(pluck_bass(L.sa - 24 + r + 7, 0.5), L.at(bar, 2), 0.13, -0.1, "bass")
        tabla_cycle(L, bar, ["dha", "-", "ti", "na", "dha", "ge", "na", "-"], 0.1, (0, 4))
    tune = [(0, 1, 12), (1, 1, 14), (2, 1, 15), (3, 1, 17), (4, 2, 19), (6, 1, 17), (7, 1, 15), (8, 2, 14), (10, 1, 12),
            (11, 1, 10), (12, 3, 12)]
    for rep in (2, 10):
        for beat, d, o in tune:
            L.add(sitar(L.sa + o - 12, max(0.7, d * L.beat * 1.2), seed=rep * 60 + beat, meend=1.0 if d >= 2 else 0.0),
                  L.at(rep) + beat * L.beat, 0.11, 0.2, "sitar")


@mood("dark", 54, 4, 12, 0.44)
def m_dark(L):
    km.part_tanpura(L, L.bar, 0.16)
    # Marwa colour: Sa with komal Re leaning in, a tivra Ma ache
    km.part_pad(L, [[0, 7, 12], [1, 6, 13], [0, 6, 12], [0, 7, 12]], 3, 0.16, fc=550, attack=3.0, release=3.0)
    km.part_pad(L, [[-12]], 6, 0.09, fc=280, attack=4.0, release=4.0, tag="sub")
    for bar in range(0, L.bars, 2):
        L.add(km.tabla("ge", L.sa), L.at(bar, 0), 0.2, 0.0, "bayan")
        L.add(km.tabla("ge", L.sa), L.at(bar, 2.5), 0.08, 0.0, "bayan")
    s = L.sa
    bansuri(L, [(0, 3, s + 12), (3, 1, s + 13), (4, 4, s + 11), (8, 2, s + 13), (10, 6, s + 12)], 4, 0.055, 51, breath=0.03, pan=0.1)


@mood("hope", 66, 6, 16, 0.38)
def m_hope(L):
    # Desh-like major: I IV V I in dadra cycles (6 beats), sitar arpeggios, bansuri on top
    km.part_tanpura(L, 2 * L.bar, 0.12)
    chords = [[0, 4, 7, 12], [5, 9, 12, 17], [7, 11, 14, 19], [0, 4, 7, 12]]
    km.part_pad(L, chords, 4, 0.12, fc=1500, attack=2.2, release=2.5)
    dadra = ["dha", "dhin", "na", "dha", "tin", "na"]
    for bar in range(L.bars):
        tabla_cycle(L, bar, dadra, 0.1, (0, 3))
        ch = chords[(bar // 4) % 4]
        for i, idx in enumerate([0, 1, 2, 3, 2, 1]):
            if i in (1, 4) and bar % 2:
                continue
            L.add(sitar(L.sa + ch[idx] - 12, 1.4, seed=bar * 6 + i), L.at(bar, i), 0.08 * (1.0 if i == 0 else 0.75), 0.22, "sitar")
    s = L.sa + 12
    bansuri(L, [(0, 3, s + 4), (3, 1, s + 5), (4, 2, s + 7), (6, 3, s + 9), (9, 3, s + 7), (12, 6, s + 4)], 4, 0.07, 61)
    bansuri(L, [(0, 2, s + 7), (2, 2, s + 9), (4, 4, s + 12), (8, 2, s + 11), (10, 2, s + 9), (12, 6, s + 7)], 12, 0.07, 62)


KEYS = {"ancient": 1, "court": 4, "raj": 2, "dark": 11, "hope": 9}  # C#, E, D, B, A


def render(name, seed=19):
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
        print(f"{name:8s} {secs:5.1f} s loop  -> {path}  (lufs {km.lufs(loop):.1f})")


if __name__ == "__main__":
    main()
