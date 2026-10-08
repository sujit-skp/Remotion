"""Procedural background score for Hindi mythological katha videos (Shiva, Vishnu, devotional, epic).

    py -3.11 tools/kathamusic.py --mood bhakti --seconds 60 --out test.mp3
    py -3.11 tools/kathamusic.py --plan plan.json --out "DevKathaHQ/Stories/<story>/music.mp3"
    py -3.11 tools/kathamusic.py --list                       (moods and what each one plays)

plan.json = {"key": 2, "duration": 905.3, "segments": [{"start": 0, "mood": "mystery"}, {"start": 42.5, "mood": "bhakti"}]}
Each segment runs until the next start; moods crossfade (equal power, --xfade 3 s), the whole piece fades in at 0
and out over the last 4 s. key = semitones above C for Sa (default 2 = D), shared by every mood so crossfades
stay in tune. Options on the command line (--key, --seed, --lufs, --xfade) override the plan.

Instruments are all synthesised: tanpura drone (Pa–Sa–Sa–Sa with jawari shimmer), bansuri flute (breath, vibrato,
meend), tabla (dadra/keherwa: dha dhin na tin ge ka), dhol/taiko drums, saw-string and choir pads, temple bells,
shankh swell, santoor arpeggios, low string ostinato, brass stabs. Each mood is a bar-aligned loop rendered once,
with its ring-out, reverb and EQ applied circularly, so it tiles with no seam. Mixed for narration: about
-24 LUFS integrated, true peak below -2 dBTP, nothing bright above ~6 kHz. Deterministic for a given --seed.
Needs numpy and ffmpeg.
"""
import argparse
import json
import os
import re
import subprocess
import tempfile
import time
import wave
from functools import lru_cache

import numpy as np

SR = 48000
LO = SR // 4  # sustained, dark parts (pads, tanpura) are synthesised at 12 kHz and upsampled once per loop
TAB_N = 4096


def fast_len(n):
    """Smallest length >= n whose prime factors are all <= 7 (fast FFT sizes)."""
    m = n
    while True:
        k = m
        for p in (2, 3, 5, 7):
            while k % p == 0:
                k //= p
        if k == 1:
            return m
        m += 1


def midi_hz(m):
    return 440.0 * 2 ** ((np.asarray(m, dtype=float) - 69) / 12)


def pan_gains(p):
    a = (p + 1) * np.pi / 4
    return np.cos(a), np.sin(a)


def smooth(x):  # 0..1 -> 0..1 smoothstep
    x = np.clip(x, 0, 1)
    return x * x * (3 - 2 * x)


def band_noise(n, lo, hi, seed):
    """White noise band-limited to lo..hi Hz (soft FFT mask)."""
    nf = fast_len(n)
    x = np.random.default_rng(seed).standard_normal(nf)
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(nf, 1 / SR)
    m = (1 / np.sqrt(1 + (lo / np.maximum(f, 1)) ** 4)) / np.sqrt(1 + (f / hi) ** 4)
    y = np.fft.irfft(X * m, nf)[:n]
    return y / (np.std(y) + 1e-9)


# ---------------------------------------------------------------- wavetables (band-limited, soft) ----
@lru_cache(maxsize=None)
def table(kind, f, fc, sr=SR):
    """One cycle of a band-limited waveform for fundamental f. kind: saw | choir | horn."""
    kmax = max(1, int(min(6500, sr / 2.4) / f))
    k = np.arange(1, kmax + 1)
    fk = k * f
    if kind == "choir":  # 'aah' vowel formants
        form = (np.exp(-((fk - 700) / 160) ** 2) + 0.7 * np.exp(-((fk - 1150) / 200) ** 2)
                + 0.18 * np.exp(-((fk - 2600) / 300) ** 2) + 0.06)
        amps = k ** -0.6 * form
    elif kind == "horn":  # conch / horn: strong low partials, odd-leaning
        amps = k ** -1.3 * (1 + 0.5 * (k % 2))
    else:
        amps = 1.0 / k
    amps = amps / np.sqrt(1 + (fk / fc) ** 4)
    ph = np.arange(TAB_N) / TAB_N
    tab = (amps[:, None] * np.sin(2 * np.pi * k[:, None] * ph[None, :])).sum(0)
    tab /= np.max(np.abs(tab)) + 1e-9
    return np.append(tab, tab[0])


def osc(tab, phase):
    return np.interp((phase % 1.0) * TAB_N, np.arange(TAB_N + 1), tab)


def phase_of(freq, phase0=0.0, sr=SR):
    return phase0 + np.cumsum(freq) / sr


def adsr(n, attack, release, curve=True, sr=SR):
    t = np.arange(n) / sr
    a = smooth(t / max(attack, 1e-3)) if curve else np.minimum(1, t / max(attack, 1e-3))
    r = smooth((n / sr - t) / max(release, 1e-3))
    return a * r


# ---------------------------------------------------------------- instruments ----
@lru_cache(maxsize=None)
def tanpura(m):
    """One tanpura pluck: rich harmonic string whose jawari 'formant' sweeps up the harmonics as it rings."""
    f = float(midi_hz(m))
    dur = 7.5
    n = int(dur * LO)
    t = np.arange(n) / LO
    c = 2 + 15 * (1 - np.exp(-t / 1.6))  # jawari sweep: harmonic number of the buzzing peak
    out = np.zeros(n)
    rng = np.random.default_rng(int(m * 100))
    kmax = int(4800 / f)
    for k in range(1, kmax + 1):
        fk = f * k * np.sqrt(1 + 2e-6 * k * k)
        jaw = 0.3 + 1.5 * np.exp(-((k - c) / 3.2) ** 2)
        amp = k ** -1.05 * np.exp(-t * (0.32 + 0.045 * k)) * jaw / np.sqrt(1 + (fk / 4000) ** 4)
        out += amp * np.sin(2 * np.pi * fk * t + rng.uniform(0, 2 * np.pi))
    out *= adsr(n, 0.006, 0.6, curve=False, sr=LO)
    return out / np.max(np.abs(out))


