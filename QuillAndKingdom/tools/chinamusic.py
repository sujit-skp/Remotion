"""Music beds for 08 China (Quill & Kingdom): eight seamless loops with a Chinese score of their own (not the beds of
Russia, France, Israel, India, America, the Mongols or Japan — new instruments: guzheng, erhu, dizi, pipa, gong, dagu).

    python -P -X utf8 QuillAndKingdom/tools/chinamusic.py --out "QuillAndKingdom/Stories/08_China/media/audio/bgm"

Moods (bar-aligned loops that tile with no seam, about -24 LUFS like the other Quill beds, for ducking under the voice):
  pact     A yu mode, 50 bpm: low drone, sparse guzheng, a quiet erhu line, soft heartbeat drum — the 1978 night
  ancient  D yu mode, 58 bpm: guzheng with bends, gong, wind, a far dizi — Yellow River, Yu, Shang, Zhou
  empire   D shang mode, 80 bpm: dagu war drums, woodblock, low guzheng ostinato, erhu call — Warring States, Qin
  golden   F gong mode, 66 bpm: guzheng arpeggios, dizi melody, warm pad — Han, the Silk Road, paper
  tang     G gong mode, 88 bpm: pipa tremolo, hand drum, dizi tune — Chang'an, Wu Zetian, the Song
  steppe   E yu mode, 72 bpm: horse-gallop drums, erhu, low horn — Mongols, Ming, Qing
  war      C yu mode, 46 bpm: dark drone, gong, slow drums, erhu — opium, Taiping, the twentieth century
  rebirth  C gong mode, 92 bpm: soft synth arpeggio, pad, sub pulse, guzheng accents — the reboot, today
Reverb, loudness and WAV writing come from tools/kathamusic.py. Needs numpy.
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

# Chinese pentatonic modes (semitones from the tonic)
GONG = [0, 2, 4, 7, 9]
SHANG = [0, 2, 5, 7, 10]
YU = [0, 3, 5, 7, 10]


def deg(scale, i):
    """i-th degree of a pentatonic mode, across octaves."""
    return scale[i % 5] + 12 * (i // 5)


# ---------------------------------------------------------------- instruments
def guzheng(m, dur=2.6, seed=0, bend=0.0):
    """Plucked zither: rich low body, bright pluck, long ring; optional press-bend after the pluck (a guzheng gesture)."""
    f0 = float(km.midi_hz(m))
    n = int(dur * SR)
    t = np.arange(n) / SR
    rng = np.random.default_rng(seed)
    f = f0 * (1 + bend * smooth((t - 0.25) / 0.3)) * (1 + 0.002 * np.exp(-t / 0.04))
    ph = km.phase_of(f)
    s = np.zeros(n)
    for k in range(1, 12):
        if f0 * k > 8000:
            break
        a = k ** -0.9 * (1.0 if k % 2 else 0.85)
        s += a * np.exp(-t * (0.7 + 0.75 * k)) * np.sin(2 * np.pi * k * ph + rng.uniform(0, 6))
    s += 0.1 * km.band_noise(n, 2000, 7000, seed) * np.exp(-t / 0.005)
    s *= smooth(t / 0.002) * smooth((dur - t) / 0.1)
    return s / (np.max(np.abs(s)) + 1e-9)


def pipa(m, dur=1.2, seed=0, trem=True):
    """Pipa: a brighter, drier pluck; with `trem` the fast lun tremolo (about 14 plucks a second)."""
    if not trem:
        return guzheng(m, dur, seed) * 0.9
    n = int(dur * SR)
    s = np.zeros(n)
    step = int(SR / 14)
    for i, at in enumerate(range(0, n - 200, step)):
        p = guzheng(m, min(0.5, (n - at) / SR), seed + i)
        s[at:at + len(p)] += p[: n - at] * (0.75 + 0.25 * ((i % 2) == 0))
    t = np.arange(n) / SR
    s *= smooth(t / 0.03) * smooth((dur - t) / 0.12)
    return s / (np.max(np.abs(s)) + 1e-9)


def erhu(notes, beat, seed=0):
    """Bowed two-string fiddle phrase: notes = [(beat, beats, midi)]; nasal saw-like tone, slides between notes,
    vibrato that grows through each note."""
    total = max(b + d for b, d, _ in notes) * beat + 0.6
    n = int(total * SR)
    t = np.arange(n) / SR
    f = np.full(n, float(km.midi_hz(notes[0][2])))
    amp = np.zeros(n)
    for b, d, m in notes:
        i0, i1 = int(b * beat * SR), min(n, int((b + d) * beat * SR))
        target = float(km.midi_hz(m))
        seg = np.arange(i1 - i0) / SR
        prev = f[i0 - 1] if i0 > 0 else target
        f[i0:i1] = target + (prev - target) * np.exp(-seg / 0.06)  # a short slide into the note
        vib = 1 + 0.006 * smooth((seg - 0.25) / 0.4) * np.sin(2 * np.pi * 5.5 * seg)
        f[i0:i1] *= vib
        dd = (i1 - i0) / SR
        amp[i0:i1] = smooth(seg / 0.12) * smooth((dd - seg) / 0.15) * (0.85 + 0.15 * np.sin(np.pi * seg / max(dd, 0.1)))
    ph = km.phase_of(f)
    rng = np.random.default_rng(seed)
    s = np.zeros(n)
    for k in range(1, 10):
        s += (k ** -1.2) * (1.15 if k in (2, 3) else 1.0) * np.sin(2 * np.pi * k * ph + rng.uniform(0, 6))
    s += 0.04 * km.band_noise(n, 1500, 5000, seed)  # bow hair
    s *= amp
    return s / (np.max(np.abs(s)) + 1e-9)


def dizi(notes, beat, seed=0):
    """Bamboo flute: brighter and breathier than the shakuhachi."""
    return km.flute_phrase(tuple(tuple(x) for x in notes), beat, seed, 0.1)


def gong(m=38, dur=5.0, seed=0):
    """Chinese gong: inharmonic partials whose pitch swells after the strike."""
    f0 = float(km.midi_hz(m))
    n = int(dur * SR)
    t = np.arange(n) / SR
    rng = np.random.default_rng(seed)
    s = np.zeros(n)
    for r, a, dec in ((1.0, 1.0, 1.4), (1.47, 0.6, 1.8), (2.09, 0.45, 2.4), (2.56, 0.3, 3.0), (3.4, 0.2, 4.0)):
        f = f0 * r * (1 + 0.04 * smooth(t / 0.6))
        s += a * np.exp(-t * dec / 2) * np.sin(2 * np.pi * km.phase_of(f) + rng.uniform(0, 6))
    s += 0.15 * km.band_noise(n, 300, 3000, seed) * np.exp(-t / 0.05)
    s *= smooth(t / 0.004)
    return s / (np.max(np.abs(s)) + 1e-9)


def dagu(size=1.0, seed=0):
    """Big barrel war drum (size 1) to small hand drum (size 0.4)."""
    f0 = 58 / size
    s = km.membrane(f0, 1.4 * size + 0.3, (1, 1.6, 2.3, 3.0), (1, 0.4, 0.2, 0.1), (3.6 / size, 6, 9, 13), bend=0.3, bend_t=0.035)
    s = s + 0.3 * km.hit_noise(len(s) / SR, 250, 2200, 25, seed)[: len(s)]
    return s / (np.max(np.abs(s)) + 1e-9)


def woodblock(seed=0, m=79):
    n = int(0.1 * SR)
    t = np.arange(n) / SR
    f = float(km.midi_hz(m))
    s = np.sin(2 * np.pi * f * t) * np.exp(-t / 0.02) + 0.3 * km.band_noise(n, 2000, 6000, seed) * np.exp(-t / 0.006)
    return s / (np.max(np.abs(s)) + 1e-9)


def synth(m, dur, seed=0):
    f = float(km.midi_hz(m))
    n = int(dur * SR)
    t = np.arange(n) / SR
    s = np.sin(2 * np.pi * f * t) + 0.25 * np.sin(2 * np.pi * 2 * f * t + 0.5) + 0.1 * np.sin(2 * np.pi * 3 * f * t)
    return s * smooth(t / 0.01) * np.exp(-t / 0.35) * smooth((dur - t) / 0.05)


# ---------------------------------------------------------------- moods
MOODS = {}


def mood(name, bpm, bpb, bars, wet):
    def deco(fn):
        MOODS[name] = dict(bpm=bpm, bpb=bpb, bars=bars, wet=wet, fn=fn)
        return fn
    return deco


@mood("pact", 50, 4, 10, 0.48)
def m_pact(L):
    km.part_pad(L, [[0, 7], [-2, 5], [0, 7], [-4, 3]], 2, 0.12, fc=430, attack=3.0, release=3.0)
    for bar in range(L.bars):  # a soft heartbeat
        L.add(dagu(0.8, bar), L.at(bar, 0), 0.05, 0.0, "beat")
        L.add(dagu(0.8, bar + 50), L.at(bar, 0.45), 0.03, 0.0, "beat")
    for i, (bar, b, d) in enumerate([(1, 0, 4), (2, 2, 3), (4, 0, 2), (5, 1, 4), (7, 0, 5), (8, 2, 3)]):
        L.add(guzheng(L.sa + deg(YU, d) - 12, 3.0, seed=10 + i, bend=0.02 if i % 3 == 1 else 0.0), L.at(bar, b), 0.06, 0.2, "zheng")
    s = L.sa
    L.add(erhu([(0, 4, s + 7), (4, 2, s + 5), (6, 6, s + 3)], L.beat, 21), L.at(3), 0.035, -0.25, "erhu")


@mood("ancient", 58, 4, 12, 0.46)
def m_ancient(L):
    km.part_pad(L, [[0, 7], [0, 7, 10], [-2, 5], [0, 7]], 3, 0.1, fc=520, attack=3.0, release=3.0)
    for i, (bar, b, d) in enumerate([(0, 0, 5), (1, 2, 7), (2, 1, 6), (3, 0, 3), (4, 2, 7), (6, 0, 5), (7, 1, 8),
                                     (8, 0, 7), (9, 2, 6), (10, 0, 4), (11, 1, 5)]):
        L.add(guzheng(L.sa + deg(YU, d) - 12, 3.0, seed=30 + i, bend=0.03 if i % 4 == 2 else 0.0), L.at(bar, b), 0.08,
              0.2 if i % 2 else -0.2, "zheng")
    L.add(gong(L.sa - 24, 6.0, 1), L.at(0), 0.05, 0.0, "gong")
    L.add(gong(L.sa - 19, 5.0, 2), L.at(6), 0.035, 0.0, "gong")
    for i, bar in enumerate((2, 8)):
        n = int(3.5 * SR)
        tt = np.arange(n) / SR
        wind = km.band_noise(n, 300, 1400, 77 + i) * smooth(tt / 1.5) * smooth((3.5 - tt) / 1.5)
        L.add(wind, L.at(bar, 1), 0.03, 0.3 - 0.6 * i, "wind")
    s = L.sa + 12
    L.add(dizi([(0, 3, s + 7), (3, 1, s + 10), (4, 4, s + 7), (8, 4, s + 3)], L.beat, 41), L.at(4), 0.035, -0.25, "dizi")


@mood("empire", 80, 4, 8, 0.3)
def m_empire(L):
    km.part_pad(L, [[0, 7], [-2, 5], [0, 7], [3, 10]], 2, 0.09, fc=460, attack=1.4, release=2.0)
    pat = [(0, 1.0, 0.15), (1, 0.55, 0.07), (1.5, 0.55, 0.06), (2, 1.0, 0.12), (3, 0.55, 0.07), (3.5, 0.7, 0.08)]
    for bar in range(L.bars):
        for k, (b, size, g) in enumerate(pat):
            L.add(dagu(size, bar * 6 + k), L.at(bar, b), g, -0.15 if size < 1 else 0.0, "drum")
        for b in (0.5, 2.5):
            L.add(woodblock(bar * 2 + int(b)), L.at(bar, b), 0.025, 0.3, "block")
        for i, d in enumerate([0, 0, 3, 2]):
            L.add(guzheng(L.sa - 24 + deg(SHANG, d), 0.9, seed=bar * 4 + i), L.at(bar, i), 0.05, 0.1, "zheng")
    s = L.sa + 12
    L.add(erhu([(0, 2, s), (2, 1, s + 2), (3, 5, s - 2)], L.beat, 61), L.at(2), 0.035, -0.25, "erhu")
    L.add(erhu([(0, 2, s - 5), (2, 6, s - 3)], L.beat, 62), L.at(6), 0.035, -0.25, "erhu")


@mood("golden", 66, 4, 16, 0.38)
def m_golden(L):
    chords = [[0, 4, 7, 12], [-3, 4, 9, 12], [2, 7, 9, 14], [0, 4, 7, 12]]
    km.part_pad(L, chords, 4, 0.07, fc=1300, attack=2.0, release=2.5)
    for bar in range(L.bars):
        ch = chords[(bar // 4) % 4]
        for i, idx in enumerate([0, 1, 2, 3, 2, 1]):
            L.add(guzheng(L.sa + ch[idx] - 12 + (12 if i == 3 else 0), 1.9, seed=bar * 6 + i), L.at(bar, i * 2 / 3), 0.05, 0.15, "zheng")
    s = L.sa + 12
    L.add(dizi([(0, 2, s + 7), (2, 2, s + 9), (4, 4, s + 12), (8, 2, s + 9), (10, 2, s + 7), (12, 4, s + 4)], L.beat, 71), L.at(4), 0.04, -0.2, "dizi")
    L.add(dizi([(0, 3, s + 4), (3, 1, s + 7), (4, 4, s + 9), (8, 4, s + 7), (12, 4, s)], L.beat, 72), L.at(12), 0.04, -0.2, "dizi")


@mood("tang", 88, 4, 16, 0.32)
def m_tang(L):
    prog = [[0, 4, 7], [2, 7, 9], [-3, 4, 9], [0, 4, 7]]
    km.part_pad(L, prog, 4, 0.05, fc=1300, attack=1.2, release=1.6)
    for bar in range(L.bars):
        ch = prog[(bar // 4) % 4]
        L.add(pipa(L.sa + ch[0], 1.3, seed=bar), L.at(bar, 0), 0.04, 0.25, "pipa")
        for i in (1.5, 2.5, 3):
            L.add(pipa(L.sa + ch[1 + int(i) % 2], 0.6, seed=bar * 3 + int(i * 2), trem=False), L.at(bar, i), 0.035, 0.25, "pipa")
        L.add(dagu(0.45, bar), L.at(bar, 0), 0.05, -0.1, "drum")
        L.add(dagu(0.4, bar + 30), L.at(bar, 2), 0.035, -0.1, "drum")
        L.add(woodblock(bar, 84), L.at(bar, 3.5), 0.02, 0.2, "block")
    s = L.sa + 12
    tune = [(0, 1, s + 7), (1, 1, s + 9), (2, 2, s + 12), (4, 2, s + 9), (6, 2, s + 7), (8, 1, s + 4), (9, 1, s + 7), (10, 6, s + 2)]
    L.add(dizi(tune, L.beat, 81), L.at(4), 0.045, -0.25, "dizi")
    L.add(dizi([(0, 2, s + 12), (2, 2, s + 9), (4, 4, s + 7), (8, 4, s + 4), (12, 4, s)], L.beat, 82), L.at(12), 0.045, -0.25, "dizi")


@mood("steppe", 72, 4, 8, 0.3)
def m_steppe(L):
    km.part_pad(L, [[0, 7], [-2, 5], [-4, 3], [-2, 5]], 2, 0.09, fc=480, attack=1.5, release=2.0)
    for bar in range(L.bars):  # galloping hooves: da-da-DUM
        for b in range(4):
            L.add(dagu(0.5, bar * 12 + b * 3), L.at(bar, b), 0.035, -0.1, "gallop")
            L.add(dagu(0.5, bar * 12 + b * 3 + 1), L.at(bar, b + 0.25), 0.03, -0.1, "gallop")
            L.add(dagu(0.8, bar * 12 + b * 3 + 2), L.at(bar, b + 0.5), 0.05, 0.0, "gallop")
        L.add(km.bass_pulse(L.sa - 24, 1.2), L.at(bar, 0), 0.08, 0.0, "bass")
    s = L.sa + 12
    L.add(erhu([(0, 3, s + 7), (3, 1, s + 5), (4, 4, s + 3), (8, 2, s + 5), (10, 6, s)], L.beat, 91), L.at(1), 0.04, -0.2, "erhu")
    L.add(km.brass(L.sa - 12, 4 * L.beat, 92), L.at(4), 0.03, 0.2, "horn")


@mood("war", 46, 4, 10, 0.46)
def m_war(L):
    km.part_pad(L, [[0, 7, 12], [1, 8, 13], [0, 7, 12], [-4, 3, 8]], 2, 0.12, fc=460, attack=3.0, release=3.0)
    km.part_pad(L, [[-12]], 5, 0.08, fc=230, attack=4.0, release=4.0, tag="sub")
    L.add(gong(L.sa - 24, 7.0, 5), L.at(0), 0.05, 0.0, "gong")
    for bar in (2, 4, 7, 9):
        L.add(dagu(1.0, bar), L.at(bar, 0), 0.08, 0.0, "drum")
    s = L.sa
    L.add(erhu([(0, 4, s + 3), (4, 2, s + 1), (6, 6, s)], L.beat, 101), L.at(3), 0.035, -0.25, "erhu")
    for i, (bar, b, d) in enumerate([(1, 0, 5), (5, 2, 4), (8, 0, 3)]):
        L.add(guzheng(L.sa + deg(YU, d) - 12, 3.2, seed=110 + i), L.at(bar, b), 0.05, 0.15, "zheng")


@mood("rebirth", 92, 4, 16, 0.32)
def m_rebirth(L):
    chords = [[0, 4, 7], [-3, 0, 4], [-7, -3, 0], [-5, -1, 2]]
    km.part_pad(L, chords, 4, 0.07, fc=1300, attack=1.5, release=2.0)
    for bar in range(L.bars):
        ch = chords[(bar // 4) % 4]
        for i in range(8):
            o = GONG[(i * 2 + bar) % 5] + (12 if i >= 4 else 0)
            L.add(synth(L.sa + o, 0.42, seed=bar * 8 + i), L.at(bar, i * 0.5), 0.04, 0.25 if i % 2 else -0.25, "arp")
        L.add(dagu(0.5, bar), L.at(bar, 0), 0.06, 0.0, "kick")
        L.add(km.bass_pulse(L.sa - 24 + ch[0], 1.0), L.at(bar, 0), 0.09, 0.0, "bass")
        if bar % 4 == 3:
            L.add(guzheng(L.sa + 12 + GONG[bar % 5], 1.8, seed=bar), L.at(bar, 3), 0.05, 0.3, "zheng")


KEYS = {"pact": 9, "ancient": 2, "empire": 2, "golden": 5, "tang": 7, "steppe": 4, "war": 0, "rebirth": 0}


def render(name, seed=31):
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
