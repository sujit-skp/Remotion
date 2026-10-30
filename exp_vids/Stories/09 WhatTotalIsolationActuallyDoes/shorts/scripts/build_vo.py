"""Story 09 Shorts (promo-reel style): re-time each Short's Azure VO like Stories/00 Bazinga Promo/scripts/build_vo.py.
A short lead-in, a breath before every new line (more before "Why?" and the CTA), the shared closing
"Thank you so much, for watching." take from the promo (same narrator), and an end tail for the fade. Max 40 s.
    python -X utf8 "Stories/09 WhatTotalIsolationActuallyDoes/shorts/scripts/build_vo.py" 1     (or 2, 3; no arg = all)
Writes media/audio/shorts/sN/vo-timed.wav and exp_vids/src/IsolationShorts/sN-words.json (index = word number).
"""
import json, os, re, sys, wave
import numpy as np

SHORTS = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STORY = os.path.dirname(SHORTS)
EXP = os.path.dirname(os.path.dirname(STORY))
PROMO = os.path.join(EXP, "Stories", "00 Bazinga Promo", "vo")
SR = 48000
LEAD, MAX = 0.15, 40.0
# per Short: breath before each new script line, before "Why?", before the CTA, before the thank-you, end tail (s)
# (Short 3 is the longest script: tighter pauses keep it under 40 s)
P = {1: dict(line=0.4, why=0.25, cta=0.45, thanks=0.6, tail=2.4),
     2: dict(line=0.25, why=0.25, cta=0.45, thanks=0.6, tail=2.4),
     3: dict(line=0.08, why=0.15, cta=0.35, thanks=0.45, tail=2.1)}


def read(path):
    with wave.open(path) as w:
        assert w.getframerate() == SR and w.getnchannels() == 1, path
        return np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768


def build(n):
    d = os.path.join(SHORTS, f"s{n}")
    pcm = read(os.path.join(d, "vo.wav"))
    words = json.load(open(os.path.join(d, "vo.json"), encoding="utf8"))["words"]
    lines = [re.sub(r"^\[[^]]*\]\s*", "", l).strip() for l in open(os.path.join(d, "script.txt"), encoding="utf8") if l.strip()]
    # word index where each script line starts (match the line's first two words; Azure may split words differently)
    norm = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())
    starts, k = [], 0
    for line in lines:
        a, b = (norm(x) for x in line.split()[:2])
        while not (norm(words[k]["word"]) + norm(words[k + 1]["word"])).startswith(a + b):  # Azure merges "In 1962,"
            k += 1
        starts.append(k)
        k += 1
    p = P[n]
    gaps = {i: p["line"] for i in starts[1:]}
    gaps[starts[-1]] = p["cta"]
    for i, w in enumerate(words):
        if w["word"].startswith("Why"):
            gaps[i] = max(gaps.get(i, 0), p["why"])
    out, shifted, shift, cursor = [np.zeros(int(LEAD * SR), np.float32)], [], LEAD, 0
    for i, wd in enumerate(words):
        if i in gaps:
            cut = int((words[i - 1]["end"] + wd["start"]) / 2 * SR)  # cut mid-pause: no breath or tail clipped
            out.append(pcm[cursor:cut]); cursor = cut
            out.append(np.zeros(int(gaps[i] * SR), np.float32)); shift += gaps[i]
        shifted.append({"i": i, "word": wd["word"], "start": round(wd["start"] + shift, 3), "end": round(wd["end"] + shift, 3)})
    out.append(pcm[cursor:])
    t0 = sum(len(x) for x in out) / SR + p["thanks"]
    out.append(np.zeros(int(p["thanks"] * SR), np.float32))
    out.append(read(os.path.join(PROMO, "thanks.wav")))
    for wd in json.load(open(os.path.join(PROMO, "thanks.json"), encoding="utf8"))["words"]:
        shifted.append({"i": len(shifted), "word": wd["word"], "start": round(wd["start"] + t0, 3), "end": round(wd["end"] + t0, 3)})
    out.append(np.zeros(int(p["tail"] * SR), np.float32))
    vo = np.concatenate(out)
    dur = round(len(vo) / SR, 3)
    assert dur <= MAX, f"s{n}: {dur}s > {MAX}s"
    assert all(w["end"] - w["start"] >= 0.03 for w in shifted), "zero-length word"
    dst_a = os.path.join(STORY, "media", "audio", "shorts", f"s{n}", "vo-timed.wav")
    os.makedirs(os.path.dirname(dst_a), exist_ok=True)
    with wave.open(dst_a, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((np.clip(vo, -1, 1) * 32767).astype(np.int16).tobytes())
    dst_w = os.path.join(EXP, "src", "IsolationShorts", f"s{n}-words.json")
    os.makedirs(os.path.dirname(dst_w), exist_ok=True)
    json.dump({"duration": dur, "lineStarts": starts, "words": shifted}, open(dst_w, "w", encoding="utf8"), indent=0)
    speech = sum(w["end"] - w["start"] for w in shifted)
    print(f"s{n}: vo-timed.wav {dur}s, {len(shifted)} words, {len(shifted) / (shifted[-1]['end'] - shifted[0]['start']) * 60:.0f} wpm overall")


for n in ([int(sys.argv[1])] if len(sys.argv) > 1 else [1, 2, 3]):
    build(n)
