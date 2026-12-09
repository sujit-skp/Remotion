"""Story 17: the master accident's sounds, synthesised (user, 2026-12-09: "sfx of car crash is not good … make sure the
car crash sfx is good like real not like ping pong" + "when you are muting voice over make sure running car sfx or bgm is
there"). Writes into the SHARED library BazingaReality/public/sfx/ (and category/06-everyday-objects/):
  car-bump.mp3      the van nudging the parked car: low body thump + plastic/metal crunch + a short creak, no ringing tone
  hubcap-slap.mp3   the loose hubcap falling flat: a flat metallic slap + a short wobbling rattle as it settles
  tray-clatter.mp3  a metal baking tray hitting a tiled floor indoors: heavy clang + bounces + rolls thudding, room echo
  van-rolling.mp3   11.0 s bed in sync with the master (MASTER times in src/Witness/lib/street.tsx M): the van's engine
                    rolling at walking pace, brakes from 4.3 s, nudge at 6.2 s, idles after; tyre noise; the cyclist's
                    freewheel ticking past (1–6 s); distant traffic and a few birds the whole time.
    python -X utf8 scripts/accident-sfx.py            (needs numpy; ffmpeg on PATH)
"""
import subprocess, wave
from pathlib import Path
import numpy as np

SR = 48000
STORY = Path(__file__).resolve().parents[1]
SFX = STORY.parents[1] / "public" / "sfx"
rng = np.random.default_rng(17)


def t_(d):
    return np.arange(int(d * SR)) / SR


def noise(d, color="white"):
    n = rng.standard_normal(int(d * SR))
    if color == "brown":
        n = np.cumsum(n); n -= np.convolve(n, np.ones(4801) / 4801, "same"); n /= np.abs(n).max() + 1e-9
    elif color == "pink":
        f = np.fft.rfft(n); k = np.arange(len(f)); k[0] = 1; n = np.fft.irfft(f / np.sqrt(k), len(n)); n /= np.abs(n).max()
    return n


def band(x, lo, hi):
    f = np.fft.rfft(x); fr = np.fft.rfftfreq(len(x), 1 / SR)
    f[(fr < lo) | (fr > hi)] = 0
    return np.fft.irfft(f, len(x))


def lowpass(x, hz):
    return band(x, 0, hz)


def env(d, attack, decay):
    t = t_(d)
    return np.minimum(1, t / max(attack, 1e-4)) * np.exp(-t / decay)


def modes(d, freqs, decays, amps):
    t = t_(d); out = np.zeros_like(t)
    for f, dc, a in zip(freqs, decays, amps):
        out += a * np.sin(2 * np.pi * f * t + rng.uniform(0, 6.28)) * np.exp(-t / dc)
    return out


def place(buf, x, at):
    i = int(at * SR); j = min(len(buf), i + len(x)); buf[i:j] += x[: j - i]


def room(x, length=0.35, decay=0.08, mix=0.25):
    ir = rng.standard_normal(int(length * SR)) * np.exp(-t_(length) / decay)
    ir[0] = 1 / mix
    y = np.convolve(x, ir)[: len(x)]
    return y / np.abs(ir).sum() * 4


def write(name, x, peak_db):
    x = x / (np.abs(x).max() + 1e-9) * 10 ** (peak_db / 20)
    fade = int(0.02 * SR); x[-fade:] *= np.linspace(1, 0, fade)
    wav = STORY / "renders" / f"_{name}.wav"
    with wave.open(str(wav), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype(np.int16).tobytes())
    for out in (SFX / f"{name}.mp3", SFX / "category" / "06-everyday-objects" / f"{name}.mp3"):
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(wav), "-ac", "1", "-ar", "48000", "-b:a", "192k", str(out)], check=True)
    wav.unlink()
    print(f"{name}.mp3  {len(x) / SR:.2f} s  peak {peak_db} dBFS")


# ---------------------------------------------------------------- car-bump: low-speed nudge, no tonal ring
def car_bump():
    d = 0.9; x = np.zeros(int(d * SR)); t = t_(0.35)
    f = 90 * np.exp(-t / 0.06) + 42  # body thump: pitch falls fast
    thump = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.09)
    place(x, thump * 1.0, 0.0)
    crunch = band(noise(0.32), 250, 3500) * env(0.32, 0.002, 0.07)  # plastic bumper + panel crunch
    crackle = np.zeros(int(0.32 * SR))
    for k in rng.uniform(0, 0.22, 26):
        place(crackle, band(noise(0.012), 800, 6000) * env(0.012, 0.0005, 0.003) * rng.uniform(0.2, 0.7), k)
    place(x, crunch * 0.55 + crackle * 0.5, 0.004)
    panel = modes(0.25, [180, 263, 411], [0.04, 0.03, 0.025], [0.25, 0.15, 0.08])  # dull panel flex, heavily damped
    place(x, panel, 0.01)
    creak = band(noise(0.18), 400, 1400) * env(0.18, 0.03, 0.06) * 0.18  # bumper creaks as it settles
    place(x, creak, 0.28)
    write("car-bump", room(x, 0.2, 0.04, 0.2), -20)


