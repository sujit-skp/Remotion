"""Quiet, seamless documentary beds for English explainers (Bazinga Reality), D minor, mixed to sit under narration.

    py -3.11 tools/docmusic.py --out-dir "BazingaReality/Stories/<story>/media/audio/bgm"            all three moods
    py -3.11 tools/docmusic.py --mood pulse --out-dir <dir> --seed 3                          one mood, another take

Moods (each a bar-aligned loop; everything wraps round the end, so the file tiles without a click):
  drone  60 bpm, 16 bars (64 s)  dark sub drone on D, slow fifth pad swells, a faint high shimmer   (openers, archive photos)
  pulse  96 bpm, 16 bars (40 s)  soft marimba + pizzicato figure in D dorian, light bass pulse, warm pad (explanations)
  cello  60 bpm, 16 bars (64 s)  low legato cello lines over a dark pad, no drums                       (dark reveals)
Reuses kathamusic.py (loop, pads, reverb, loudness) and cellomusic.py (bowed cello). Loops are normalised to
-24 LUFS (a bed, not a score); the film then ducks them further under the voice. Writes <mood>.wav (48 kHz stereo).
"""
import argparse
import os
import sys
import wave

import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import cellomusic as cm  # noqa: E402
import kathamusic as km  # noqa: E402

SR = km.SR
D = 50  # D3 (midi)
DORIAN = [0, 2, 3, 5, 7, 9, 10]


def marimba(m, dur=1.2):
    f = float(km.midi_hz(m))
    t = np.arange(int(dur * SR)) / SR
    s = np.sin(2 * np.pi * f * t) * np.exp(-t / 0.55)
    s += 0.35 * np.sin(2 * np.pi * 4 * f * t) * np.exp(-t / 0.09)
    s += 0.12 * np.sin(2 * np.pi * 9.9 * f * t) * np.exp(-t / 0.025)
    return s * np.minimum(1, t / 0.002)


def pizz(m, dur=0.9, seed=0):
    """Plucked string: Karplus-Strong with a soft, dark pluck."""
    f = float(km.midi_hz(m))
    n = int(dur * SR)
    p = max(2, int(round(SR / f)))
    rng = np.random.default_rng(seed)
    buf = rng.uniform(-1, 1, p)
    buf = np.convolve(buf, np.ones(4) / 4, mode="same")
    out = np.zeros(n)
    for i in range(n):
        v = buf[i % p]
        out[i] = v
        buf[i % p] = 0.996 * 0.5 * (v + buf[(i + 1) % p])
    t = np.arange(n) / SR
    return out * np.exp(-t / 0.35)


def sub(m, dur, attack=3.0, release=3.0):
    f = float(km.midi_hz(m))
    t = np.arange(int((dur + release) * SR)) / SR
    env = km.smooth(t / attack) * km.smooth((dur + release - t) / release)
    return (np.sin(2 * np.pi * f * t) + 0.25 * np.sin(2 * np.pi * 2 * f * t)) * env


def m_drone(L):
    for bar in range(0, 16, 8):
        L.add(sub(D - 24, 8 * L.bar, 4, 4), L.at(bar), 0.55, tag="sub")
    for bar, (a, b) in zip(range(0, 16, 4), [(D, D + 7), (D, D + 5), (D - 2, D + 5), (D, D + 7)]):
        for k, m in enumerate((a, b)):
            L.add(km.pad_note(m - 12, 4 * L.bar, 3.5, 3.5, fc=500, fc_bright=900, seed=bar + k), L.at(bar), 0.35, tag="pad", lo=True)
    for bar in (2, 10):
        L.add(km.pad_note(D + 24, 4 * L.bar, 4, 4, kind="choir", fc=2400, seed=40 + bar), L.at(bar), 0.05, tag="shimmer", lo=True)


