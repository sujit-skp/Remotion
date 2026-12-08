"""Story 14 (pattern: Story 13): give the merged lines their sentence pause back. Run AFTER build-vo.py (it rewrites its outputs).

Three lines were merged with the next one so Azure stopped dropping their last words ("…behind it. In real life",
"…in the room. The exact opposite", "…or fight it. When a stressed coworker"); Azure then reads the two sentences with
almost no pause. This inserts PAD s of silence into the middle of the digital-silence stretch at each join and shifts
every later word time (voiceover.wav, voiceover.json; voiceover.srt is rebuilt the same way build-vo.py builds it).

    python -I -X utf8 scripts/pad-joins.py
"""
import array, json, re, wave
from pathlib import Path

STORY = Path(__file__).resolve().parents[1]
WAV = STORY / "media" / "audio" / "voiceover.wav"
JS = STORY / "voiceover.json"
PAD = 0.3
JOINS = [("it.", "Law"), ("audit.", "This")]

data = json.loads(JS.read_text(encoding="utf8"))
W = data["words"]
if data.get("padded"):
    raise SystemExit("already padded")
with wave.open(str(WAV), "rb") as f:
    sr = f.getframerate()
    a = array.array("h", f.readframes(f.getnframes()))

points = []
for i in range(len(W) - 1):
    if (W[i]["word"], W[i + 1]["word"]) in JOINS and W[i + 1]["start"] - W[i]["end"] < 0.15:
        # quietest 10 ms window between the end of the word and the start of the next (never before the word ends),
        # cut at the zero crossing nearest its centre
        lo, hi = int((W[i]["end"] - 0.03) * sr), int((W[i + 1]["start"] + 0.06) * sr)
        win = int(0.01 * sr)
        best = min(range(lo, hi - win, 24), key=lambda k: sum(v * v for v in a[k:k + win]))
        c = best + win // 2
        while c < hi and not (a[c - 1] <= 0 <= a[c] or a[c - 1] >= 0 >= a[c]):
            c += 1
        best = (c, 0)
        cut = best[0]
        points.append((cut, i))
        print(f"pad {PAD}s after '{W[i]['word']}' @ {cut / sr:.3f}s (quietest point)")
print(f"{len(points)} of {len(JOINS)} joins need a pause (the others already have one)")

pad = array.array("h", [0] * int(PAD * sr))
out = array.array("h")
prev = 0
for cut, _ in points:
    out.extend(a[prev:cut])
    out.extend(pad)
    prev = cut
out.extend(a[prev:])
with wave.open(str(WAV), "wb") as f:
    f.setnchannels(1); f.setsampwidth(2); f.setframerate(sr); f.writeframes(out.tobytes())

for n, (cut, i) in enumerate(points):
    t = cut / sr + n * PAD
    for w in W:
        if w["start"] >= t:
            w["start"] = round(w["start"] + PAD, 3)
            w["end"] = round(w["end"] + PAD, 3)
for s in data.get("segments", []):
    shift = sum(PAD for cut, _ in points if cut / sr < s["start"])
    s["start"] = round(s["start"] + shift, 3)
    s["end"] = round(s["end"] + shift + sum(PAD for cut, _ in points if s["start"] - shift <= cut / sr < s["end"]), 3)
data["duration"] = round(len(out) / sr, 3)
data["padded"] = [round(c / sr, 3) for c, _ in points]
JS.write_text(json.dumps(data, ensure_ascii=False), encoding="utf8")


def ts(s):
    ms = round(s * 1000)
    return f"{ms // 3600000:02}:{ms // 60000 % 60:02}:{ms // 1000 % 60:02},{ms % 1000:03}"


cues, cur = [], []
for w in W:
    cur.append(w)
    if re.search(r"[.?!]\"?$", w["word"]) or len(cur) >= 12:
        cues.append(cur); cur = []
if cur:
    cues.append(cur)
(STORY / "voiceover.srt").write_text("\n".join(f"{i}\n{ts(c[0]['start'])} --> {ts(c[-1]['end'])}\n{' '.join(x['word'] for x in c)}\n" for i, c in enumerate(cues, 1)), encoding="utf8")
print(f"done: {data['duration']:.2f} s")
