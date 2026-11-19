"""Turn a Quill & Kingdom 'Story Script.txt' into the narrator's 'voiceover script.txt'.

One beat per line with a delivery tag (tools/tts.mjs TAGS), paragraphs kept (blank line = paragraph pause),
chapter headings ('## …') dropped. Tags: questions -> [tense curiosity]; lines from the story's wry list ->
[wry humor]; deaths/wars -> [dramatic]; 'Remember…' -> [thoughtful reflection]; the rest -> [confident].
Never 'sad' or 'whisper' (user rules: no slow robotic delivery).

Usage: python -I -X utf8 vo_format.py "<story folder>" [--wry wry.txt]
"""
import os, re, sys

GRAVE = re.compile(r"\b(killed|kill|died|dead|death|famine|starved|murdered|shot|executed|genocide|massacre|terror|"
                   r"burned|destroyed|tortured|bomb|invasion|catastrophe|disaster)\b", re.I)
CAPS = re.compile(r"\b[A-Z]{2,}\b")
STRETCH = re.compile(r"(\w)\1\1")


def sentences(par):
    # split after . ! ? when followed by a space and a capital/quote/digit
    parts = re.split(r"(?<=[.!?])\s+(?=[A-Z0-9\"“'])", par.strip())
    return [p.strip() for p in parts if p.strip()]


def beats(par):
    out, buf = [], ""
    for s in sentences(par):
        cand = (buf + " " + s).strip() if buf else s
        # merge very short sentences ("Then Vladimir.") into one beat, but keep beats under ~28 words
        if buf and len(buf.split()) < 5 and len(cand.split()) <= 28:
            buf = cand
            continue
        if buf:
            out.append(buf)
        buf = s
    if buf:
        out.append(buf)
    return out


def tag(beat, wry, last_par):
    if any(w.lower() in beat.lower() for w in wry):
        return "wry humor"
    if beat.rstrip().endswith("?"):
        return "tense curiosity"
    if beat.lower().startswith("remember") or last_par:
        return "thoughtful reflection"
    if GRAVE.search(beat):
        return "dramatic"
    return "confident"


def main():
    folder = sys.argv[1]
    wry_file = sys.argv[sys.argv.index("--wry") + 1] if "--wry" in sys.argv else os.path.join(folder, "wry.txt")
    wry = [l.strip() for l in open(wry_file, encoding="utf-8") if l.strip()] if os.path.exists(wry_file) else []
    text = open(os.path.join(folder, "Story Script.txt"), encoding="utf-8").read()
    pars = [p for p in re.split(r"\n\s*\n", text) if p.strip() and not p.strip().startswith("##")]
    reflective_from = len(pars) - 3  # the last three paragraphs (answer + both memories + ending) are reflective
    lines, problems = [], []
    for i, p in enumerate(pars):
        last = i >= reflective_from and not p.strip().startswith("Next time")
        for b in beats(p):
            for w in CAPS.findall(b):
                if w not in ("KGB",):  # initialisms that are meant to be spelled out
                    problems.append(f"all-caps word '{w}': {b[:60]}")
            if STRETCH.search(b):
                problems.append(f"stretched word: {b[:60]}")
            lines.append(f"[{tag(b, wry, last)}] {b}")
        lines.append("")
    out = os.path.join(folder, "voiceover script.txt")
    open(out, "w", encoding="utf-8").write("\n".join(lines).strip() + "\n")
    words = sum(len(re.sub(r"^\[[^\]]+\]\s*", "", l).split()) for l in lines if l)
    counts = {}
    for l in lines:
        if l:
            t = l[1:l.index("]")]
            counts[t] = counts.get(t, 0) + 1
    print(f"{out}: {sum(1 for l in lines if l)} beats, {words} words; tags {counts}")
    for pr in problems:
        print("CHECK:", pr)


if __name__ == "__main__":
    main()
