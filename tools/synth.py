"""Shared procedural sound-effect generator for all Remotion projects (numpy + ffmpeg, no licences).

    python tools/synth.py --list
    python tools/synth.py whoosh --variants 3 --to BazingaReality          -> sfx/whoosh-synth.mp3, -synth1, -synth2 (shared library)
    python tools/synth.py ding --name soft-ding --length 2 --to CucuAdventures
    python tools/synth.py riser --length 4 --match tension-riser --to BazingaReality
    python tools/synth.py bell --to "C:/some/folder"

Options
    --to       BazingaReality | CucuAdventures | DevKathaHQ | QuillAndKingdom | <folder>   (any project name writes to the
               shared library <repo>/sfx, plus a copy in category/; every project's public/sfx is a junction to it)
    --name     base file name (default <sound>-synth)
    --variants N files: name, name1, name2 ... each with its own random seed
    --length   seconds, for sounds that have a length (whoosh, riser, wind, drone, heartbeat, tick ...)
    --peak     peak level in dBFS (default: the sound's library level, see SOUNDS)
    --match    use the peak level of an existing file in the target sfx folder (e.g. --match whoosh)
    --seed     base random seed (default 1)

Levels: the BazingaReality library is pre-mixed quietly (peaks about -24 to -45 dB), and the code applies no
volume presets, so every file is written at its sound's library peak to sit correctly under the voice.
After adding files to BazingaReality, add the new names to SfxName in src/ExtremeWealth/lib/sfx.tsx.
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


def s_clap(L):
    # one hand clap (a burst of band-passed noise with a short room tail); each seed its own hand size / brightness.
    # Use L > 0.5 for a little round of claps from a few kids (2-4 claps a bit apart).
    n_claps = 1 if L <= 0.5 else int(rng.integers(2, 5))
    out = np.zeros(int(SR * max(0.35, L)))
    for k in range(n_claps):
        tt = t(0.12)
        nz = noise(len(tt))
        lo, hi = rng.uniform(700, 1100), rng.uniform(2200, 3600)
        spec = np.fft.rfft(nz)
        fr = np.fft.rfftfreq(len(nz), 1 / SR)
        spec[(fr < lo) | (fr > hi)] *= 0.12
        burst = np.fft.irfft(spec, len(nz))
        # 2-3 tiny flams inside one clap (palms never meet in one instant)
        e = env_ad(len(tt), 0.0005, 0.018) + 0.5 * np.roll(env_ad(len(tt), 0.0005, 0.012), int(SR * rng.uniform(0.004, 0.009)))
        c = burst * e
        c /= np.max(np.abs(c)) + 1e-9
        at = int(SR * (k * rng.uniform(0.09, 0.16)))
        out[at:at + len(c)] += c[: len(out) - at] * rng.uniform(0.7, 1.0)
    return reverb(pan(out, rng.uniform(-0.15, 0.15)), 0.5, 0.18)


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
    # variants: a different temple-bell size (pitch over ~1.5 octaves) and ring length per seed
    f = rng.choice([196, 220, 247, 262, 294, 330, 349, 392]) * rng.uniform(0.98, 1.02)
    k = rng.uniform(0.75, 1.3)
    s = bell_partials(f, L or 8, [(0.5, 1, 7 * k), (1, 0.8, 5 * k), (1.183, 0.5, 4 * k), (1.506, 0.45, 3.2 * k), (2, 0.4, 2.6 * k), (2.514, 0.3, 2 * k), (3.011, 0.2, 1.4 * k), (4.166, 0.12, 0.9 * k)])
    s += noise(len(s)) * env_ad(len(s), 0.0001, 0.004) * 0.4
    return reverb(pan(s, 0), 4, 0.4)


def s_dingdong(L):
    """Bright village bell struck twice: a high "ding", then a lower "dong" (a major third down), each with a clang."""
    gap = 0.55
    f = rng.uniform(820, 900)
    ratios = [(1, 1, 1.4), (2.0, 0.45, 0.8), (2.4, 0.3, 0.6), (3.0, 0.22, 0.45), (4.2, 0.12, 0.25), (5.4, 0.06, 0.15)]
    ding = bell_partials(f, 2.2, ratios)
    dong = bell_partials(f / 1.26, 2.6, ratios)
    for x in (ding, dong):
        x += noise(len(x)) * env_ad(len(x), 0.0001, 0.006) * 0.5  # the clapper's clang
    out = np.zeros(int((gap + 2.6) * SR))
    out[: len(ding)] += ding
    i = int(gap * SR)
    out[i : i + len(dong)] += dong * 0.95
    return reverb(pan(out, 0), 1.6, 0.22)


def s_bowl(L):
    L = L or 10
    f = rng.uniform(150, 320)  # variants: small to large bowls
    tt = t(L)
    s = sum(a * (np.sin(2 * np.pi * f * r * tt) + np.sin(2 * np.pi * (f * r + 1.3 * r) * tt)) / 2 for r, a in [(1, 1), (2.71, 0.45), (5.15, 0.2), (8.4, 0.08)])
    s *= np.minimum(1, tt / 0.5) * np.exp(-tt / (L / 2.2))
    return reverb(pan(s, 0), 3.5, 0.35)


def s_shimmer(L):
    # each seed (--variants) is its own character, so a story can rotate them without the repeats being obvious
    # (user, 2026-10-20): its own register, density, length, tremolo, swell shape, and sometimes tuned chime notes
    lo, hi = [(900, 3200), (1500, 5000), (1800, 6500), (2600, 7800), (1200, 4200)][int(rng.integers(0, 5))]
    L = (L or 2.4) * rng.uniform(0.8, 1.35)
    tt = t(L)
    s = np.zeros_like(tt)
    trem = rng.uniform(5, 12)
    for _ in range(int(rng.integers(14, 32))):
        f = rng.uniform(lo, hi)
        on = rng.uniform(0, L * rng.uniform(0.45, 0.7))
        e = np.clip((tt - on) / 0.05, 0, 1) * np.exp(-np.maximum(tt - on, 0) / rng.uniform(0.25, 1.0))
        s += np.sin(2 * np.pi * f * tt) * e * (1 + 0.3 * np.sin(2 * np.pi * trem * tt))
    if rng.uniform() < 0.5:  # a few tuned chime notes (pentatonic) on top
        root = rng.uniform(700, 1100)
        for k in rng.choice([1, 9 / 8, 5 / 4, 3 / 2, 5 / 3, 2], size=int(rng.integers(3, 6)), replace=False):
            on = rng.uniform(0, L * 0.5)
            e = np.clip((tt - on) / 0.004, 0, 1) * np.exp(-np.maximum(tt - on, 0) / rng.uniform(0.5, 1.1))
            s += 0.6 * (np.sin(2 * np.pi * root * k * tt) + 0.3 * np.sin(2 * np.pi * root * k * 2.76 * tt)) * e
    swell = np.sin(np.pi * np.clip(tt / L, 0, 1)) ** rng.uniform(0.5, 1.1)
    return reverb(pan(s * swell, np.sin(2 * np.pi * tt / L * rng.uniform(0.5, 1.5)) * 0.5), 2, 0.4)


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
    # variants: each seed has its own drop (start/end pitch, speed), body length and thump colour
    lo, drop, spd = rng.uniform(26, 40), rng.uniform(30, 70), rng.uniform(0.15, 0.4)
    f = lo + drop * np.exp(-tt / spd)
    sub = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / (L / rng.uniform(2.5, 4.5)))
    thump = shaped_noise(L, rng.uniform(1.4, 2.8)) * np.exp(-tt / rng.uniform(0.08, 0.18))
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
    beat = 60 / (bpm * rng.uniform(0.85, 1.25))  # variants: each seed its own pulse and lub-dub spacing
    gap = rng.uniform(0.13, 0.2)
    for k in np.arange(0.05, L - 0.4, beat):
        for off, g in ((0, 1), (gap, rng.uniform(0.55, 0.8))):  # lub-dub
            th = s_thud(0.35)[:, 0] * g
            i = int((k + off) * SR)
            j = min(len(out), i + len(th))
            out[i:j] += th[: j - i]
    return reverb(pan(out, 0), 0.6, 0.15)


def s_shutter(L):
    # mechanical camera shutter: mirror slap + first curtain click, (gap) second curtain click, sometimes a short
    # film-advance whirr. Each seed (--variants) gets its own gap, click tone, thunk weight and whirr.
    gap = rng.uniform(0.035, 0.11)
    tone = rng.uniform(2600, 5200)
    thunk = rng.uniform(0.25, 0.8)
    whirr = rng.random() < 0.5
    ln = 0.25 + gap + (0.32 if whirr else 0)
    out = np.zeros(int(ln * SR))

    def clack(at, g, f):
        tt = t(0.035)
        c = np.sin(2 * np.pi * f * tt) * env_ad(len(tt), 0.0002, 0.004) * 0.6
        c += noise(len(tt)) * env_ad(len(tt), 0.0001, rng.uniform(0.003, 0.007))
        body = np.sin(2 * np.pi * rng.uniform(140, 260) * tt) * env_ad(len(tt), 0.0005, 0.012) * thunk
        i = int(at * SR)
        out[i : i + len(tt)] += (c + body) * g

    clack(0.01, 1.0, tone)
    clack(0.01 + gap, rng.uniform(0.6, 0.9), tone * rng.uniform(0.8, 1.15))
    if whirr:
        n = int(0.28 * SR)
        tt = np.arange(n) / SR
        buzz = np.sign(np.sin(2 * np.pi * rng.uniform(55, 90) * tt)) * 0.15 + noise(n) * 0.25
        buzz *= np.minimum(1, tt / 0.02) * np.minimum(1, (0.28 - tt) / 0.06) * 0.35
        i = int((0.06 + gap) * SR)
        out[i : i + n] += buzz[: len(out) - i]
    return reverb(pan(out, rng.uniform(-0.15, 0.15)), 0.3, 0.08)


def s_marker(L):
    # felt-tip marker drawing a ring or underline: 2–4 squeaky strokes of band-passed friction noise.
    # Each seed its own stroke count, speed, pitch and pressure.
    strokes = int(rng.integers(2, 5))
    ln = L or rng.uniform(0.6, 1.1)
    out = np.zeros(int(ln * SR))
    pos = 0.0
    for _ in range(strokes):
        d = rng.uniform(0.12, 0.3)
        n = int(d * SR)
        if int(pos * SR) + n > len(out):
            break
        tt = np.arange(n) / SR
        x = moving_band(noise(n), np.linspace(rng.uniform(2200, 3200), rng.uniform(3200, 4800), n), 0.5)
        squeak = np.sin(2 * np.pi * np.cumsum(np.full(n, rng.uniform(1800, 2600)) * (1 + 0.04 * np.sin(2 * np.pi * 9 * tt))) / SR) * 0.15
        envl = np.sin(np.pi * np.clip(tt / d, 0, 1)) ** 0.6 * rng.uniform(0.7, 1.0)
        i = int(pos * SR)
        out[i : i + n] += (x + squeak) * envl
        pos += d + rng.uniform(0.02, 0.08)
    return reverb(pan(out, rng.uniform(-0.2, 0.2)), 0.3, 0.06)


def s_zap(L):
    # electric zap / spark: crackling buzz that drops in pitch, with random arcs. Each seed its own pitch, length, grit.
    ln = L or rng.uniform(0.35, 0.7)
    n = int(ln * SR)
    tt = np.arange(n) / SR
    f = rng.uniform(90, 160) * (1 + rng.uniform(0.5, 1.5) * np.exp(-tt / 0.05))
    buzz = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.4
    crackle = noise(n) * (rng.random(n) < rng.uniform(0.02, 0.06)) * 1.5
    hiss = moving_band(noise(n), np.full(n, rng.uniform(3000, 6000)), 1.2) * 0.4
    envl = np.minimum(1, tt / 0.003) * np.exp(-tt / (ln * 0.45))
    return reverb(pan((buzz + crackle + hiss) * envl, rng.uniform(-0.2, 0.2)), 0.3, 0.1)


def s_steps(L):
    # 3–5 soft footsteps on a hard floor (heel + toe). Each seed its own pace, weight and floor colour.
    ln = L or 1.6
    out = np.zeros(int(ln * SR))
    pace = rng.uniform(0.32, 0.5)
    tone = rng.uniform(90, 160)
    k = 0.03
    while k < ln - 0.2:
        for off, g in ((0, 1.0), (rng.uniform(0.04, 0.07), 0.55)):
            tt = t(0.12)
            hit = np.sin(2 * np.pi * tone * tt) * env_ad(len(tt), 0.001, 0.025)
            hit += moving_band(noise(len(tt)), np.full(len(tt), rng.uniform(900, 1800)), 1.0) * env_ad(len(tt), 0.0005, 0.012) * 0.6
            i = int((k + off) * SR)
            j = min(len(out), i + len(tt))
            out[i:j] += hit[: j - i] * g * rng.uniform(0.75, 1.0)
        k += pace * rng.uniform(0.92, 1.08)
    return reverb(pan(out, rng.uniform(-0.3, 0.3)), 0.4, 0.1)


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


def s_powerdown(L):
    """Machine switching off: a tone gliding down (exponential), its brightness closing, a mains hum fading,
    and a smooth cosine fade to true silence at the end (no click, no noise tail)."""
    # each seed (--variants) picks its own pitch range, length, glide curve, colour and hum
    f0 = rng.uniform(420, 900)
    f1 = rng.uniform(40, 80)
    curve = rng.uniform(0.55, 1.2)
    harm = int(rng.integers(3, 8))
    hum_amt = rng.uniform(0.1, 0.35)
    wob = rng.uniform(0, 0.03)  # slight wobble, like a motor spinning down
    L = L or rng.uniform(1.1, 1.7)
    tt = t(L)
    k = tt / L
    f = f0 * (f1 / f0) ** (k**curve) * (1 + wob * np.sin(2 * np.pi * 7 * tt) * (1 - k))
    ph = 2 * np.pi * np.cumsum(f) / SR
    bright = 1 - 0.85 * k  # fewer harmonics as it winds down
    tone = sum((bright**h) * np.sin(h * ph) / h for h in range(1, harm))
    hum = hum_amt * (np.sin(2 * np.pi * 50 * tt) + 0.5 * np.sin(2 * np.pi * 100 * tt)) * (1 - k) ** 2
    attack = np.minimum(1, tt / 0.01)
    fade = np.cos(np.minimum(1, np.maximum(0, (k - 0.55) / 0.45)) * np.pi / 2) ** 2
    m = (tone + hum) * attack * fade
    out = reverb(pan(m, 0), 0.5, 0.12)
    tail = int(0.15 * SR)  # the reverb tail fades out cleanly too
    out[-tail:] *= np.linspace(1, 0, tail)[:, None] ** 2
    return out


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


def s_sneeze(L):
    """Cartoon sneeze: two rising breathy 'ah' build-ups, then a sharp noisy 'CHOO' falling into 'oo' (Story 10 lion)."""
    L = L or 1.9
    out = np.zeros(int(L * SR))

    def voiced(sec, f_a, f_b, formants, breath=0.35):
        tt = t(sec)
        u = tt / sec
        f0 = f_a + (f_b - f_a) * u
        ph = 2 * np.pi * np.cumsum(f0) / SR
        src = sum(np.sin(h * ph) / h for h in range(1, 18))
        v = sum(moving_band(src, [F], 0.5) * g for F, g in formants)
        v = v / (np.abs(v).max() + 1e-9) + breath * moving_band(shaped_noise(sec, 0.6), [1400], 1.4)
        return v

    # ah ... ah ... (rising, breathy)
    for k, (start, sec, f) in enumerate([(0.0, 0.32, 210), (0.42, 0.42, 260)]):
        a = voiced(sec, f, f * 1.35, [(800, 1.0), (1200, 0.6)], 0.5) * np.sin(np.pi * t(sec) / sec) ** 0.8 * (0.45 + 0.2 * k)
        i = int(start * SR)
        out[i : i + len(a)] += a
    # CH: sharp hiss burst
    i = int(0.95 * SR)
    ch = moving_band(shaped_noise(0.14, 0.0), [3800, 2600], 1.2) * env_ad(int(0.14 * SR), 0.004, 0.06) * 1.3
    out[i : i + len(ch)] += ch
    # OO: voiced, pitch falling, round vowel
    j = i + int(0.08 * SR)
    sec = min(0.55, L - 0.95 - 0.1)
    oo = voiced(sec, 330, 180, [(350, 1.0), (750, 0.4)], 0.25) * env_ad(int(sec * SR), 0.01, 0.22) * 0.9
    out[j : j + len(oo)] += oo[: len(out) - j]
    return reverb(pan(np.tanh(1.4 * out), 0), 0.6, 0.12)


def s_giggle(L):
    """Tiny cartoon giggle 'hee-hee-hee' (a bug/fly/mouse laughing): short high 'ee' bursts, wobbling and falling."""
    L = L or 2.6
    out = np.zeros(int(L * SR))
    pos, k = 0.02, 0
    while pos < L - 0.18:
        sec = 0.075 + 0.03 * rng.random()
        f0 = (880 - 140 * pos / L) * (1 + 0.06 * rng.standard_normal())
        tt = t(sec)
        f = f0 * (1.08 - 0.16 * tt / sec) * (1 + 0.025 * np.sin(2 * np.pi * 22 * tt))
        ph = 2 * np.pi * np.cumsum(f) / SR
        src = sum(np.sin(h * ph) / h for h in range(1, 10))
        v = moving_band(src, [2900], 0.6) + 0.6 * moving_band(src, [1100], 0.7)
        v = v / (np.abs(v).max() + 1e-9) + 0.25 * moving_band(shaped_noise(sec, 0.3), [5200], 1.0)
        burst = v * np.sin(np.pi * tt / sec) ** 0.6 * (0.75 + 0.25 * rng.random())
        i = int(pos * SR)
        out[i : i + len(burst)] += burst[: len(out) - i]
        k += 1
        pos += sec + (0.045 if k % 4 else 0.16) + 0.02 * rng.random()   # little breath every 4th 'hee'
    return reverb(pan(np.tanh(1.3 * out), 0), 0.4, 0.1)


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


def s_trumpet(L, low=False):
    """Elephant trumpet: a brassy, nasal blast with a pitch rise and a rough edge. low=True: a soft low
    'come-and-find-me' hoot (two of these in a row make Mum's call in CucuAdventures Story 11)."""
    L = L or (0.75 if low else 1.0) * rng.uniform(0.92, 1.08)
    tt = t(L)
    u = tt / L
    if low:
        f0 = rng.uniform(150, 165) * (1 + 0.18 * np.sin(np.pi * np.minimum(u / 0.45, 1) * 0.5) - 0.12 * np.maximum(0, u - 0.6) / 0.4)
        F = [np.full(len(tt), 520.0), np.full(len(tt), 1050.0), np.full(len(tt), 2300.0)]
        rough, amp = 0.25, np.minimum(1, u / 0.12) * np.minimum(1, (1 - u) / 0.3) ** 1.3
    else:
        f0 = rng.uniform(420, 470) * (1 + 0.55 * np.sin(np.pi * np.minimum(u / 0.35, 1) * 0.5) - 0.25 * np.maximum(0, u - 0.55) / 0.45)
        F = [np.interp(u, [0, 0.3, 1], [700, 1100, 900]), np.interp(u, [0, 0.3, 1], [1500, 2100, 1700]), np.full(len(tt), 3200.0)]
        rough, amp = 0.9, np.minimum(1, u / 0.05) * np.minimum(1, (1 - u) / 0.35) ** 1.2
    f0 = f0 * (1 + 0.025 * np.sin(2 * np.pi * 6.5 * tt))
    s = voice(tt, f0, F, bw=(200, 280, 450), noise_amt=0.06 if not low else 0.02, harm=30, rough=rough)
    return reverb(pan(s * amp, 0), 1.0, 0.18)


def s_quack(L):
    """Mother duck: two nasal 'quack's (fast formant sweep, buzzy)."""
    out = []
    for i in range(2):
        d = rng.uniform(0.16, 0.2)
        tt = t(d)
        u = tt / d
        f0 = rng.uniform(240, 280) * (1 - 0.15 * u)
        F1 = np.interp(u, [0, 0.25, 1], [500, 1000, 700])
        F2 = np.interp(u, [0, 0.25, 1], [1200, 1700, 1300])
        s = voice(tt, f0, [F1, F2, np.full(len(tt), 2800.0)], bw=(160, 220, 380), noise_amt=0.05, rough=1.0)
        out += [s * np.minimum(1, u / 0.06) * np.minimum(1, (1 - u) / 0.35), np.zeros(int(rng.uniform(0.07, 0.11) * SR))]
    return reverb(pan(np.concatenate(out), 0), 0.4, 0.06)


def s_croak(L, small=False):
    """Frog 'rib-bit': two buzzy pulse-train syllables (low then higher, shorter). small=True: a froglet's high chirpy one."""
    out = []
    base = rng.uniform(95, 125) * (2.3 if small else 1.0)
    for i, (dur, up) in enumerate([(rng.uniform(0.13, 0.17), 1.0), (rng.uniform(0.09, 0.12), rng.uniform(1.18, 1.3))]):
        tt = t(dur * (0.75 if small else 1.0))
        u = tt / tt[-1]
        f0 = base * up * (1 + 0.12 * u)
        F1 = np.interp(u, [0, 0.4, 1], [450, 750, 600]) * (1.7 if small else 1.0)
        F2 = np.interp(u, [0, 0.4, 1], [1100, 1500, 1250]) * (1.5 if small else 1.0)
        s = voice(tt, f0, [F1, F2, np.full(len(tt), 2600.0)], bw=(140, 200, 400), noise_amt=0.04, rough=1.0)
        s *= 0.75 + 0.25 * np.sign(np.sin(2 * np.pi * (28 if not small else 40) * tt))
        out += [s * np.minimum(1, u / 0.08) * np.minimum(1, (1 - u) / 0.3), np.zeros(int(rng.uniform(0.04, 0.07) * SR))]
    return reverb(pan(np.concatenate(out), 0), 0.35, 0.05)


def s_peep(L):
    """Ducklings: three or four tiny high 'peep's that glide up."""
    out = []
    for i in range(int(rng.integers(3, 5))):
        d = rng.uniform(0.07, 0.11)
        tt = t(d)
        u = tt / d
        f = rng.uniform(2600, 3300) * (1 + 0.25 * u - 0.15 * u * u)
        s = np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.25 * np.sin(4 * np.pi * np.cumsum(f) / SR)
        out += [s * np.minimum(1, u / 0.15) * np.minimum(1, (1 - u) / 0.4), np.zeros(int(rng.uniform(0.05, 0.12) * SR))]
    return reverb(pan(np.concatenate(out), 0), 0.3, 0.05)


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


# ---------- mythology / katha sounds (Dev Katha HQ, 2026-10-07) ----------

def filt(x, lo=None, hi=None, order=2):
    """Zero-phase high-/low-/band-pass via the FFT (Butterworth-shaped magnitude). Mono or stereo."""
    pad = int(0.25 * SR)
    xp = np.pad(x, ((pad, pad),) + ((0, 0),) * (x.ndim - 1))
    f = np.fft.rfftfreq(len(xp), 1 / SR)
    g = np.ones_like(f)
    if lo:
        g /= np.sqrt(1 + (lo / np.maximum(f, 1e-3)) ** (2 * order))
    if hi:
        g /= np.sqrt(1 + (f / hi) ** (2 * order))
    y = np.fft.irfft(np.fft.rfft(xp, axis=0) * (g[:, None] if x.ndim > 1 else g), len(xp), axis=0)
    return y[pad : pad + len(x)]


def hp(x, f=22):
    """Remove DC and sub-audible rumble."""
    return filt(x, f, None, 3)


def norm(x):
    return x / (np.abs(x).max() + 1e-9)


def drift(tt, rate):
    """Smooth random wobble, roughly -1..1 (three slow sines), for natural pitch / level movement."""
    return sum(np.sin(2 * np.pi * rate * rng.uniform(0.6, 1.6) * tt + rng.uniform(0, 6.28)) for _ in range(3)) / 2


def place(out, x, at, gain=1.0):
    """Add x (mono or stereo, like out) into out at `at` seconds, clipped to out's length."""
    i = int(at * SR)
    if i < 0:
        x, i = x[-i:], 0
    j = min(len(out), i + len(x))
    if j > i:
        out[i:j] += x[: j - i] * gain


def grains(n, power, ms=1):
    """Sparse random gate (crackle / grit): per-millisecond random levels raised to `power`."""
    step = int(SR * ms / 1000)
    g = np.repeat(rng.random(n // step + 2) ** power, step)[:n]
    return np.convolve(g, np.ones(step) / step, "same")


def membrane(f, dur, drop=0.3, drop_t=0.03, decay=0.3, slap=0.3, slap_lo=300, slap_hi=3000, modes=((1, 1), (1.59, 0.45), (2.14, 0.3), (2.3, 0.2), (2.65, 0.12))):
    """One drum-head hit: circular-membrane modes with a pitch drop, plus the stick / hand slap."""
    tt = t(dur)
    ph = 2 * np.pi * np.cumsum(f * (1 + drop * np.exp(-tt / drop_t))) / SR
    s = sum(a * np.sin(r * ph) * np.exp(-tt / (decay / r**0.7)) for r, a in modes)
    s += filt(noise(len(tt)), slap_lo, slap_hi) * np.exp(-tt / 0.012) * slap
    return s * np.minimum(1, tt / 0.0006)


def s_shankh(L):
    """Conch (shankh) blown: breath, a scoop up into a nasal brassy tone that wavers, long swell (length)."""
    L = L or 4.5
    tt = t(L)
    u = tt / L
    scoop = 0.9 + 0.1 * np.minimum(1, tt / 0.45) ** 0.7 + 0.025 * np.clip((u - 0.5) / 0.5, 0, 1)
    waver = 1 + 0.004 * np.sin(2 * np.pi * rng.uniform(4.5, 5.5) * tt) * np.minimum(1, tt / 1.2) + 0.006 * drift(tt, 0.8)
    f0 = rng.uniform(300, 350) * scoop * waver
    amp = np.minimum(1, tt / 0.8) ** 1.5 * (0.8 + 0.2 * u) * (1 + 0.05 * drift(tt, 3)) * np.minimum(1, (L - tt) / 0.7) ** 1.3
    F = [np.full(len(tt), 1050.0), np.full(len(tt), 2400.0), np.full(len(tt), 3500.0)]
    tone = sum(g * voice(tt, f0 * det, F, bw=(220, 320, 500), noise_amt=0.0, harm=26) for det, g in ((1.0, 1.0), (1.004, 0.35), (0.997, 0.3)))
    drive = 0.8 + 2.2 * amp  # blowing harder makes it brassier
    tone = np.tanh(norm(tone) * drive) / np.tanh(drive) * amp
    breath = norm(moving_band(shaped_noise(L, 0.8), [1600, 1300, 1500], 1.6))
    breath *= 0.45 * np.exp(-tt / 0.3) * np.minimum(1, tt / 0.03) + 0.06 * amp
    return hp(reverb(pan(tone + breath, 0), 3.0, 0.3))


def s_damru(L):
    """Shiva's damru: the beads rattle both heads in rapid alternation, accelerating then steady (length)."""
    L = L or 2.5
    out = np.zeros((int(L * SR), 2))
    heads = (rng.uniform(380, 430), rng.uniform(460, 520))
    at, k = 0.01, 0
    while at < L - 0.12:
        rate = 9 + 11 * min(1, at / (L * 0.45)) ** 1.4  # taps per second
        squeeze = 1 + 0.06 * np.sin(2 * np.pi * at / 1.7)  # squeezing the lacing bends the pitch
        hit = membrane(heads[k % 2] * squeeze * rng.uniform(0.985, 1.015), 0.22, drop=0.12, drop_t=0.008, decay=0.06, slap=0.9, slap_lo=1200, slap_hi=7000)
        place(out, pan(hit * rng.uniform(0.75, 1.0), 0.2 if k % 2 else -0.2), at + abs(rng.normal(0, 0.002)))
        at += 1 / rate
        k += 1
    out *= np.minimum(1, (L - t(L)) / 0.1)[:, None]
    return hp(reverb(out, 0.9, 0.18))


def s_mridang(L):
    """Mridangam phrase (~2 s): ringing pitched right-head strokes (nam, dhin, ta, ki) over the bass left head (thom)."""
    fr, fl = rng.uniform(255, 295), rng.uniform(70, 85)

    def right(kind):
        tt = t(0.9)
        ph = 2 * np.pi * np.cumsum(fr * (1 + 0.012 * np.exp(-tt / 0.05))) / SR
        partials = {
            "nam": [(1, 1, 0.32), (2, 0.85, 0.26), (3, 0.6, 0.2), (4, 0.4, 0.14), (5, 0.22, 0.1)],
            "dhin": [(1, 1, 0.5), (2, 0.4, 0.28), (3, 0.18, 0.15)],
            "ta": [(1, 0.5, 0.05), (2, 0.4, 0.04), (3, 0.3, 0.03)],
            "ki": [(1, 0.35, 0.03), (2.6, 0.25, 0.02)],
        }[kind]
        s = sum(a * np.sin(r * ph + rng.uniform(0, 6.28)) * np.exp(-tt / d) for r, a, d in partials)
        s += filt(noise(len(tt)), 800, 6000) * np.exp(-tt / 0.006) * {"nam": 0.35, "dhin": 0.2, "ta": 0.6, "ki": 0.5}[kind]
        return s * np.minimum(1, tt / 0.0008)

    def left():
        return membrane(fl, 0.9, drop=0.35, drop_t=0.06, decay=0.35, slap=0.25, slap_lo=150, slap_hi=1500, modes=((1, 1), (1.5, 0.3), (2, 0.15)))

    phrases = [
        "tham - ki ta dhin - ta ki nam ki ta thom tham ki ta dhin tham",
        "tham ki ta ki nam - thom - dhin ki ta tham - ki ta nam tham",
    ]
    step = 0.12
    out = np.zeros((int(3 * SR), 2))
    for i, s in enumerate(phrases[rng.integers(len(phrases))].split()):
        at = i * step + abs(rng.normal(0, 0.003))
        g = {"tham": 1.0, "nam": 0.9, "dhin": 0.85, "thom": 0.9, "ta": 0.7, "ki": 0.55}.get(s, 0)
        if s in ("tham", "thom"):
            place(out, pan(left(), -0.15), at, g)
        if s in ("tham", "nam", "dhin", "ta", "ki"):
            place(out, pan(right("nam" if s == "tham" else s), 0.15), at, g * rng.uniform(0.85, 1.0))
    return hp(reverb(out, 0.9, 0.18))


def s_war_drums(L):
    """Big ensemble war drums (taiko / nagara): low booms and mid drums in a driving rhythm, unison final hit (length)."""
    L = L or 6
    out = np.zeros((int((L + 2) * SR), 2))
    step = rng.uniform(0.19, 0.22)
    low = "X..x..X.X.x.X..."
    mid = "..x.xx.x.x.x.xxx"
    roll = "xxxxxxxxxxxxXXXX"

    def hit(kind, at, vel):
        for _ in range(3 if kind == "low" else 4):  # several drummers per part
            if kind == "low":
                s = membrane(rng.uniform(46, 56), 1.6, drop=0.5, drop_t=0.05, decay=0.55, slap=0.5, slap_lo=150, slap_hi=1200)
            else:
                s = membrane(rng.uniform(105, 135), 0.8, drop=0.35, drop_t=0.03, decay=0.22, slap=0.9, slap_lo=300, slap_hi=4000) * 0.85
            place(out, pan(s * vel * rng.uniform(0.8, 1.0), rng.uniform(-0.6, 0.6)), at + abs(rng.normal(0, 0.006)))

    bar, at = 0, 0.02
    while at + 16 * step < L - 0.8:
        for i in range(16):
            if low[i] != ".":
                hit("low", at + i * step, 1.0 if low[i] == "X" else 0.65)
            m = roll[i] if bar % 4 == 3 else mid[i]
            if m != ".":
                hit("mid", at + i * step, (1.0 if m == "X" else 0.6) * (0.6 + 0.4 * i / 15 if bar % 4 == 3 else 1))
        at += 16 * step
        bar += 1
    hit("low", at, 1.2)
    hit("mid", at, 1.0)
    out = np.tanh(norm(out) * 1.8)
    return hp(reverb(out, 2.2, 0.28))


def s_thunder(L):
    """Thunder: a ripping crack overhead, then a long rolling rumble (length)."""
    L = L or 8
    tt = t(L)
    bank = filt(noise(SR), 600, 9000)
    crack = np.zeros(len(tt))
    for _ in range(260):  # the rip: a dense cluster of sharp bursts
        at = 0.04 + rng.exponential(0.09)
        n = int(rng.uniform(0.001, 0.006) * SR)
        i0 = rng.integers(0, SR - n)
        place(crack, bank[i0 : i0 + n] * np.exp(-np.arange(n) / (n / 3)) * rng.uniform(0.2, 1) * np.exp(-(at - 0.04) / 0.25), at)
    crack = norm(crack) + norm(filt(noise(len(tt)), 80, 5000)) * np.exp(-np.maximum(tt - 0.04, 0) / 0.07) * (tt > 0.04) * 0.6
    tb = np.maximum(tt - 0.06, 0)
    boom = np.sin(2 * np.pi * np.cumsum(35 + 40 * np.exp(-tb / 0.3)) / SR) * np.exp(-tb / 1.2) * (tt > 0.06) * np.minimum(1, tb / 0.02)
    out = np.zeros((len(tt), 2))
    for ch in range(2):
        rolls = np.zeros(len(tt))
        for k, at in enumerate(0.2 + np.cumsum(rng.uniform(0.4, 1.1, 10))):
            rolls += np.exp(-0.5 * ((tt - at) / (0.35 + 0.22 * k)) ** 2) * rng.uniform(0.5, 1) * np.exp(-at / (L * 0.4))
        texture = 0.6 + 0.4 * np.abs(drift(tt, 5))
        rumble = norm(filt(shaped_noise(L, 2.0), 25, 260)) * rolls * texture
        grumble = norm(filt(noise(len(tt)), 300, 1200)) * rolls**2 * 0.25
        out[:, ch] = rumble + grumble + 0.5 * boom + 0.75 * np.roll(crack, ch * int(0.0007 * SR))
    out *= np.minimum(1, (L - tt) / 2)[:, None]
    return hp(reverb(out, 3.0, 0.25))


def s_divine_hit(L):
    """Divine impact: a reversed shimmer swells in, a deep boom lands, a bright golden shimmer rings on (length of the tail)."""
    lead, tail = rng.uniform(1.1, 1.5), L or 5
    out = np.zeros((int((lead + tail) * SR), 2))
    tl = t(lead)
    chord = rng.uniform(430, 470) * np.array([1, 1.25, 1.5, 2, 2.5, 3])
    rise = np.exp((tl - lead) / 0.35)  # like a bell tail played backwards
    tones = sum(np.sin(2 * np.pi * f * tl + rng.uniform(0, 6.28)) for f in chord) / len(chord)
    air = norm(moving_band(shaped_noise(lead, 0.4), np.geomspace(1200, 8000, 32), 1.4)) * (tl / lead) ** 4
    place(out, pan((tones * rise * 0.6 + air * 0.7) * np.minimum(1, (lead - tl) / 0.004), np.sin(2 * np.pi * tl / lead * 1.5) * 0.5), 0)
    ti = t(tail)
    sub = np.sin(2 * np.pi * np.cumsum(36 + 70 * np.exp(-ti / 0.06)) / SR) * np.exp(-ti / 1.3)
    punch = norm(filt(noise(len(ti)), 40, 400)) * np.exp(-ti / 0.05) * 0.7
    snap = norm(filt(noise(len(ti)), 1500, 9000)) * np.exp(-ti / 0.012) * 0.45
    ring = sum(np.sin(2 * np.pi * f * 2 * ti + rng.uniform(0, 6.28)) * (1 + 0.3 * np.sin(2 * np.pi * rng.uniform(0.5, 2) * ti)) * np.exp(-ti / rng.uniform(1.5, 3)) for f in chord) * 0.07
    place(out, pan((sub + punch + snap) * np.minimum(1, ti / 0.002) + ring, 0), lead)
    place(out, norm(s_shimmer(tail * 0.7)) * 0.3, lead)
    return hp(reverb(out, 3.5, 0.3))


def s_aura_hum(L):
    """Deep mystical OM-like drone: a rich harmonic hum breathing between 'O' and 'M' colours, an overtone gliding above (length)."""
    L = L or 12
    tt = t(L)
    f = rng.uniform(63, 70)
    breathe = np.sin(2 * np.pi * tt / rng.uniform(7, 9))
    F1, F2 = 420 + 120 * breathe, 850 + 150 * breathe
    Fo = f * (8 + 3 * (0.5 + 0.5 * np.sin(2 * np.pi * tt / 11 + 1)))  # overtone gliding over harmonics 8-11
    out = np.zeros((len(tt), 2))
    for det, p in ((-0.18, -0.4), (0.0, 0.0), (0.21, 0.4)):
        ph = 2 * np.pi * (f + det) * tt
        s = np.zeros(len(tt))
        for h in range(1, 80):
            fh = h * (f + det)
            if fh > 5000:
                break
            g = 0.06 + 0.9 * np.exp(-fh / 180) + np.exp(-0.5 * ((fh - F1) / 140) ** 2) + 0.55 * np.exp(-0.5 * ((fh - F2) / 200) ** 2) + 0.45 * np.exp(-0.5 * ((fh - Fo) / 45) ** 2)
            s += g * np.sin(h * ph + rng.uniform(0, 6.28)) / h**0.4
        out += pan(s, p)
    out += pan(np.sin(np.pi * f * tt) * 0.35 * np.abs(out).max(), 0)  # sub octave
    out *= ((0.9 + 0.1 * drift(tt, 0.2)) * np.minimum(1, np.minimum(tt / 2.5, (L - tt) / 3)))[:, None]
    return hp(reverb(out, 4, 0.35))


def s_chakra(L):
    """Spinning discus (Sudarshan chakra) flying past: rotating whirr, serrated-edge buzz and a metallic ring, with doppler (length)."""
    L = L or 2.5
    tt = t(L)
    side = rng.choice([-1, 1])
    x = (tt / L * 2 - 1) * side
    r = np.sqrt(x**2 + 0.22**2)
    dop = 1 - 0.12 * x * side / r  # higher while coming in, lower going away
    spin = 2 * np.pi * np.cumsum(rng.uniform(16, 22) * dop) / SR
    whirr = norm(moving_band(shaped_noise(L, 0.8), 1000 * dop[:: SR // 100], 1.4)) * (0.35 + 0.65 * (0.5 + 0.5 * np.sin(spin)) ** 3)
    edge = norm(moving_band(shaped_noise(L, 0.3), 4500 * dop[:: SR // 100], 1.0)) * (0.5 + 0.5 * np.sin(4 * spin)) ** 2 * 0.5
    base = rng.uniform(1100, 1500)
    ring = sum(a * np.sin(2 * np.pi * np.cumsum(base * k * dop) / SR) for k, a in ((1, 1), (2.43, 0.5), (3.97, 0.3), (5.6, 0.15))) * (0.8 + 0.2 * np.sin(spin)) * 0.2
    s = (whirr + edge + ring) * (0.22 / r) ** 0.9 * np.minimum(1, np.minimum(tt / 0.05, (L - tt) / 0.15))
    return hp(reverb(pan(s, x * 0.85), 1.0, 0.2))


def s_arrow(L):
    """Arrow loosed: bowstring twang and snap, then a fast whistling whoosh flying away."""
    out = np.zeros((SR, 2))
    tt = t(0.6)
    ph = 2 * np.pi * np.cumsum(rng.uniform(95, 125) * (1 + 0.05 * np.exp(-tt / 0.015))) / SR
    twang = norm(sum(np.sin(h * ph) / h**0.9 * np.exp(-tt / (0.28 / h**0.35)) for h in range(1, 14))) * np.minimum(1, tt / 0.0005)
    twang += norm(filt(noise(len(tt)), 1500, 8000)) * np.exp(-tt / 0.002) * 0.8  # release snap
    twang += np.sin(2 * np.pi * 210 * tt) * np.exp(-tt / 0.04) * 0.4  # bow limb knock
    place(out, pan(twang * 0.6, 0), 0)
    fly = rng.uniform(0.38, 0.5)
    tw = t(fly)
    v = tw / fly
    air = norm(moving_band(shaped_noise(fly, 0.6), np.interp(np.linspace(0, 1, 32), [0, 0.2, 1], [900, 3800, 1600]), 1.0))
    air *= 0.7 + 0.3 * np.sin(2 * np.pi * rng.uniform(55, 75) * tw)  # fletching flutter
    whistle = np.sin(2 * np.pi * np.cumsum(np.interp(v, [0, 0.2, 1], [2600, 2900, 2100])) / SR) * 0.12
    env = np.minimum(1, v / 0.12) ** 2 * np.exp(-np.maximum(v - 0.12, 0) / 0.3)
    place(out, pan((air * 1.3 + whistle) * env, rng.choice([-1, 1]) * np.clip(v * 1.2, 0, 0.8)), 0.02)
    return hp(reverb(out, 0.8, 0.15))


def s_hiss(L):
    """Large snake hiss: a hard sibilant hiss with a throaty undertone, swelling and tapering (length)."""
    L = L or 2.5
    tt = t(L)
    amp = np.minimum(1, tt / 0.12) ** 1.5 * (1 + 0.12 * drift(tt, 2.5)) * np.minimum(1, (L - tt) / (0.35 * L)) ** 1.4
    common = shaped_noise(L, 0.2)
    out = np.zeros((len(tt), 2))
    for ch in range(2):
        src = common * 0.7 + shaped_noise(L, 0.2) * 0.5
        hi = norm(moving_band(src, 5200 * (1 + 0.12 * drift(np.linspace(0, L, 64), 0.8)), 1.3))
        mid = norm(moving_band(src, [2600], 1.0))
        throat = norm(moving_band(src, [900], 1.0))
        out[:, ch] = (hi + 0.35 * mid + 0.15 * throat) * amp
    return hp(reverb(out, 0.6, 0.12))


def s_sea_waves(L):
    """Ocean ambience: waves surging in, breaking and washing out in foam over a low swell (length)."""
    L = L or 20
    tt = t(L)
    out = np.zeros((len(tt) + 8 * SR, 2))
    for ch in range(2):
        out[: len(tt), ch] += norm(filt(shaped_noise(L, 1.6), 30, 500)) * 0.18
    at = -rng.uniform(1, 3)
    while at < L - 2:
        D = rng.uniform(5, 7.5)
        tw = t(D)
        v = tw / D
        crash = rng.uniform(0.38, 0.5)
        env = np.where(v < crash, (v / crash) ** 2.2, np.exp(-(v - crash) / 0.22))
        body = norm(moving_band(shaped_noise(D, 1.2), np.interp(np.linspace(0, 1, 64), [0, crash, crash + 0.05, 1], [250, 1300, 2600, 900]), 2.2))
        fizz = norm(filt(noise(len(tw)), 2500, 10000) * (0.3 + grains(len(tw), 3)))
        fizz *= np.clip((v - crash) / 0.05, 0, 1) * np.exp(-np.maximum(v - crash, 0) / 0.3) * 0.5
        place(out, pan((body * env + fizz) * rng.uniform(0.7, 1), rng.uniform(-0.45, 0.45)), at)
        at += rng.uniform(4.5, 7)
    out = out[: len(tt)] * np.minimum(1, np.minimum(tt / 2, (L - tt) / 2))[:, None]
    return hp(reverb(out, 1.2, 0.15))


def s_churn(L):
    """Giant churning ocean: deep water swirling round the stereo field, turbulence, big glugs and sloshes (length)."""
    L = L or 12
    tt = t(L)
    P = rng.uniform(3.2, 4.2)
    out = np.zeros((len(tt), 2))
    sub = norm(filt(shaped_noise(L, 2.0), 25, 70)) * 0.4
    for ch in range(2):
        sw = 0.5 + 0.5 * np.sin(2 * np.pi * tt / P + ch * 1.2)
        deep = norm(moving_band(shaped_noise(L, 1.8), 110 + 220 * (0.5 + 0.5 * np.sin(2 * np.pi * np.linspace(0, L, 256) / P + ch * 1.2)), 1.6))
        turb = norm(filt(shaped_noise(L, 1.0), 500, 2200)) * (0.3 + 0.7 * np.abs(drift(tt, 1.8))) * sw**2
        glugs = fit(scatter(L, 9, lambda: drop_chirp(rng.uniform(70, 130), rng.uniform(180, 320), rng.uniform(0.12, 0.28))), len(tt))
        out[:, ch] = deep * (0.55 + 0.45 * sw) + 0.35 * turb + 0.5 * glugs + sub
    for k in np.arange(P / 4, L, P):  # a slosh at each swirl peak
        d = rng.uniform(1.0, 1.6)
        ts = t(d)
        slosh = norm(filt(noise(len(ts)), 400, 4000)) * np.minimum(1, ts / 0.3) ** 2 * np.exp(-np.maximum(ts - 0.3, 0) / 0.35) * 0.4
        place(out, pan(slosh, rng.uniform(-0.6, 0.6)), k - 0.3)
    out *= np.minimum(1, np.minimum(tt / 1.5, (L - tt) / 2))[:, None]
    return hp(reverb(out, 2.0, 0.25))


def s_stone_grind(L):
    """Huge stone grinding and turning: low rumble, gritty scraping, stick-slip groans and settling thumps (length)."""
    L = L or 6
    tt = t(L)
    P = rng.uniform(2.0, 2.8)
    press = 0.55 + 0.45 * np.sin(2 * np.pi * tt / P) ** 2
    rumble = norm(filt(shaped_noise(L, 2.0), 25, 160))
    f0 = rng.uniform(42, 55) * (1 + 0.08 * drift(tt, 0.6)) * (1 + 0.15 * press)
    groan = np.tanh(norm(voice(tt, f0, [np.full(len(tt), 280.0), np.full(len(tt), 650.0)], bw=(120, 200), noise_amt=0.05, harm=40, rough=1.6)) * 2)
    slip = (0.5 + 0.5 * np.sin(2 * np.pi * np.cumsum(22 * (1 + 0.3 * drift(tt, 0.7))) / SR)) ** 4  # stick-slip judder
    groan *= (0.3 + 0.7 * slip) * np.clip(drift(tt, 0.35) + 0.4, 0, 1)
    out = np.zeros((len(tt), 2))
    for ch in range(2):
        grit = norm(filt(noise(len(tt)), 180, 2800) * grains(len(tt), 6))
        out[:, ch] = (0.6 * rumble + 0.8 * grit) * press + 0.7 * groan
    for _ in range(3):
        place(out, pan(membrane(rng.uniform(38, 48), 1.2, drop=0.3, decay=0.4, slap=0.4, slap_lo=100, slap_hi=900) * 0.4, rng.uniform(-0.3, 0.3)), rng.uniform(0.5, L - 1.2))
    out *= np.minimum(1, np.minimum(tt / 0.6, (L - tt) / 1.0))[:, None]
    return hp(reverb(out, 1.6, 0.25))


def s_boil(L):
    """Thick toxic boiling: heavy blorping bubbles, small bubbles, surface pops and a crackling sizzle (length)."""
    L = L or 4
    tt = t(L)
    bank = filt(noise(SR), 800, 5000)

    def popper():
        n = int(rng.uniform(0.001, 0.003) * SR)
        i0 = rng.integers(0, SR - n)
        return bank[i0 : i0 + n] * np.exp(-np.arange(n) / (n / 3))

    out = np.zeros((len(tt), 2))
    for ch in range(2):
        blorps = fit(scatter(L, 16, lambda: drop_chirp(rng.uniform(110, 220), rng.uniform(260, 520), rng.uniform(0.08, 0.18))), len(tt))
        bubbles = fit(scatter(L, 55, lambda: drop_chirp(rng.uniform(300, 700), rng.uniform(800, 1800), rng.uniform(0.02, 0.05))), len(tt))
        pops = norm(fit(scatter(L, 25, popper), len(tt)))
        sizzle = norm(filt(noise(len(tt)), 3500, 12000) * (0.12 + grains(len(tt), 4)))
        bed = norm(filt(shaped_noise(L, 1.2), 150, 700))
        out[:, ch] = 0.9 * blorps + 0.5 * bubbles + 0.3 * pops + 0.6 * sizzle + 0.25 * bed
    out *= np.minimum(1, np.minimum(tt / 0.3, (L - tt) / 0.5))[:, None]
    return hp(reverb(out, 0.5, 0.12))


def s_gong(L):
    """Large temple gong: soft mallet thump, deep inharmonic tone, high partials blooming into a long shimmering decay."""
    L = L or 10
    tt = t(L)
    f0 = rng.uniform(68, 82)
    low = [(1, 1.0), (1.52, 0.7), (2.0, 0.55), (2.31, 0.5), (2.79, 0.45), (3.4, 0.4), (4.1, 0.35)]
    high = [(r, 0.3 * r**-0.25) for r in np.sort(np.exp(rng.uniform(np.log(4.5), np.log(80), 46)))]
    glide = 1 + 0.006 * np.exp(-tt / 0.5)  # the tone settles slightly after the strike
    out = np.zeros((len(tt), 2))
    for r, a in low + high:
        if f0 * r > 15000:
            continue
        rise = 0.003 if r < 4.5 else rng.uniform(0.15, 0.9) * min(1, r / 20)  # high partials bloom after the hit
        e = (1 - np.exp(-tt / rise)) * np.exp(-tt / (L * 0.5 / (1 + 0.03 * r)))
        ph = 2 * np.pi * np.cumsum(f0 * r * glide) / SR
        s = np.sin(ph + rng.uniform(0, 6.28)) + 0.6 * np.sin(ph + 2 * np.pi * rng.uniform(0.2, 1.4) * tt + rng.uniform(0, 6.28))
        out += pan(a * e * s, rng.uniform(-0.4, 0.4))
    thump = norm(filt(noise(len(tt)), 30, 600)) * np.exp(-tt / 0.03) * 0.8 + np.sin(2 * np.pi * 55 * tt) * np.exp(-tt / 0.15) * 0.5
    out = norm(out) + pan(thump * np.minimum(1, tt / 0.002), 0) * 0.6
    return hp(reverb(out, 4.5, 0.3))


def s_ghungroo(L):
    """Ankle bells (ghungroo): bright tiny-bell jingles in clusters on each step of a dance, light jingle between (length)."""
    L = L or 2.5
    n = int(L * SR)
    out = np.zeros((n + SR, 2))
    bells = []
    for _ in range(24):
        tb = t(0.25)
        f = rng.uniform(3200, 5800)
        d = rng.uniform(0.06, 0.16)
        b = sum(a * np.sin(2 * np.pi * f * r * tb + rng.uniform(0, 6.28)) * np.exp(-tb / (d / r**0.5)) for r, a in ((1, 1), (1.47, 0.5), (2.09, 0.3), (2.76, 0.15)) if f * r < 16000)
        b += norm(filt(noise(len(tb)), 5000, 12000)) * np.exp(-tb / 0.003) * 0.6  # the pellet inside
        bells.append(b * np.minimum(1, tb / 0.0004))

    def jingle(at, g):
        place(out, pan(bells[rng.integers(len(bells))] * g * rng.uniform(0.4, 1), rng.uniform(-0.5, 0.5)), at)

    beat, at = rng.uniform(0.22, 0.28), 0.02
    while at < L - 0.3:
        for _ in range(rng.integers(18, 32)):  # one step: a burst of bells
            jingle(at + rng.exponential(0.012), 1.0)
        at += beat * rng.choice([1, 1, 0.5, 1.5])
    for _ in range(int(L * 50)):
        jingle(rng.uniform(0, L - 0.1), rng.uniform(0.15, 0.3))
    out = out[:n] * np.minimum(1, (L - t(L)) / 0.2)[:, None]
    return hp(reverb(out, 0.8, 0.18))


def s_crowd_war(L):
    """Distant army in battle: a wash of many roaring voices (no words), surging, with faint clashes of metal (length)."""
    L = L or 10
    tt = t(L)
    out = np.zeros((len(tt), 2))
    for _ in range(32):
        env = np.zeros(len(tt))
        at = rng.uniform(-1, 1.5)
        while at < L:
            d = rng.uniform(0.9, 2.4)
            env += np.exp(-0.5 * ((tt - at - d / 2) / (d / 3.2)) ** 2)  # one shout
            at += d + rng.uniform(0.1, 1.2)
        env = np.minimum(env, 1)
        f0 = rng.uniform(95, 200) * (1 + 0.18 * env) * (1 + 0.02 * drift(tt, 5))
        F1, F2 = np.array([(750, 1200), (550, 900), (650, 1700)][rng.integers(3)]) * rng.uniform(0.9, 1.1)
        s = voice(tt, f0, [np.full(len(tt), F1), np.full(len(tt), F2), np.full(len(tt), 2600.0)], bw=(200, 260, 400), noise_amt=0.2, harm=18, rough=0.6)
        out += pan(norm(s) * env, rng.uniform(-0.8, 0.8))
    out = norm(filt(out, 60, 1600))  # distance
    surge = 0.65 + 0.35 * np.clip(drift(tt, 0.12), -1, 1)
    for ch in range(2):
        out[:, ch] = out[:, ch] * surge + norm(filt(shaped_noise(L, 1.0), 150, 1500)) * 0.35 * surge
    for _ in range(int(L * 0.7)):
        place(out, pan(norm(filt(s_clank(0.6).mean(1), 200, 3000)) * rng.uniform(0.08, 0.18), rng.uniform(-0.7, 0.7)), rng.uniform(0.5, L - 1))
    out *= np.minimum(1, np.minimum(tt / 1.5, (L - tt) / 2))[:, None]
    return hp(reverb(out, 3.0, 0.45))


def s_chains(L):
    """Heavy iron chains: shaken in rattling bursts of clinking links, then dropped with a clunk."""
    L = L or 2.4
    out = np.zeros((int((L + 1) * SR), 2))
    grit = filt(noise(SR), 2500, 9000)

    def link(heavy):
        d = rng.uniform(0.05, 0.12) if heavy else rng.uniform(0.02, 0.07)
        tl = t(d * 4)
        f = rng.uniform(450, 900) if heavy else rng.uniform(1700, 4200)
        s = sum(a * np.sin(2 * np.pi * f * r * tl + rng.uniform(0, 6.28)) * np.exp(-tl / (d / r**0.6)) for r, a in ((1, 1), (2.21, 0.6), (3.73, 0.4), (5.9, 0.2)) if f * r < 16000)
        i0 = rng.integers(0, SR - len(tl))
        s += norm(grit[i0 : i0 + len(tl)]) * np.exp(-tl / 0.002) * 1.2  # contact click
        if heavy:
            s += np.sin(2 * np.pi * rng.uniform(140, 200) * tl) * np.exp(-tl / 0.03) * 0.8
        return s * np.minimum(1, tl / 0.0003)

    drop = L - 0.7
    for at0 in np.linspace(0.02, drop - 0.55, 3) + rng.uniform(0, 0.08, 3):
        dur = rng.uniform(0.3, 0.5)
        for _ in range(int(dur * 160)):  # most links clatter early in each shake
            place(out, pan(link(rng.random() < 0.25) * rng.uniform(0.3, 1), rng.uniform(-0.4, 0.4)), at0 + rng.beta(1.5, 3) * dur)
    for _ in range(14):
        place(out, pan(link(True) * rng.uniform(0.5, 1), rng.uniform(-0.3, 0.3)), drop + rng.exponential(0.05))
    place(out, pan(membrane(rng.uniform(80, 100), 0.5, drop=0.2, decay=0.12, slap=0.5, slap_lo=200, slap_hi=2000), 0), drop)
    return hp(reverb(out, 0.7, 0.18))


def s_poison_smoke(L):
    """Poison smoke: a dark ominous whoosh over a dissonant low drone, then a gassy hiss spreading wide (length)."""
    L = L or 4
    tt = t(L)
    u = tt / L
    whoosh = norm(moving_band(shaped_noise(L, 1.5), np.interp(np.linspace(0, 1, 64), [0, 0.18, 1], [120, 520, 200]), 1.6))
    whoosh *= np.minimum(1, u / 0.18) ** 2 * np.exp(-np.maximum(u - 0.18, 0) / 0.45)
    dark = sum(np.sin(h * 2 * np.pi * f * tt) / h for f in (55, 58.3, 77.8) for h in range(1, 9))
    dark = norm(filt(dark, 30, 400)) * np.minimum(1, u / 0.25) * np.minimum(1, (1 - u) / 0.4) * 0.35
    spread = np.clip((u - 0.1) / 0.5, 0, 1)
    env = np.clip((u - 0.08) / 0.35, 0, 1) ** 1.5 * np.minimum(1, (1 - u) / 0.45) * (0.75 + 0.25 * np.abs(drift(tt, 9)))
    mid = norm(filt(noise(len(tt)), 2500, 9000))
    out = pan(whoosh + dark, 0)
    for ch in range(2):  # the hiss starts in the centre and spreads to both sides
        out[:, ch] += (mid * (1 - 0.6 * spread) + norm(filt(noise(len(tt)), 2500, 9000)) * spread) * env * 0.45
    return hp(reverb(out, 2.5, 0.3))


def s_owl(L):
    """A friendly owl far away: "hoo… hoo-hoo", soft breathy low tones with a gentle downward glide."""
    f0 = rng.uniform(360, 410)
    notes = [(0.0, 0.42), (0.62, 0.22), (0.9, 0.55)]  # (start, length) of each hoot
    out = np.zeros(int(2.2 * SR))
    for st, ln in notes:
        tt = t(ln)
        glide = f0 * (1.04 - 0.08 * tt / ln)
        ph = 2 * np.pi * np.cumsum(glide) / SR
        tone = np.sin(ph) + 0.18 * np.sin(2 * ph) + 0.06 * np.sin(3 * ph)
        env = np.minimum(1, tt / 0.06) * np.minimum(1, (ln - tt) / 0.12) ** 1.3
        breath = shaped_noise(ln, 1.2) * 0.12
        i = int(st * SR)
        out[i : i + len(tt)] += (tone + breath) * env
    return reverb(pan(out, -0.2), 1.8, 0.35)


def s_crunch(L):
    """One crunchy footstep in dry autumn leaves: a cluster of tiny crackles over ~0.25 s."""
    ln = 0.32
    out = np.zeros(int(ln * SR))
    for _ in range(int(rng.uniform(28, 40))):
        st = int(rng.uniform(0, 0.22) * SR)
        n = int(rng.uniform(0.003, 0.012) * SR)
        burst = noise(n) * env_ad(n, 0.0005, rng.uniform(0.002, 0.006)) * rng.uniform(0.3, 1.0)
        out[st : st + n] += burst
    out = out * np.minimum(1, (ln - t(ln)) / 0.08)
    return reverb(pan(out, rng.uniform(-0.3, 0.3)), 0.6, 0.12)


# name: (function, category folder in BazingaReality, library peak dBFS, description)
def s_boing(L):
    """cartoon spring: a wobbling pitch glide; each seed its own pitch, wobble speed and length"""
    d = L or rng.uniform(0.45, 0.7)
    tt = t(d)
    f0 = rng.uniform(160, 260)
    wob = rng.uniform(16, 26)
    f = f0 * (1 + 0.9 * tt / d) * (1 + 0.22 * np.sin(2 * np.pi * wob * tt) * np.exp(-tt / (d * 0.6)))
    ph = 2 * np.pi * np.cumsum(f) / SR
    s = (np.sin(ph) + 0.25 * np.sin(2 * ph)) * env_ad(len(tt), 0.004, d * 0.45)
    return reverb(pan(s, 0), 0.4, 0.12)


def s_fiddle(L):
    """a short bouncy fiddle phrase (bowed saw tone with vibrato); each seed its own little tune"""
    scale = [392.0, 440.0, 493.9, 523.3, 587.3, 659.3, 784.0]
    n = int(rng.integers(4, 7))
    notes = [scale[int(i)] for i in rng.integers(0, len(scale), n)]
    out = []
    for i, f in enumerate(notes):
        d = 0.16 if i < n - 1 else 0.34
        tt = t(d)
        vib = 1 + 0.008 * np.sin(2 * np.pi * 6 * tt)
        ph = 2 * np.pi * np.cumsum(f * vib) / SR
        saw = sum(np.sin(k * ph) / k for k in range(1, 9))
        env = np.minimum(1, tt / 0.025) * np.minimum(1, (d - tt) / 0.04 + 0.001)
        out.append(saw * env * 0.5)
    s = np.concatenate(out)
    s = np.convolve(s, np.ones(6) / 6, mode="same")
    return reverb(pan(s, 0), 0.8, 0.2)



def s_gallop(L):
    """Horse galloping on steppe dirt: three-beat hoof pattern (ba-da-dum ... ba-da-dum), length = how long."""
    L = L or 4.0
    out = np.zeros((int(L * SR) + SR, 2))
    stride = rng.uniform(0.36, 0.42)
    k = 0.0
    while k < L:
        for off, amp in ((0.0, 0.8), (0.075, 0.65), (0.15, 1.0)):
            tt = t(0.16)
            thump = np.sin(2 * np.pi * np.cumsum(70 + 90 * np.exp(-tt / 0.012)) / SR) * np.exp(-tt / 0.045)
            dirt = norm(filt(noise(len(tt)), 300, 2600)) * np.exp(-tt / 0.018) * 0.55
            hit = (thump + dirt) * amp * rng.uniform(0.8, 1.05)
            place(out, pan(hit, rng.uniform(-0.15, 0.15)), int((k + off + rng.uniform(-0.006, 0.006)) * SR))
        k += stride
    n = int(L * SR)
    out = out[:n]
    fade = np.minimum(1, np.minimum(np.arange(n), n - np.arange(n)) / (0.25 * SR))[:, None]
    return reverb(out * fade, 0.6, 0.12)


def s_sword_swish(L):
    """Sword drawn and swung: a fast high whoosh with a thin metallic ring."""
    L = L or 0.7
    x = norm(moving_band(shaped_noise(L, 0.4), np.interp(np.linspace(0, 1, 48), [0, 0.35, 0.6, 1], [1200, 5200, 3000, 1500]), 0.8))
    tt = np.linspace(0, 1, len(x))
    e = np.exp(-((tt - 0.4) / 0.14) ** 2)
    ta = t(L)
    ring = sum(np.sin(2 * np.pi * f * ta) * np.exp(-ta / 0.25) for f in (2950, 4420, 6110)) * 0.05 * np.minimum(1, ta / 0.002)
    return reverb(pan(x * e + ring, rng.choice([-0.4, 0.4])), 0.7, 0.16)

SOUNDS = {
    "pop": (lambda L: s_pop(L), "01-ui-motion", -30.5, "bubbly pop for pop-ins"),
    "pop-small": (lambda L: s_pop(L, small=True), "01-ui-motion", -30.0, "small, higher pop"),
    "click": (s_click, "01-ui-motion", -35.0, "short UI click"),
    "clap": (s_clap, "06-everyday-objects", -26.0, "hand clap (length > 0.5 s: a little round of 2-4 claps)"),
    "marker": (s_marker, "01-ui-motion", -28.0, "felt-tip marker strokes (ring / underline)"),
    "zap": (s_zap, "03-impacts-tension", -24.0, "electric zap / spark, crackling buzz"),
    "steps": (s_steps, "06-everyday-objects", -28.0, "soft footsteps on a hard floor (length)"),
    "shutter": (s_shutter, "06-everyday-objects", -24.0, "mechanical camera shutter (each variant its own gap/tone, some with film advance)"),
    "whoosh": (lambda L: s_whoosh(L), "01-ui-motion", -23.5, "camera move / fast slide (length)"),
    "whoosh-soft": (lambda L: s_whoosh(L, soft=True), "01-ui-motion", -30.0, "gentle long whoosh (length)"),
    "swipe": (s_swipe, "01-ui-motion", -24.5, "very short swipe for slides"),
    "ding": (s_ding, "01-ui-motion", -36.0, "bright reveal ding"),
    "sparkle": (s_sparkle, "09-spiritual", -36.0, "twinkling pings (length)"),
    "shimmer": (s_shimmer, "09-spiritual", -38.0, "heavenly shimmer swell (length)"),
    "bell": (s_bell, "09-spiritual", -32.0, "temple bell with long tail"),
    "dingdong": (s_dingdong, "06-everyday-objects", -12.0, "bright village bell, two strikes: ding-dong"),
    "bowl": (s_bowl, "09-spiritual", -34.0, "singing bowl (length)"),
    "drone": (s_drone, "09-spiritual", -30.0, "tanpura Sa-Pa drone bed (length)"),
    "riser": (s_riser, "03-impacts-tension", -29.5, "tension riser ending on the cut (length)"),
    "boom": (s_boom, "03-impacts-tension", -20.5, "cinematic low hit (length)"),
    "slam": (s_slam, "03-impacts-tension", -30.0, "stamp / impact"),
    "thud": (s_thud, "03-impacts-tension", -28.0, "soft body thud"),
    "bonk": (s_bonk, "02-reactions-comedy", -16.0, "wooden bonk"),
    "boing": (s_boing, "02-reactions-comedy", -24.0, "cartoon spring boing, each variant its own pitch/wobble"),
    "fiddle": (s_fiddle, "04-music", -26.0, "short bouncy fiddle phrase, each variant its own tune"),
    "heartbeat": (s_heartbeat, "03-impacts-tension", -30.5, "lub-dub heartbeat (length)"),
    "tick": (s_tick, "06-everyday-objects", -42.0, "clock tick-tock (length)"),
    "beep": (s_beep, "07-science-tech", -28.0, "monitor beep every second (length)"),
    "powerdown": (s_powerdown, "07-science-tech", -28.0, "machine switching off: falling tone + hum, clean end (length)"),
    "wind": (s_wind, "08-nature-animals", -32.0, "gusting wind ambience (length)"),
    "buzz": (s_buzz, "07-science-tech", -30.0, "phone vibrating on a desk (length)"),
    "notify": (s_notify, "07-science-tech", -34.0, "two-note phone notification"),
    "fire": (s_fire, "03-impacts-tension", -30.0, "fire catching: whoomph + crackle (length)"),
    "snore": (s_snore, "02-reactions-comedy", -32.0, "cartoon snore, repeats (length)"),
    "sneeze": (s_sneeze, "02-reactions-comedy", -24.0, "cartoon sneeze: ah... ah... choo!"),
    "giggle": (s_giggle, "02-reactions-comedy", -24.0, "tiny cartoon giggle hee-hee-hee (bug/fly/mouse) (length)"),
    "roar": (s_roar, "08-nature-animals", -26.0, "big cartoon roar (length)"),
    "siren": (s_siren, "03-impacts-tension", -32.0, "alarm siren wail (length)"),
    "flies": (s_flies, "08-nature-animals", -36.0, "buzzing flies circling (length)"),
    "rumble": (s_rumble, "03-impacts-tension", -30.0, "low earth rumble (length)"),
    "crunch": (s_crunch, "06-everyday-objects", -22.0, "crunchy step in dry autumn leaves"),
    "owl": (s_owl, "08-nature-animals", -24.0, "a friendly owl far away: hoo... hoo-hoo"),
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
    "trumpet": (s_trumpet, "08-nature-animals", -28.0, "elephant trumpet, bright and brassy"),
    "trumpet-low": (lambda L: s_trumpet(L, low=True), "08-nature-animals", -30.0, "soft low elephant hoot (a mum's call)"),
    "quack": (s_quack, "08-nature-animals", -30.0, "duck: quack, quack"),
    "peep": (s_peep, "08-nature-animals", -34.0, "ducklings peeping"),
    "croak": (s_croak, "08-nature-animals", -30.0, "frog: rib-bit (each variant its own pitch)"),
    "croak-small": (lambda L: s_croak(L, small=True), "08-nature-animals", -32.0, "little froglet: high chirpy rib-bit"),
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
    # mythology / katha (Dev Katha HQ)
    "shankh": (s_shankh, "09-spiritual", -28.0, "conch blow: breath, scoop up, wavering brassy swell (length)"),
    "damru": (s_damru, "09-spiritual", -30.0, "Shiva's damru rattle, accelerating then steady (length)"),
    "mridang": (s_mridang, "09-spiritual", -30.0, "mridangam phrase, ~2 s (each variant a different phrase)"),
    "war-drums": (s_war_drums, "03-impacts-tension", -24.0, "ensemble war drums, booming rhythm (length)"),
    "thunder": (s_thunder, "08-nature-animals", -22.0, "thunder crack + long rolling rumble (length)"),
    "divine-hit": (s_divine_hit, "03-impacts-tension", -21.0, "reverse swell -> divine boom + shimmer tail (length)"),
    "aura-hum": (s_aura_hum, "09-spiritual", -32.0, "deep OM-like harmonic drone (length)"),
    "chakra": (s_chakra, "03-impacts-tension", -28.0, "spinning discus whirr + metal ring flying past (length)"),
    "arrow": (s_arrow, "03-impacts-tension", -28.0, "bowstring twang + arrow whoosh"),
    "hiss": (s_hiss, "08-nature-animals", -32.0, "large snake hiss (length)"),
    "sea-waves": (s_sea_waves, "08-nature-animals", -34.0, "ocean waves surge and wash (length)"),
    "churn": (s_churn, "08-nature-animals", -30.0, "giant churning ocean, swirling water (length)"),
    "stone-grind": (s_stone_grind, "03-impacts-tension", -30.0, "huge stone grinding / turning rumble (length)"),
    "boil": (s_boil, "08-nature-animals", -33.0, "thick toxic boiling + sizzle (length)"),
    "gong": (s_gong, "09-spiritual", -26.0, "large temple gong, long shimmering decay (length)"),
    "ghungroo": (s_ghungroo, "09-spiritual", -32.0, "ankle bells jingling on dance steps (length)"),
    "gallop": (s_gallop, "08-nature-animals", -24.0, "horse galloping on dirt, three-beat hooves (length)"),
    "sword-swish": (s_sword_swish, "03-impacts-tension", -22.0, "sword swung: fast high whoosh + thin metal ring"),
    "crowd-war": (s_crowd_war, "03-impacts-tension", -32.0, "distant army battle roar, no words (length)"),
    "chains": (s_chains, "06-everyday-objects", -30.0, "heavy chains rattled, then dropped"),
    "poison-smoke": (s_poison_smoke, "03-impacts-tension", -30.0, "dark whoosh + spreading gassy hiss (length)"),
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
    ap.add_argument("--to", default="BazingaReality")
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

    project = a.to if a.to in ("BazingaReality", "CucuAdventures", "DevKathaHQ", "QuillAndKingdom", "sfx") else None
    out_dir = os.path.join(REPO, "sfx") if project else os.path.abspath(a.to)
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
        if project:
            cdir = os.path.join(out_dir, "category", cat)
            os.makedirs(cdir, exist_ok=True)
            shutil.copy(path, cdir)
        print(f"{os.path.relpath(path, REPO)}  {dur:.2f}s  peak {peak:.1f} dB")


if __name__ == "__main__":
    main()