def flute_phrase(notes, unit, seed, breath=0.05):
    """Bansuri phrase. notes = [(start_units, dur_units, midi)], legato, with meend glides, vibrato and breath."""
    end = (notes[-1][0] + notes[-1][1]) * unit
    n = int((end + 0.45) * SR)
    t = np.arange(n) / SR
    pm = np.full(n, float(notes[0][2]))
    amp = np.ones(n)
    vib = np.zeros(n)
    prev = None
    for s, d, m in notes:
        a, b = int(s * unit * SR), int((s + d) * unit * SR)
        pm[a:] = m
        if prev is None:  # scoop into the first note
            g = int(0.12 * SR)
            pm[a:a + g] = m - 0.45 * (1 - smooth(np.arange(g) / g))
        else:
            g = int((0.11 if abs(m - prev) <= 5 else 0.06) * SR)  # meend: slide from the previous note
            pm[a:a + g] = prev + (m - prev) * smooth(np.arange(g) / g)
            amp *= 1 - 0.22 * np.exp(-(((t - s * unit) / 0.035) ** 2))  # finger articulation dip
        ln = (b - a) / SR
        if ln > 0.6:
            tt = np.arange(b - a) / SR
            depth = 0.16 * smooth((tt - 0.28) / 0.5)
            vib[a:b] += depth * np.sin(2 * np.pi * 5.1 * tt)
        x = np.arange(b - a) / max(b - a, 1)
        amp[a:b] *= 0.86 + 0.14 * np.sin(np.pi * x)  # each held note swells a little
        prev = m
    env = smooth(t / 0.09) * np.where(t > end, np.exp(-(t - end) / 0.11), 1.0)
    ph = phase_of(midi_hz(pm + vib))
    tone = (np.sin(2 * np.pi * ph) + 0.34 * np.sin(4 * np.pi * ph + 0.5)
            + 0.13 * np.sin(6 * np.pi * ph + 1.0) + 0.05 * np.sin(8 * np.pi * ph + 2.0))
    br = band_noise(n, 700, 4200, seed) * (breath + 0.12 * np.exp(-t / 0.06))
    return (tone + br) * amp * env


def membrane(f0, dur, ratios, amps, decays, bend=0.0, bend_t=0.03, rise=0.0, rise_t=0.15):
    """Pitched drum head: partials with a pitch drop at the hit (bend) or a slow rise (bayan 'ghe')."""
    n = int(dur * SR)
    t = np.arange(n) / SR
    fcurve = f0 * (1 + bend * np.exp(-t / bend_t) + rise * (1 - np.exp(-t / rise_t)))
    ph = phase_of(fcurve)
    out = np.zeros(n)
    for r, a, d in zip(ratios, amps, decays):
        out += a * np.sin(2 * np.pi * r * ph) * np.exp(-t * d)
    return out * adsr(n, 0.0015, 0.03, curve=False)


def hit_noise(dur, lo, hi, decay, seed):
    n = int(dur * SR)
    t = np.arange(n) / SR
    return band_noise(n, lo, hi, seed) * np.exp(-t * decay) * np.minimum(1, t / 0.0008)


@lru_cache(maxsize=None)
def tabla(bol, sa_m):
    """Tabla bols. Dayan (right) tuned to Sa, harmonic overtones from the syahi; bayan (left) with a pitch rise."""
    f = float(midi_hz(sa_m))
    parts = []
    dayan = {"na": ([1, 2, 3, 4], [1, .5, .3, .15], [8, 11, 15, 20], 1.0),
             "tin": ([1, 2, 3], [1, .22, .08], [3.6, 6, 9], 1.6),
             "ti": ([1, 2, 3], [.8, .4, .2], [28, 34, 40], 0.3)}
    for key, strokes in (("na", ("na", "dha")), ("tin", ("tin", "dhin")), ("ti", ("ti",))):
        if bol in strokes:
            r, a, d, dur = dayan[key]
            parts.append(membrane(f, dur, r, a, d, bend=0.012, bend_t=0.02))
            parts.append(0.18 * hit_noise(dur, 1200, 4000, 140, 11))
    if bol in ("dha", "dhin", "ge"):
        g = membrane(82, 1.3, [1, 2.02], [1, .12], [3.0, 6], bend=0.05, bend_t=0.02, rise=0.24, rise_t=0.16)
        parts.append(1.1 * g + 0.3 * hit_noise(1.3, 40, 300, 45, 12))
    if bol == "ka":
        parts.append(0.6 * membrane(150, 0.25, [1, 1.6], [1, .4], [32, 45]) + 0.35 * hit_noise(0.25, 200, 1400, 55, 13))
    n = max(len(p) for p in parts)
    out = np.zeros(n)
    for p in parts:
        out[:len(p)] += p
    return out


@lru_cache(maxsize=None)
def drum(kind):
    """Battle drums: taiko (huge, low), dagga (dhol bass head), thapi (dhol stick head), tom."""
    if kind == "taiko":
        return membrane(52, 2.2, [1, 1.52, 2.1], [1, .3, .1], [2.6, 5, 8], bend=0.4, bend_t=0.05) \
            + 0.45 * hit_noise(2.2, 40, 380, 28, 21)
    if kind == "dagga":
        return membrane(72, 0.9, [1, 1.59, 2.14], [1, .35, .15], [7, 11, 16], bend=0.35, bend_t=0.03) \
            + 0.35 * hit_noise(0.9, 50, 500, 40, 22)
    if kind == "thapi":
        return 0.6 * membrane(330, 0.35, [1, 1.59, 2.3], [1, .45, .2], [24, 32, 40]) \
            + 0.35 * hit_noise(0.35, 700, 2600, 75, 23)
    if kind == "tom":
        return membrane(108, 0.8, [1, 1.5, 2.0], [1, .3, .12], [8, 12, 18], bend=0.25, bend_t=0.03) \
            + 0.3 * hit_noise(0.8, 60, 700, 45, 24)
    raise ValueError(kind)


