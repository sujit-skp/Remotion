"""Shared procedural sound-effect generator for all Remotion projects (numpy + ffmpeg, no licences).

    python tools/synth.py --list
    python tools/synth.py whoosh --variants 3 --to exp_vids          -> exp_vids/public/sfx/whoosh-synth.mp3, -synth1, -synth2
    python tools/synth.py ding --name soft-ding --length 2 --to CucuAdventures
    python tools/synth.py riser --length 4 --match tension-riser --to exp_vids
    python tools/synth.py bell --to "C:/some/folder"

Options
    --to       exp_vids | CucuAdventures | <folder>   (projects go to <project>/public/sfx; exp_vids also copies into category/)
    --name     base file name (default <sound>-synth)
    --variants N files: name, name1, name2 ... each with its own random seed
    --length   seconds, for sounds that have a length (whoosh, riser, wind, drone, heartbeat, tick ...)
    --peak     peak level in dBFS (default: the sound's library level, see SOUNDS)
    --match    use the peak level of an existing file in the target sfx folder (e.g. --match whoosh)
    --seed     base random seed (default 1)

Levels: the exp_vids library is pre-mixed quietly (peaks about -24 to -45 dB), and the code applies no
volume presets, so every file is written at its sound's library peak to sit correctly under the voice.
After adding files to exp_vids, add the new names to SfxName in src/ExtremeWealth/lib/sfx.tsx.
"""

import argparse
import os
import shutil
import subprocess
import sys
import wave

import numpy as np

SR = 48000
REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
rng = np.random.default_rng(1)


# ---------- building blocks ----------

def t(sec):
    return np.arange(int(sec * SR)) / SR


def env_ad(n, attack, decay):
    """Fast attack, exponential decay envelope over n samples."""
    tt = np.arange(n) / SR
    return np.minimum(1, tt / max(attack, 1e-4)) * np.exp(-tt / decay)


def noise(n):
    return rng.standard_normal(n)


def shaped_noise(sec, slope):
    """Coloured noise: slope 0 = white, 1 = pink-ish, 2 = brown-ish."""
    n = int(sec * SR)
    spec = np.fft.rfft(noise(n))
    f = np.fft.rfftfreq(n, 1 / SR)
    spec *= 1 / np.maximum(f, 20) ** (slope / 2)
    x = np.fft.irfft(spec, n)
    return x / (np.abs(x).max() + 1e-9)


def moving_band(x, centers, width_oct=1.0):
    """Time-varying band-pass via STFT: centers[i] is the band centre (Hz) for each frame."""
    win, hop = 2048, 512
    w = np.hanning(win)
    pad = np.concatenate([np.zeros(win), x, np.zeros(win)])
    frames = (len(pad) - win) // hop
    out = np.zeros(len(pad))
    norm = np.zeros(len(pad))
    f = np.fft.rfftfreq(win, 1 / SR)
    lf = np.log2(np.maximum(f, 1))
    cs = np.interp(np.linspace(0, 1, frames), np.linspace(0, 1, len(centers)), centers)
    for i in range(frames):
        s = i * hop
        spec = np.fft.rfft(pad[s : s + win] * w)
        spec *= np.exp(-0.5 * ((lf - np.log2(cs[i])) / (width_oct / 2)) ** 2)
        out[s : s + win] += np.fft.irfft(spec, win) * w
        norm[s : s + win] += w**2
    out = out / np.maximum(norm, 1e-6)
    return out[win : win + len(x)]


def reverb(x, seconds=1.5, mix=0.25):
    """Stereo hall from decaying noise. x is mono or stereo; returns stereo."""
    if x.ndim == 1:
        x = np.stack([x, x], 1)
    n = int(seconds * SR)
    env = np.exp(-np.arange(n) / SR * (6.9 / seconds))
    tail = np.zeros((len(x) + n, 2))
    for ch in range(2):
        ir = noise(n) * env
        ir[: int(0.01 * SR)] = 0
        ir /= np.sqrt((ir**2).sum())
        size = len(x) + n
        nfft = 1 << (size - 1).bit_length()
        wet = np.fft.irfft(np.fft.rfft(x[:, ch], nfft) * np.fft.rfft(ir, nfft), nfft)[:size]
        dry = np.concatenate([x[:, ch], np.zeros(n)])
        tail[:, ch] = dry * (1 - mix) + wet * mix * 3
    return tail


def pan(m, p):
    """Mono -> stereo; p is -1..1 constant or an array over time."""
    p = np.asarray(p, dtype=float)
    return np.stack([m * np.sqrt((1 - p) / 2), m * np.sqrt((1 + p) / 2)], 1)


def bell_partials(f, dur, ratios):
    tt = t(dur)
    s = np.zeros_like(tt)
    for r, a, d in ratios:
        s += a * np.exp(-tt / d) * np.sin(2 * np.pi * f * r * tt + rng.uniform(0, 6.28))
    return s


# ---------- sounds ----------
# Each returns stereo float audio. `L` is the requested length (seconds) or None.

def s_pop(L, small=False):
    d = 0.09 if small else 0.14
    tt = t(d)
    f0, f1 = (1500, 600) if small else (900, 280)
    f = f1 + (f0 - f1) * np.exp(-tt / 0.02)
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * env_ad(len(tt), 0.001, d / 3.5)
    click = noise(len(tt)) * env_ad(len(tt), 0.0002, 0.002) * 0.3
    return reverb(pan(body + click, rng.uniform(-0.2, 0.2)), 0.4, 0.12)


def s_click(L):
    tt = t(0.05)
    tick = np.sin(2 * np.pi * rng.uniform(2200, 3200) * tt) * env_ad(len(tt), 0.0002, 0.004)
    tick += noise(len(tt)) * env_ad(len(tt), 0.0001, 0.0015) * 0.5
    return pan(tick, 0)


def s_whoosh(L, soft=False):
    L = L or (1.6 if soft else 0.7)
    x = shaped_noise(L, 1.0)
    lo, hi = (300, 1800) if soft else (400, 4500)
    peak_at = rng.uniform(0.45, 0.6)
    u = np.linspace(0, 1, 64)
    centers = lo * (hi / lo) ** np.exp(-((u - peak_at) / 0.22) ** 2)
    x = moving_band(x, centers, 1.4 if soft else 1.1)
    tt = np.linspace(0, 1, len(x))
    e = np.exp(-((tt - peak_at) / (0.28 if soft else 0.2)) ** 2)
    pos = np.clip((tt - peak_at) * 2.5, -1, 1) * 0.7 * rng.choice([-1, 1])
    return reverb(pan(x * e, pos), 0.8, 0.15)


