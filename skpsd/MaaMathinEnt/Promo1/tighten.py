"""Shorten long pauses in the Promo1 voiceover without touching any spoken sound.

Reads media/audio/vo.wav + vo.json (raw Azure output), writes vo_tight.wav + vo_tight.json.
Silences are found in the audio itself (10 ms windows below THR dBFS), not from Azure's word timings
(Arjun's word ends run into the pauses). Each silence longer than CAP keeps CAP seconds (centred);
the pause after "अब..." (electronics reveal) keeps DRAMA. 10 ms crossfades; word timings shifted to match.
Lead silence is trimmed to LEAD, the tail to TAIL (with a short fade).
"""
import json, wave, numpy as np

CAP, DRAMA, THR, LEAD, TAIL = 0.20, 0.45, -40, 0.10, 0.40
DRAMA_WORD = "अब..."

w_ = wave.open("media/audio/vo.wav"); sr = w_.getframerate(); assert w_.getnchannels() == 1 and w_.getsampwidth() == 2
a = np.frombuffer(w_.readframes(w_.getnframes()), np.int16).astype(np.float64) / 32768
j = json.load(open("media/audio/vo.json", encoding="utf8"))
words = j["words"]
win = int(0.01 * sr)
n = len(a) // win
lvl = 20 * np.log10(np.sqrt((a[: n * win].reshape(n, win) ** 2).mean(1)) + 1e-9)
quiet = lvl < THR

runs, i = [], 0
while i < n:
    if quiet[i]:
        k = i
        while k < n and quiet[k]: k += 1
        runs.append((i * win, k * win)); i = k
    else: i += 1

drama_t = next(x["end"] for x in words if x["word"] == DRAMA_WORD)
cuts = []
for s, e in runs:
    if s == 0:
        if e / sr > LEAD: cuts.append((0, e - int(LEAD * sr)))
        continue
    if e >= n * win - win:
        if (e - s) / sr > TAIL: cuts.append((s + int(TAIL * sr), len(a)))
        continue
    keep = DRAMA if s / sr <= drama_t + 0.6 and e / sr >= drama_t - 0.1 else CAP
    if (e - s) / sr - keep > 0.03:
        mid, r = (s + e) // 2, (e - s) - int(keep * sr)
        cuts.append((mid - r // 2, mid - r // 2 + r))

fade = int(0.01 * sr)
segs, prev = [], 0
for s, e in cuts:
    segs.append(a[prev:s].copy()); prev = e
segs.append(a[prev:].copy())
segs = [s for s in segs if len(s)]
y = segs[0]
for seg in segs[1:]:
    if len(y) > fade and len(seg) > fade:
        r = np.linspace(1, 0, fade)
        y[-fade:] = y[-fade:] * r + seg[:fade] * (1 - r)
        y = np.concatenate([y, seg[fade:]])
    else:
        y = np.concatenate([y, seg])
f = int(0.12 * sr); y[-f:] *= np.linspace(1, 0, f)

inner = [(s, e) for s, e in cuts if s > 0 and e < len(a)]
def shift(t):
    k = int(t * sr); d = 0
    for s, e in cuts:
        ov = fade if (s, e) in inner else 0
        if e <= k: d += (e - s) + ov  # the crossfade overlaps the two sides, so it shortens by fade too
        elif s < k: d += k - s
    return round(max(0.0, t - d / sr), 3)

for x in words:
    x["start"], x["end"] = shift(x["start"]), shift(x["end"])
    x["end"] = min(x["end"], round(len(y) / sr, 3))
bad = [x["word"] for x in words if x["end"] <= x["start"]]
assert not bad, bad

o = wave.open("media/audio/vo_tight.wav", "wb"); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr)
o.writeframes(np.clip(np.round(y * 32768), -32768, 32767).astype(np.int16).tobytes()); o.close()
j["words"] = words
json.dump(j, open("media/audio/vo_tight.json", "w", encoding="utf8"), ensure_ascii=False, indent=1)
print(f"{len(cuts)} silences shortened: {len(a)/sr:.2f}s -> {len(y)/sr:.2f}s, {len(words)} words, none zero-length")
