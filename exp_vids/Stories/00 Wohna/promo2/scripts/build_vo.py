"""Tighten the Azure VO pauses (the brief is 30 s) without touching any word, add a short lead-in and an end-card tail.
Writes media/audio/vo-timed.wav and src/words.json.      python -X utf8 scripts/build_vo.py"""
import json, os, wave
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR = 48000
LEAD, TAIL = 0.3, 1.9
SCENE_GAP, LINE_GAP, KEEP = 0.85, 0.45, 0.10    # target pause lengths; KEEP = silence kept next to each word
SPECIAL = {"a": 0.80}                            # "But first... a home!" comic beat (first match only)
SCENE_START = {12, 21, 32, 41, 51, 53, 56}
STRETCH = {2: 0.6, 4: 0.6, 15: 0.75, 18: 0.75}   # + "Set your budget." / "Find your type." get room on the search screen
SCENE_EXTRA = {21: 1.2}   # longer break before "Found a match?" (search -> listing)   # hook cuts ("New job?", "New chapter together?") get a little more room   # word indices where a new shot starts: pause = SCENE_GAP (stretched if shorter)

with wave.open(os.path.join(ROOT, "media", "audio", "vo-raw.wav")) as w:
    sr = w.getframerate(); ch = w.getnchannels()
    pcm = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32).reshape(-1, ch).mean(1) / 32768
assert sr == SR, sr
words = json.load(open(os.path.join(ROOT, "vo", "vo.json"), encoding="utf8"))["words"]

out = [np.zeros(int(LEAD * SR), np.float32)]
res, t_out, cursor, used_special = [], LEAD, 0.0, set()
for i, wd in enumerate(words):
    s, e = wd["start"], wd["end"]
    if i > 0:
        gap = s - words[i - 1]["end"]
        target = SCENE_EXTRA.get(i, SCENE_GAP) if i in SCENE_START else STRETCH.get(i, LINE_GAP)
        if wd["word"] in SPECIAL and wd["word"] not in used_special:
            target = SPECIAL[wd["word"]]; used_special.add(wd["word"])
        if gap < target and (i in SCENE_START or i in STRETCH):
            # stretch a short scene break: insert silence in the middle of the pause (words untouched)
            mid = (words[i - 1]["end"] + s) / 2
            seg = pcm[int(cursor * SR):int(mid * SR)]
            out.append(seg); t_out += len(seg) / SR; cursor = mid
            pad = np.zeros(int((target - gap) * SR), np.float32)
            out.append(pad); t_out += len(pad) / SR
        if gap > target:
            # keep KEEP s after the previous word and KEEP s before this one, drop the middle
            a = words[i - 1]["end"] + KEEP; b = s - KEEP
            drop = gap - target
            mid = (a + b) / 2
            c0, c1 = mid - drop / 2, mid + drop / 2
            seg = pcm[int(cursor * SR):int(c0 * SR)]
            out.append(seg); t_out += len(seg) / SR; cursor = c1
    # word start in the output timeline
    res.append({"i": i, "word": wd["word"], "start": round(t_out + (s - cursor), 3), "end": round(t_out + (e - cursor), 3)})
seg = pcm[int(cursor * SR):]
out.append(seg)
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
