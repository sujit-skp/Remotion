# Mix voiceover + SFX + music for "The Pumpkin Who Couldn't Scare Anyone!" (30 s Short).
#   python -X utf8 scripts/mix.py        (run from the story folder)
# Writes media/audio/mix.wav (-14 LUFS, TP -1.5). Fails if any SFX is too loud against the voice
# (400 ms RMS: bells/chimes/sparkles >= 18 dB under the voice, other SFX >= 10 dB under).
import json, subprocess, sys
from pathlib import Path
import numpy as np

HERE = Path(__file__).resolve().parent.parent
ROOT = HERE.parent.parent
SFX = ROOT / "BazingaReality/public/sfx/norm"
SR, DUR = 48000, 30.0
N = int(SR * DUR)

def load(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).copy()

def db(x): return 20 * np.log10(max(x, 1e-9))

def rms400(x):
    w = int(0.4 * SR)
    if len(x) < w: x = np.pad(x, (0, w - len(x)))
    c = np.cumsum(np.concatenate([[0.0], x.astype(np.float64) ** 2]))
    return np.sqrt((c[w:] - c[:-w]) / w)

vo = load(HERE / "media/audio/voiceover.wav")[:N]
vo = np.pad(vo, (0, N - len(vo)))
voice_ref = db(np.percentile(rms400(vo)[rms400(vo) > 1e-3], 90))

# (time s, file, gain dB, kind)  kind "bell" = chime/sparkle/shimmer family (needs 18 dB headroom)
CUES = [
    (0.05, "sparkle-twinkle", -14, "bell"),   # magic open
    (0.45, "pop-v", -12, "sfx"),               # Pip's practice hop
    (1.00, "squeak", -14, "sfx"),              # first scary face
    (2.30, "pop-small-v", -12, "sfx"),         # he giggles at himself
    (3.48, "swipe-v", -10, "sfx"),             # arms out "boo" try
    (4.70, "squeak1", -14, "sfx"),             # RAWR stretch
    (7.95, "whoosh-synth", -10, "sfx"),        # whip pan to the cauldron
    (8.45, "boing", -14, "sfx"),               # jumps out
    (9.05, "thud-synth", -10, "sfx"),          # lands
    (9.42, "pop-v1", -12, "sfx"),              # ghost pops in
    (9.45, "sparkle-twinkle1", -16, "bell"),
    (12.70, "ding-synth", -20, "bell"),        # blush at "too cute"
    (13.95, "sad-trombone", -20, "soft"),       # Pip's face falls
    (18.20, "heavenly-shimmer", -18, "bell"),  # the hug
    (20.15, "sparkle-twinkle2", -16, "bell"),  # "even better!"
    (21.85, "pop-synth", -12, "sfx"),          # biggest-smile hop
    (23.30, "whoosh-synth1", -10, "sfx"),      # swoop to the party
    (24.35, "pop-small-v1", -14, "sfx"),       # bulbs switch on
    (24.47, "pop-small-v2", -14, "sfx"),
    (24.58, "pop-small-v", -14, "sfx"),
    (24.45, "cheer", -16, "soft"),              # the party begins
    (26.30, "swipe-v2", -10, "sfx"),           # ghost's happy spin
    (27.62, "whoosh-soft-synth1", -14, "sfx"), # everyone jumps
    (28.00, "pop-v2", -12, "sfx"),
    (29.05, "sparkle-twinkle", -16, "bell"),   # final sparkle (29 s after the first)
    (28.95, "cheer1", -18, "soft"),
]

sfx_bus = np.zeros(N, dtype=np.float64)
fails = []
# each cue is set to sit a fixed distance under the voice (400 ms RMS), never above 0 dB gain
TARGET = {"sfx": 13, "bell": 19, "soft": 16}
for t, name, g, kind in CUES:
    raw = load(SFX / f"{name}.mp3")
    g = min(0.0, g + (voice_ref - db(rms400(raw * 10 ** (g / 20)).max())) - TARGET[kind])
    x = raw * (10 ** (g / 20))
    i = int(t * SR); x = x[: max(0, N - i)]
    sfx_bus[i:i + len(x)] += x
    head = voice_ref - db(rms400(x).max())
    need = 18 if kind == "bell" else 10
    status = "ok" if head >= need else "TOO LOUD"
    print(f"{t:6.2f}s {name:20s} {g:5.1f} dB  {head:5.1f} dB under voice ({status})")
    if head < need: fails.append(name)
if fails:
    sys.exit(f"SFX too loud against the voice: {fails}")

music = load(HERE / "media/audio/music.mp3")
music = np.tile(music, int(np.ceil(N / len(music))))[:N]
# music bed ~20 dB under the voice while talking, lifts at the party (24.3 s), fades at the end
mus_ref = db(np.percentile(rms400(music), 90))
t = np.arange(N) / SR
lvl = np.where(t < 24.2, -20.0, -13.0)
ramp = (t >= 24.2) & (t < 24.8); lvl[ramp] = -20 + 7 * (t[ramp] - 24.2) / 0.6
gain = 10 ** ((voice_ref + lvl - mus_ref) / 20)
fade = np.clip((DUR - t) / 0.8, 0, 1) * np.clip(t / 0.3, 0, 1)
mix = vo + sfx_bus + music * gain * fade
out = HERE / "media/audio/mix-raw.wav"
pcm = np.clip(mix, -1, 1).astype(np.float32)
subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", str(out)], input=pcm.tobytes(), check=True)

# two-pass loudnorm to -14 LUFS
m = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(out), "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"],
                   capture_output=True, text=True).stderr
j = json.loads(m[m.rindex("{"):m.rindex("}") + 1])
final = HERE / "media/audio/mix.wav"
af = (f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:"
      f"measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true")
subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(out), "-af", af, "-ar", str(SR), "-ac", "2", str(final)], check=True)
out.unlink()
print(f"voice ref {voice_ref:.1f} dBFS  ->  {final}")
