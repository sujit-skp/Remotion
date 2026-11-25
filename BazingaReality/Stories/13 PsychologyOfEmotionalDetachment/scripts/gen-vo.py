"""Story 13: voiceover script from the user's story file, word for word (the story is NOT edited — user, 2026-11-25).

  python -I -X utf8 scripts/gen-vo.py "<story folder>"

Reads `Psychology of Emotional Detachment.md` (PART 3 only), drops the visual cues and the ACT headings (those are
on-screen chapter banners), speaks the Hook/Law/Scenario headings as short title lines, strips markdown, and writes
`voiceover script.txt`: one sentence per line with a delivery tag, a blank line between paragraphs, and `# SEG n <name>`
markers (one Azure call per segment, ~2–4 min each). Only pronunciation-level changes are made (listed in SAY).
"""
import re
import sys
from pathlib import Path

story = Path(sys.argv[1])
src = (story / "Psychology of Emotional Detachment.md").read_text(encoding="utf-8").splitlines()
start = next(i for i, l in enumerate(src) if l.startswith("## PART 3"))
src = src[start + 1:]

# pronunciation only (what Azure reads); the meaning and wording stay the user's
SAY = [
    (r"—the dACC—", ", the D A C C, "),
    (r"\bdACC\b", "D A C C"),
    (r"(\w)—(\w)", r"\1, \2"),          # em dashes → comma pauses
    (r"\s*—\s*", ", "),
    (r"10:42 PM", "ten forty-two P M"),
    (r"10:42", "ten forty-two"),
    (r"4:15 PM", "four fifteen P M"),
    (r"\b10%", "ten percent"),
    (r"\bfMRI\b", "f M R I"),
    (r"Özlem", "Ozlem"),
]

