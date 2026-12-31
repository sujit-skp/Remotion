"""Quill story (16 Baltic Fleet; copied from 15 Persia): after tts.mjs — check the word timings against the script, repair zero-length words, write chapters.txt.

1. Every script token must be in voiceover.json in order (difflib ratio printed).
2. Zero-length words (Azure sometimes gives the last words of a request no duration): spread them evenly between the
   previous word's end and the next word's start (or +0.3 s per word). The original stays in voiceover.raw.json, and
   the spots are written to vo-zero-check.json for tools/vo_spot_check.mjs (speech-to-text proof they are heard).
3. chapters.txt: the start of the first beat of each "## " section of Story Script.txt.

Usage: python -I -X utf8 vo_post.py   (run inside the story folder)
"""
import difflib, json, os, re, shutil

vo = json.load(open("voiceover.json", encoding="utf-8"))
if not os.path.exists("voiceover.raw.json"):
    shutil.copy("voiceover.json", "voiceover.raw.json")
W = vo["words"]
norm = lambda s: re.sub(r"[^a-z0-9']", "", s.lower())

script = open("voiceover script.txt", encoding="utf-8").read()
tokens = [t for line in script.splitlines() for t in re.sub(r"^\[[^\]]*\]\s*", "", line.strip()).replace("—", "— ").split()]
heard = [p for w in W for p in w["word"].split()]
ratio = difflib.SequenceMatcher(None, [norm(t) for t in tokens], [norm(t) for t in heard], autojunk=False).ratio()
print(f"script tokens {len(tokens)}  timing tokens {len(heard)}  ratio {ratio:.4f}")

zero, spots = [], []
i = 0
while i < len(W):
    if W[i]["end"] - W[i]["start"] < 0.02:
        j = i
        while j < len(W) and W[j]["end"] - W[j]["start"] < 0.02:
            j += 1
        a = W[i - 1]["end"] if i else 0.0
        b = W[j]["start"] if j < len(W) else a + 0.3 * (j - i)
        if j < len(W) and b - a < 0.08 * (j - i) and i:  # no room: take it from the end of the previous word, never overlap the next one
            p = W[i - 1]; a = p["end"] = max(p["start"] + 0.5 * (p["end"] - p["start"]), min(p["end"], b) - 0.08 * (j - i))
        elif b - a < 0.15 * (j - i) and j >= len(W):
            b = a + 0.3 * (j - i)
        n = j - i
        for k in range(i, j):
            W[k]["start"] = a + (b - a) * (k - i) / n
            W[k]["end"] = a + (b - a) * (k - i + 1) / n
        seg = W[max(0, i - 8):min(len(W), j + 2)]
        spots.append({"start": seg[0]["start"], "end": seg[-1]["end"], "text": " ".join(w["word"] for w in seg), "zero": " ".join(w["word"] for w in W[i:j])})
        zero.append((i, j))
        i = j
    else:
        i += 1
print(f"zero-length runs repaired: {len(zero)} ({sum(j - i for i, j in zero)} words)")
json.dump(vo, open("voiceover.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
json.dump(spots, open("vo-zero-check.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)

# chapters: first spoken line of each section -> its first word's time
story = open("Story Script.txt", encoding="utf-8").read()
secs = re.split(r"^## (.*)$", story, flags=re.M)
heads = [(secs[k].split(". ", 1)[1], secs[k + 1].strip().replace("—", "— ").split()[:6]) for k in range(1, len(secs), 2)]
flat = [(norm(p), w) for w in W for p in w["word"].split()]
out, pos = [], 0
for title, first in heads:
    key = [norm(x) for x in first]
    for q in range(pos, len(flat) - len(key)):
        if [flat[q + r][0] for r in range(len(key))] == key:
            t = 0 if not out else flat[q][1]["start"]
            out.append(f"{int(t // 60)}:{int(t % 60):02d} {title}")
            pos = q + 1
            break
    else:
        raise SystemExit(f"chapter not found: {title}")
open("chapters.txt", "w", encoding="utf-8").write("\n".join(out) + "\n")
print("\n".join(out))
print(f"end {W[-1]['end']:.1f} s; words/min {len(heard) / (W[-1]['end'] / 60):.0f}")