def s_swipe(L):
    L = L or 0.18
    x = moving_band(shaped_noise(L, 0.5), np.geomspace(1500, 7000, 16), 0.9)
    tt = np.linspace(0, 1, len(x))
    return pan(x * np.sin(np.pi * tt) ** 1.5, np.linspace(-0.6, 0.6, len(x)) * rng.choice([-1, 1]))


def s_ding(L):
    f = rng.uniform(1100, 1500)
    s = bell_partials(f, L or 2.5, [(1, 1, 0.9), (2.0, 0.3, 0.5), (2.76, 0.25, 0.35), (5.4, 0.08, 0.15)])
    s *= env_ad(len(s), 0.001, 99)
    return reverb(pan(s, 0), 1.4, 0.25)


def s_bell(L):
    f = rng.uniform(300, 360)
    s = bell_partials(f, L or 8, [(0.5, 1, 7), (1, 0.8, 5), (1.183, 0.5, 4), (1.506, 0.45, 3.2), (2, 0.4, 2.6), (2.514, 0.3, 2), (3.011, 0.2, 1.4), (4.166, 0.12, 0.9)])
    s += noise(len(s)) * env_ad(len(s), 0.0001, 0.004) * 0.4
    return reverb(pan(s, 0), 4, 0.4)


def s_bowl(L):
    L = L or 10
    f = rng.uniform(200, 240)
    tt = t(L)
    s = sum(a * (np.sin(2 * np.pi * f * r * tt) + np.sin(2 * np.pi * (f * r + 1.3 * r) * tt)) / 2 for r, a in [(1, 1), (2.71, 0.45), (5.15, 0.2), (8.4, 0.08)])
    s *= np.minimum(1, tt / 0.5) * np.exp(-tt / (L / 2.2))
    return reverb(pan(s, 0), 3.5, 0.35)


def s_shimmer(L):
    L = L or 2.4
    tt = t(L)
    s = np.zeros_like(tt)
    for _ in range(26):
        f = rng.uniform(1800, 6500)
        on = rng.uniform(0, L * 0.6)
        e = np.clip((tt - on) / 0.05, 0, 1) * np.exp(-np.maximum(tt - on, 0) / rng.uniform(0.3, 0.9))
        s += np.sin(2 * np.pi * f * tt) * e * (1 + 0.3 * np.sin(2 * np.pi * 9 * tt))
    swell = np.sin(np.pi * np.clip(tt / L, 0, 1)) ** 0.7
    return reverb(pan(s * swell, np.sin(2 * np.pi * tt / L) * 0.5), 2, 0.4)


def s_sparkle(L):
    L = L or 1.2
    out = np.zeros(int(L * SR))
    for _ in range(9):
        p = s_click(None)[:, 0] * 0.4
        tt = t(0.4)
        ping = np.sin(2 * np.pi * rng.uniform(3000, 7000) * tt) * env_ad(len(tt), 0.001, 0.08)
        i = int(rng.uniform(0, L - 0.4) * SR)
        out[i : i + len(ping)] += ping
        out[i : i + len(p)] += p
    return reverb(pan(out, rng.uniform(-0.3, 0.3)), 1.2, 0.35)


def s_riser(L):
    L = L or 3
    tt = t(L)
    u = tt / L
    f = 120 * (8 ** u)
    tone = np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.5 + np.sin(2 * np.pi * np.cumsum(f * 1.5) / SR) * 0.25
    air = moving_band(shaped_noise(L, 1.0), np.geomspace(300, 6000, 32), 1.2)
    s = (tone + air) * u**2.2
    s *= np.minimum(1, (L - tt) / 0.03)
    return reverb(pan(s, 0), 1.2, 0.25)


def s_boom(L):
    L = L or 4
    tt = t(L)
    f = 32 + 45 * np.exp(-tt / 0.25)
    sub = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / (L / 3))
    thump = shaped_noise(L, 2.0) * np.exp(-tt / 0.12)
    return reverb(pan(sub + 0.5 * thump, 0), 3, 0.35)


def s_slam(L):
    L = L or 1.6
    tt = t(L)
    body = np.sin(2 * np.pi * np.cumsum(55 + 90 * np.exp(-tt / 0.04)) / SR) * np.exp(-tt / 0.18)
    crack = moving_band(shaped_noise(L, 0.6), [2500], 1.5) * np.exp(-tt / 0.03)
    return reverb(pan(body + 0.8 * crack, 0), 1.2, 0.3)


def s_thud(L):
    tt = t(L or 0.6)
    s = np.sin(2 * np.pi * np.cumsum(45 + 60 * np.exp(-tt / 0.03)) / SR) * np.exp(-tt / 0.12)
    s += shaped_noise(len(tt) / SR, 2.0) * np.exp(-tt / 0.02) * 0.4
    return pan(s, 0)


def s_bonk(L):
    tt = t(L or 0.5)
    f = 260 + 220 * np.exp(-tt / 0.015)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / 0.09)
    s += 0.4 * np.sin(2 * np.pi * np.cumsum(f * 2.3) / SR) * np.exp(-tt / 0.04)
    return reverb(pan(s, 0), 0.5, 0.15)


def s_heartbeat(L, bpm=64):
    L = L or 3.5
    out = np.zeros(int(L * SR))
    beat = 60 / bpm
    for k in np.arange(0.05, L - 0.4, beat):
        for off, g in ((0, 1), (0.16, 0.7)):  # lub-dub
            th = s_thud(0.35)[:, 0] * g
            i = int((k + off) * SR)
            j = min(len(out), i + len(th))
            out[i:j] += th[: j - i]
    return reverb(pan(out, 0), 0.6, 0.15)


def s_tick(L):
    L = L or 2
    out = np.zeros(int(L * SR))
    for k, tock in zip(np.arange(0.02, L - 0.05, 0.5), range(999)):
        tt = t(0.06)
        f = 2600 if tock % 2 else 2100
        c = np.sin(2 * np.pi * f * tt) * env_ad(len(tt), 0.0002, 0.006) + noise(len(tt)) * env_ad(len(tt), 0.0001, 0.001) * 0.3
        i = int(k * SR)
        out[i : i + len(c)] += c
    return reverb(pan(out, 0), 0.4, 0.1)


