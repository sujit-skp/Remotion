"""Story 17: insert the script's silent holds into the narrated voice track (word timings shifted with it), so every
`at()` anchor in the film code already includes them.
  1. after "Ready?"                                   11.5 s  the 11-second master plays once
  2. after "Let's play just the sound you heard…"       6.5 s  impact, hubcap, tray: once at speed, once spaced apart
  3. after "What colour was the umbrella?"             14.5 s  3 quiet seconds + the untouched 11-second master replay
Each hold goes in the middle of the pause after the sentence.
In : media/audio/voiceover.wav + voiceover.json (scripts/build-vo.py)
Out: media/audio/witness-voice.wav + voiceover-holds.json (+ "holds": [{at, dur, after}])

    python -I -X utf8 scripts/add-holds.py
"""
import json, re, wave
from pathlib import Path

STORY = Path(__file__).resolve().parents[1]
HOLDS = [("Ready?", 11.5), ("Let's play just the sound you heard at the start.", 6.5), ("What colour was the umbrella?", 14.5)]
SR = 48000

data = json.loads((STORY / "voiceover.json").read_text(encoding="utf8"))
words = data["words"]
norm = lambda s: re.sub(r"[^a-z0-9]+", " ", s.lower()).split()
toks = [norm(w["word"]) for w in words]
flat = [(i, t) for i, ts in enumerate(toks) for t in ts]

cuts = []
for phrase, dur in HOLDS:
    want = norm(phrase)
    hit = None
    for k in range(len(flat) - len(want) + 1):
        if [t for _, t in flat[k:k + len(want)]] == want:
            hit = flat[k + len(want) - 1][0]
            break
    assert hit is not None, phrase
    a, b = words[hit]["end"], words[hit + 1]["start"]
    assert b - a > 0.2, f"no pause after {phrase!r}: {a:.2f}-{b:.2f}"
    cuts.append({"at": round((a + b) / 2, 3), "dur": dur, "after": phrase, "word": hit})

with wave.open(str(STORY / "media" / "audio" / "voiceover.wav"), "rb") as w:
    assert w.getframerate() == SR and w.getnchannels() == 1 and w.getsampwidth() == 2
    pcm = w.readframes(w.getnframes())
out, last, shift = [], 0, 0.0
for c in cuts:
    i = round(c["at"] * SR) * 2
    out += [pcm[last:i], b"\0\0" * round(c["dur"] * SR)]
    last = i
out.append(pcm[last:])
total = sum(len(x) for x in out) / 2 / SR
with wave.open(str(STORY / "media" / "audio" / "witness-voice.wav"), "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(b"".join(out))

held, holds = [], []
for k, w_ in enumerate(words):
    s = sum(c["dur"] for c in cuts if c["word"] < k)
    held.append({**w_, "start": round(w_["start"] + s, 3), "end": round(w_["end"] + s, 3)})
s = 0.0
for c in cuts:
    holds.append({"at": round(c["at"] + s, 3), "dur": c["dur"], "after": c["after"]})
    s += c["dur"]
(STORY / "voiceover-holds.json").write_text(json.dumps({**data, "duration": round(total, 3), "holds": holds, "words": held}, ensure_ascii=False), encoding="utf8")
for h in holds:
    print(f"hold {h['dur']:>5.1f} s at {h['at']:8.3f}  after {h['after']!r}")
print(f"witness-voice.wav {total / 60:.2f} min ({total:.2f} s), {len(held)} words")
