"""Cut a story's voiceover into timed beats (one per line of 'voiceover script.txt').

Reads `voiceover script.txt` (tagged beats, blank line = paragraph) and `voiceover.json` (word timings, same word
order) and writes `beats.json`: [{i, ch, par, w0, start, end, text}] (w0 = index of the beat's first word in `words.json`) with times in seconds, plus `beats.tsv` for reading.
Chapters come from `chapters.txt` ("m:ss Title" per line).

Usage: python -I -X utf8 vo_beats.py "<story folder>"
"""
import json, os, re, sys


def main(folder):
    script = open(os.path.join(folder, "voiceover script.txt"), encoding="utf8").read()
    words = []
    for w in json.load(open(os.path.join(folder, "voiceover.json"), encoding="utf8"))["words"]:
        # Azure sometimes times two script words as one entry ("in 1991."): split it so tokens line up 1:1, sharing
        # the time by how long each part takes to say (a year like 1991 is ~5 syllables, "in" is 1)
        parts = w["word"].split()
        wt = [max(1.0, sum(2.5 if c.isdigit() else 1.0 for c in p if c.isalnum())) for p in parts]
        t, span = w["start"], w["end"] - w["start"]
        for part, k in zip(parts, wt):
            d = span * k / sum(wt)
            words.append({**w, "word": part, "start": t, "end": t + d})
            t += d
    chapters = []
    for line in open(os.path.join(folder, "chapters.txt"), encoding="utf8"):
        m = re.match(r"(\d+):(\d+)\s+(.*)", line.strip())
        if m:
            chapters.append((int(m[1]) * 60 + int(m[2]), m[3]))

    beats, par, wi = [], 0, 0
    for raw in script.splitlines():
        line = raw.strip()
        if not line:
            par += 1
            continue
        text = re.sub(r"^\[[^\]]*\]\s*", "", line)
        # Azure times "contract—signed" as two words ("contract—", "signed"): split script tokens after an em dash too
        toks = [t for t in re.split(r"\s+|(?<=—)", text) if t]
        n = len(toks)
        ws = words[wi : wi + n]
        if len(ws) != n:
            sys.exit(f"ran out of words at beat {len(beats)}: {text!r}")
        # sanity: first word should match (ignore punctuation/case)
        norm = lambda s: re.sub(r"[^\w]", "", s.lower())
        if norm(ws[0]["word"]) != norm(toks[0]):
            print(f"warn: beat {len(beats)} starts with {ws[0]['word']!r}, script has {toks[0]!r}")
        for w, tok in zip(ws, toks):
            w["text"] = tok  # the script's spelling of the word (for lip-sync)
        wi += n
        start, end = ws[0]["start"], ws[-1]["end"]
        ch = max(i for i, (t, _) in enumerate(chapters) if t <= start + 0.5) if chapters else 0
        beats.append({"i": len(beats), "ch": ch, "par": par, "w0": wi - n, "start": round(start, 3), "end": round(end, 3), "text": text})
    if wi != len(words):
        print(f"warn: {len(words) - wi} words left over")
    json.dump(beats, open(os.path.join(folder, "beats.json"), "w", encoding="utf8"), ensure_ascii=False, indent=0)
    # compact word timings [[start, end, word], ...] (host lip-sync, music ducking, word-level shot cuts)
    json.dump([[round(w["start"], 3), round(w["end"], 3), w.get("text", w["word"])] for w in words], open(os.path.join(folder, "words.json"), "w"), separators=(",", ":"))
    with open(os.path.join(folder, "beats.tsv"), "w", encoding="utf8") as f:
        for b in beats:
            f.write(f"{b['i']}\t{b['ch']}\t{b['start']:.2f}\t{b['end']:.2f}\t{b['text']}\n")
    print(f"{len(beats)} beats, {len(words)} words, last ends {beats[-1]['end']:.2f}s")


if __name__ == "__main__":
    main(sys.argv[1])
