"""Night-mind beds for Bazinga Reality Story 12 (What Overthinking Does to Your Brain): soft felt piano at night,
a restless circular ostinato for the thought loops, a light curious celesta for the lab/research beats, a warm dawn
theme for the tools and the morning. Own sound, not docmusic's D-minor marimba/cello beds.

    py -3.11 tools/nightmusic.py --out-dir "BazingaReality/Stories/<story>/media/audio/bgm"          all four moods
    py -3.11 tools/nightmusic.py --mood spin --out-dir <dir> --seed 3                         one mood, another take

Moods (bar-aligned loops; everything wraps round the end, so each file tiles without a click):
  night  56 bpm, 16 bars  A minor add9: sparse felt-piano motif, low pad, faint high air       (hook, night hours, sleep)
  spin   84 bpm, 16 bars  felt-piano 8th-note arpeggio that keeps circling (Am-F-Dm-E), pizz bass (rumination, worry)
  lab    100 bpm, 16 bars celesta + pizz in C lydian, soft pad, light and curious               (studies, explanations)
  dawn   66 bpm, 16 bars  F-C-Dm-Bb warm pad, slow piano melody, soft high strings               (tools, morning, close)
Reuses kathamusic.py (Loop, pads, reverb, loudness) and docmusic.py (pizz). Normalised to -24 LUFS; the film ducks them.
"""
import argparse
import os
import sys
import wave

import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import docmusic as dm  # noqa: E402
import kathamusic as km  # noqa: E402

SR = km.SR
A = 57  # A3


def felt(m, dur=3.0, vel=1.0):
    """Felt piano: soft hammer, slightly inharmonic partials, two strings a hair apart, dark decay."""
    f = float(km.midi_hz(m))
    t = np.arange(int(dur * SR)) / SR
    s = np.zeros_like(t)
    for k, amp in enumerate((1.0, 0.42, 0.2, 0.09, 0.05, 0.025), start=1):
        fk = f * k * np.sqrt(1 + 0.0004 * k * k)
        dec = 2.2 / (1 + 0.55 * (k - 1)) * (1.3 if m < 60 else 1.0)
        s += amp * (np.sin(2 * np.pi * fk * t) + 0.6 * np.sin(2 * np.pi * fk * 1.0012 * t + 0.7)) * np.exp(-t / dec)
    thump = np.sin(2 * np.pi * f * 0.5 * t) * np.exp(-t / 0.05) * 0.15
    env = np.minimum(1, t / 0.006) * km.smooth((dur - t) / 0.3)
    return (s / 1.6 + thump) * env * vel


def celesta(m, dur=1.6):
    f = float(km.midi_hz(m))
    t = np.arange(int(dur * SR)) / SR
    s = np.sin(2 * np.pi * f * t) * np.exp(-t / 0.7)
    s += 0.25 * np.sin(2 * np.pi * 4 * f * t) * np.exp(-t / 0.12)
    s += 0.08 * np.sin(2 * np.pi * 2.76 * f * t) * np.exp(-t / 0.06)
    return s * np.minimum(1, t / 0.002) * km.smooth((dur - t) / 0.2)


def pad(L, m, bar, bars, gain, fc=700, kind="saw", seed=0, attack=2.5):
    L.add(km.pad_note(m, bars * L.bar + attack * 0.4, attack, attack, kind=kind, fc=fc, seed=seed), L.at(bar) - attack * 0.4,
          gain, tag="pad", lo=True)


