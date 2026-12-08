"""Music for the 00 Drain the North Sea sample (Quill & Kingdom): one 54 s through-composed bed, not a loop.

    python -P -X utf8 QuillAndKingdom/tools/northseamusic.py --out "QuillAndKingdom/Stories/00_DrainTheNorthSea/media/audio/bgm.wav"

Sections follow the film: 0-4.5 calm sea (D dorian choir pad), 4.5-12 the drain (low swell opening up, a slow
descending bass), 12-34 Doggerland (warm F/C pads + a plucked harp arpeggio), 34-41 the water returns (Bb/Gm, a low
pulse), 41-54 the resolve (Dm -> F, sparse plucks, fade). Pads come from tools/kathamusic.py; the harp pluck is here.
About -24 LUFS like the other Quill beds. Needs numpy.
"""
import argparse
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "..", "tools"))
import kathamusic as km  # noqa: E402

SR = km.SR
DUR = 54.0


def up(x):
    """12 kHz pad audio -> 48 kHz (linear interpolation is fine for dark pads)."""
    n = x.shape[1] * 4
    xi = np.arange(n) / 4
    return np.stack([np.interp(xi, np.arange(x.shape[1]), ch) for ch in x])


def harp(m, dur=3.0, seed=0, pan=0.0):
    """Plucked harp string: harmonics with faster decay up high, a soft pick."""
    f0 = float(km.midi_hz(m))
    n = int(dur * SR)
    t = np.arange(n) / SR
    rng = np.random.default_rng(seed)
    s = np.zeros(n)
    for k in range(1, 9):
        if f0 * k > 9000:
            break
        s += (0.9 ** k) / k * np.sin(2 * np.pi * f0 * k * t * (1 + 0.0004 * k) + rng.uniform(0, 6)) * np.exp(-t * (1.1 + 0.9 * k))
    s *= np.minimum(1, t / 0.004)
    gl, gr = km.pan_gains(pan)
    return np.stack([s * gl, s * gr])


def add(out, x, at, gain):
    i = int(at * SR)
    j = min(out.shape[1], i + x.shape[1])
    if j > i:
        out[:, i:j] += x[:, : j - i] * gain


def pad(out, notes, at, dur, gain, kind="choir", fc=900, fc_bright=None, attack=1.6, release=2.2, seed=0):
    for k, m in enumerate(notes):
        add(out, up(km.pad_note(m, dur, attack, release, kind=kind, fc=fc, fc_bright=fc_bright, seed=seed + k)), at, gain)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", required=True)
    a = ap.parse_args()
    n = int((DUR + 4) * SR)
    out = np.zeros((2, n))

    # 0-4.5 calm sea: D dorian choir + soft water noise
    pad(out, [50, 57, 62, 65], 0.0, 4.6, 0.55, kind="choir", fc=800, seed=1)
    wave = km.band_noise(int(8 * SR), 200, 1400, 3) * (0.5 + 0.5 * np.sin(np.linspace(0, 3 * np.pi, int(8 * SR))) ** 2)
    add(out, np.stack([wave, np.roll(wave, 900)]) * np.linspace(1, 0, wave.size), 0.0, 0.05)
    # 4.5-12 the drain: low swell that opens up, a descending bass line D-C-Bb-A
    pad(out, [38, 45, 50], 4.4, 7.4, 0.6, kind="saw", fc=400, fc_bright=1500, attack=3.0, release=2.0, seed=11)
    for i, m in enumerate([38, 36, 34, 33]):
        add(out, up(km.pad_note(m, 1.7, 0.4, 1.2, kind="saw", fc=300, seed=20 + i)), 4.6 + i * 1.8, 0.5)
    # 12-34 Doggerland: warm pads + a harp arpeggio
    chords = [[41, 48, 53, 57, 60], [36, 43, 52, 55, 60], [38, 45, 53, 57, 62], [34, 41, 50, 53, 58]]  # F, C, Dm, Bb
    for i, ch in enumerate(chords * 2):
        at = 11.8 + i * 2.75
        if at > 33.5:
            break
        pad(out, ch[:3], at, 2.9, 0.42, kind="choir", fc=1000, attack=1.0, release=1.6, seed=40 + i)
        for j, m in enumerate([ch[1] + 12, ch[2] + 12, ch[3] + 12, ch[4] + 12, ch[3] + 12, ch[2] + 12]):
            add(out, harp(m, 2.6, seed=100 + i * 7 + j, pan=-0.4 + 0.16 * j), at + j * 0.46, 0.16)
    # 34-41 the water returns: Bb -> Gm, low pulse
    pad(out, [34, 41, 50, 53], 33.8, 3.6, 0.55, kind="saw", fc=500, fc_bright=1300, attack=1.2, seed=70)
    pad(out, [31, 38, 46, 50], 37.4, 3.8, 0.55, kind="saw", fc=500, fc_bright=1300, attack=1.0, seed=75)
    for k in range(14):
        at = 34.0 + k * 0.5
        add(out, up(km.pad_note(26 if k % 4 else 31, 0.12, 0.01, 0.3, kind="saw", fc=180, seed=90 + k)), at, 0.75)
    # 41-54 resolve: Dm -> F, sparse plucks, long fade
    pad(out, [38, 45, 50, 53, 57], 41.0, 5.6, 0.5, kind="choir", fc=900, seed=120)
    pad(out, [41, 48, 53, 57, 60], 46.0, 7.0, 0.5, kind="choir", fc=900, release=3.0, seed=125)
    for j, (at, m) in enumerate([(41.4, 69), (42.8, 74), (44.2, 72), (46.2, 72), (47.6, 77), (49.4, 76), (51.0, 72)]):
        add(out, harp(m, 3.2, seed=200 + j, pan=0.3 - 0.1 * j), at, 0.16)

    out = km.post(out, 0.45)
    out = out[:, : int(DUR * SR)]
    fade = np.ones(out.shape[1])
    k = int(2.5 * SR)
    fade[-k:] = np.linspace(1, 0, k)
    out *= fade
    out *= 10 ** ((-24 - km.lufs(out)) / 20)
    out = km.limit(out, -3.0)
    os.makedirs(os.path.dirname(os.path.abspath(a.out)), exist_ok=True)
    km.write_wav(a.out, out.astype(np.float32))
    print(f"wrote {a.out}: {out.shape[1] / SR:.1f} s, {km.lufs(out):.1f} LUFS")


if __name__ == "__main__":
    main()
