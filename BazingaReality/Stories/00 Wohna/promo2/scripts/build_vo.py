"""Tighten the Azure VO pauses (the brief is 30 s) without touching any word, add a short lead-in and an end-card tail.
Writes media/audio/vo-timed.wav and src/words.json.      python -X utf8 scripts/build_vo.py"""
import json, os, wave
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR = 48000
LEAD, TAIL = 0.3, 2.2
SCENE_GAP, LINE_GAP, KEEP = 0.85, 0.45, 0.10    # target pause lengths; KEEP = silence kept next to each word
SPECIAL = {"a": 0.80}                            # "But first... a home!" comic beat (first match only)
SCENE_START = {12, 21, 32, 41, 51, 53, 56}
STRETCH = {2: 0.6, 4: 0.6}                       # hook cuts ("New job?", "New chapter together?") get a little more room
# v11 (user, 2026-11-11: "from the 10th second it runs very fast ... slower, along with the voice over"): the voice stays
# at 1x; every pause from "Pick your dates." on is set here (seconds before word i), sized to what the screen has to show.
GAP = {12: 3.0,            # laptop: homepage -> push into "Search homes" -> click
       15: 1.0, 18: 1.0,   # one filter per person
       21: 1.3,            # Search click -> listing
       24: 0.8, 27: 1.4,   # listing first, then the costs expand and can be read
       29: 0.5, 32: 1.5,   # chat typed + sent
       35: 2.4,            # Request sent -> Track request tap -> slow slide to Bookings
       37: 0.8,            # plot twist beat
       39: 2.8,            # edit: pencil -> sheet -> both dates change -> submit
       41: 1.5, 42: 1.0,   # approval notification
       51: 1.3, 53: 1.3, 56: 1.0, 57: 0.55}
SCENE_EXTRA = {}
FADE = 240                 # 5 ms fade each side of inserted silence

with wave.open(os.path.join(ROOT, "media", "audio", "vo-raw.wav")) as w:
    sr = w.getframerate(); ch = w.getnchannels()
    pcm = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32).reshape(-1, ch).mean(1) / 32768
assert sr == SR, sr
words = json.load(open(os.path.join(ROOT, "vo", "vo.json"), encoding="utf8"))["words"]

out = [np.zeros(int(LEAD * SR), np.float32)]
res, t_out, cursor, used_special = [], LEAD, 0.0, set()
fade_in = False


def take(a, b, fade_out=False):
    """append pcm[a:b] (seconds); 5 ms fades next to inserted silence so the join never clicks"""
    global t_out, fade_in
    seg = pcm[int(a * SR):int(b * SR)].copy()
    if fade_in and len(seg) > FADE: seg[:FADE] *= np.linspace(0, 1, FADE)
    fade_in = False
    if fade_out and len(seg) > FADE: seg[-FADE:] *= np.linspace(1, 0, FADE)
    out.append(seg); t_out += len(seg) / SR


def quietest(a, b):
    """centre (s) and level (dBFS) of the quietest 10 ms inside the pause a..b"""
    n = int(0.010 * SR); i0, i1 = int(a * SR), int(b * SR)
    if i1 - i0 <= n: return (a + b) / 2, 20 * np.log10(np.sqrt(np.mean(pcm[i0:max(i1, i0 + 1)] ** 2)) + 1e-9)
    cs = np.concatenate([[0], np.cumsum(pcm[i0:i1].astype(np.float64) ** 2)])
    e = cs[n:] - cs[:-n]; k = int(np.argmin(e))
    return (i0 + k + n / 2) / SR, 10 * np.log10(e[k] / n + 1e-12)


for i, wd in enumerate(words):
    s, e = wd["start"], wd["end"]
    if i > 0:
        gap = s - words[i - 1]["end"]
        target = SCENE_EXTRA.get(i, SCENE_GAP) if i in SCENE_START else STRETCH.get(i, LINE_GAP)
        if wd["word"] in SPECIAL and wd["word"] not in used_special:
            target = SPECIAL[wd["word"]]; used_special.add(wd["word"])
        target = GAP.get(i, target)
        if gap < target and (i in SCENE_START or i in STRETCH or i in GAP):
            # stretch a pause: insert silence at its quietest point (words untouched)
            mid, lvl = quietest(words[i - 1]["end"], s)
            print(f"  stretch before {i}:{wd['word']:<10} {gap:.2f} -> {target:.2f} s, cut point at {lvl:.0f} dBFS")
            take(cursor, mid, fade_out=True); cursor = mid
            pad = np.zeros(int((target - gap) * SR), np.float32)
            out.append(pad); t_out += len(pad) / SR; fade_in = True
        if gap > target:
            # keep KEEP s after the previous word and KEEP s before this one, drop the middle
            a = words[i - 1]["end"] + KEEP; b = s - KEEP
            drop = gap - target
            mid = (a + b) / 2
            c0, c1 = mid - drop / 2, mid + drop / 2
            take(cursor, c0); cursor = c1
    # word start in the output timeline
    res.append({"i": i, "word": wd["word"], "start": round(t_out + (s - cursor), 3), "end": round(t_out + (e - cursor), 3)})
take(cursor, len(pcm) / SR)
out.append(np.zeros(int(TAIL * SR), np.float32))
vo = np.concatenate(out)
with wave.open(os.path.join(ROOT, "media", "audio", "vo-timed.wav"), "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(vo, -1, 1) * 32767).astype(np.int16).tobytes())
dur = round(len(vo) / SR, 3)
assert all(r["end"] > r["start"] for r in res), "zero-length word"
assert abs(sum(r["end"] - r["start"] for r in res) - sum(w["end"] - w["start"] for w in words)) < 0.01, "a word got cut"
json.dump({"duration": dur, "words": res}, open(os.path.join(ROOT, "src", "words.json"), "w", encoding="utf8"), indent=0)
print(f"vo-timed.wav {dur}s, {len(res)} words")
print(" ".join(f"{r['i']}:{r['word']}@{r['start']}" for r in res))