def s_beep(L):
    L = L or 3
    out = np.zeros(int(L * SR))
    for k in np.arange(0.05, L - 0.2, 1.0):
        tt = t(0.14)
        b = np.sin(2 * np.pi * 1000 * tt) * np.minimum(1, np.minimum(tt / 0.005, (0.14 - tt) / 0.01))
        i = int(k * SR)
        out[i : i + len(b)] += b
    return pan(out, 0)


def s_wind(L):
    L = L or 20
    tt = t(L)
    gust = 0.5 + 0.5 * np.sin(2 * np.pi * tt / 7.3) * np.sin(2 * np.pi * tt / 3.1 + 1)
    l = shaped_noise(L, 2.0) * (0.35 + 0.65 * gust)
    r = shaped_noise(L, 2.0) * (0.35 + 0.65 * np.roll(gust, SR))
    fade = np.minimum(1, np.minimum(tt / 2, (L - tt) / 2))
    return np.stack([l, r], 1) * fade[:, None]


def s_drone(L, tonic=138.59):
    """Tanpura-style Sa-Pa drone with a warm pad (for devotional beds)."""
    L = L or 30
    bed = np.zeros((int(L * SR), 2))

    def pluck(f, dur=4.5):
        tt = t(dur)
        s = np.zeros_like(tt)
        for n in range(1, 32):
            swell = 1 + (2.5 if 5 <= n <= 14 else 0) * np.sin(np.pi * np.clip(tt / 1.4, 0, 1)) ** 2
            s += (1 / n**0.85) * swell * np.exp(-tt / (dur / (1 + 0.12 * n))) * np.sin(2 * np.pi * f * n * tt)
        return s / np.abs(s).max()

    cycle = [(tonic * 0.75, -0.3), (tonic, 0.15), (tonic, 0.25), (tonic / 2, -0.1)]
    for k, start in enumerate(np.arange(0, L, 0.62)):
        f, p = cycle[k % 4]
        clip = pan(pluck(f) * 0.32, p)
        i = int(start * SR)
        j = min(len(bed), i + len(clip))
        bed[i:j] += clip[: j - i]
    tt = t(L)
    pad = sum(np.sin(2 * np.pi * tonic / 2 * h * tt + h) / h**1.5 for h in range(1, 6)) * 0.12
    bed += pan(pad * (0.8 + 0.2 * np.sin(2 * np.pi * tt / 9)), 0)
    bed *= np.minimum(1, np.minimum(tt / 3, (L - tt) / 3))[:, None]
    return reverb(bed, 4, 0.4)


def s_rumble(L):
    L = L or 6
    tt = t(L)
    x = moving_band(shaped_noise(L, 2.0), [60, 90, 50], 1.5)
    return pan(x * np.minimum(1, np.minimum(tt / 1, (L - tt) / 1.5)), 0)


def s_buzz(L):
    """Phone vibrating on a desk: two buzz pulses with a little table rattle."""
    L = L or 1.2
    out = np.zeros(int(L * SR))
    for k in (0.02, 0.55):
        if k + 0.38 > L:
            break
        tt = t(0.38)
        f = 165 + 4 * np.sin(2 * np.pi * 7 * tt)
        ph = 2 * np.pi * np.cumsum(f) / SR
        b = sum(np.sin(h * ph) / h for h in (1, 3, 5, 7)) * (0.75 + 0.25 * np.sin(2 * np.pi * 31 * tt))
        b *= np.minimum(1, np.minimum(tt / 0.01, (0.38 - tt) / 0.02))
        i = int(k * SR)
        out[i : i + len(b)] += b
    return reverb(pan(out, 0), 0.3, 0.08)


def s_notify(L):
    """Two-note notification chime."""
    out = np.zeros(int((L or 1.2) * SR))
    for k, f in ((0.0, 1318.5), (0.11, 1760.0)):
        tt = t(0.6)
        c = (np.sin(2 * np.pi * f * tt) + 0.3 * np.sin(2 * np.pi * 2 * f * tt)) * env_ad(len(tt), 0.002, 0.16)
        i = int(k * SR)
        out[i : i + len(c)] += c
    return reverb(pan(out, 0), 0.7, 0.18)


def s_fire(L):
    """Fire catching: a breathy whoomph, then crackle over a low roar."""
    L = L or 2.2
    tt = t(L)
    whoomph = moving_band(shaped_noise(L, 1.5), [200, 900, 500], 1.6) * np.exp(-((tt - 0.25) / 0.2) ** 2)
    bed = shaped_noise(L, 2.0) * 0.35 * np.minimum(1, tt / 0.3)
    crackle = np.zeros(len(tt))
    for _ in range(int(L * 22)):
        i = int(rng.uniform(0.15, L - 0.02) * SR)
        n = int(0.004 * SR)
        crackle[i : i + n] += noise(n) * np.exp(-np.arange(n) / (0.0008 * SR)) * rng.uniform(0.3, 1)
    s = whoomph + bed + crackle * 0.8
    s *= np.minimum(1, (L - tt) / 0.4)
    return reverb(pan(s, 0), 0.6, 0.15)


def s_snore(L):
    """Cartoon snore: rattly inhale, soft whistling exhale, repeated."""
    L = L or 3.2
    out = np.zeros(int(L * SR))
    for k in np.arange(0.0, L - 1.4, 1.6):
        ti = t(0.8)
        rattle = moving_band(shaped_noise(0.8, 1.0), [180, 260], 1.0) * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 28 * ti)))
        rattle *= np.sin(np.pi * ti / 0.8) ** 1.5
        te = t(0.6)
        whistle = np.sin(2 * np.pi * (900 - 300 * te / 0.6) * te) * np.sin(np.pi * te / 0.6) * 0.18
        whistle += moving_band(shaped_noise(0.6, 0.5), [1200], 1.2) * np.sin(np.pi * te / 0.6) * 0.15
        i = int(k * SR)
        out[i : i + len(rattle)] += rattle
        j = i + len(rattle) + int(0.05 * SR)
        out[j : j + len(whistle)] += whistle[: len(out) - j]
    return reverb(pan(out, 0), 0.4, 0.1)


