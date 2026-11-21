"""Re-time the Azure VO: lead-in, a breath before "Follow" (the brand drop), and an end-card tail.
Writes media/audio/vo-timed.wav and BazingaReality/src/BazingaPromo/words.json (index = word number).
    python -X utf8 scripts/build_vo.py      (run from the story folder or anywhere)
"""
import json, os, wave
import numpy as np

STORY = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EXP = os.path.dirname(os.path.dirname(STORY))
SR = 48000
LEAD = 0.15
TAIL = 2.8  # hold the thank-you card, then a slow fade-out
THANKS_GAP = 0.7
# extra silence (s) inserted before word index -> seconds
# user, 2026-10-29 review: "everything is moving very fast, can't even read the bill" -> room before "Psychologists",
# 1.2 s to read the receipt before "Try this", a beat before "Want to understand", the breath before "Follow"
# then "it shouldn't feel like we are in a hurry ... it should be smooth": a little air before most lines
GAPS = {8: 0.25, 9: 0.35, 20: 0.4, 27: 0.4, 32: 1.2, 34: 0.3, 38: 0.2, 43: 0.4, 53: 0.4, 62: 0.4}

with wave.open(os.path.join(STORY, "vo", "vo.wav")) as w:
    assert w.getnchannels() == 1
    sr = w.getframerate()
    pcm = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
assert sr == SR, sr
words = json.load(open(os.path.join(STORY, "vo", "vo.json"), encoding="utf8"))["words"]

out, shifted, shift, cursor = [np.zeros(int(LEAD * SR), np.float32)], [], LEAD, 0
for i, wd in enumerate(words):
    if i in GAPS:
        # cut halfway through the existing pause so no breath or word tail is clipped
        cut = int((words[i - 1]["end"] + wd["start"]) / 2 * SR)
        out.append(pcm[cursor:cut]); cursor = cut
        out.append(np.zeros(int(GAPS[i] * SR), np.float32)); shift += GAPS[i]
    shifted.append({"i": i, "word": wd["word"], "start": round(wd["start"] + shift, 3), "end": round(wd["end"] + shift, 3)})
out.append(pcm[cursor:])
# closing "Thank you so much, for watching." (user review 2: "last three seconds nothing happens, at least say thank you
# and then fade out slowly") - its own Azure take (vo/thanks.wav), after a short pause; the video fades out in the tail
with wave.open(os.path.join(STORY, "vo", "thanks.wav")) as w:
    assert w.getframerate() == SR and w.getnchannels() == 1
    thanks = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
t0 = sum(len(x) for x in out) / SR + THANKS_GAP
out.append(np.zeros(int(THANKS_GAP * SR), np.float32))
out.append(thanks)
for wd in json.load(open(os.path.join(STORY, "vo", "thanks.json"), encoding="utf8"))["words"]:
    shifted.append({"i": len(shifted), "word": wd["word"], "start": round(wd["start"] + t0, 3), "end": round(wd["end"] + t0, 3)})
out.append(np.zeros(int(TAIL * SR), np.float32))
vo = np.concatenate(out)

os.makedirs(os.path.join(STORY, "media", "audio"), exist_ok=True)
with wave.open(os.path.join(STORY, "media", "audio", "vo-timed.wav"), "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(vo, -1, 1) * 32767).astype(np.int16).tobytes())
dur = round(len(vo) / SR, 3)
dst = os.path.join(EXP, "src", "BazingaPromo", "words.json")
os.makedirs(os.path.dirname(dst), exist_ok=True)
json.dump({"duration": dur, "words": shifted}, open(dst, "w", encoding="utf8"), indent=0)
assert all(w["end"] - w["start"] >= 0.03 for w in shifted), "zero-length word"
print(f"vo-timed.wav {dur}s, {len(shifted)} words")
for w in shifted:
    print(w["i"], w["word"], w["start"], w["end"], round(w["start"] * 30))