@lru_cache(maxsize=None)
def bell(m):
    """Temple bell (ghanta): inharmonic partials, each split in two so they beat slowly; stereo."""
    f = float(midi_hz(m))
    dur = 7.0
    n = int(dur * SR)
    t = np.arange(n) / SR
    parts = [(0.5, .45, 4.5), (1, 1, 3.2), (1.19, .4, 2.2), (1.5, .3, 1.8), (2.0, .45, 1.3),
             (2.51, .18, .8), (2.66, .22, .7), (3.01, .12, .5), (4.1, .06, .3)]
    L, R = np.zeros(n), np.zeros(n)
    for i, (r, a, tau) in enumerate(parts):
        if f * r > 5500:
            continue
        e = a * np.exp(-t / tau)
        L += e * np.sin(2 * np.pi * f * r * 0.9993 * t + i)
        R += e * np.sin(2 * np.pi * f * r * 1.0007 * t + 2 * i)
    strike = 0.08 * hit_noise(dur, 900, 3500, 220, 31)
    out = np.stack([L + strike, R + strike]) * adsr(n, 0.001, 0.5, curve=False)
    return out / np.max(np.abs(out))


@lru_cache(maxsize=None)
def shankh(m):
    """Conch swell: rises from below the pitch, brightens as it swells, slow vibrato, breath."""
    f = float(midi_hz(m))
    dur = 6.5
    n = int(dur * SR)
    t = np.arange(n) / SR
    env = smooth(t / 2.4) * smooth((dur - t) / 2.2)
    cents = -70 * (1 - smooth(t / 2.0)) + 6 * env * np.sin(2 * np.pi * 4.6 * t)
    ph = phase_of(f * 2 ** (cents / 1200))
    dark, bright = table("horn", round(f, 1), 700), table("horn", round(f, 1), 1700)
    e = env ** 1.5
    tone = (1 - e) * osc(dark, ph) + e * osc(bright, ph)
    br = 0.07 * band_noise(n, 250, 1800, 41)
    return (tone + br) * env


@lru_cache(maxsize=None)
def santoor(m):
    """Hammered santoor course: three strings a few cents apart, struck near one end; stereo."""
    f = float(midi_hz(m))
    dur = 2.2
    n = int(dur * SR)
    t = np.arange(n) / SR
    L, R = np.zeros(n), np.zeros(n)
    for j, c in enumerate((-3.5, 0, 3.5)):
        fs = f * 2 ** (c / 1200)
        for k in range(1, 12):
            if fs * k > 4500:
                break
            a = k ** -1.1 * abs(np.sin(np.pi * k / 7)) * np.exp(-t * (1.6 + 1.1 * k))
            s = a * np.sin(2 * np.pi * fs * k * t + j + k)
            L += s * (1.0, 0.7, 0.4)[j]
            R += s * (0.4, 0.7, 1.0)[j]
    click = 0.05 * hit_noise(dur, 1000, 3500, 300, 51)
    out = np.stack([L + click, R + click]) * adsr(n, 0.002, 0.3, curve=False)
    return out / np.max(np.abs(out))


def pad_note(m, dur, attack, release, kind="saw", fc=1100, fc_bright=None, voices=3, detune=7.0, seed=0):
    """Slow-attack ensemble note (detuned saws or choir) through a soft lowpass; stereo spread.
    With fc_bright the tone opens from fc to fc_bright as the note swells."""
    f = float(midi_hz(m))
    n = int((dur + release) * LO)
    t = np.arange(n) / LO
    rng = np.random.default_rng(seed)
    env = smooth(t / attack) * smooth((dur + release - t) / release)
    out = np.zeros((2, n))
    pans = np.linspace(-0.7, 0.7, voices) if voices > 1 else [0.0]
    for v in range(voices):
        c = (v - (voices - 1) / 2) * detune * (2 / max(voices - 1, 1))
        drift = 3 * np.sin(2 * np.pi * rng.uniform(0.07, 0.2) * t + rng.uniform(0, 6))
        vib = 9 * np.sin(2 * np.pi * rng.uniform(4.6, 5.4) * t) * smooth((t - 0.8) / 1.0) if kind == "choir" else 0
        fr = round(f, 1)
        ph = phase_of(f * 2 ** ((c + drift + vib) / 1200), rng.uniform(0, 1), LO)
        s = osc(table(kind, fr, fc, LO), ph)
        if fc_bright:
            e = env ** 2
            s = (1 - e) * s + e * osc(table(kind, fr, fc_bright, LO), ph)
        gl, gr = pan_gains(pans[v])
        out[0] += s * gl
        out[1] += s * gr
    return out * env / voices


def strike_note(m, dur, kind="saw", fc=900, attack=0.012, decay=0.28, seed=0):
    """Short bowed/staccato low-string or brass note (two detuned voices)."""
    f = float(midi_hz(m))
    n = int(dur * SR)
    t = np.arange(n) / SR
    env = smooth(t / attack) * np.exp(-t / decay) * smooth((dur - t) / 0.05)
    s = np.zeros(n)
    for c in (-5, 5):
        s += osc(table(kind, round(f, 1), fc), phase_of(np.full(n, f * 2 ** (c / 1200)), seed * 0.13 + c))
    return s * env / 2


def brass(m, dur, seed=0):
    """Brass-like stab: bright at the attack, darker as it decays."""
    f = float(midi_hz(m))
    n = int(dur * SR)
    t = np.arange(n) / SR
    env = smooth(t / 0.035) * (0.55 + 0.45 * np.exp(-t / 0.18)) * smooth((dur - t) / 0.25)
    out = np.zeros(n)
    for c in (-6, 6):
        ph = phase_of(np.full(n, f * 2 ** (c / 1200)), seed * 0.3 + c)
        e = np.exp(-t / 0.25)
        out += (1 - e) * osc(table("saw", round(f, 1), 600), ph) + e * osc(table("saw", round(f, 1), 1600), ph)
    return out * env / 2


