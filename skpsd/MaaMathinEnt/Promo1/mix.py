"""Promo1 audio mix: VO blocks with song breaks, song ducked under the voice.

    python -X utf8 mix.py          -> media/audio/mix-chhath.wav (BGM: media/bgm/chhath geet.mp3, the user's song)
    python -X utf8 mix.py groove   -> media/audio/mix-groove.wav (BGM: media/audio/music-groove.wav from music.py)
In : media/audio/vo_tight.wav + vo_tight.json (tighten.py). Both mixes share the same VO timing (timeline.json),
so the one video gets either audio. Out: 48 kHz stereo, -14 LUFS, TP -1 dB + timeline.json (block + word times).

The VO is cut only in real silences (the quietest 10 ms point within 0.3 s of the line boundary).
Edit BLOCKS / GAPS / SONG_START / DUCK_DB and rerun.
"""
import json, subprocess, sys, wave, numpy as np

SR = 48000
GROOVE = "groove" in sys.argv[1:]
SONG = "media/audio/music-groove.wav" if GROOVE else "media/bgm/chhath geet.mp3"
OUT = "media/audio/mix-groove.wav" if GROOVE else "media/audio/mix-chhath.wav"
SONG_START = 0.0      # where in the song the film starts (s)
INTRO = 3.0           # song alone before the first word
OUTRO = 2.0           # song alone after the last word (fades out)
DUCK_DB = -16.0 if GROOVE else -17.0   # music level under the voice, relative to its break level
RAMP_DOWN, RAMP_UP = 0.30, 0.45
# VO blocks: (last word of the block, song break after it in s)
BLOCKS = [("नीचे!", 3.0),        # hook + name + "एक ही छत के नीचे"
          ("सामान।", 2.8),       # furniture
          ("भी!", 3.0),          # electronics reveal + list
          ("उपलब्ध!", 2.2),      # price / EMI
          ("दो।", 1.5),          # address + phone
          ("साथी!", OUTRO)]      # closing line

def read_wav(p):
    w = wave.open(p); assert w.getsampwidth() == 2 and w.getframerate() == SR
    x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float64) / 32768
    return x.reshape(-1, w.getnchannels()).mean(1)

vo = read_wav("media/audio/vo_tight.wav")
words = json.load(open("media/audio/vo_tight.json", encoding="utf8"))["words"]