# ---------------------------------------------------------------- hubcap-slap: a flat metallic slap + short wobble
def hubcap():
    d = 1.1; x = np.zeros(int(d * SR))
    slap = band(noise(0.06), 300, 9000) * env(0.06, 0.0005, 0.012)
    place(x, slap * 1.0, 0.0)
    place(x, modes(0.25, [1150, 1730, 2610, 3480], [0.03, 0.025, 0.02, 0.015], [0.3, 0.22, 0.15, 0.1]), 0.0)
    # wobble: hits closer and closer, quieter (a disc settling on tarmac)
    at, gap, a = 0.12, 0.11, 0.45
    while gap > 0.012 and at < d - 0.05:
        place(x, band(noise(0.02), 600, 7000) * env(0.02, 0.0005, 0.004) * a, at)
        place(x, modes(0.05, [1150, 1730], [0.01, 0.008], [0.12 * a, 0.08 * a]), at)
        at += gap; gap *= 0.8; a *= 0.86
    write("hubcap-slap", room(x, 0.2, 0.03, 0.2), -24)


# ---------------------------------------------------------------- tray-clatter: metal tray on a tiled floor, indoors
def tray():
    d = 2.2; x = np.zeros(int(d * SR))
    fr = [212, 347, 498, 731, 989, 1310, 1720, 2240]
    place(x, modes(0.9, fr, [0.35, 0.3, 0.25, 0.2, 0.16, 0.12, 0.09, 0.07], [0.5, 0.45, 0.4, 0.35, 0.28, 0.22, 0.16, 0.12]), 0.0)
    place(x, band(noise(0.05), 200, 10000) * env(0.05, 0.0005, 0.01), 0.0)
    for at, a in [(0.21, 0.6), (0.36, 0.42), (0.47, 0.3), (0.55, 0.22), (0.61, 0.16), (0.66, 0.12), (0.7, 0.09)]:
        place(x, band(noise(0.04), 300, 9000) * env(0.04, 0.0005, 0.008) * a, at)
        place(x, modes(0.35, [f * rng.uniform(0.98, 1.02) for f in fr[2:]], [0.12] * 6, [0.3, 0.26, 0.2, 0.16, 0.12, 0.08]) * a, at)
    for at in (0.3, 0.52, 0.83):  # bread rolls thudding on the floor
        place(x, lowpass(noise(0.08), 500) * env(0.08, 0.002, 0.02) * 0.5, at)
    write("tray-clatter", room(x, 0.5, 0.12, 0.3), -14)


# ---------------------------------------------------------------- van-rolling: the master's sound bed (11 s)
def van_bed():
    d = 11.0; t = t_(d); n = len(t)
    BRAKE, IMPACT = 4.3, 6.2
    speed = np.where(t < BRAKE, 1.0, np.where(t < IMPACT, 1 - (t - BRAKE) / (IMPACT - BRAKE) * 0.95, 0.0))
    f0 = 30 + 9 * speed + 0.6 * np.sin(2 * np.pi * 0.7 * t)  # engine firing frequency (rolling → idle)
    ph = 2 * np.pi * np.cumsum(f0) / SR
    eng = sum(np.sin(k * ph + rng.uniform(0, 6.28)) / k ** 1.1 for k in range(1, 14))
    eng = lowpass(eng * (1 + 0.15 * band(noise(d), 2, 12)), 420)
    eng *= 0.55 + 0.45 * speed  # quieter at idle
    tyre = lowpass(noise(d, "pink"), 900) * (0.05 + 0.6 * speed)  # tyres on tarmac
    brake = band(noise(d), 1800, 3200) * np.clip((t - BRAKE) / 0.4, 0, 1) * np.clip((IMPACT - t) / 0.3, 0, 1) * 0.05
    traffic = lowpass(noise(d, "brown"), 300) * 0.35 + lowpass(noise(d, "pink"), 1500) * 0.06  # distant traffic
    bed = eng * 0.5 + tyre * 0.45 + brake + traffic * 0.5
    # the cyclist's freewheel ticking past (loudest when nearest, ~3.5 s)
    tick = np.zeros(n)
    for at in np.arange(1.0, 6.0, 1 / 11):
        a = np.exp(-((at - 3.5) / 1.1) ** 2)
        place(tick, band(noise(0.006), 2500, 9000) * env(0.006, 0.0002, 0.0015) * a * 0.5, at)
    bed += tick
    # a few birds
    for at in (0.6, 2.9, 7.4, 9.6):
        dd = 0.18; tt = t_(dd)
        chirp = np.sin(2 * np.pi * np.cumsum(3800 + 1400 * np.sin(2 * np.pi * 9 * tt)) / SR) * env(dd, 0.01, 0.05) * 0.06
        place(bed, chirp, at); place(bed, chirp * 0.7, at + 0.22)
    bed[: int(0.4 * SR)] *= np.linspace(0, 1, int(0.4 * SR))
    bed[-int(0.8 * SR):] *= np.linspace(1, 0.15, int(0.8 * SR))
    write("van-rolling", bed, -22)


car_bump(); hubcap(); tray(); van_bed()
