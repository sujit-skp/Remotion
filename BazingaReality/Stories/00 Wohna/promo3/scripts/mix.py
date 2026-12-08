"""Final promo3 audio mix: VO + ducked music + normalized SFX (no repeats < 30 s), loudnorm to -14 LUFS.
Run: python -X utf8 scripts/mix.py -> public/audio/mix.wav
"""
import json, os, subprocess, wave
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LIB = r"C:\Users\Sujit Prasad\Documents\Remotion\BazingaReality\public\sfx\norm"
SR = 48000
WORDS = json.load(open(os.path.join(ROOT, "src", "words.json"), encoding="utf8"))
W = {w["i"]: w["start"] for w in WORDS["words"]}
F = lambda frame: frame / 30.0
fr = lambda i: round(W[i] * 30)

# Exact section frame boundaries (mirrored in src/Promo.tsx)
ROOM1_S = W[24] - 0.16
BAR_F = round(1.92 * 30)   # 57.6 -> 58 frames? Use exact seconds for music sync:
R = [round((ROOM1_S + k * 1.92) * 30) for k in range(6)]  # R[0]..R[4] = 5 rooms, R[5] = Booking start
S = dict(
    hook=0,
    hook2=fr(4) - 4,
    lifestyle=fr(10) - 8,
    reveal=fr(18) - 10,
    r0=R[0], r1=R[1], r2=R[2], r3=R[3], r4=R[4],
    booking=R[5],
    trust=fr(50) - 10,
    cta=fr(58) - 10,
)


def read_wav(p):
    with wave.open(p) as w:
        x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
        return x.reshape(-1, w.getnchannels()).T


def read_audio(path, ch=2):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-f", "f32le", "-ac", str(ch), "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, ch).T.copy()


vo = read_wav(os.path.join(ROOT, "media", "audio", "vo-timed.wav"))[0]
N = len(vo)
music = read_audio(os.path.join(ROOT, "media", "audio", "music.wav"))
music = music[:, :N] if music.shape[1] >= N else np.pad(music, ((0, 0), (0, N - music.shape[1])))

FAM = {
    "whoosh": ["whoosh-synth", "whoosh-synth1", "whoosh-synth2", "whoosh", "whoosh-soft-synth", "whoosh-soft-synth1", "whoosh-soft-synth2"],
    "soft": ["whoosh-soft"],
    "swipe": ["swipe-v", "swipe-v1", "swipe-v2", "swipe-v3", "swipe-synth", "swipe-synth1", "swipe-synth2"],
    "pop": ["pop-v", "pop-v1", "pop-v2", "pop-v3", "pop-synth", "pop-synth1", "pop-synth2", "pop"],
    "tick": ["pop-small-v", "pop-small-v1", "pop-small-v2", "pop-small-v3", "pop-small-v4", "pop-small-synth", "pop-small-synth1", "pop-small-synth2", "pop-small"],
    "click": ["click-v", "click-v1", "click-v2", "click-v3", "click-synth", "click-synth1", "click-synth2", "click"],
    "ding": ["ding-synth", "ding-synth1", "ding-synth2", "ding"],
    "sparkle": ["sparkle-twinkle", "sparkle-twinkle1", "sparkle-twinkle2", "sparkle-synth"],
    "shimmer": ["heavenly-shimmer-synth", "heavenly-shimmer-synth1", "heavenly-shimmer-synth2"],
}
last = {}


def pick(fam, t):
    if fam not in FAM: return fam
    name = min(FAM[fam], key=lambda n: last.get(n, -1e9))
    if t - last.get(name, -1e9) < 30:
        print(f"  REPEAT WARNING: {name} at {t:.2f}s")
    last[name] = t
    return name