# tag per section (default) — individual paragraphs override below by their first words
SECTION_TAG = {
    "ACT I": "quiet intensity", "ACT II": "thoughtful reflection", "ACT III": "thoughtful reflection",
    "ACT IV": "thoughtful reflection", "Mid-Video": "warm encouragement", "ACT V": "thoughtful reflection",
    "ACT VI": "confident", "ACT VII": "quiet intensity", "ACT VIII": "calm wonder",
}
PARA_TAG = [
    ("It took six words", "quiet intensity"),
    ("Maybe it was a text", "thoughtful reflection"),
    ("And yet, within four seconds", "tense curiosity"),
    ("You have met someone", "calm wonder"),
    ("Both of those assumptions", "dramatic"),
    ("In fact, most of the advice", "tense curiosity"),
    ("Over the next thirty-five", "confident"),
    ("One honest warning", "quiet intensity"),
    ("Let's start where", "calm wonder"),
    ("That is not how human hardware", "confident"),
    ("In 2003, neuroscientists", "calm wonder"),
    ("No screaming", "wry humor"),
    ("Yet when the researchers", "tense curiosity"),
    ("And it gets even faster", "tense curiosity"),
    ("In 1996", "calm wonder"),
    ("Now think about what", "confident"),
    ("Your boss wants", "wry humor"),
    ("And here is the quiet tragedy", "quiet intensity"),
    ("Look back over", "quiet intensity"),
    ("Before we build that space", "tense curiosity"),
    ("Scroll through social", "wry humor"),
    ("\"Never care", "wry humor"),
    ("It looks powerful", "wry humor"),
    ("In 2003, Stanford", "calm wonder"),
    ("If the internet's", "tense curiosity"),
    ("The exact opposite", "dramatic"),
    ("Not only did", "tense curiosity"),
    ("Read that again", "quiet intensity"),
    ("Here is the clean difference", "confident"),
    ("True emotional detachment is reinforced", "confident"),
    ("Indifference says", "confident"),
    ("Now ask yourself", "tense curiosity"),
    ("Because before you can stand", "quiet intensity"),
    ("Hook ", "confident"), ("Law ", "confident"), ("Scenario ", "confident"),
    ("We call this the", "confident"),
    ("But test yourself", "quiet intensity"),
    ("And the worst part", "quiet intensity"),
    ("And an urgent", "tense curiosity"),
    ("You let them keep it", "calm wonder"),
    ("Letting someone be wrong", "warm encouragement"),
    ("Have you ever walked", "tense curiosity"),
    ("Let's be surgically", "confident"),
    ("High differentiation", "warm encouragement"),
    ("Listen to the difference", "thoughtful reflection"),
    ("When you detach from the", "warm encouragement"),
    ("Pause right here", "warm encouragement"),
    ("Detachment is not stopping", "confident"),
    ("Here are the five laws", "confident"),
    ("Silence is not weakness", "confident"),
    ("Science points", "tense curiosity"),
    ("In 2007, UCLA", "calm wonder"),
    ("The instant they put", "calm wonder"),
    ("Venting sounds like", "wry humor"),
    ("Feel the instant shift", "calm wonder"),
    ("In 2012, psychologists", "calm wonder"),
    ("The results were dramatic", "tense curiosity"),
    ("Think about how effortlessly", "wry humor"),
    ("Why are you a genius", "wry humor"),
    ("Ninety percent of the nonsense", "wry humor"),
    ("This is the law", "quiet intensity"),
    ("Other people's unmanaged", "confident"),
    ("Here is where the magic", "calm wonder"),
    ("If you refuse to pick up", "confident"),
    ("In 1966", "calm wonder"),
    ("Here is a hard truth", "quiet intensity"),
    ("Read that again, this is the piece", "quiet intensity"),
    ("Theory sounds clean", "wry humor"),
    ("The Hooked Response", "tense curiosity"),
    ("The Unbothered Move", "calm wonder"),
    ("Why It Works", "confident"),
    ("They will not say", "wry humor"),
    ("They will say you've", "quiet intensity"),
    ("And for a little while", "quiet intensity"),
    ("Do not mistake", "warm encouragement"),
    ("You are not losing real", "warm encouragement"),
    ("Because here is the strange paradox", "calm wonder"),
    ("When you aren't secretly", "warm encouragement"),
    ("Nearly two thousand", "calm wonder"),
    ("Now picture that same", "thoughtful reflection"),
    ("You feel the faint", "warm encouragement"),
    ("Because you finally do", "quiet intensity"),
    ("Let them knock", "confident"),
    ("Before you close this video", "warm encouragement"),
    ("And if this video", "warm encouragement"),
    ("Subscribe and turn", "warm encouragement"),
]

# a new Azure segment starts at these headings / paragraphs (keeps each call ~2–4 min)
SEG_AT = ["ACT I", "Before we build that space", "ACT II:", "And it gets even faster", "Now think about what",
          "ACT III", "Here is the clean difference", "Hook One", "Hook Two", "Hook Three", "Hook Four",
          "Mid-Video", "ACT V", "Law One", "Law Two", "Law Three", "Law Four", "Law Five", "ACT VI",
          "Scenario Two", "Scenario Three", "ACT VII", "Second: ", "ACT VIII", "Before you close this video"]


def clean(t):
    t = re.sub(r"\*\*\*(.+?)\*\*\*", r"\1", t)
    t = re.sub(r"\*\*(.+?)\*\*", r"\1", t)
    t = re.sub(r"\*(.+?)\*", r"\1", t)
    t = t.replace("“", '"').replace("”", '"').replace("’", "'")
    for a, b in SAY:
        t = re.sub(a, b, t)
    t = re.sub(r"\s+", " ", t).strip()
    t = re.sub(r",\s*([.?!,:])", r"\1", t)
    return t


def sentences(p):
    # split after . ? ! (also when followed by a closing quote), keep quotes together
    parts = re.split(r'(?<=[.?!])"?\s+(?=["A-Z(])', p)
    out = []
    for s in re.findall(r'.+?(?:[.?!]"?(?=\s+["A-Z(]|$)|$)', p):
        s = s.strip()
        if s:
            out.append(s)
    return out or parts