def m_night(L):
    # A minor add9 / Fmaj7 colour; a four-note motif every two bars, answered an octave up now and then
    chords = [(0, 7, 14), (-4, 3, 11), (0, 7, 14), (-7, 3, 10)]  # Am(add9) Fmaj7 Am(add9) Dm7
    for i, bar in enumerate(range(0, 16, 4)):
        for j, o in enumerate(chords[i]):
            pad(L, A - 12 + o, bar, 4, 0.2, fc=520, seed=bar * 3 + j, attack=3.0)
        L.add(dm.sub(A - 24 + chords[i][0], 4 * L.bar, 3, 3), L.at(bar), 0.32, tag="sub")
    motif = [(0, 12), (1, 19), (2, 16), (3.5, 14)]
    for bar in range(0, 16, 2):
        root = chords[(bar // 4) % 4][0]
        for beat, deg in motif:
            if bar % 8 == 6 and beat > 2:
                continue  # leave air
            L.add(felt(A + root + deg - (0 if root > -5 else 12) + (12 if bar % 8 == 4 else 0), 3.5, 0.8),
                  L.at(bar, beat) + L.rng.uniform(-0.01, 0.01), 0.22, pan=-0.2 + 0.4 * (beat / 4), tag="piano")
    for bar in (4, 12):
        L.add(km.pad_note(A + 24, 4 * L.bar, 4, 4, kind="choir", fc=2600, seed=60 + bar), L.at(bar), 0.04, tag="air", lo=True)


def m_spin(L):
    # the loop that won't stop: the same 8th-note arpeggio circling Am - F - Dm - E
    prog = [(0, [0, 7, 12, 15]), (-4, [0, 7, 12, 16]), (-7, [0, 7, 12, 15]), (-5, [0, 7, 11, 14])]
    order = [0, 1, 2, 3, 2, 1, 2, 3]
    for bar in range(16):
        root, tones = prog[(bar // 2) % 4]
        for k, idx in enumerate(order):
            vel = 0.9 if k % 4 == 0 else 0.65
            L.add(felt(A + root + tones[idx], 1.8, vel), L.at(bar, k * 0.5) + L.rng.uniform(-0.006, 0.006), 0.16,
                  pan=-0.3 + 0.6 * (idx / 3), tag="arp")
        if bar % 2 == 0:
            L.add(dm.pizz(A - 24 + root + 12, seed=bar), L.at(bar), 0.45, pan=0.05, tag="pizz")
            L.add(dm.pizz(A - 24 + root + 19, seed=bar + 40), L.at(bar, 2.5), 0.3, pan=0.05, tag="pizz")
        if bar % 4 == 0:
            pad(L, A - 12 + root, bar, 4, 0.12, fc=800, seed=bar)
            pad(L, A - 12 + root + 7, bar, 4, 0.09, fc=800, seed=bar + 5)


def m_lab(L):
    # C lydian, light and curious: celesta figure over pizz, soft pad
    roots = [0, 2, 0, -3]  # C  D(lydian II)  C  Am
    fig = [(0, 12), (0.5, 16), (1, 19), (1.5, 18), (2, 16), (3, 14)]
    C = 60
    for bar in range(16):
        r = roots[(bar // 4) % 4]
        for k, (beat, deg) in enumerate(fig):
            if (bar + k) % 5 == 4:
                continue
            L.add(celesta(C + r + deg), L.at(bar, beat), 0.15, pan=-0.3 + 0.12 * k, tag="celesta")
        L.add(dm.pizz(C - 24 + r, seed=bar), L.at(bar), 0.42, pan=0.1, tag="pizz")
        L.add(dm.pizz(C - 24 + r + 7, seed=bar + 30), L.at(bar, 2), 0.3, pan=0.1, tag="pizz")
        if bar % 4 == 0:
            for j, o in enumerate((0, 4, 7)):
                pad(L, C - 12 + r + o, bar, 4, 0.1, fc=900, seed=bar * 2 + j, attack=1.5)


def m_dawn(L):
    # warm major: F - C - Dm - Bb, slow piano melody, high strings swelling in
    F = 53
    prog = [(0, (0, 4, 7)), (7, (0, 4, 7)), (9, (0, 3, 7)), (5, (0, 4, 7))]
    for i, bar in enumerate(range(0, 16, 4)):
        root, tri = prog[i]
        for j, o in enumerate(tri):
            pad(L, F + root + o - (12 if root > 5 else 0), bar, 4, 0.16, fc=900, seed=bar * 3 + j, attack=2.5)
        L.add(dm.sub(F - 12 + root - (12 if root > 5 else 0), 4 * L.bar, 2.5, 2.5), L.at(bar), 0.28, tag="sub")
        L.add(km.pad_note(F + 24 + root + tri[1] - (12 if root > 5 else 0), 4 * L.bar, 3, 3, kind="choir", fc=2200,
                          seed=80 + bar), L.at(bar), 0.05, tag="strings", lo=True)
    melody = [(0, 0, 24), (1, 0, 28), (2, 0, 26), (3, 2, 24), (4, 0, 19), (5, 0, 24), (6, 0, 26), (7, 2, 28),
              (8, 0, 29), (9, 0, 28), (10, 0, 26), (11, 2, 24), (12, 0, 22), (13, 0, 24), (14, 0, 21), (15, 0, 24)]
    for bar, beat, deg in melody:
        L.add(felt(F + deg, 4.0, 0.75), L.at(bar, beat), 0.2, pan=0.1, tag="piano")
        if bar % 2 == 1:
            L.add(felt(F + deg - 5, 3.0, 0.5), L.at(bar, beat + 2), 0.14, pan=-0.15, tag="piano")


MOODS = {"night": (56, 16, 0.5, m_night), "spin": (84, 16, 0.35, m_spin), "lab": (100, 16, 0.32, m_lab),
         "dawn": (66, 16, 0.45, m_dawn)}


def render(name, seed):
    bpm, bars, wet, fn = MOODS[name]
    L = km.Loop(bpm, 4, bars, A, seed * 100 + list(MOODS).index(name))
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
