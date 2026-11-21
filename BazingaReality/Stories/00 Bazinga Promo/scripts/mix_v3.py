# v3 (light colours) mix: same as mix.py but with the v3 cut times for the question/CTA whooshes (revived 2026-10-29)
"""Bazinga promo reel (adapted from the Wohna promo mix).
Final audio: VO + music (ducked under the voice) + SFX cues, then loudness-normalised.
SFX come from the shared level-matched library (Remotion/BazingaReality/public/sfx/norm). A family cue
picks the least-recently-used variant, so no file repeats within 30 s when the family allows it.
Every SFX is checked to peak below the voice peak.
    python -X utf8 scripts/mix.py    -> BazingaReality/public/bazinga-promo/audio/mix.wav (+ media/audio/mix-pre.wav)
"""
import json, os, subprocess, wave
import numpy as np

STORY = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EXP = os.path.dirname(os.path.dirname(STORY))
WORDS = os.path.join(EXP, "src", "BazingaPromo", "words.json")
LIB = r"C:\Users\Sujit Prasad\Documents\Remotion\BazingaReality\public\sfx\norm"
SR = 48000
F = lambda frame: frame / 30
W = {w["i"]: w["start"] for w in json.load(open(WORDS, encoding="utf8"))["words"]}
E = {w["i"]: w["end"] for w in json.load(open(WORDS, encoding="utf8"))["words"]}
CUT = lambda i: round((E[i - 1] + W[i]) / 2 * 30) / 30  # scene cut before word i (same as kit.tsx CUT)


def read_wav(p):
    with wave.open(p) as w:
        x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
        return x.reshape(-1, w.getnchannels()).T


def read_mp3(name):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", os.path.join(LIB, name + ".mp3"), "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).reshape(-1, 2).T.copy()


vo = read_wav(os.path.join(STORY, "media", "audio", "vo-timed.wav"))[0]
music = read_wav(os.path.join(STORY, "media", "audio", "music.wav"))
N = len(vo)
music = music[:, :N] if music.shape[1] >= N else np.pad(music, ((0, 0), (0, N - music.shape[1])))

SFX_BOOST = 4  # dB on top of each cue gain
FAM = {
    "whoosh": ["whoosh-synth", "whoosh-synth1", "whoosh-synth2", "whoosh", "whoosh-soft-synth2", "swipe-synth2"],
    "soft": ["whoosh-soft", "whoosh-soft-synth", "whoosh-soft-synth1", "whoosh-soft-synth2"],
    "swipe": ["swipe-v", "swipe-v1", "swipe-v2", "swipe-v3", "swipe-synth", "swipe-synth1", "swipe-synth2", "swipe"],
    "pop": ["pop-v", "pop-v1", "pop-v2", "pop-v3", "pop-synth", "pop-synth1", "pop-synth2", "pop"],
    "tick": ["pop-small-v", "pop-small-v1", "pop-small-v2", "pop-small-v3", "pop-small-v4", "pop-small-synth", "pop-small-synth1", "pop-small-synth2", "pop-small"],
    "click": ["click-v", "click-v1", "click-v2", "click-v3", "click-synth", "click-synth1", "click-synth2", "click"],
    "ding": ["ding-synth", "ding-synth1", "ding-synth2", "ding"],
    "notif": ["notification", "notification1"],
    "sparkle": ["sparkle-twinkle", "sparkle-twinkle1", "sparkle-twinkle2", "sparkle-synth"],
    "shimmer": ["heavenly-shimmer-synth", "heavenly-shimmer-synth1", "heavenly-shimmer-synth2", "heavenly-shimmer-synth3"],
    "hit": ["boom-synth", "boom-synth1", "boom-synth2", "boom-synth3"],
    "slam": ["slam-synth", "slam-synth1", "slam-synth2"],
    "clink": ["clink", "clink1"],
    "clank": ["clank", "clank1", "clank-synth", "clank-synth1"],
    "clock": ["clock-tick", "clock-tick-synth", "clock-tick-synth1", "clock-tick-synth2"],
    "crunch": ["crunch-synth", "crunch-synth1", "crunch-synth2"],
    "hiss": ["hiss-synth", "hiss-synth1", "hiss-synth2"],
    "scrub": ["scrub-synth", "scrub-synth1", "scrub-synth2", "scrub"],
    "marker": ["marker-synth", "marker-synth1", "marker-synth2", "marker"],
}
last = {}