CUES = [
    # Hook + Lifestyle
    (0.15, "sparkle", -13, 0.0),
    (F(S["hook2"]), "soft", -13, 0.0),
    (F(S["lifestyle"]), "whoosh", -14, 0.0),
    (W[10] + 0.10, "pop", -12, -0.2),
    # Big Reveal: laptop opens + 5 cards burst out
    (F(S["reveal"]), "whoosh", -14, 0.0),
    (W[22] - 0.05, "swipe", -11, 0.0),
    (W[23] + 0.02, "pop", -11, -0.25),
    (W[23] + 0.14, "tick", -13, 0.0),
    (W[23] + 0.26, "tick", -13, 0.25),
    # 5-Room Drop (beat-locked!)
    (F(S["r0"]), "swipe", -11, 0.0), (F(S["r0"] + 3), "ding", -14, 0.25),
    (F(S["r1"]), "swipe", -11, 0.0), (F(S["r1"] + 3), "pop", -12, -0.2),
    (F(S["r2"]), "swipe", -11, 0.0), (F(S["r2"] + 3), "tick", -13, 0.2),
    (F(S["r3"]), "swipe", -11, 0.0), (F(S["r3"] + 3), "pop", -12, -0.2),
    (F(S["r4"]), "swipe", -11, 0.0), (F(S["r4"] + 3), "ding", -14, 0.25),
    # Booking Made Simple (calendar pick -> request to book -> pending)
    (F(S["booking"]), "whoosh", -14, 0.0),
    (W[41] - 0.05, "click", -11, 0.0),
    (W[44] - 0.05, "click", -11, 0.1),
    (W[45] + 0.05, "ding", -12, 0.0),
    # Trust Moment
    (F(S["trust"]), "whoosh", -14, 0.0),
    (W[51] + 0.05, "tick", -13, -0.2),
    (W[54] + 0.05, "sparkle", -11, 0.2),
    # CTA Finale
    (F(S["cta"]), "swipe", -11, 0.0),
    (W[63] - 0.05, "shimmer", -12, 0.0),
    (W[67] + 0.02, "sparkle", -12, 0.0),
]

sfx = np.zeros((2, N), np.float32)
vo_peak = np.abs(vo).max()
sp = np.concatenate([vo[int(w["start"] * SR):int(w["end"] * SR)] for w in WORDS["words"]])
VO_RMS = 10 * np.log10(np.mean(sp ** 2))
BELLS = {"ding", "shimmer", "sparkle"}
cache, log = {}, []

for t, fam, db, pan in sorted(CUES):
    name = pick(fam, t)
    if name not in cache:
        cache[name] = read_audio(os.path.join(LIB, name + ".mp3"))
    x = cache[name] * 10 ** ((db + 4) / 20)
    x = x * np.array([[np.cos((pan + 1) * np.pi / 4)], [np.sin((pan + 1) * np.pi / 4)]]) * 1.414
    pk = np.abs(x).max()
    if pk > vo_peak * 0.7:
        x *= vo_peak * 0.7 / pk
    win = int(0.4 * SR)
    mono = x.mean(axis=0)
    cs = np.concatenate([[0], np.cumsum(mono.astype(np.float64) ** 2)])
    loud = 10 * np.log10(((cs[win:] - cs[:-win]) / win).max() + 1e-12) if len(mono) > win else 10 * np.log10(np.mean(mono ** 2) + 1e-12)
    cap = VO_RMS - (18 if fam in BELLS else 10)
    if loud > cap:
        x *= 10 ** ((cap - loud) / 20)
        log.append((name, round(t, 2), round(loud - cap, 1)))
    i = int(t * SR)
    n = min(x.shape[1], N - i)
    if n > 0:
        sfx[:, i:i + n] += x[:, :n]

print(f"{len(CUES)} cues; tamed {len(log)}: {log}")

talk = np.zeros(N)
for wd in WORDS["words"]:
    talk[max(0, int((wd["start"] - 0.08) * SR)):int((wd["end"] + 0.22) * SR)] = 1
k = int(0.06 * SR)
talk = np.convolve(talk, np.ones(k) / k, "same")
fade = np.ones(N)
fl = int(1.1 * SR)
fade[-fl:] = np.linspace(1, 0, fl) ** 1.5
mus = music * 10 ** (-14.5 / 20) * (1 - 0.66 * talk) * fade
mix = np.stack([vo, vo]) + mus + sfx

speech = talk > 0.99
rms = lambda x: 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-12)
print(f"under speech: voice {rms(vo[speech]):.1f} dB, music {rms(mus[0][speech]):.1f} dB, sfx {rms(sfx[0][speech]):.1f} dB; "
      f"sfx peak {20*np.log10(np.abs(sfx).max()):.1f} dB vs voice peak {20*np.log10(vo_peak):.1f} dB")

pre = os.path.join(ROOT, "media", "audio", "mix-pre.wav")
mix = mix / max(np.abs(mix).max(), 1e-9) * 0.9
with wave.open(pre, "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((mix.T * 32767).astype(np.int16).tobytes())

first = subprocess.run(["ffmpeg", "-hide_banner", "-i", pre, "-af", "loudnorm=I=-14:TP=-1:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
m = json.loads(first[first.rindex("{"):first.rindex("}") + 1])
af = f"loudnorm=I=-14:TP=-1:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true"
out = os.path.join(ROOT, "public", "audio", "mix.wav")
subprocess.run(["ffmpeg", "-hide_banner", "-v", "error", "-y", "-i", pre, "-af", af, "-ar", str(SR), "-c:a", "pcm_s24le", out], check=True)
print(f"mix.wav written ({N/SR:.2f} s); pre-norm {m['input_i']} LUFS, TP {m['input_tp']}")