segs, cur, section, tag = [], None, "", "thoughtful reflection"
seg_names = []


def new_seg(name):
    global cur
    cur = []
    segs.append(cur)
    seg_names.append(name)


para = []


def flush():
    global para
    if not para:
        return
    text = clean(" ".join(para))
    para = []
    if not text:
        return
    t = SECTION_TAG.get(section, "thoughtful reflection")
    for k, v in PARA_TAG:
        if text.startswith(k):
            t = v
            break
    if any(text.startswith(k) for k in SEG_AT) or cur is None:
        new_seg(text[:40])
    cur.append([f"[{t}] {s}" for s in sentences(text)])


for line in src:
    s = line.rstrip()
    st = s.strip()
    if st.startswith(">") or st == "---" or st.startswith("## "):
        flush()
        continue
    m = re.match(r"^### (ACT [IVX]+):", st)
    if m:
        flush()
        section = m.group(1)
        new_seg(section)
        continue
    m = re.match(r"^#### (.+)$", st)
    if m:
        flush()
        head = m.group(1)
        if head.startswith("Mid-Video"):
            section = "Mid-Video"
            new_seg("Mid-Video")
            continue
        head = re.sub(r"\s*\(.*?\)", "", head)          # "(Separate Signal From Projection)" etc. stay on screen
        head = re.sub(r"^(Hook|Law|Scenario) (\w+): ", r"\1 \2. ", head)
        head = head.replace("90-Second", "Ninety-Second")
        new_seg(head[:40])
        cur.append([f"[confident] {clean(head)}."])
        continue
    if not st:
        flush()
        continue
    st = re.sub(r"^\d+\.\s+", "", st)                     # numbered questions: spoken without "1."
    st = re.sub(r"^-\s+", "", st)                          # bullets
    st = re.sub(r"^\s*-\s+", "", st)
    # scenario bullets "**The Hooked Response:** text" → own paragraph
    if re.match(r"^\*\*(The Hooked Response|The Unbothered Move|Why It Works):\*\*", st) or re.match(r"^\*\*(Signal|Noise)\*\*", st):
        flush()
    if s.startswith("  - ") or s.startswith("   "):
        flush()
    if st.startswith("*") and st.endswith("*") and not st.startswith("**") and section in ("ACT V", "ACT VIII"):
        flush()
    para.append(st)
flush()

segs = [s for s in segs if s]
seg_names = [n for n, s in zip(seg_names, segs)]
out = []
for i, s in enumerate(segs):
    out.append(f"# SEG {i}")
    out.append("\n\n".join("\n".join(p) for p in s))
(story / "voiceover script.txt").write_text("\n\n".join(out) + "\n", encoding="utf-8")

allw = " ".join(re.sub(r"^\[[^\]]+\]\s*", "", l) for s in segs for p in s for l in p)
print(f"segments: {len(segs)} | lines: {sum(len(p) for s in segs for p in s)} | words: {len(allw.split())}"
      f" | ≈ {len(allw.split()) / 150:.1f} min at 150 wpm")
for i, s in enumerate(segs):
    w = len(" ".join(re.sub(r'^\[[^\]]+\]\s*', '', l) for p in s for l in p).split())
    print(f"  seg{i:02}: {w:4} words ≈ {w / 150:.1f} min · {re.sub(r'^\[[^\]]+\]\s*', '', s[0][0])[:50]}")
bad = sorted({w for w in re.findall(r"[A-Za-z]+", allw) if (len(w) > 1 and w.isupper() and w not in {"PM", "UCLA", "A", "C", "D", "M", "R", "I", "OK"})
              or re.search(r"([a-zA-Z])\1\1", w)})
print("caps/stretched spoken words:", bad or "none")
print("leftover markdown/odd chars:", sorted(set(re.findall(r"[*_#>\[\]|`—]", allw))) or "none")