def s_roar(L):
    """Big cartoon roar: growling sawtooth with noisy throat, pitch swelling then falling."""
    L = L or 1.6
    tt = t(L)
    f = 85 + 45 * np.sin(np.pi * np.clip(tt / L, 0, 1)) * (1 + 0.15 * np.sin(2 * np.pi * 23 * tt))
    ph = 2 * np.pi * np.cumsum(f) / SR
    saw = sum(np.sin(h * ph) / h for h in range(1, 14))
    throat = moving_band(shaped_noise(L, 1.0), [500, 900, 400], 1.3)
    s = np.tanh(2.2 * (saw * 0.6 + throat * 0.7)) * np.sin(np.pi * np.clip(tt / L, 0, 1)) ** 0.6
    return reverb(pan(s, 0), 1.0, 0.2)


def s_siren(L):
    """Alarm siren wailing up and down."""
    L = L or 2.4
    tt = t(L)
    f = 750 + 450 * (0.5 - 0.5 * np.cos(2 * np.pi * tt / 0.8))
    ph = 2 * np.pi * np.cumsum(f) / SR
    s = (np.sin(ph) + 0.35 * np.sin(2 * ph) + 0.15 * np.sin(3 * ph)) * np.minimum(1, np.minimum(tt / 0.05, (L - tt) / 0.15))
    return reverb(pan(s, 0), 0.5, 0.12)


def s_flies(L):
    """A couple of buzzing flies circling."""
    L = L or 2.5
    tt = t(L)
    out = np.zeros((len(tt), 2))
    for k in range(2):
        f = rng.uniform(190, 240) * (1 + 0.06 * np.sin(2 * np.pi * rng.uniform(1.5, 3) * tt + k))
        ph = 2 * np.pi * np.cumsum(f) / SR
        b = sum(np.sin(h * ph) / h for h in range(1, 9)) * (0.6 + 0.4 * np.sin(2 * np.pi * rng.uniform(0.7, 1.4) * tt + k)) ** 2
        out += pan(b, np.sin(2 * np.pi * tt / rng.uniform(1.2, 2) + k * 2) * 0.8) * 0.5
    return out * np.minimum(1, np.minimum(tt / 0.2, (L - tt) / 0.3))[:, None]


def s_meow(L):
    """Kitten meow: harmonic voice gliding up then down, formants moving m-ee-ah-oo."""
    L = L or rng.uniform(0.55, 0.8)
    tt = t(L)
    u = tt / L
    f0 = rng.uniform(560, 680) * (1 + 0.45 * np.sin(np.pi * u**0.8) - 0.15 * u) * (1 + 0.012 * np.sin(2 * np.pi * 6 * tt))
    ph = 2 * np.pi * np.cumsum(f0) / SR
    F1 = np.interp(u, [0, 0.15, 0.5, 1], [450, 700, 1150, 600]) * 1.25
    F2 = np.interp(u, [0, 0.15, 0.5, 1], [1800, 2700, 1800, 1100]) * 1.25
    s = np.zeros(len(tt))
    for h in range(1, 18):
        fh = h * f0
        g = np.exp(-0.5 * ((fh - F1) / 260) ** 2) + 0.7 * np.exp(-0.5 * ((fh - F2) / 380) ** 2) + 0.03
        s += g * np.sin(h * ph) / h**0.3
    s += moving_band(noise(len(tt)), [2500, 3500], 1.0) * 0.04
    amp = np.minimum(1, u / 0.12) * np.minimum(1, (1 - u) / 0.3) ** 1.5
    return reverb(pan(s * amp, 0), 0.35, 0.08)


def s_purr(L):
    """Cat purr: low rumbly pulses at ~25 Hz, alternating in and out breaths."""
    L = L or 3
    tt = t(L)
    pulses = (0.5 + 0.5 * np.sin(2 * np.pi * 25 * tt)) ** 3
    breath = 0.55 + 0.45 * np.abs(np.sin(np.pi * tt / 1.1))
    s = moving_band(shaped_noise(L, 1.2), [160, 220], 1.2) * pulses * breath
    return pan(s * np.minimum(1, np.minimum(tt / 0.3, (L - tt) / 0.5)), 0)


def s_rain(L):
    """Steady rain ambience: soft hiss bed plus random droplet ticks, stereo."""
    L = L or 20
    tt = t(L)
    out = np.zeros((len(tt), 2))
    for ch in range(2):
        bed = moving_band(shaped_noise(L, 0.6), [2600], 2.2) * 0.5 + moving_band(shaped_noise(L, 1.5), [500], 2.0) * 0.25
        drops = np.zeros(len(tt))
        for i in rng.integers(0, len(tt) - 2000, int(L * 120)):
            n = int(rng.uniform(0.002, 0.008) * SR)
            drops[i : i + n] += np.sin(2 * np.pi * rng.uniform(2500, 6000) * np.arange(n) / SR) * np.exp(-np.arange(n) / (n / 4)) * rng.uniform(0.1, 0.5)
        out[:, ch] = bed + drops
    return out * np.minimum(1, np.minimum(tt / 1.5, (L - tt) / 1.5))[:, None]


def voice(tt, f0, F, bw=(220, 300, 420), noise_amt=0.03, harm=24, rough=0.0):
    """Harmonic voice: glottal-ish harmonics of f0 (array) shaped by formants F (list of arrays)."""
    ph = 2 * np.pi * np.cumsum(f0) / SR
    if rough:
        ph += rough * np.sin(2 * np.pi * np.cumsum(f0 * 0.5) / SR)  # subharmonic grit
    s = np.zeros(len(tt))
    for h in range(1, harm):
        fh = h * f0
        g = 0.02
        for k, Fk in enumerate(F):
            g = g + (1.0 / (k + 1)) * np.exp(-0.5 * ((fh - Fk) / bw[min(k, len(bw) - 1)]) ** 2)
        s += g * np.sin(h * ph) / h**0.2
    s += moving_band(noise(len(tt)), [2200, 3200], 1.0) * noise_amt
    return s