def m_pulse(L):
    # gentle repeating figure: two bars, four variations over i - bVII - iv - v
    roots = [0, -2, 5, 7]
    fig = [(0, 0), (0.5, 2), (1, 4), (1.5, 2), (2, 7), (2.5, 4), (3, 2), (3.5, 4)]
    for bar in range(16):
        r = roots[(bar // 4) % 4]
        for k, (beat, deg) in enumerate(fig):
            if (bar + k) % 7 == 6:
                continue  # leave small gaps so it breathes
            pc = DORIAN[deg % 7] + r
            L.add(marimba(D + 12 + pc), L.at(bar, beat), 0.16 if beat % 1 else 0.2, pan=-0.25 + 0.5 * (k % 2), tag="marimba")
        if bar % 2 == 0:
            L.add(pizz(D - 12 + r, seed=bar), L.at(bar), 0.5, pan=0.1, tag="pizz")
            L.add(pizz(D - 12 + r + 7, seed=bar + 50), L.at(bar, 2), 0.35, pan=0.1, tag="pizz")
        if bar % 4 == 0:
            L.add(km.pad_note(D + r, 4 * L.bar, 1.5, 2.0, fc=900, seed=bar), L.at(bar), 0.16, tag="pad", lo=True)
            L.add(km.pad_note(D + r + 3, 4 * L.bar, 1.5, 2.0, fc=900, seed=bar + 9), L.at(bar), 0.12, tag="pad", lo=True)


def m_cello(L):
    lines = [
        [(0, 4, D - 12), (4, 4, D - 9)],
        [(8, 3, D - 14), (11, 5, D - 12)],
    ]
    for li, line in enumerate(lines):
        notes = [(L.at(b0), L.bar * d, m) for b0, d, m in line]
        sig, t0 = cm.legato(notes, vel=0.55, vib=10, attack=1.2, release=1.5, swell=0.3, seed=7 + li)
        L.add(sig, t0, 0.5, pan=-0.15, tag="cello")
        sig2, t02 = cm.legato([(t, d, m - 12) for t, d, m in notes], vel=0.45, vib=6, attack=1.5, release=1.5, seed=17 + li)
        L.add(sig2, t02, 0.35, pan=0.15, tag="bass cello")
    for bar in range(0, 16, 4):
        L.add(km.pad_note(D - 12, 4 * L.bar, 3, 3, fc=420, seed=bar), L.at(bar), 0.3, tag="pad", lo=True)
        L.add(km.pad_note(D - 5, 4 * L.bar, 3, 3, fc=420, seed=bar + 3), L.at(bar), 0.2, tag="pad", lo=True)


MOODS = {"drone": (60, 16, 0.45, m_drone), "pulse": (96, 16, 0.3, m_pulse), "cello": (60, 16, 0.5, m_cello)}


def render(name, seed):
    bpm, bars, wet, fn = MOODS[name]
    L = km.Loop(bpm, 4, bars, D, seed * 100 + list(MOODS).index(name))
    fn(L)
    loop = km.post(L.folded(), wet)
    loop *= 10 ** ((-24 - km.lufs(loop)) / 20)
    return km.limit(loop, -3.0), L.secs


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--out-dir", required=True)
    ap.add_argument("--mood", choices=list(MOODS), default=None)
    ap.add_argument("--seed", type=int, default=1)
    a = ap.parse_args()
    os.makedirs(a.out_dir, exist_ok=True)
    for name in [a.mood] if a.mood else MOODS:
        loop, secs = render(name, a.seed)
        pcm = (np.clip(loop.T, -1, 1) * 32767).astype("<i2")
        out = os.path.join(a.out_dir, f"{name}.wav")
        with wave.open(out, "wb") as w:
            w.setnchannels(2)
            w.setsampwidth(2)
            w.setframerate(SR)
            w.writeframes(pcm.tobytes())
        print(f"{out}  loop {secs:.1f} s  {km.lufs(loop):.1f} LUFS")


if __name__ == "__main__":
    main()
