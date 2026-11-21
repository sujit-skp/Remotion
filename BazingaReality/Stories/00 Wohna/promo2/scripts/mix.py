"""Final audio: VO + music (ducked under the voice, stopped for the brief's comic beat) + SFX, loudness-normalised.
SFX come from the shared level-matched library; a family picks its least-recently-used variant.
Every cue's loudest 400 ms sits >= 10 dB under the voice (bells/chimes >= 18 dB), and below the voice peak.
    python -X utf8 scripts/mix.py    -> public/audio/mix.wav (+ media/audio/mix-pre.wav)"""
import json, os, subprocess, wave
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LIB = r"C:\Users\Sujit Prasad\Documents\Remotion\BazingaReality\public\sfx\norm"
SR = 48000
WORDS = json.load(open(os.path.join(ROOT, "src", "words.json"), encoding="utf8"))
W = {w["i"]: w["start"] for w in WORDS["words"]}
fr = lambda i: round(W[i] * 30)          # same rounding as the video's W()
F = lambda frame: frame / 30
# segment starts, as in src/Promo.tsx
WEND = {w["i"]: w["end"] for w in WORDS["words"]}
S = dict(trio=fr(7), laptop=round(WEND[11] * 30) + 2, search=fr(12) - 14, listing=fr(21) - 12, chat=fr(27) - 12, request=fr(32) - 12,
         twist=fr(35) + 2, edit=fr(37) + 2, approved=fr(41) - 10, pay=fr(42) - 14, sign=fr(51) - 10, payoff=fr(53) - 8, end=fr(56) - 10)
LAPTOP = dict(push=12, click=66)                               # src/Promo.tsx LAPTOP
PHONE = dict(go=46, sheet=8, d_in=34, d_out=52, submit=76, done=88)   # src/Promo.tsx p4.go, src/ui.tsx PHONE_EDIT
sb = S["search"]
tDates = max(fr(14) - sb, 34)
tDaniel = max(fr(15) - sb - 8, tDates + 30)
tBudget = max(fr(17) - sb, tDaniel + 10)
tCouple = max(fr(18) - sb - 8, tBudget + 26)
tType = max(fr(20) - sb, tCouple + 12)
tSearch = tType + 14
GO = fr(34) + PHONE["go"]                                      # tap "Track request"
ED = S["edit"]                                                 # tap the edit pencil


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
    "notif": ["notification", "notification1"],
    "sparkle": ["sparkle-twinkle", "sparkle-twinkle1", "sparkle-twinkle2", "sparkle-synth"],
    "shimmer": ["heavenly-shimmer-synth", "heavenly-shimmer-synth1", "heavenly-shimmer-synth2"],
}
last = {}


def pick(fam, t):
    if fam not in FAM: return fam
    name = min(FAM[fam], key=lambda n: last.get(n, -1e9))
    if t - last.get(name, -1e9) < 30: print(f"  REPEAT: {name} again at {t:.2f}s")
    last[name] = t
    return name


s = lambda key, off=0: F(S[key] + off)
CUES = [
    # 1 hook: three pieces of news, then the comic beat and the search bar
    (W[0] - 0.05, "notif", -10, 0.2), (F(2), "pop", -12, -0.3), (F(fr(2) - 2), "pop", -12, 0), (F(fr(4) - 2), "pop", -12, 0.3),
    (s("trio"), "whoosh", -16, 0),
    (W[10] - 0.2, "swipe", -10, -0.3), (W[11] + 0.05, "pop", -12, 0),
    # 2 search: push into the laptop, a click on each filter, headline ticks, results
    (s("laptop", LAPTOP["push"]), "soft", -12, 0), (s("laptop", LAPTOP["click"]), "click", -11, 0),
    (F(sb + tDates - 2), "click", -12, -0.2), (F(sb + tDates), "tick", -15, 0.4),
    (F(sb + tBudget - 2), "click", -12, 0), (F(sb + tBudget), "tick", -15, 0.4), (F(sb + tType - 3), "click", -12, 0), (F(sb + tType), "tick", -15, 0.4),
    (F(sb + tSearch), "click", -11, 0.2),
    # 3 listing + chat
    (s("listing"), "whoosh", -16, 0), (s("listing", 10), "ding", -12, -0.2), (W[24] + 0.07, "tick", -15, 0.2), (W[24] + 0.27, "tick", -15, 0.25), (W[24] + 0.47, "coins", -18, 0.3),
    (s("chat", 2), "swipe", -14, -0.3), (s("chat", 6), "swipe", -14, 0.3), (W[27] + 0.2, "typing", -17, 0.3), (W[31] + 0.27, "pop", -11, 0.3),
    # 4 request -> plot twist -> edit + track
    # 4 request sent -> Track request tap -> slow slide -> plot twist -> edit (pencil, two dates, submit) -> track
    (s("request"), "whoosh", -16, 0), (W[34], "click", -11, 0), (W[34] + 0.14, "ding", -12, 0),
    (F(GO), "pop", -12, 0), (F(GO + 8), "swipe", -12, 0),
    (s("twist", -4), "phone-buzz", -16, -0.3), (s("twist"), "boing", -13, -0.2),
    (F(ED), "click", -12, 0.4), (F(ED + PHONE["sheet"]), "swipe", -15, 0.4), (F(ED + PHONE["d_in"] - 2), "tick", -13, 0.3), (F(ED + PHONE["d_out"] - 2), "tick", -13, 0.5),
    (F(ED + PHONE["submit"]), "tick", -12, 0.4), (F(ED + PHONE["done"]), "pop", -11, 0.4), (W[39] + 0.07, "tick", -13, 0.4),
    # 5 approval + secure payment
    (s("approved"), "whoosh", -16, 0), (s("approved", 12), "notif", -10, -0.3),
    (s("pay", 1), "swipe", -12, -0.3), (W[43] - 0.07, "sparkle", -10, 0.3), (W[43] + 0.13, "click", -13, -0.3), (W[48], "pop", -12, 0.3), (W[50], "pop", -11, 0.3),
    # 6 sign -> payoff -> end card
    (s("sign"), "whoosh", -16, 0), (s("sign", 1), "swipe", -12, -0.2), (W[51] + 0.13, "marker", -14, 0), (W[51] + 0.7, "thud-synth", -12, 0),
    (s("payoff"), "whoosh", -16, 0), (W[55], "cheer", -20, 0),
    (s("end") - 0.05, "swipe", -11, 0), (W[56], "shimmer", -12, 0), (W[57] + 0.33, "pop", -12, 0), (W[57] + 0.9, "sparkle", -14, 0.2),
]

