"""Story 16 (copied from Story 15): `story script.txt` (the edited script, one paragraph per line with a [tag]) -> `voiceover script.txt`
(one sentence per line, each with its paragraph's tag; blank line between paragraphs; `# SEG n` every ~300-450 words
at a paragraph edge, always at an ACT edge). ACT headings are on-screen banners and are not spoken.
Pronunciation-only aliases in SAY (the subtitles/word timings then carry the alias spelling).

    python -I -X utf8 scripts/gen-vo.py
"""
import re
from pathlib import Path

STORY = Path(__file__).resolve().parents[1]
SAY = [
    (r"de Araújo", "deh Ah-rah-oo-zho"),
    (r"shikibuton", "shee-kee-boo-ton"),
    (r"called a yo,", "called a yoh,"),
    (r"1960s and 70s", "nineteen-sixties and seventies"),
    (r"Stage N1", "Stage N one"),
    (r"Stage N2", "Stage N two"),
    (r"Stage N3", "Stage N three"),
    (r"\bREM\b", "rem"),
    (r"2,002", "two thousand and two"),
    (r"micro-jolt", "micro jolt"),          # Azure dropped "vigilant hemisphere." after the hyphen 5x
    (r"\s*—\s*", ", "),
]
TARGET = 380

lines = (STORY / "story script.txt").read_text(encoding="utf8").splitlines()
segs, cur, n = [], [], 0
for ln in lines:
    ln = ln.strip()
    if not ln:
        continue
    if ln.startswith("## "):
        if cur:
            segs.append(cur); cur, n = [], 0
        continue
    m = re.match(r"\[([^\]]+)\]\s*(.+)", ln)
    assert m, ln
    tag, text = m.groups()
    for a, b in SAY:
        text = re.sub(a, b, text)
    sents = [s.strip() for s in re.split(r'(?<=[.?!])\s+(?=["A-Z])', text) if s.strip()]
    w = len(text.split())
    if cur and n + w > TARGET + 80:
        segs.append(cur); cur, n = [], 0
    cur.append([f"[{tag}] {s}" for s in sents]); n += w
if cur:
    segs.append(cur)
out = []
for i, s in enumerate(segs):
    out.append(f"# SEG {i}\n")
    out += ["\n".join(p) + "\n" for p in s]
(STORY / "voiceover script.txt").write_text("\n".join(out), encoding="utf8")
words = sum(len(re.sub(r"\[[^\]]+\]", "", "\n".join(p)).split()) for s in segs for p in s)
print(f"{len(segs)} segments, {words} words")
for i, s in enumerate(segs):
    print(i, sum(len(re.sub(r"\[[^\]]+\]", "", "\n".join(p)).split()) for p in s))