def s_honk(L, mood="happy"):
    """Cartoon goose honk: nasal buzzy 'a-onk' with a pitch kick. mood: happy / sad / ask / scared."""
    cfg = {
        "happy": dict(L=0.30, f=430, up=0.22, down=0.18, rough=0.5),
        "sad": dict(L=0.55, f=300, up=0.05, down=0.35, rough=0.3),
        "ask": dict(L=0.38, f=360, up=0.0, down=-0.45, rough=0.4),
        "scared": dict(L=0.24, f=520, up=0.30, down=0.25, rough=0.9),
    }[mood]
    L = L or cfg["L"] * rng.uniform(0.9, 1.12)
    tt = t(L)
    u = tt / L
    base = cfg["f"] * rng.uniform(0.93, 1.07)
    if mood == "ask":
        contour = 1 + 0.08 * np.sin(np.pi * np.minimum(u / 0.3, 1)) - cfg["down"] * np.maximum(0, u - 0.45) / 0.55 * -1
        contour = 1 + 0.06 * np.sin(np.pi * np.minimum(u / 0.3, 1)) + 0.45 * np.maximum(0, u - 0.45) ** 1.5 / 0.55**1.5
    else:
        contour = 1 + cfg["up"] * np.sin(np.pi * np.minimum(u / 0.35, 1) * 0.5) - cfg["down"] * np.maximum(0, u - 0.35) / 0.65
    f0 = base * contour * (1 + 0.015 * np.sin(2 * np.pi * 28 * tt))
    F1 = np.interp(u, [0, 0.2, 0.7, 1], [650, 900, 800, 500])
    F2 = np.interp(u, [0, 0.2, 0.7, 1], [1300, 1500, 1250, 1000])
    F3 = np.full(len(tt), 2700.0)
    s = voice(tt, f0, [F1, F2, F3], bw=(180, 240, 420), noise_amt=0.05, rough=cfg["rough"])
    amp = np.minimum(1, u / 0.06) * np.minimum(1, (1 - u) / 0.25) ** 1.2
    return reverb(pan(s * amp, 0), 0.3, 0.06)


def s_rooster(L):
    """Cock-a-doodle-doo: four voiced syllables, the last one long and rising-falling."""
    sylls = [(0.13, 620, 680), (0.11, 700, 720), (0.16, 760, 820), (0.75, 880, 640)]
    parts = []
    for i, (d, fa, fb) in enumerate(sylls):
        tt = t(d)
        u = tt / d
        f0 = (fa + (fb - fa) * np.sin(np.pi * u * (0.5 if i < 3 else 1)) if i == 3 else fa + (fb - fa) * u) * (1 + 0.02 * np.sin(2 * np.pi * 9 * tt))
        F1 = np.full(len(tt), 900.0 if i != 1 else 600.0)
        F2 = np.full(len(tt), 1700.0 if i != 1 else 1200.0)
        s = voice(tt, f0, [F1, F2, np.full(len(tt), 3000.0)], bw=(260, 320, 450), noise_amt=0.06, rough=0.5)
        s *= np.minimum(1, u / 0.1) * np.minimum(1, (1 - u) / 0.2)
        parts += [s, np.zeros(int(0.04 * SR))]
    return reverb(pan(np.concatenate(parts), 0), 1.2, 0.2)


def s_cluck(L):
    """Hen clucks: three short low 'buk' pulses and a higher 'bawk'."""
    out = []
    for i in range(4):
        d = 0.07 if i < 3 else 0.2
        tt = t(d)
        u = tt / d
        f0 = np.full(len(tt), rng.uniform(380, 440) if i < 3 else 560.0) * (1 + (0.25 * u if i == 3 else 0))
        s = voice(tt, f0, [np.full(len(tt), 800.0), np.full(len(tt), 1500.0)], bw=(250, 350), noise_amt=0.08, rough=0.6)
        out += [s * np.minimum(1, u / 0.1) * np.minimum(1, (1 - u) / 0.3), np.zeros(int(rng.uniform(0.06, 0.1) * SR))]
    return reverb(pan(np.concatenate(out), 0), 0.4, 0.08)


def s_bleat(L):
    """Goat 'maa-aa': a wobbly nasal bleat."""
    L = L or 0.8
    tt = t(L)
    u = tt / L
    f0 = rng.uniform(330, 380) * (1 + 0.06 * u) * (1 + 0.07 * np.sin(2 * np.pi * 7.5 * tt))
    F1 = np.interp(u, [0, 0.15, 1], [400, 850, 750])
    F2 = np.interp(u, [0, 0.15, 1], [1000, 1350, 1250])
    s = voice(tt, f0, [F1, F2, np.full(len(tt), 2600.0)], bw=(200, 260, 400), noise_amt=0.04, rough=0.3)
    amp = np.minimum(1, u / 0.1) * np.minimum(1, (1 - u) / 0.35)
    return reverb(pan(s * amp, 0), 0.5, 0.1)


def s_clink(L):
    """Bright metallic tap on gold: a few inharmonic high partials with fast decay."""
    tt = t(L or 0.9)
    f = rng.uniform(2300, 2600)
    s = sum(a * np.sin(2 * np.pi * f * r * tt) * np.exp(-tt / d) for r, a, d in [(1, 1, 0.25), (2.76, 0.5, 0.12), (5.4, 0.3, 0.06), (8.9, 0.15, 0.03)])
    s += noise(len(tt)) * np.exp(-tt / 0.004) * 0.3
    return reverb(pan(s, 0), 0.8, 0.15)


def s_tractor(L):
    """Little tractor: chugging putt-putt engine with a rattle."""
    L = L or 3
    tt = t(L)
    rate = 9 + 2 * np.sin(2 * np.pi * 0.3 * tt)
    pulses = (0.5 + 0.5 * np.sin(2 * np.pi * np.cumsum(rate) / SR)) ** 6
    s = moving_band(shaped_noise(L, 1.5), [120, 180], 1.4) * pulses * 1.2 + moving_band(noise(len(tt)), [1800], 1.5) * pulses * 0.08
    s += np.sin(2 * np.pi * np.cumsum(rate * 4) / SR) * 0.15 * pulses
    return pan(s * np.minimum(1, np.minimum(tt / 0.3, (L - tt) / 0.5)), 0)


def s_creak(L):
    """Wooden door creak: slow stick-slip squeal."""
    L = L or 1.3
    tt = t(L)
    u = tt / L
    f0 = np.interp(u, [0, 0.5, 1], [180, 320, 220]) * (1 + 0.1 * np.sin(2 * np.pi * 13 * tt))
    s = voice(tt, f0, [np.full(len(tt), 900.0), np.full(len(tt), 2100.0)], bw=(300, 500), noise_amt=0.15, rough=1.2, harm=30)
    s *= 0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 6 * tt))
    return reverb(pan(s * np.minimum(1, np.minimum(u / 0.1, (1 - u) / 0.2)), 0), 0.6, 0.12)


# ---------- water and everyday sounds (The Last Drop, 2026-10-05) ----------

def drop_chirp(f0, f1, d):
    """A water-drop 'plip': a sine whose pitch rises fast (a bubble resonance), quick decay."""
    tt = t(d)
    f = f0 * (f1 / f0) ** np.minimum(1, tt / (d * 0.5))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.minimum(1, tt / 0.002) * np.exp(-tt / (d * 0.3))


