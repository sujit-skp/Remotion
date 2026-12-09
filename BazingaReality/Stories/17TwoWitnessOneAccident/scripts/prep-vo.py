"""Story 17 (pattern: Story 16 tag-script.py + gen-vo.py in one step).
17TwoWitnessOneAccident.md (the user's script, untouched) -> `story script.txt` (one spoken paragraph per line with a
delivery [tag]; `## ` section headings kept as banner lines, not spoken) -> `voiceover script.txt` (one sentence per
line, `# SEG n` every ~380 words at a paragraph edge, always at a section edge).
Spoken = plain paragraphs only: headings, `>` visual notes and everything from "## Production notes" on are skipped.

    python -I -X utf8 scripts/prep-vo.py
"""
import re
from pathlib import Path

STORY = Path(__file__).resolve().parents[1]
SRC = STORY / "17TwoWitnessOneAccident.md"

# section default tags
SECTION_TAG = {
    "You have one look": "tense curiosity",
    "The first ninety seconds": "calm wonder",
    "The parts you supplied for free": "calm wonder",
    "A single word gets a speedometer": "calm wonder",
    "Two signatures, one source": "calm wonder",
    "Neil gets a turn": "calm wonder",
    "How certainty travels backwards": "thoughtful reflection",
    "Listen to the crash again": "quiet intensity",
    "The version that survives": "thoughtful reflection",
}
# paragraph overrides: (regex on the paragraph's start, tag)
OVERRIDE = [
    (r"^(Would you sign|Ready\?|Now a very specific|Keep that answer|Let.s stop everybody|Where did you get|"
     r"Here.s the tiny jump|Did you picture|Did you catch|Hold on\.|Was he looking at his phone|What would you write|"
     r"Now for your yellow|And one question|Which brings us back)", "tense curiosity"),
    (r"^(Again\.|That little word|Neil objects|You.d be fairly|That.s excellent news|Bea hears that|"
     r"We could make either|You.d probably like|Lovely feeling|There.s a nice way|Neil would like|I.m with them|"
     r"And borrowing|If I play that last|There goes the tray|At the depot|You might find a detail)", "wry humor"),
    (r"^(You can borrow|Try it with something|Maybe he.ll remember|If you got both)", "warm encouragement"),
    (r"^(The best answer|I couldn.t see his hands|One last thing|If somebody asks you tomorrow|There.s no little notification)",
     "quiet intensity"),
]
SAY = [
    (r"\bBea\b", "Bee"),          # Azure may read "Bea" as "bay-a"
    (r"picked it up from your own film", "picked it up, from your own film"),  # Andrew HD skipped "your own film" 10/10 times without the comma
    (r"[‘’]", "'"),
    (r"[“”]", '"'),
    (r"\s*—\s*", ", "),
]
TARGET = 70

paras, sec = [], None
for ln in SRC.read_text(encoding="utf8").splitlines():
    s = ln.strip()
    if s.startswith("## Production notes"):
        break
    if s.startswith("## "):
        sec = s[3:].strip()
        paras.append(("##", sec))
        continue
    if not s or s.startswith("#") or s.startswith(">"):
        continue
    tag = SECTION_TAG[sec]
    for rx, t in OVERRIDE:
        if re.match(rx, s.replace("’", "'")):
            tag = t
            break
    paras.append((tag, s))

(STORY / "story script.txt").write_text(
    "\n".join(f"## {t}" if k == "##" else f"[{k}] {t}" for k, t in paras) + "\n", encoding="utf8")

segs, cur, n = [], [], 0
for k, text in paras:
    if k == "##":
        if cur:
            segs.append(cur); cur, n = [], 0
        continue
    for a, b in SAY:
        text = re.sub(a, b, text)
    sents = [x.strip() for x in re.split(r'(?<=[.?!"])\s+(?=["A-Z])', text) if x.strip()]
    w = len(text.split())
    if cur and n + w > TARGET + 40:
        segs.append(cur); cur, n = [], 0
    cur.append([f"[{k}] {x}" for x in sents]); n += w
if cur:
    segs.append(cur)
out = []
for i, s in enumerate(segs):
    out.append(f"# SEG {i}\n")
    out += ["\n".join(p) + "\n" for p in s]
(STORY / "voiceover script.txt").write_text("\n".join(out), encoding="utf8")
words = sum(len(re.sub(r"\[[^\]]+\]", "", "\n".join(p)).split()) for s in segs for p in s)
print(f"{sum(1 for k, _ in paras if k != '##')} paragraphs, {len(segs)} segments, {words} words")
for i, s in enumerate(segs):
    print(i, sum(len(re.sub(r"\[[^\]]+\]", "", "\n".join(p)).split()) for p in s))
caps = re.findall(r"\b[A-Z]{3,}\b", "\n".join("\n".join(p) for s in segs for p in s))
print("all-caps words:", caps or "none")
