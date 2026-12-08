"""Retimes promo3 Azure VO cleanly at silent pause points (no words touched, 5 ms edge fades).
Writes media/audio/vo-timed.wav and src/words.json.
Run: python -X utf8 scripts/build_vo.py
"""
import json, os, wave
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR = 48000
LEAD, TAIL = 0.25, 1.60
KEEP = 0.08
FADE = 240  # 5 ms fade each side of inserted silence

# Target gap (seconds) before word index i (adjusted only at clean sentence/clause pauses):
# Hook: 0..9, Lifestyle: 10..17, Big Reveal: 18..23,
# 5-Room Drop: 24..38 (~9.6 s = 5 x 1.92 s bars at 125 BPM!),
# Booking: 39..49, Trust: 50..57, CTA: 58..67.
GAP = {
    3: 0.25,   # "Vienna in December?" -> "Magical."
    4: 0.28,   # "Magical." -> "Still no room?"
    10: 0.55,  # Hook -> Lifestyle ("Let's...")
    18: 0.55,  # Lifestyle -> Big Reveal ("Your December...")
    24: 0.90,  # Big Reveal -> 5 Rooms ("Five...") — cards burst out
    32: 1.15,  # "...chapter." -> "Different spaces..."
    36: 0.85,  # "...budgets." -> "Which one's yours?"
    39: 1.85,  # 5 Rooms -> Booking ("Choose your dates...") — full 5-bar room showcase (~9.6 s)
    42: 0.32,  # "...dates," -> "request to book,"
    45: 0.25,  # "...book," -> "and secure..."
    50: 0.85,  # Booking -> Trust ("With verified...")
    58: 0.80,  # Trust -> CTA ("Don't miss...")
    63: 0.35,  # "...move." -> "Find your place on Wohna."
}

with wave.open(os.path.join(ROOT, "media", "audio", "vo-raw.wav")) as w:
    sr = w.getframerate()
    ch = w.getnchannels()
    pcm = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32).reshape(-1, ch).mean(1) / 32768
assert sr == SR, sr
words = json.load(open(os.path.join(ROOT, "vo", "vo.json"), encoding="utf8"))["words"]

out = [np.zeros(int(LEAD * SR), np.float32)]
res, t_out, cursor = [], LEAD, 0.0
fade_in = False


def take(a, b, fade_out=False):
    global t_out, fade_in
    seg = pcm[int(a * SR):int(b * SR)].copy()
    if fade_in and len(seg) > FADE:
        seg[:FADE] *= np.linspace(0, 1, FADE)
    fade_in = False
    if fade_out and len(seg) > FADE:
        seg[-FADE:] *= np.linspace(1, 0, FADE)
    out.append(seg)
    t_out += len(seg) / SR


def quietest(a, b):
    n = int(0.010 * SR)
    i0, i1 = int(a * SR), int(b * SR)
    if i1 - i0 <= n:
        return (a + b) / 2, 20 * np.log10(np.sqrt(np.mean(pcm[i0:max(i1, i0 + 1)] ** 2)) + 1e-9)
    cs = np.concatenate([[0], np.cumsum(pcm[i0:i1].astype(np.float64) ** 2)])
    e = cs[n:] - cs[:-n]
    k = int(np.argmin(e))
    return (i0 + k + n / 2) / SR, 10 * np.log10(e[k] / n + 1e-12)


for i, wd in enumerate(words):
    s, e = wd["start"], wd["end"]
    if i > 0 and i in GAP:
        gap = s - words[i - 1]["end"]
        target = GAP[i]
        if gap < target:
            mid, lvl = quietest(words[i - 1]["end"], s)
            print(f"  stretch {i:2d}:{wd['word']:<12} {gap:.2f} -> {target:.2f}s (cut @ {lvl:.0f} dBFS)")
            take(cursor, mid, fade_out=True)
            cursor = mid
            pad = np.zeros(int((target - gap) * SR), np.float32)
            out.append(pad)
            t_out += len(pad) / SR
            fade_in = True
        elif gap > target:
            a = words[i - 1]["end"] + KEEP
            b = s - KEEP
            drop = min(gap - target, max(0.0, b - a))
            if drop > 0.01:
                mid = (a + b) / 2
                take(cursor, mid - drop / 2)
                cursor = mid + drop / 2
    res.append({
        "i": i,
        "word": wd["word"],
        "start": round(t_out + (s - cursor), 3),
        "end": round(t_out + (e - cursor), 3),
    })

take(cursor, len(pcm) / SR)
out.append(np.zeros(int(TAIL * SR), np.float32))
vo = np.concatenate(out)

with wave.open(os.path.join(ROOT, "media", "audio", "vo-timed.wav"), "wb") as w:
    w.setnchannels(1)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((np.clip(vo, -1, 1) * 32767).astype(np.int16).tobytes())

dur = round(len(vo) / SR, 3)
assert all(r["end"] > r["start"] for r in res), "zero-length word"
assert abs(sum(r["end"] - r["start"] for r in res) - sum(w["end"] - w["start"] for w in words)) < 0.01, "word cut"
json.dump({"duration": dur, "words": res}, open(os.path.join(ROOT, "src", "words.json"), "w", encoding="utf8"), indent=0)
print(f"vo-timed.wav {dur}s, {len(res)} words")
print(" ".join(f"{r['i']}:{r['word']}@{r['start']}" for r in res))
