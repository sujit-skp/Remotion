"""Cheerful procedural background music for kids' stories (ukulele strum + marimba tune + soft bass + shaker).

    python tools/kidsmusic.py --seconds 610 --out "CucuAdventures/Stories/<story>/music.mp3"
    python tools/kidsmusic.py --bpm 104 --key 2 --seed 7 --out bed.mp3       (key = semitones above C)

A 16-bar loop (two melody variations over I–V–vi–IV) is rendered once and tiled bar-aligned, so it loops cleanly.
Mixed quiet on purpose: it sits under narration. Needs numpy and ffmpeg.
"""
import argparse
import os
import subprocess
import tempfile
import wave

import numpy as np

SR = 44100


def midi_hz(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def env(n, attack, decay):
    t = np.arange(n) / SR
    a = np.minimum(1.0, t / max(attack, 1e-4))
    return a * np.exp(-t / decay)


def pluck(f, dur, bright=1.0):
    """Ukulele-ish pluck: harmonics with faster decay up high."""
    n = int(dur * SR)
    t = np.arange(n) / SR
    out = np.zeros(n)
    for k in range(1, 9):
        if f * k > 9000:
            break
        amp = (1 / k ** 1.25) * (bright if k > 2 else 1)
        out += amp * np.sin(2 * np.pi * f * k * t + k) * np.exp(-t * (2.2 + k * 1.6))
    return out * env(n, 0.004, 9)


def marimba(f, dur):
    n = int(dur * SR)
    t = np.arange(n) / SR
    body = np.sin(2 * np.pi * f * t) * np.exp(-t * 4.5)
    over = 0.35 * np.sin(2 * np.pi * f * 3.98 * t) * np.exp(-t * 14)
    click = 0.25 * np.sin(2 * np.pi * f * 9.2 * t) * np.exp(-t * 60)
    return (body + over + click) * env(n, 0.002, 30)


def bass(f, dur):
    n = int(dur * SR)
    t = np.arange(n) / SR
    tone = np.sin(2 * np.pi * f * t) + 0.25 * np.sin(2 * np.pi * f * 2 * t)
    return tone * env(n, 0.012, 0.9) * np.minimum(1, (n - np.arange(n)) / (0.03 * SR))


def shaker(dur, rng):
    n = int(dur * SR)
    noise = rng.standard_normal(n)
    noise = np.diff(noise, prepend=0)  # brighten
    return noise * env(n, 0.003, 0.035)


def add(buf, sig, at, gain=1.0):
    i = int(at * SR)
    j = min(len(buf), i + len(sig))
    if i < len(buf):
        buf[i:j] += sig[: j - i] * gain


def render_loop(bpm, key, seed):
    rng = np.random.default_rng(seed)
    beat = 60 / bpm
    bars = 16
    buf = np.zeros(int(bars * 4 * beat * SR) + SR * 3)
    # I – V – vi – IV in C (MIDI roots), with ukulele voicings
    prog = [(60, [60, 64, 67, 72]), (55, [59, 62, 67, 71]), (57, [57, 60, 64, 69]), (53, [57, 60, 65, 69])]
    # two 4-bar marimba tunes per chord cycle (scale degrees as MIDI offsets from the chord root, None = rest)
    tunes = [
        [[12, None, 16, 19, 16, None, 12, 14], [11, None, 14, 19, 14, None, 11, 7], [12, None, 16, 12, 9, None, 7, 9], [12, None, 9, 12, 16, 14, 12, None]],
        [[19, 16, None, 12, 14, 16, None, 19], [19, None, 17, 14, 11, None, 14, None], [16, 12, None, 9, 12, None, 16, 19], [17, 16, 14, None, 12, None, None, None]],
    ]
    strum = [1, 0, 0.6, 0.8, 0, 0.7, 0.9, 0.6]  # 8th-note strum pattern (0 = no strum)
    for bar in range(bars):
        root, chord = prog[bar % 4]
        t0 = bar * 4 * beat
        tune = tunes[(bar // 4) % 2][bar % 4]
        for e in range(8):
            at = t0 + e * beat / 2
            swing = (beat / 2) * 0.12 if e % 2 else 0
            if strum[e]:
                down = e % 2 == 0
                for k, m in enumerate(chord if down else chord[::-1]):
                    add(buf, pluck(midi_hz(m + key), 1.2, 0.8), at + swing + k * 0.012, 0.11 * strum[e])
            note = tune[e]
            if note is not None and not (bar % 8 == 7 and e > 4):
                add(buf, marimba(midi_hz(root + key + note + 12 * (root < 57)), 0.9), at + swing, 0.32)
            add(buf, shaker(0.12, rng), at + swing, 0.035 if e % 2 else 0.05)
        add(buf, bass(midi_hz(root + key - 12), beat * 1.8), t0, 0.33)
        add(buf, bass(midi_hz(root + key - 12 + (7 if bar % 2 else 0)), beat * 1.8), t0 + 2 * beat, 0.28)
    loop_len = int(bars * 4 * beat * SR)
    tail = buf[loop_len:]
    loop = buf[:loop_len].copy()
    loop[: len(tail)] += tail  # wrap the ring-out so the loop is seamless
    return loop


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--seconds", type=float, default=600)
    ap.add_argument("--bpm", type=float, default=112)
    ap.add_argument("--key", type=int, default=0)
    ap.add_argument("--seed", type=int, default=3)
    ap.add_argument("--out", required=True)
    a = ap.parse_args()

    loop = render_loop(a.bpm, a.key, a.seed)
    reps = int(np.ceil(a.seconds * SR / len(loop)))
    song = np.tile(loop, reps)[: int(a.seconds * SR)]
    fade = int(3 * SR)
    song[-fade:] *= np.linspace(1, 0, fade)
    song[: int(0.5 * SR)] *= np.linspace(0, 1, int(0.5 * SR))
    song = song / (np.max(np.abs(song)) + 1e-9) * 10 ** (-3 / 20)
    stereo = np.stack([song, np.roll(song, int(0.004 * SR))], axis=1)
    pcm = (stereo * 32767).astype(np.int16)

    with tempfile.TemporaryDirectory() as tmp:
        wav = os.path.join(tmp, "music.wav")
        with wave.open(wav, "wb") as w:
            w.setnchannels(2)
            w.setsampwidth(2)
            w.setframerate(SR)
            w.writeframes(pcm.tobytes())
        os.makedirs(os.path.dirname(os.path.abspath(a.out)), exist_ok=True)
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", wav, "-b:a", "192k", a.out], check=True)
    print(f"{a.out}  {a.seconds:.0f}s  loop {len(loop) / SR:.1f}s @ {a.bpm:g} bpm")


if __name__ == "__main__":
    main()