def pick(fam, t):
    if fam not in FAM: return fam
    name = min(FAM[fam], key=lambda n: last.get(n, -1e9))
    if t - last.get(name, -1e9) < 30: print(f"  note: {name} repeats within 30 s at {t:.2f}s (family {fam} exhausted)")
    last[name] = t
    return name


# (time s, family or file, gain dB, pan -1..1)
CUES = [
    # hook: chat, frozen brain, WHY?, the reply that gets deleted
    (F(0), "whoosh", -13, 0), (F(10), "notif", -14, -0.2), (W[6] - 0.07, "pop", -12, 0.4),
    (W[7], "crunch", -11, 0.3), (W[7] + 0.05, "hiss", -18, 0), (W[7] + 0.3, "sparkle", -16, 0.2),
    (W[8], "record-scratch", -8, 0), (W[8] + 0.02, "slam", -11, 0), (W[8] + 0.47, "glitch", -13, 0),
    (W[9] + 0.13, "typing", -16, 0.1), (W[17], "tick", -15, 0.1), (W[17] + 0.13, "tick", -15, 0), (W[17] + 0.27, "tick", -15, 0.1),
    (W[19] + 0.05, "power-down", -15, 0), (W[20] - 8 / 30 - 0.3, "whoosh", -11, 0),
    # the science
    (W[20], "soft", -15, 0), (W[23], "tick", -15, -0.2), (W[24], "tick", -15, 0.2), (W[26], "tick", -15, 0),
    (W[26] + 0.2, "click", -14, 0.2), (W[27] - 0.4, "swipe", -13, 0), (W[27] + 0.07, "pop", -12, 0),
    (W[31] - 0.05, "scrub", -14, 0), (W[31] + 0.85, "clank", -15, 0.1), (W[31] + 0.13, "pop", -14, -0.4), (W[32] - 10 / 30 - 0.3, "whoosh", -11, 0),
    # the trick
    (W[32], "slam", -13, 0), (W[34] - 0.1, "soft", -15, 0), (W[34], "tick", -14, 0),
    (W[35], "clock", -14, 0), (W[35] + 1.0, "clock", -14, 0), (W[35] + 2.0, "ding", -15, 0),
    (W[37], "soft", -14, -0.2), (W[37] + 1.0, "soft", -15, 0.2),
    (W[41] - 0.07, "notif", -14, 0.3), (W[41] + 0.07, "sparkle", -15, 0.3), (CUT(43) - 0.3, "whoosh", -11, 0),
    # the question + thumbnails
    (W[45], "pop", -15, -0.4), (W[45] + 0.33, "pop", -15, 0.4), (W[45] + 0.67, "pop", -15, -0.4), (CUT(53) - 0.3, "whoosh", -11, 0),
    # brand drop
    (W[53], "hit", -7, 0), (W[53] + 0.1, "sparkle", -15, 0), (W[54], "click", -13, -0.2),
    (W[53] + 0.2, "pop", -13, 0), (W[53] + 0.87, "click", -10, 0), (W[53] + 0.93, "ding", -15, 0),
    (W[57], "swipe", -13, -0.3), (W[60], "swipe", -13, 0.3), (W[61], "marker", -12, 0), (CUT(62) - 0.3, "swipe", -11, 0),
    # CTA
    (CUT(62) + 0.07, "pop", -13, 0), (W[63] + 0.2, "click", -10, 0), (W[63] + 0.27, "ding", -14, 0),
    (W[63] + 0.47, "ding", -16, 0.2), (W[63] + 0.3, "sparkle", -15, 0), (W[68], "swipe", -13, 0.3),
    (W[69], "tick", -15, 0), (W[70], "tick", -15, 0.1), (W[72], "hit", -9, 0),
    # thank-you ending
    (W[73] + 0.07, "sparkle", -15, 0), (W[76], "pop", -13, 0),
]