def scatter(L, rate, make, gain=1.0):
    """Sprinkle short sounds from make() at random times over L seconds (mono)."""
    out = np.zeros(int(L * SR) + SR)
    for _ in range(max(1, int(L * rate))):
        x = make()
        i = int(rng.uniform(0, L) * SR)
        out[i : i + len(x)] += x * rng.uniform(0.4, 1.0) * gain
    return out[: int(L * SR)]


def fit(x, n):
    """Pad or cut a mono signal to n samples."""
    return np.pad(x, (0, max(0, n - len(x))))[:n]


def s_drip(L):
    """One clear water drop falling into water: plip."""
    x = drop_chirp(rng.uniform(700, 900), rng.uniform(1800, 2300), 0.09)
    x = np.concatenate([x, np.zeros(int(0.05 * SR))])
    return reverb(pan(x, 0), 0.5, 0.18)


def s_tap_run(L):
    """A tap running into a sink: bright water hiss with fast flutter and bubbling plips (length)."""
    L = L or 3
    tt = t(L)
    out = np.zeros((len(tt), 2))
    for ch in range(2):
        bed = moving_band(shaped_noise(L, 0.8), [1800, 2200, 1700, 2400], 1.8)
        flutter = 0.75 + 0.25 * np.abs(np.sin(2 * np.pi * rng.uniform(13, 19) * tt + rng.uniform(0, 6)))
        plips = scatter(L, 40, lambda: drop_chirp(rng.uniform(500, 1200), rng.uniform(1300, 3000), rng.uniform(0.02, 0.05)), 0.25)
        out[:, ch] = bed * flutter * 0.7 + fit(plips, len(tt))
    return out * np.minimum(1, np.minimum(tt / 0.15, (L - tt) / 0.3))[:, None]


def s_splash(L):
    """A big splash: a wet noise burst, then droplets falling back."""
    L = L or 1.4
    tt = t(L)
    burst = moving_band(shaped_noise(L, 0.7), [900, 2500, 1600], 2.2) * np.exp(-tt / 0.18) * np.minimum(1, tt / 0.01)
    drops = scatter(L * 0.8, 25, lambda: drop_chirp(rng.uniform(600, 1100), rng.uniform(1500, 3200), rng.uniform(0.03, 0.06)), 0.35)
    drops = fit(np.concatenate([np.zeros(int(0.12 * SR)), drops]), len(tt))
    return reverb(pan(burst + drops * np.exp(-tt / 0.6), 0), 0.6, 0.15)


def s_gurgle(L):
    """Water gurgling down a drain: low glugging bubbles (length)."""
    L = L or 2
    tt = t(L)
    x = fit(scatter(L, 14, lambda: drop_chirp(rng.uniform(180, 300), rng.uniform(400, 700), rng.uniform(0.06, 0.12))), len(tt))
    x += moving_band(shaped_noise(L, 1.2), [400], 1.5) * 0.15
    return reverb(pan(x * np.minimum(1, np.minimum(tt / 0.1, (L - tt) / 0.4)), 0), 0.4, 0.12)


def s_squeak(L):
    """A tap handle squeaking as it turns."""
    L = L or 0.35
    tt = t(L)
    u = tt / L
    f0 = np.interp(u, [0, 0.6, 1], [1100, 1500, 1300]) * (1 + 0.06 * np.sin(2 * np.pi * 40 * tt))
    s = voice(tt, f0, [np.full(len(tt), 2400.0), np.full(len(tt), 4200.0)], bw=(500, 700), noise_amt=0.1, rough=0.6, harm=10)
    return reverb(pan(s * np.minimum(1, np.minimum(u / 0.1, (1 - u) / 0.25)), 0), 0.3, 0.08)


def s_bubbles(L):
    """Soap bubbles / underwater bubbling: lots of tiny rising plips (length)."""
    L = L or 2
    tt = t(L)
    out = np.zeros((len(tt), 2))
    for ch in range(2):
        out[:, ch] = fit(scatter(L, 30, lambda: drop_chirp(rng.uniform(500, 1400), rng.uniform(1500, 3800), rng.uniform(0.02, 0.06)), 0.6), len(tt))
    return out * np.minimum(1, np.minimum(tt / 0.1, (L - tt) / 0.4))[:, None]


def s_spray(L):
    """A garden hose spraying: steady high hiss with a little flutter (length)."""
    L = L or 3
    tt = t(L)
    out = np.zeros((len(tt), 2))
    for ch in range(2):
        out[:, ch] = moving_band(shaped_noise(L, 0.3), [4200], 2.4) * (0.85 + 0.15 * np.sin(2 * np.pi * 23 * tt + ch))
    return out * np.minimum(1, np.minimum(tt / 0.1, (L - tt) / 0.3))[:, None]


def s_pour(L):
    """A watering can pouring: a soft trickle with gentle plips (length)."""
    L = L or 3
    tt = t(L)
    out = np.zeros((len(tt), 2))
    for ch in range(2):
        bed = moving_band(shaped_noise(L, 1.0), [1200, 1500], 1.6) * 0.5
        plips = scatter(L, 22, lambda: drop_chirp(rng.uniform(450, 900), rng.uniform(1000, 2200), rng.uniform(0.03, 0.07)), 0.5)
        out[:, ch] = bed + fit(plips, len(tt))
    return out * np.minimum(1, np.minimum(tt / 0.2, (L - tt) / 0.4))[:, None]


def s_clank(L):
    """A wrench clanking on a metal pipe."""
    tt = t(L or 0.8)
    f = rng.uniform(650, 850)
    s = sum(a * np.sin(2 * np.pi * f * r * tt) * np.exp(-tt / d) for r, a, d in [(1, 1, 0.22), (2.32, 0.7, 0.14), (4.1, 0.45, 0.08), (6.7, 0.25, 0.04)])
    s += moving_band(noise(len(tt)), [1500], 2) * np.exp(-tt / 0.01) * 0.8
    return reverb(pan(s, 0), 0.5, 0.12)


def s_scrub(L):
    """A toothbrush scrubbing: rhythmic bristly bursts (length)."""
    L = L or 2
    tt = t(L)
    strokes = np.abs(np.sin(2 * np.pi * 3.2 * tt)) ** 2
    s = moving_band(shaped_noise(L, 0.4), [5000], 1.8) * strokes
    return pan(s * np.minimum(1, np.minimum(tt / 0.05, (L - tt) / 0.1)), 0)