win = SR // 100
def quiet_point(t):
    """quietest 10 ms window within 0.3 s of t -> sample index"""
    lo, hi = int((t - 0.3) * SR), int((t + 0.3) * SR)
    lo, hi = max(lo, 0), min(hi, len(vo) - win)
    best = min(range(lo, hi, win // 2), key=lambda s: np.sqrt(np.mean(vo[s:s + win] ** 2)))
    return best + win // 2

# cut points
cuts, wi = [0], 0
for last, _ in BLOCKS[:-1]:
    while words[wi]["word"] != last: wi += 1
    t = (words[wi]["end"] + words[wi + 1]["start"]) / 2
    cuts.append(quiet_point(t)); wi += 1
cuts.append(len(vo))

# timeline
pieces, t, blocks = [], INTRO, []
for i, (last, gap) in enumerate(BLOCKS):
    s, e = cuts[i], cuts[i + 1]
    seg = vo[s:e].copy()
    f = int(0.005 * SR); seg[:f] *= np.linspace(0, 1, f); seg[-f:] *= np.linspace(1, 0, f)
    blocks.append({"start": round(t, 3), "end": round(t + len(seg) / SR, 3), "voStart": s / SR, "voEnd": e / SR})
    pieces.append((t, seg)); t += len(seg) / SR + gap
total = t
N = int(round(total * SR))

voice = np.zeros(N)
for st, seg in pieces:
    k = int(round(st * SR)); voice[k:k + len(seg)] += seg

# speech envelope (where the voice actually speaks) -> duck curve
n = N // win
lvl = 20 * np.log10(np.sqrt((voice[: n * win].reshape(n, win) ** 2).mean(1)) + 1e-9)
speak = lvl > -45
# bridge short pauses inside a block (the song stays down for the whole block)
for b in blocks:
    speak[int(b["start"] * 100): int(b["end"] * 100)] = True
g = np.where(speak, DUCK_DB, 0.0)
# smooth: go down RAMP_DOWN before speech, up RAMP_UP after
dn, up = int(RAMP_DOWN * 100), int(RAMP_UP * 100)
gs = g.copy()
for i in range(n):
    a, b = max(0, i - up), min(n, i + dn + 1)
    gs[i] = g[a:b].min()
gs = np.convolve(gs, np.ones(15) / 15, mode="same")
gain = np.repeat(10 ** (gs / 20), win)
gain = np.concatenate([gain, np.full(N - len(gain), gain[-1])])

# song
raw = subprocess.run(["ffmpeg", "-v", "error", "-ss", str(SONG_START), "-t", str(total + 1), "-i", SONG,
                      "-ac", "2", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True).stdout
song = np.frombuffer(raw, np.float32).astype(np.float64).reshape(-1, 2)[:N]
song = np.pad(song, ((0, N - len(song)), (0, 0)))
fi, fo = int((0.02 if GROOVE else 0.6) * SR), int(OUTRO * SR)
song[:fi] *= np.linspace(0, 1, fi)[:, None]
song[-fo:] *= np.linspace(1, 0, fo)[:, None] ** 1.5

def rms_db(x): return 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-12)
# levels: voice blocks to -16 dBFS RMS (speech only); song breaks sit ~2 dB under the voice
vs = voice[voice != 0]
voice *= 10 ** ((-16 - rms_db(vs[np.abs(vs) > 10 ** (-40 / 20)])) / 20)
song *= 10 ** ((-18 - rms_db(song)) / 20)
mix = song * gain[:, None] + voice[:, None]

# ---------- SFX from src/shots.json (shared library BazingaReality/public/sfx/norm, all -14 dB peak)
import glob, os
SFXDIR = os.path.join("..", "..", "..", "BazingaReality", "public", "sfx", "norm")
FAM = {  # family -> variants (3+ each; the least recently used one is picked, never the same file within 30 s)
    "move": ["whoosh", "swipe", "whoosh-synth", "swipe-v", "whoosh-synth1", "swipe-v1", "whoosh-synth2", "swipe-v2", "whoosh-soft", "swipe-v3",
             "whoosh-soft-synth", "swipe-synth", "whoosh-soft-synth1", "swipe-synth1", "whoosh-soft-synth2", "swipe-synth2"],
    "pop": ["pop", "pop-v", "pop-v1", "pop-v2", "pop-v3", "pop-synth", "pop-synth1", "pop-synth2", "pop-small", "pop-small-v",
            "pop-small-v1", "pop-small-v2", "pop-small-v3", "pop-small-v4", "pop-small-synth", "pop-small-synth1", "pop-small-synth2"],
    "boom": ["boom", "boom-synth", "boom-synth1", "boom-synth2", "boom-synth3"],
    "slam": ["slam", "slam-synth", "slam-synth1", "slam-synth2"],
    "shimmer": ["heavenly-shimmer", "heavenly-shimmer1", "heavenly-shimmer2", "sparkle-twinkle", "sparkle-twinkle1", "sparkle-twinkle2"],
    "ding": ["ding", "ding-synth", "ding-synth1", "ding-synth2"],
    "bell": ["temple-bell", "temple-bell1", "temple-bell2", "temple-bell3"],
    "cash": ["cash-register", "coins", "jackpot"],
    "phone": ["phone-buzz", "notification", "notification1"],
}
GAIN = {"move": -3, "pop": -4, "boom": -2, "slam": -4, "shimmer": -7, "ding": -7, "bell": -7, "cash": -5, "phone": -5}
SOFT = {"shimmer", "ding", "bell"}   # bells/chimes: >= 18 dB under the voice; everything else >= 10 dB (400 ms RMS)
ENTER = {"flash": ["move"], "swipe": ["move"], "zoom": ["move"], "slam": ["boom", "move"], "magic": ["shimmer", "move"], "dark": []}
TEXT = {"label": "pop", "list": "pop", "head": "pop", "tag": "pop", "address": "pop", "seal": "slam", "footer": "ding"}

shots = json.load(open("src/shots.json", encoding="utf8"))["shots"]
cues = []
for s in shots:
    for fam in ENTER.get(s["enter"], []):
        cues.append((s["from"] - (0.25 if fam == "move" else 0.0), fam))
    for t in s.get("texts", []):
        if t["style"] == "digits":
            cues += [(x, "pop") for x in t["times"]]
        elif t["style"] == "name":
            cues.append((t["t"], "shimmer"))
        elif t["style"] in TEXT:
            cues.append((t["t"], TEXT[t["style"]]))
    for x in s.get("sfx", []):
        cues.append((x["t"], x["s"]))
cues.sort()
cues = [c for i, c in enumerate(cues) if not any(c[1] == d[1] and 0 <= c[0] - d[0] < 0.3 for d in cues[:i])]  # one per family per 0.3 s

_cache = {}
def load(name):
    if name not in _cache:
        r = subprocess.run(["ffmpeg", "-v", "error", "-i", os.path.join(SFXDIR, name + ".mp3"), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
                           capture_output=True, check=True).stdout
        x = np.frombuffer(r, np.float32).astype(np.float64)
        nz = np.flatnonzero(np.abs(x) > 10 ** (-40 / 20))
        _cache[name] = x[max(0, nz[0] - int(0.005 * SR)):] if len(nz) else x  # trim leading silence
    return _cache[name]

def win_db(x, k, n=int(0.4 * SR)):
    seg = x[max(0, k):max(0, k) + n]
    if len(seg) == 0: return -120.0
    m = len(seg) // (SR // 100) * (SR // 100)
    if m == 0: return rms_db(seg)
    return float(np.max(20 * np.log10(np.sqrt((seg[:m].reshape(-1, SR // 100) ** 2).mean(1)) + 1e-12)))  # loudest 10 ms

last_used, sfx_bus, report = {}, np.zeros(N), []
for t, fam in cues:
    var = min(FAM[fam], key=lambda v: last_used.get(v, -1e9))
    gap = t - last_used.get(var, -1e9); last_used[var] = t
    clip = load(var) * 10 ** (GAIN[fam] / 20)
    k = int(round(t * SR))
    # 400 ms RMS check against the voice at the same moment
    n4 = int(0.4 * SR)
    sfx_db = max(rms_db(clip[j:j + n4]) for j in range(0, max(1, len(clip) - n4 + 1), SR // 20))  # loudest 400 ms
    vk = voice[max(0, k):k + int(0.4 * SR)]
    v_db = rms_db(vk) if len(vk) and np.abs(vk).max() > 10 ** (-40 / 20) else None
    need = 18 if fam in SOFT else 10
    if v_db is not None and sfx_db > v_db - need:
        clip = clip * 10 ** ((v_db - need - sfx_db) / 20); sfx_db = v_db - need
    end = min(N, k + len(clip)); sfx_bus[k:end] += clip[: end - k]
    report.append((round(t, 2), fam, var, round(gap, 1) if gap < 1e8 else None, round(sfx_db, 1), None if v_db is None else round(v_db, 1)))
mix = mix + sfx_bus[:, None]
min_gap = min((r[3] for r in report if r[3] is not None), default=None)
print(f"{len(report)} SFX cues; shortest repeat of one file: {min_gap} s")
for r in report: print("  sfx", r)

tmp = "media/audio/mix-pre.wav"
o = wave.open(tmp, "wb"); o.setnchannels(2); o.setsampwidth(2); o.setframerate(SR)
peak = np.abs(mix).max(); mix = mix / max(peak, 1) * 0.98
o.writeframes(np.clip(np.round(mix * 32767), -32768, 32767).astype(np.int16).tobytes()); o.close()
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", tmp, "-af", "loudnorm=I=-14:TP=-1:LRA=11",
                "-ar", str(SR), "-c:a", "pcm_s16le", OUT], check=True)

# word times on the film clock
out_words = []
for b in blocks:
    for wd in words:
        mid = (wd["start"] + wd["end"]) / 2   # a word belongs to the block holding its middle
        if b["voStart"] <= mid < b["voEnd"]:
            d = b["start"] - b["voStart"]
            s, e = max(wd["start"], b["voStart"]), min(wd["end"], b["voEnd"])
            out_words.append({"word": wd["word"], "start": round(s + d, 3), "end": round(e + d, 3)})
json.dump({"total": round(total, 3), "intro": INTRO, "blocks": [{k: round(v, 3) for k, v in b.items()} for b in blocks],
           "words": out_words}, open("timeline.json", "w", encoding="utf8"), ensure_ascii=False, indent=1)
print(f"total {total:.2f}s, {len(out_words)} words, blocks:", [(b["start"], b["end"]) for b in blocks])