def bass_pulse(m, dur):
    f = float(midi_hz(m))
    n = int(dur * SR)
    t = np.arange(n) / SR
    s = np.sin(2 * np.pi * f * t) + 0.3 * np.sin(4 * np.pi * f * t) + 0.08 * np.sin(6 * np.pi * f * t)
    return s * smooth(t / 0.008) * np.exp(-t / 0.3) * smooth((dur - t) / 0.04)


# ---------------------------------------------------------------- loop canvas ----
class Loop:
    """A bar-aligned loop. Everything added wraps around the end, so the rendered loop tiles seamlessly."""

    def __init__(self, bpm, beats_per_bar, bars, sa, seed):
        target = int(round(60 / bpm * SR / 16))
        self.beat_n = 16 * min((fast_len(target), fast_len(target - 8)), key=lambda v: abs(v - target))  # exact, FFT-friendly
        self.beat = self.beat_n / SR
        self.bpb, self.bars = beats_per_bar, bars
        self.bar = self.beat * beats_per_bar
        self.n = self.beat_n * beats_per_bar * bars
        self.secs = self.n / SR
        self.sa = sa
        self.rng = np.random.default_rng(seed)
        self.seed = seed
        self.buf = np.zeros((2, 2 * self.n))
        self.lo = np.zeros((2, 2 * self.n // 4))
        self.energy = {}

    def at(self, bar, beat=0.0):
        return bar * self.bar + beat * self.beat

    def add(self, sig, t, gain=1.0, pan=0.0, tag="misc", lo=False):
        """Add a mono (panned) or stereo signal at t seconds, wrapping round the loop. lo=True: signal is at LO rate."""
        if sig.ndim == 1:
            gl, gr = pan_gains(pan)
            sig = np.stack([sig * gl, sig * gr])
        sig = sig * gain
        buf, sr, n = (self.lo, LO, self.n // 4) if lo else (self.buf, SR, self.n)
        i = int(round(t * sr)) % n
        m = min(sig.shape[1], buf.shape[1] - i)
        buf[:, i:i + m] += sig[:, :m]
        self.energy[tag] = self.energy.get(tag, 0) + float(np.sum(sig[:, :m] ** 2)) * (SR / sr)

    def folded(self):
        lo = self.lo[:, :self.n // 4] + self.lo[:, self.n // 4:]
        X = np.fft.rfft(lo, axis=1)
        X[:, -1] = 0
        Y = np.zeros((2, self.n // 2 + 1), dtype=complex)
        Y[:, :X.shape[1]] = X * 4
        return self.buf[:, :self.n] + self.buf[:, self.n:] + np.fft.irfft(Y, self.n, axis=1)


# ---------------------------------------------------------------- parts (shared by moods) ----
def part_tanpura(L, cycle, gain, offset=0.0):
    """Pa - Sa' - Sa' - Sa, one cycle every `cycle` seconds (cycle divides the loop)."""
    notes = [(L.sa - 17, 1.0, -0.35), (L.sa - 12, 0.8, 0.2), (L.sa - 12 + 0.02, 0.8, 0.35), (L.sa - 24, 1.05, -0.15)]
    for c in range(int(round(L.secs / cycle))):
        for i, (m, g, p) in enumerate(notes):
            jitter = L.rng.uniform(-0.015, 0.015)
            L.add(tanpura(m), offset + c * cycle + i * cycle / 4 + jitter, gain * g * L.rng.uniform(0.9, 1.0), p, "tanpura",
                  lo=True)


def part_pad(L, chords, bars_each, gain, kind="saw", fc=1100, fc_bright=None, base=None, attack=2.5, release=2.5,
             voices=3, tag="pad", detune=7.0):
    base = L.sa - 12 if base is None else base
    k = 0
    for bar in range(0, L.bars, bars_each):
        ch = chords[k % len(chords)]
        k += 1
        dur = bars_each * L.bar
        for j, off in enumerate(ch):
            note = pad_note(base + off, dur + attack * 0.4, attack, release, kind, fc, fc_bright, voices, detune,
                            seed=L.seed * 31 + bar * 7 + j)
            L.add(note, L.at(bar) - attack * 0.4, gain, tag=tag, lo=True)


def chord_at(chords, bars_each, L, t):
    bar = int((t % L.secs) // L.bar)
    return {o % 12 for o in chords[(bar // bars_each) % len(chords)]}


def compose(rng, sa, scale, lo, hi, length, durs, weights, end_pcs, start_near=0):
    """One melodic phrase: a stepwise walk on the raga's notes ending on a chord tone, held."""
    pitches = sorted({sa + s + 12 * o for o in range(-2, 3) for s in scale if lo <= sa + s + 12 * o <= hi})
    idx = min(range(len(pitches)), key=lambda i: abs(pitches[i] - (sa + start_near)))
    notes, t = [], 0.0
    last_step = 0
    while True:
        d = float(rng.choice(durs, p=np.array(weights) / sum(weights)))
        if t + d > length - 2:
            break
        notes.append((t, d, pitches[idx]))
        t += d
        step = int(rng.choice([-2, -1, -1, -1, 1, 1, 1, 2, 0], p=[.07, .14, .14, .14, .14, .14, .14, .07, .02]))
        if step and last_step and np.sign(step) != np.sign(last_step) and rng.random() < 0.3:
            step = -step  # tend to keep direction for a while (shapely lines)
        idx = int(np.clip(idx + step, 0, len(pitches) - 1))
        last_step = step
    cands = [i for i, p in enumerate(pitches) if (p - sa) % 12 in end_pcs]
    idx = min(cands, key=lambda i: abs(i - idx)) if cands else idx
    notes.append((t, length - t, pitches[idx]))
    return notes


def part_flute(L, scale, phrases, chords, bars_each, gain, unit=None, durs=(0.5, 1, 1, 1.5, 2, 3),
               weights=(1, 3, 3, 2, 2, 1), lo_off=-5, hi_off=9, breath=0.05, pan=0.15):
    """phrases = [(start_unit, length_units)], unit = beat by default."""
    unit = unit or L.beat
    fsa = L.sa + 12
    motif = None
    for i, (s, ln) in enumerate(phrases):
        end_pcs = chord_at(chords, bars_each, L, (s + ln - 1) * unit) if chords else {0, 7}
        notes = compose(L.rng, fsa, scale, fsa + lo_off, fsa + hi_off, ln, list(durs), list(weights), end_pcs,
                        start_near=int(L.rng.choice([0, 4 if 4 in scale else 3, 7])))
        if motif is not None and i % 2 == 1 and len(motif) > 3 and motif[-1][0] + motif[-1][1] == ln:
            notes = motif[:-2] + notes[-2:] if len(notes) >= 2 and notes[-2][0] == motif[-2][0] else notes
        motif = notes
        sig = flute_phrase(notes, unit, L.seed * 100 + i, breath)
        L.add(sig, s * unit + L.rng.uniform(-0.01, 0.01), gain, pan, "flute")


# ---------------------------------------------------------------- moods ----
MOODS = {}


def mood(name, bpm, bpb, bars, wet, level, desc):
    def deco(fn):
        MOODS[name] = dict(bpm=bpm, bpb=bpb, bars=bars, wet=wet, level=level, desc=desc, fn=fn)
        return fn
    return deco


BHUPALI = [0, 2, 4, 7, 9]
KHAMAJ = [0, 2, 4, 5, 7, 9, 10]
YAMAN = [0, 2, 4, 6, 7, 9, 11]
KAFI_MINOR = [0, 2, 3, 5, 7, 8, 10]


@mood("calm", 60, 4, 16, 0.38, -1.5, "tanpura drone, soft string pad (D - Bm - G - A colour), two sparse Bhupali flute phrases")
def m_calm(L):
    part_tanpura(L, L.bar, 0.22)
    chords = [[0, 7, 12, 16], [-3, 4, 9, 12], [-7, 0, 5, 11], [-5, 2, 7, 12]]
    part_pad(L, chords, 4, 0.20, fc=1200, attack=3.5, release=3.5)
    part_pad(L, chords, 4, 0.07, kind="choir", fc=1400, voices=4, attack=4, release=4, tag="choir")
    part_flute(L, BHUPALI, [(13, 9), (41, 10)], chords, 4, 0.20, durs=(1, 1, 1.5, 2, 3), weights=(3, 2, 2, 2, 1))


@mood("bhakti", 167, 6, 32, 0.30, 0.0, "dadra tabla (dha dhin na | na tin na), tanpura, warm pad D - C - G - D (Khamaj), flute phrases answered by santoor arpeggios")
def m_bhakti(L):
    # one 'bar' = one dadra cycle of 6 matras
    part_tanpura(L, 2 * L.bar, 0.18)
    chords = [[0, 7, 12, 16], [-2, 5, 10, 14], [-7, 0, 5, 11], [0, 7, 12, 16]]
    part_pad(L, chords, 4, 0.13, fc=1400, attack=2.5, release=2.5)
    theka = ["dha", "dhin", "na", "na", "tin", "na"]
    vary = ["dha", "dhin", "na", "dha", "dhin", "na"]
    for c in range(L.bars):
        bols = vary if c % 8 == 7 else theka
        for i, b in enumerate(bols):
            g = (1.0 if i == 0 else 0.8 if i == 3 else 0.62) * L.rng.uniform(0.9, 1.05)
            L.add(tabla(b, L.sa), L.at(c, i) + L.rng.uniform(-0.006, 0.006), 0.17 * g, 0.1, "tabla")
    # flute phrases (in matras) and santoor in the gaps between them
    phrases = [(12, 21), (48, 21), (108, 21), (144, 24)]
    part_flute(L, KHAMAJ, phrases, chords, 4, 0.19, durs=(1, 1, 2, 2, 3), weights=(3, 2, 3, 2, 2))
    busy = set()
    for s, ln in phrases:
        busy.update(range(s // 6, (s + ln + 5) // 6))
    up = [0, 1, 2, 3, 2, 1]
    for c in range(L.bars):
        if c in busy:
            continue
        ch = sorted(chords[(c // 4) % 4])
        tones = [L.sa + o for o in ch]
        for i in range(6):
            if c % 2 and i in (1, 4):
                continue
            L.add(santoor(tones[up[i]]), L.at(c, i), 0.22 * (1.0 if i == 0 else 0.75), 0.25, "santoor")


@mood("mystery", 54, 4, 12, 0.45, -1.5, "low drone, dark Bhairav pad (D - Eb - Gm - D), low male choir, slow low-string line (Sa, komal Re, Ni), occasional temple bells; no percussion")
def m_mystery(L):
    part_tanpura(L, L.bar, 0.20)
    chords = [[0, 7, 12], [1, 8, 13], [-7, -4, 0, 5], [0, 7, 12, 16]]
    part_pad(L, chords, 3, 0.20, fc=900, attack=3.5, release=3.5)
    part_pad(L, [[0, 7], [1, 8], [-2, 5], [0, 7]], 3, 0.10, kind="choir", fc=1100, base=L.sa - 12, voices=4,
             attack=4, release=4, tag="choir")
    line = [(5, 0, 2.0, 0), (5, 2, 2.0, 1), (6, 0, 4.0, 0), (8, 0, 2.0, -1), (8, 2, 2.0, 0), (9, 0, 6.0, 1), (10, 2, 6.0, 0)]
    for bar, beat, d, o in line:
        L.add(pad_note(L.sa - 12 + o, d * L.beat, 0.9, 1.6, "saw", 700, voices=2, seed=bar + beat), L.at(bar, beat),
              0.16, -0.2, "cello", lo=True)
    for bar, beat, o, g in [(0, 0, 0, 1.0), (4, 2, 7, 0.6), (7, 0, 1, 0.7), (10, 1, 0, 0.5)]:
        L.add(bell(L.sa + 12 + o), L.at(bar, beat), 0.16 * g, tag="bell")


@mood("tension", 92, 4, 16, 0.26, 0.0, "low pulse on Sa, staccato low-string ostinato (Sa re Sa ni), dissonant Todi pad, taiko drums that build over the loop")
def m_tension(L):
    part_tanpura(L, 2 * L.bar, 0.12)
    chords = [[0, 3, 7, 13], [-2, 1, 6, 10], [0, 3, 8, 13], [-1, 3, 6, 11]]
    part_pad(L, chords, 4, 0.16, fc=1000, attack=3.0, release=2.0)
    ost = [0, 1, 0, -1, 0, 1, 3, 1]
    for bar in range(L.bars):
        for e in range(8):
            acc = 1.0 if e in (0, 3, 6) else 0.65
            L.add(bass_pulse(L.sa - 24, 0.4), L.at(bar, e / 2), 0.15 * acc, 0, "pulse")
            g = 0.17 * acc * (0.75 + 0.25 * bar / L.bars)
            L.add(strike_note(L.sa - 12 + ost[e], 0.32, fc=900, seed=e), L.at(bar, e / 2), g, -0.25, "ostinato")
    for bar in range(4, L.bars):
        hits = [0] if bar < 8 else [0, 2] if bar < 12 else [0, 1, 2, 3]
        if bar == L.bars - 1:
            hits = [0, 1, 2, 2.5, 3, 3.25, 3.5, 3.75]
        for h in hits:
            g = (0.5 + 0.5 * (bar - 4) / (L.bars - 5)) * (1.0 if h == 0 else 0.7)
            L.add(drum("taiko" if h in (0, 2) else "tom"), L.at(bar, h), 0.30 * g, -0.1 if h % 1 else 0.1, "drums")


@mood("battle", 120, 4, 16, 0.20, 1.0, "taiko + dhol ensemble, driving low-string 8ths, strong string pad and choir (Dm - Bb - C - Dm), low brass stabs")
def m_battle(L):
    part_tanpura(L, 2 * L.bar, 0.08)
    chords = [[0, 7, 12, 15], [-4, 3, 8, 12], [-2, 5, 10, 14], [0, 7, 12, 15]]
    roots = [0, -4, -2, 0]
    part_pad(L, chords, 2, 0.16, fc=1800, attack=1.2, release=1.5)
    part_pad(L, chords, 2, 0.08, kind="choir", fc=1500, voices=4, attack=1.5, release=1.5, tag="choir")
    for bar in range(L.bars):
        r = roots[(bar // 2) % 4]
        for e in range(8):
            off = [0, 0, 12, 0, 0, 0, 10, 12][e] if r == 0 else [0, 0, 12, 0, 0, 0, 7, 12][e]
            L.add(strike_note(L.sa - 24 + r + off, 0.26, fc=1000, decay=0.2, seed=e), L.at(bar, e / 2),
                  0.11 * (1.0 if e % 2 == 0 else 0.75), -0.3, "ostinato")
        # drums
        for h in [0, 1.5, 2] + ([3.5] if bar % 2 else []):
            L.add(drum("taiko"), L.at(bar, h), 0.24 * (1.0 if h == 0 else 0.75), 0.0, "drums")
        for s16 in [0, 3, 6, 8, 11, 14]:
            L.add(drum("dagga"), L.at(bar, s16 / 4), 0.16 * (1.0 if s16 in (0, 8) else 0.7), 0.25, "dhol")
        for s16 in [2, 4, 7, 10, 12, 15]:
            L.add(drum("thapi"), L.at(bar, s16 / 4), 0.07 * L.rng.uniform(0.8, 1.0), -0.25, "dhol")
        if bar % 4 == 3:
            for k in range(4):
                L.add(drum("tom"), L.at(bar, 3 + k / 4), 0.18 * (0.7 + 0.1 * k), 0.3 - 0.2 * k, "drums")
        if bar % 2 == 0:  # brass stabs on the chord change
            ch = chords[(bar // 2) % 4]
            for h, d in ([0, 0.9], [1.5, 0.5]):
                for o in ch[:3]:
                    L.add(brass(L.sa - 12 + o, d + 0.3, seed=o), L.at(bar, h), 0.09, 0.1, "brass")


@mood("divine", 66, 4, 16, 0.42, 0.0, "bright opening pad swell (D - E - Bm - A, Yaman), choir, temple bells, shankh swell, Yaman flute, soft keherwa tabla in the second half")
def m_divine(L):
    part_tanpura(L, L.bar, 0.16)
    chords = [[0, 7, 12, 16], [2, 9, 14, 18], [-3, 4, 9, 12], [-5, 2, 7, 11]]
    part_pad(L, chords, 4, 0.18, fc=1100, fc_bright=2800, attack=3.0, release=3.0)
    part_pad(L, chords, 4, 0.09, kind="choir", fc=1800, voices=4, attack=3, release=3, tag="choir")
    L.add(shankh(L.sa), L.at(0, 0) - 1.0, 0.22, -0.15, "shankh")
    for bar, beat, o, g in [(0, 0, 0, 1.0), (0, 2, 7, 0.6), (8, 0, 0, 0.9), (12, 0, 4, 0.5)]:
        L.add(bell(L.sa + 12 + o), L.at(bar, beat), 0.17 * g, 0.2, "bell")
    part_flute(L, YAMAN, [(6, 9), (22, 7), (38, 10), (54, 8)], chords, 4, 0.19, durs=(0.5, 1, 1, 1.5, 2),
               weights=(1, 3, 3, 2, 2))
    keherwa = ["dha", "ge", "na", "tin", "na", "ka", "dhin", "na"]
    for bar in range(8, L.bars):
        for i, b in enumerate(keherwa):
            g = (1.0 if i == 0 else 0.7) * L.rng.uniform(0.9, 1.05) * (0.6 if bar == 8 else 1.0)
            L.add(tabla(b, L.sa), L.at(bar, i / 2) + L.rng.uniform(-0.006, 0.006), 0.12 * g, 0.1, "tabla")


@mood("sorrow", 56, 4, 16, 0.42, -1.5, "slow dark pad (Dm - Gm - Bb - Am), low string line, sparse minor (Kafi) flute with long notes; no percussion")
def m_sorrow(L):
    part_tanpura(L, L.bar, 0.18)
    chords = [[0, 7, 12, 15], [-7, -4, 0, 5], [-4, 3, 8, 12], [-5, 2, 7, 12]]
    part_pad(L, chords, 4, 0.20, fc=1000, attack=3.5, release=3.5)
    for bar, o in [(0, 0), (4, -7), (8, -4), (12, -5)]:
        L.add(pad_note(L.sa - 12 + o, 4 * L.bar - 1, 1.5, 2.0, "saw", 650, voices=2, seed=bar), L.at(bar), 0.12, -0.2,
              "cello", lo=True)
    part_flute(L, KAFI_MINOR, [(5, 10), (37, 11)], chords, 4, 0.20, durs=(1, 1.5, 2, 3), weights=(2, 2, 3, 2),
               lo_off=-5, hi_off=8)


# ---------------------------------------------------------------- mixing ----
def k_weight(f):
    """|H| of the BS.1770 K-weighting filter (48 kHz coefficients) at frequencies f."""
    z = np.exp(-2j * np.pi * f / 48000)

    def bq(b, a):
        return (b[0] + b[1] * z + b[2] * z * z) / (a[0] + a[1] * z + a[2] * z * z)
    h1 = bq([1.53512485958697, -2.69169618940638, 1.19839281085285], [1, -1.69065929318241, 0.73248077421585])
    h2 = bq([1, -2, 1], [1, -1.99004745483398, 0.99007225036621])
    return np.abs(h1 * h2)


def lufs(x):
    """Gated integrated loudness (BS.1770) of a stereo signal (2, n); K-weighting by FFT in 60 s chunks."""
    blk, hop, chunk = int(0.4 * SR), int(0.1 * SR), 60 * SR
    n = x.shape[1]
    z = []
    for c0 in range(0, n, chunk):
        a = max(0, c0 - SR)  # 1 s of lead-in so the filter has settled
        seg = np.asarray(x[:, a:min(n, c0 + chunk + blk)], dtype=float)
        nf = fast_len(seg.shape[1])
        y = np.fft.irfft(np.fft.rfft(seg, nf, axis=1) * k_weight(np.fft.rfftfreq(nf, 1 / SR)), nf, axis=1)[:, :seg.shape[1]]
        p = np.cumsum(np.concatenate([[0], (y ** 2).sum(0)]))
        starts = np.arange(c0 - a, min(seg.shape[1] - blk, c0 - a + chunk - 1) + 1, hop)
        z.append((p[starts + blk] - p[starts]) / blk)
    z = np.concatenate(z)
    lk = -0.691 + 10 * np.log10(z + 1e-12)
    z = z[lk > -70]
    rel = -0.691 + 10 * np.log10(z.mean() + 1e-12) - 10
    z = z[-0.691 + 10 * np.log10(z + 1e-12) > rel]
    return -0.691 + 10 * np.log10(z.mean() + 1e-12)


@lru_cache(maxsize=None)
def reverb_ir(seed=5):
    """Stereo hall IR: early taps + decorrelated band-wise decaying noise (shorter tail up high)."""
    n = int(3.4 * SR)
    t = np.arange(n) / SR
    ir = np.zeros((2, n))
    for ch in range(2):
        for (lo, hi, t60, g) in ((20, 700, 2.8, 1.0), (700, 2800, 2.1, 0.8), (2800, 9000, 1.1, 0.35)):
            ir[ch] += g * band_noise(n, lo, hi, seed * 10 + ch * 3 + int(lo)) * np.exp(-6.9 * t / t60)
        pre = int(0.022 * SR)
        ir[ch] = np.concatenate([np.zeros(pre), ir[ch][:-pre]]) * smooth((t - 0.022) / 0.03)
    for i, (ms, g) in enumerate([(11, .5), (17, .4), (23, .35), (31, .3), (43, .22), (57, .18)]):
        ir[i % 2, int(ms * SR / 1000)] += g * 40
    ir /= np.sqrt((ir ** 2).sum(1, keepdims=True))
    return ir


def post(loop, wet):
    """Circular reverb + EQ (DC/rumble high-pass, soft high roll-off) — circular, so the loop stays seamless."""
    n = loop.shape[1]
    X = np.fft.rfft(loop, axis=1)
    f = np.fft.rfftfreq(n, 1 / SR)
    irn = reverb_ir()
    ir = np.zeros((2, n))
    ir[:, :irn.shape[1]] = irn
    W = X * np.fft.rfft(ir, axis=1)
    W[0] += 0.12 * X[1]  # a little cross-feed so mono sources still get width
    W[1] += 0.12 * X[0]
    hp = (f / 32) ** 2 / np.sqrt(1 + (f / 32) ** 4)
    lp = 1 / np.sqrt(1 + (f / 6500) ** 6)
    wet_lp = 1 / np.sqrt(1 + (f / 5500) ** 4)
    Y = (X + wet * W * wet_lp) * hp * lp
    Y[:, 0] = 0
    return np.fft.irfft(Y, n, axis=1)


def render_mood(name, key, seed, verbose=False):
    spec = MOODS[name]
    sa = 60 + key if key <= 6 else 48 + key
    L = Loop(spec["bpm"], spec["bpb"], spec["bars"], sa, seed * 1000 + sorted(MOODS).index(name))
    spec["fn"](L)
    loop = post(L.folded(), spec["wet"])
    loop *= 10 ** ((-24 + spec["level"] - lufs(loop)) / 20)
    if verbose:
        tot = sum(L.energy.values())
        bal = ", ".join(f"{k} {10 * np.log10(v / tot + 1e-12):.0f}" for k, v in sorted(L.energy.items(), key=lambda kv: -kv[1]))
        print(f"  {name:8s} loop {L.secs:5.1f}s @ {spec['bpm']} bpm   parts dB: {bal}")
    return loop


def limit(x, ceiling_db):
    """Look-around peak limiter (block-based gain, interpolated) — only touches rare peaks."""
    c = 10 ** (ceiling_db / 20)
    blk = 128
    n = x.shape[1]
    nb = -(-n // blk)
    pk = np.zeros(nb * blk, dtype=np.float32)
    pk[:n] = np.maximum(np.abs(x[0]), np.abs(x[1]))
    bm = pk.reshape(nb, blk).max(1)
    w = 8
    padded = np.pad(bm, w, mode="edge")
    near = np.max(np.stack([padded[i:i + nb] for i in range(2 * w + 1)]), 0)
    g = np.minimum(1, c / (near + 1e-12))
    if g.min() >= 1:
        return x.copy()
    gs = np.interp(np.arange(n), np.arange(nb) * blk + blk / 2, g).astype(np.float32)
    return x * gs


def measure(path):
    r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", path, "-af", "loudnorm=print_format=json", "-f", "null", "-"],
                       capture_output=True, text=True, encoding="utf-8", errors="replace")
    js = json.loads(re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", r.stderr).group(0))
    return float(js["input_i"]), float(js["input_tp"])


def write_wav(path, x):
    with wave.open(path, "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        for i in range(0, x.shape[1], 30 * SR):
            w.writeframes((np.clip(x[:, i:i + 30 * SR], -1, 1).T * 32767).astype(np.int16).tobytes())


def arrange(segments, duration, loops, xfade):
    """Tile each segment's loop from its own start; equal-power crossfades between moods."""
    n = int(duration * SR)
    out = np.zeros((2, n), dtype=np.float32)
    xf = int(xfade * SR)
    for i, seg in enumerate(segments):
        s = int(seg["start"] * SR)
        e = int(segments[i + 1]["start"] * SR) if i + 1 < len(segments) else n
        a = max(0, s - xf // 2) if i else 0
        b = min(n, e + xf // 2) if i + 1 < len(segments) else n
        loop = loops[seg["mood"]].astype(np.float32)
        reps = -(-(b - a) // loop.shape[1])
        piece = np.tile(loop, reps)[:, :b - a]
        if i:
            k = min(xf, piece.shape[1])
            piece[:, :k] *= np.sin(np.pi / 2 * np.arange(k) / k)
        if i + 1 < len(segments):
            k = min(xf, piece.shape[1])
            piece[:, -k:] *= np.cos(np.pi / 2 * np.arange(1, k + 1) / k)
        out[:, a:b] += piece
    fi, fo = int(1.5 * SR), int(4 * SR)
    out[:, :fi] *= smooth(np.arange(fi) / fi)
    fo = min(fo, n)
    out[:, -fo:] *= (np.cos(np.pi / 2 * np.arange(1, fo + 1) / fo) ** 2).astype(np.float32)
    return out


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--plan", help="plan.json with key, duration and mood segments")
    ap.add_argument("--mood", choices=sorted(MOODS), help="render a single mood")
    ap.add_argument("--seconds", type=float, default=60)
    ap.add_argument("--key", type=int, default=None, help="Sa in semitones above C (default 2 = D)")
    ap.add_argument("--seed", type=int, default=None)
    ap.add_argument("--lufs", type=float, default=-24.0)
    ap.add_argument("--xfade", type=float, default=3.0)
    ap.add_argument("--wav", action="store_true", help="also keep the WAV next to the MP3")
    ap.add_argument("--list", action="store_true")
    ap.add_argument("--out")
    a = ap.parse_args()

    if a.list:
        for k, v in MOODS.items():
            print(f"{k:8s} {v['bpm']:>3} bpm  {v['desc']}")
        return
    if not a.out or not (a.plan or a.mood):
        ap.error("need --out and one of --plan / --mood")
    t0 = time.time()
    if a.plan:
        with open(a.plan, encoding="utf-8") as fh:
            plan = json.load(fh)
        segs = sorted(plan["segments"], key=lambda s: s["start"])
        merged = []
        for s in segs:
            if s["mood"] not in MOODS:
                raise SystemExit(f"unknown mood {s['mood']!r}; moods: {', '.join(MOODS)}")
            if not merged or merged[-1]["mood"] != s["mood"]:
                merged.append(dict(s))
        merged[0]["start"] = 0
        duration = float(plan["duration"])
        key = a.key if a.key is not None else int(plan.get("key", 2))
        seed = a.seed if a.seed is not None else int(plan.get("seed", 7))
    else:
        merged = [{"start": 0, "mood": a.mood}]
        duration, key = a.seconds, (2 if a.key is None else a.key)
        seed = 7 if a.seed is None else a.seed
    key %= 12

    loops = {m: render_mood(m, key, seed, verbose=True) for m in dict.fromkeys(s["mood"] for s in merged)}
    t1 = time.time()
    song = arrange(merged, duration, loops, a.xfade)
    song *= np.float32(10 ** ((a.lufs - lufs(song)) / 20))
    ceiling = -3.0
    os.makedirs(os.path.dirname(os.path.abspath(a.out)), exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        wav = os.path.join(tmp, "music.wav")
        for attempt in range(3):
            x = limit(song, ceiling)
            write_wav(wav, x)
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", wav, "-c:a", "libmp3lame", "-b:a", "192k", a.out],
                           check=True)
            li, tp = measure(a.out)
            fix = a.lufs - li
            if abs(fix) <= 0.3 and tp <= -2.0:
                break
            song *= np.float32(10 ** (fix / 20))
            if tp > -2.0:
                ceiling -= (tp + 2.0) + 0.3
        if a.wav:
            write_wav(os.path.splitext(a.out)[0] + ".wav", x)
    moods = " > ".join(f"{s['mood']}@{s['start']:g}" for s in merged)
    print(f"{a.out}  {duration:.1f}s  key {key}  seed {seed}  [{moods}]")
    print(f"  {li:.1f} LUFS  true peak {tp:.1f} dBTP  (loops {t1 - t0:.1f}s, total {time.time() - t0:.1f}s)")


if __name__ == "__main__":
    main()