def s_timer(L):
    """A kitchen timer: beep-beep-beep."""
    parts = []
    for _ in range(3):
        tt = t(0.11)
        parts += [np.sin(2 * np.pi * 2900 * tt) * np.minimum(1, np.minimum(tt / 0.005, (0.11 - tt) / 0.01)), np.zeros(int(0.09 * SR))]
    return pan(np.concatenate(parts), 0)


def s_cheer(L):
    """A happy crowd of kids cheering 'yaaay!' (length)."""
    L = L or 2.4
    tt = t(L)
    u = tt / L
    out = np.zeros((len(tt), 2))
    for _ in range(14):
        f0 = rng.uniform(260, 520) * (1 + 0.12 * np.sin(np.pi * np.minimum(u * 1.6, 1))) * (1 + 0.02 * np.sin(2 * np.pi * rng.uniform(5, 8) * tt))
        F1 = np.interp(u, [0, 0.15, 1], [600, 850, 700]) * rng.uniform(0.9, 1.1)
        F2 = np.interp(u, [0, 0.15, 1], [1900, 1700, 2200]) * rng.uniform(0.9, 1.1)
        s = voice(tt, f0, [F1, F2, np.full(len(tt), 3000.0)], noise_amt=0.06, harm=14)
        start = rng.uniform(0, 0.15)
        amp = np.clip((u - start) / 0.08, 0, 1) * np.minimum(1, (1 - u) / 0.4) ** 1.3
        out += pan(s * amp, rng.uniform(-0.8, 0.8))
    out += pan(moving_band(shaped_noise(L, 0.8), [2500], 2) * 0.25 * np.minimum(1, (1 - u) / 0.4), 0)
    return reverb(out, 1.0, 0.2)


def s_woof(L):
    """A small puppy's happy bark: 'arf!'."""
    tt = t(0.16)
    u = tt / 0.16
    f0 = 620 * (1 + 0.35 * np.sin(np.pi * u)) * rng.uniform(0.93, 1.07)
    s = voice(tt, f0, [np.interp(u, [0, 0.3, 1], [700, 1100, 800]), np.full(len(tt), 1800.0), np.full(len(tt), 3000.0)], bw=(260, 320, 450), noise_amt=0.12, rough=0.9)
    return reverb(pan(s * np.minimum(1, u / 0.08) * np.minimum(1, (1 - u) / 0.3), 0), 0.3, 0.08)


def s_tweet(L):
    """Little birds singing: quick chirps and trills (length)."""
    L = L or 3

    def chirp():
        d = rng.uniform(0.04, 0.1)
        tt = t(d)
        f = rng.uniform(2600, 3600) + rng.choice([-1, 1]) * rng.uniform(600, 1500) * tt / d
        return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * tt / d)

    tt = t(L)
    out = np.zeros((len(tt), 2))
    for ch in range(2):
        out[:, ch] = fit(scatter(L, 7, chirp, 0.6), len(tt))
    return reverb(out, 0.6, 0.15)


def s_splat(L):
    """A wet mud splat."""
    tt = t(L or 0.5)
    s = moving_band(shaped_noise(len(tt) / SR, 1.4), [350, 250], 1.8) * np.exp(-tt / 0.08) * np.minimum(1, tt / 0.004)
    s += fit(drop_chirp(200, 380, 0.12), len(tt)) * 0.5
    return reverb(pan(s, 0), 0.3, 0.08)