sfx = np.zeros((2, N), np.float32)
vo_peak = np.abs(vo).max()
# user, 2026-10-29: "some sfx are too loud" -> every cue's loudest 400 ms sits at least 10 dB under the
# voice's speech level; the two brand hits (drop, end card) at least 6 dB under
_wpos = json.load(open(WORDS, encoding="utf8"))["words"]
_sp = np.concatenate([vo[int(w["start"] * SR):int(w["end"] * SR)] for w in _wpos])
VO_RMS = 10 * np.log10(np.mean(_sp ** 2))
LOUD_CAP_GAP, HIT_CAP_GAP = 10, 8
# "big bell sounds" were the loud ones: chimes, shimmers, ding-dong, the register bell -> 18 dB under the voice
BELLS = {"ding", "shimmer", "notif", "sparkle", "cash-register"}
BELL_CAP_GAP = 18
LOG = []
cache = {}
for t, fam, db, pan in sorted(CUES):
    name = pick(fam, t)
    if name not in cache: cache[name] = read_mp3(name)
    s = cache[name] * 10 ** ((db + SFX_BOOST) / 20)
    s *= np.array([[np.cos((pan + 1) * np.pi / 4)], [np.sin((pan + 1) * np.pi / 4)]]) * 1.414
    pk = np.abs(s).max()
    if pk > vo_peak * 0.7:  # keep every SFX below the voice peak (-3 dB)
        print(f"  limiting {name} at {t:.2f}s: peak {20*np.log10(pk):.1f} dB > voice {20*np.log10(vo_peak):.1f} dB")
        s *= vo_peak * 0.7 / pk
    # perceived level: loudest 400 ms RMS window of the cue, compared with the voice's speech RMS
    win = int(0.4 * SR)
    mono = s.mean(axis=0)
    cs = np.concatenate([[0], np.cumsum(mono.astype(np.float64) ** 2)])
    pw = (cs[win:] - cs[:-win]) / win if len(mono) > win else np.array([np.mean(mono ** 2)])
    loud = 10 * np.log10(pw.max() + 1e-12)
    cap = VO_RMS - (BELL_CAP_GAP if fam in BELLS else HIT_CAP_GAP if fam == "hit" else LOUD_CAP_GAP)
    if loud > cap:
        s *= 10 ** ((cap - loud) / 20)
        LOG.append((loud - VO_RMS, cap - loud, name, t))
    i = int(t * SR)
    n = min(s.shape[1], N - i)
    sfx[:, i:i + n] += s[:, :n]
for rel, cut, name, t in sorted(LOG, reverse=True):
    print(f"  tamed {name:22s} at {t:5.2f}s: was {rel:+.1f} dB vs voice, cut {cut:.1f} dB")

# duck the music under the voice: smoothed envelope, about -10 dB while talking
# (driven by the word timings: full depth from 80 ms before a word to 250 ms after it, 60 ms ramps)
talk = np.zeros(N)
for wd in json.load(open(WORDS, encoding="utf8"))["words"]:
    talk[max(0, int((wd["start"] - 0.08) * SR)):int((wd["end"] + 0.25) * SR)] = 1
k = int(0.06 * SR)
talk = np.convolve(talk, np.ones(k) / k, "same")
duck = 1 - 0.68 * talk  # -10 dB

MUSIC_GAIN = 10 ** (-12 / 20)
mus = music * MUSIC_GAIN * duck
mix = np.stack([vo, vo]) + mus + sfx
# slow fade-out after "watching." (matches the picture fade in Promo.tsx)
_end = E[max(E)] + 0.5
_fi = int(_end * SR)
if _fi < N:
    mix[:, _fi:] *= np.linspace(1, 0, N - _fi) ** 1.5

# strict-gate numbers: voice vs music and vs SFX while he is talking
speech = talk > 0.99
rms = lambda x: 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-12)
print(f"under speech: voice {rms(vo[speech]):.1f} dB, music {rms(mus[0][speech]):.1f} dB, sfx {rms(sfx[0][speech]):.1f} dB; "
      f"sfx peak {20*np.log10(np.abs(sfx).max()):.1f} dB vs voice peak {20*np.log10(vo_peak):.1f} dB")
pre = os.path.join(STORY, "media", "audio", "mix-pre-v3.wav")
peak = np.abs(mix).max()
mix = mix / max(peak, 1e-9) * 0.9
with wave.open(pre, "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix.T * 32767).astype(np.int16).tobytes())

# two-pass loudnorm to -14 LUFS, true peak -1 dBTP
first = subprocess.run(["ffmpeg", "-hide_banner", "-i", pre, "-af", "loudnorm=I=-14:TP=-1:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
m = json.loads(first[first.rindex("{"):first.rindex("}") + 1])
af = f"loudnorm=I=-14:TP=-1:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true"
out = os.path.join(EXP, "public", "bazinga-promo", "audio", "mix-v3.wav")
subprocess.run(["ffmpeg", "-hide_banner", "-v", "error", "-y", "-i", pre, "-af", af, "-ar", str(SR), "-c:a", "pcm_s24le", out], check=True)
print(f"mix.wav written; pre-norm input {m['input_i']} LUFS, TP {m['input_tp']}")