sfx = np.zeros((2, N), np.float32)
vo_peak = np.abs(vo).max()
sp = np.concatenate([vo[int(w["start"] * SR):int(w["end"] * SR)] for w in WORDS["words"]])
VO_RMS = 10 * np.log10(np.mean(sp ** 2))
BELLS = {"ding", "shimmer", "notif", "sparkle"}
cache, log = {}, []
for t, fam, db, pan in sorted(CUES):
    name = pick(fam, t)
    if name not in cache: cache[name] = read_audio(os.path.join(LIB, name + ".mp3"))
    x = cache[name] * 10 ** ((db + 4) / 20)
    x = x * np.array([[np.cos((pan + 1) * np.pi / 4)], [np.sin((pan + 1) * np.pi / 4)]]) * 1.414
    pk = np.abs(x).max()
    if pk > vo_peak * 0.7: x *= vo_peak * 0.7 / pk
    win = int(0.4 * SR); mono = x.mean(axis=0)
    cs = np.concatenate([[0], np.cumsum(mono.astype(np.float64) ** 2)])
    loud = 10 * np.log10(((cs[win:] - cs[:-win]) / win).max() + 1e-12) if len(mono) > win else 10 * np.log10(np.mean(mono ** 2) + 1e-12)
    cap = VO_RMS - (18 if fam in BELLS else 10)
    if loud > cap:
        x *= 10 ** ((cap - loud) / 20); log.append((name, round(t, 2), round(loud - cap, 1)))
    i = int(t * SR); n = min(x.shape[1], N - i)
    if n > 0: sfx[:, i:i + n] += x[:, :n]
print(f"{len(CUES)} cues; tamed {len(log)} (name, s, dB cut): {log}")

# music: ducked ~10 dB under words; stopped for the comic beat ("But first...") until the search bar slides in; fade out at the end
talk = np.zeros(N)
for wd in WORDS["words"]:
    talk[max(0, int((wd["start"] - 0.08) * SR)):int((wd["end"] + 0.25) * SR)] = 1
k = int(0.06 * SR); talk = np.convolve(talk, np.ones(k) / k, "same")
gate = np.ones(N)
a, b = int((W[8] - 0.06) * SR), int((W[10] - 0.2) * SR)
# (the music drops out for the comic beat by itself now; no gate)
fade = np.ones(N); fl = int(1.2 * SR); fade[-fl:] = np.linspace(1, 0, fl) ** 1.5
mus = music * 10 ** (-15 / 20) * (1 - 0.68 * talk) * gate * fade
mix = np.stack([vo, vo]) + mus + sfx

speech = talk > 0.99
rms = lambda x: 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-12)
print(f"under speech: voice {rms(vo[speech]):.1f} dB, music {rms(mus[0][speech]):.1f} dB, sfx {rms(sfx[0][speech]):.1f} dB; "
      f"sfx peak {20*np.log10(np.abs(sfx).max()):.1f} dB vs voice peak {20*np.log10(vo_peak):.1f} dB")
pre = os.path.join(ROOT, "media", "audio", "mix-pre.wav")
mix = mix / max(np.abs(mix).max(), 1e-9) * 0.9
with wave.open(pre, "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix.T * 32767).astype(np.int16).tobytes())
first = subprocess.run(["ffmpeg", "-hide_banner", "-i", pre, "-af", "loudnorm=I=-14:TP=-1:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
m = json.loads(first[first.rindex("{"):first.rindex("}") + 1])
af = f"loudnorm=I=-14:TP=-1:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true"
out = os.path.join(ROOT, "public", "audio", "mix.wav")
subprocess.run(["ffmpeg", "-hide_banner", "-v", "error", "-y", "-i", pre, "-af", af, "-ar", str(SR), "-c:a", "pcm_s24le", out], check=True)
print(f"mix.wav written ({N / SR:.2f} s); pre-norm {m['input_i']} LUFS, TP {m['input_tp']}")