# name: (function, category folder in exp_vids, library peak dBFS, description)
SOUNDS = {
    "pop": (lambda L: s_pop(L), "01-ui-motion", -30.5, "bubbly pop for pop-ins"),
    "pop-small": (lambda L: s_pop(L, small=True), "01-ui-motion", -30.0, "small, higher pop"),
    "click": (s_click, "01-ui-motion", -35.0, "short UI click"),
    "whoosh": (lambda L: s_whoosh(L), "01-ui-motion", -23.5, "camera move / fast slide (length)"),
    "whoosh-soft": (lambda L: s_whoosh(L, soft=True), "01-ui-motion", -30.0, "gentle long whoosh (length)"),
    "swipe": (s_swipe, "01-ui-motion", -24.5, "very short swipe for slides"),
    "ding": (s_ding, "01-ui-motion", -36.0, "bright reveal ding"),
    "sparkle": (s_sparkle, "09-spiritual", -36.0, "twinkling pings (length)"),
    "shimmer": (s_shimmer, "09-spiritual", -38.0, "heavenly shimmer swell (length)"),
    "bell": (s_bell, "09-spiritual", -32.0, "temple bell with long tail"),
    "bowl": (s_bowl, "09-spiritual", -34.0, "singing bowl (length)"),
    "drone": (s_drone, "09-spiritual", -30.0, "tanpura Sa-Pa drone bed (length)"),
    "riser": (s_riser, "03-impacts-tension", -29.5, "tension riser ending on the cut (length)"),
    "boom": (s_boom, "03-impacts-tension", -20.5, "cinematic low hit (length)"),
    "slam": (s_slam, "03-impacts-tension", -30.0, "stamp / impact"),
    "thud": (s_thud, "03-impacts-tension", -28.0, "soft body thud"),
    "bonk": (s_bonk, "02-reactions-comedy", -16.0, "wooden bonk"),
    "heartbeat": (s_heartbeat, "03-impacts-tension", -30.5, "lub-dub heartbeat (length)"),
    "tick": (s_tick, "06-everyday-objects", -42.0, "clock tick-tock (length)"),
    "beep": (s_beep, "07-science-tech", -28.0, "monitor beep every second (length)"),
    "wind": (s_wind, "08-nature-animals", -32.0, "gusting wind ambience (length)"),
    "buzz": (s_buzz, "07-science-tech", -30.0, "phone vibrating on a desk (length)"),
    "notify": (s_notify, "07-science-tech", -34.0, "two-note phone notification"),
    "fire": (s_fire, "03-impacts-tension", -30.0, "fire catching: whoomph + crackle (length)"),
    "snore": (s_snore, "02-reactions-comedy", -32.0, "cartoon snore, repeats (length)"),
    "roar": (s_roar, "08-nature-animals", -26.0, "big cartoon roar (length)"),
    "siren": (s_siren, "03-impacts-tension", -32.0, "alarm siren wail (length)"),
    "flies": (s_flies, "08-nature-animals", -36.0, "buzzing flies circling (length)"),
    "rumble": (s_rumble, "03-impacts-tension", -30.0, "low earth rumble (length)"),
    "meow": (s_meow, "08-nature-animals", -30.0, "kitten meow, each variant different (length)"),
    "purr": (s_purr, "08-nature-animals", -34.0, "contented cat purr (length)"),
    "rain": (s_rain, "08-nature-animals", -34.0, "steady rain ambience (length)"),
    "honk": (lambda L: s_honk(L, "happy"), "08-nature-animals", -30.0, "cartoon goose honk, happy"),
    "honk-sad": (lambda L: s_honk(L, "sad"), "08-nature-animals", -32.0, "goose honk, low and sad"),
    "honk-ask": (lambda L: s_honk(L, "ask"), "08-nature-animals", -30.0, "goose honk, rising like a question"),
    "honk-scared": (lambda L: s_honk(L, "scared"), "08-nature-animals", -28.0, "goose honk, high and frightened"),
    "rooster": (s_rooster, "08-nature-animals", -30.0, "cock-a-doodle-doo"),
    "cluck": (s_cluck, "08-nature-animals", -32.0, "hen clucks: buk-buk-bawk"),
    "bleat": (s_bleat, "08-nature-animals", -32.0, "goat maa-aa (length)"),
    "clink": (s_clink, "06-everyday-objects", -32.0, "bright metallic tap on gold"),
    "tractor": (s_tractor, "06-everyday-objects", -32.0, "little tractor putt-putt engine (length)"),
    "creak": (s_creak, "06-everyday-objects", -32.0, "wooden door creak (length)"),
    "drip": (s_drip, "06-everyday-objects", -30.0, "one water drop falling: plip"),
    "tap-run": (s_tap_run, "06-everyday-objects", -34.0, "tap running into a sink (length)"),
    "splash": (s_splash, "06-everyday-objects", -28.0, "big water splash"),
    "gurgle": (s_gurgle, "06-everyday-objects", -32.0, "water gurgling down a drain (length)"),
    "squeak": (s_squeak, "06-everyday-objects", -34.0, "tap handle squeak"),
    "bubbles": (s_bubbles, "06-everyday-objects", -34.0, "bubbling / soap bubbles (length)"),
    "spray": (s_spray, "06-everyday-objects", -36.0, "garden hose spray hiss (length)"),
    "pour": (s_pour, "06-everyday-objects", -34.0, "watering can trickle (length)"),
    "clank": (s_clank, "06-everyday-objects", -30.0, "wrench clank on a metal pipe"),
    "scrub": (s_scrub, "06-everyday-objects", -36.0, "toothbrush scrubbing (length)"),
    "timer": (s_timer, "06-everyday-objects", -34.0, "kitchen timer beep-beep-beep"),
    "cheer": (s_cheer, "02-reactions-comedy", -28.0, "crowd of kids cheering yaaay (length)"),
    "woof": (s_woof, "08-nature-animals", -30.0, "small puppy bark: arf!"),
    "tweet": (s_tweet, "08-nature-animals", -36.0, "little birds chirping (length)"),
    "splat": (s_splat, "02-reactions-comedy", -30.0, "wet mud splat"),
}


# ---------- output ----------

def peak_db_of(path):
    r = subprocess.run(["ffmpeg", "-i", path, "-af", "volumedetect", "-f", "null", "-"], capture_output=True, text=True)
    for line in r.stderr.splitlines():
        if "max_volume" in line:
            return float(line.split(":")[1].replace("dB", ""))
    raise RuntimeError(f"could not measure {path}")


def trim_silence(x, floor_db=-70):
    a = np.abs(x).max(1)
    idx = np.where(a > a.max() * 10 ** (floor_db / 20))[0]
    if not len(idx):
        return x
    end = min(len(x), idx[-1] + int(0.05 * SR))
    return x[max(0, idx[0] - int(0.002 * SR)) : end]


def write(x, path_mp3, peak_db):
    x = trim_silence(x)
    fade = min(len(x), int(0.01 * SR))
    x[-fade:] *= np.linspace(1, 0, fade)[:, None]
    x = x / (np.abs(x).max() + 1e-12) * 10 ** (peak_db / 20)
    wav = path_mp3[:-4] + ".tmp.wav"
    with wave.open(wav, "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(np.clip(x * 32767, -32768, 32767).astype("<i2").tobytes())
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", wav, "-b:a", "192k", path_mp3], check=True)
    os.remove(wav)
    return len(x) / SR


def main():
    ap = argparse.ArgumentParser(description="Procedural SFX for Remotion projects")
    ap.add_argument("sound", nargs="?")
    ap.add_argument("--list", action="store_true")
    ap.add_argument("--to", default="exp_vids")
    ap.add_argument("--name")
    ap.add_argument("--variants", type=int, default=1)
    ap.add_argument("--length", type=float)
    ap.add_argument("--peak", type=float)
    ap.add_argument("--match")
    ap.add_argument("--seed", type=int, default=1)
    a = ap.parse_args()

    if a.list or not a.sound:
        for k, (_, cat, pk, desc) in SOUNDS.items():
            print(f"{k:12} {pk:6.1f} dB  {cat:20} {desc}")
        return
    if a.sound not in SOUNDS:
        sys.exit(f"unknown sound '{a.sound}' — run with --list")

    project = a.to if a.to in ("exp_vids", "CucuAdventures") else None
    out_dir = os.path.join(REPO, a.to, "public", "sfx") if project else os.path.abspath(a.to)
    os.makedirs(out_dir, exist_ok=True)
    fn, cat, lib_peak, _ = SOUNDS[a.sound]
    peak = a.peak if a.peak is not None else lib_peak
    if a.match:
        peak = peak_db_of(os.path.join(out_dir, f"{a.match}.mp3"))

    base = a.name or f"{a.sound}-synth"
    global rng
    for v in range(a.variants):
        rng = np.random.default_rng(a.seed + v)
        name = base if v == 0 else f"{base}{v}"
        path = os.path.join(out_dir, f"{name}.mp3")
        dur = write(fn(a.length), path, peak)
        if project == "exp_vids":
            cdir = os.path.join(out_dir, "category", cat)
            os.makedirs(cdir, exist_ok=True)
            shutil.copy(path, cdir)
        print(f"{os.path.relpath(path, REPO)}  {dur:.2f}s  peak {peak:.1f} dB")


if __name__ == "__main__":
    main()
