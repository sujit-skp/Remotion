"""Story 17.1 (pattern: Story 17 scripts/prep-vo.py).
17.1HowToActuallyResetYourDopamineIn2027.md (the user's script, untouched) -> `story script.txt` (one spoken paragraph per
line with a delivery [tag]) -> `voiceover script.txt` (one sentence per line, `# SEG n` every ~100 words at a paragraph edge).
Every paragraph is spoken (the **Phase …** lines are read as chapter titles); markdown * and ** are dropped.
FACT lines below change the SPOKEN text only where the script states something its sources don't support (see plan.md).

    python -I -X utf8 scripts/prep-vo.py
"""
import re
from pathlib import Path

STORY = Path(__file__).resolve().parents[1]
SRC = STORY / "17.1HowToActuallyResetYourDopamineIn2027.md"

DEFAULT = "calm wonder"
# paragraph overrides: (regex on the paragraph's start, tag) — first match wins
OVERRIDE = [
    (r"^Phase (One|Two|Three|Four):", "confident"),
    (r"^(It is eleven forty-five|Thirty seconds later|You are not even enjoying)", "quiet intensity"),
    (r"^(Now, if you are watching|And here is the uncomfortable truth|You have been told|To actually reset|"
     r"What just happened to Ethan|So why doesn't that happen|Now look at the device|Now look at Ethan's seesaw|"
     r"But what happens if you do not wait|Now, here is the final trap)", "tense curiosity"),
    (r"^(Picture Ethan|Four minutes pass|Ethan stares|By four o'clock|Inside his head, the pink brain|Ethan ignores|"
     r"So Ethan does not throw|When Ethan swipes up|He feels restless)", "wry humor"),
    (r"^(Except it does not|Dopamine does not create|The dopamine neurons did not just|Do not fall for it|"
     r"No\. They are still|Dopamine is not the molecule)", "dramatic"),
    (r"^(There are so many gremlins|And here is the tragedy|That is why ordinary life|Reading a book cannot|"
     r"Think about what that means)", "thoughtful reflection"),
    (r"^(So as you step|Keep three simple rules|First:|Second:|Third:|Your brain is not broken|"
     r"Now, before you panic|A real, science-backed|By the fourth week|This is the secret|By day eighteen|"
     r"Around day fifteen|He goes for a walk)", "warm encouragement"),
]
FACT = [
    # no source for a "90 % fail by day four" figure -> hedged
    (r"ninety percent of dopamine detoxes fail by day four", "most dopamine detoxes fall apart within the first few days"),
    (r'ninety percent of "twenty-four-hour dopamine detoxes" are completely useless', 'most "twenty-four-hour dopamine detoxes" do almost nothing'),
    (r"and why people quit on day three", "and why so many people quit by day three"),
    # dopamine-free animals: Palmiter's dopamine-deficient mice + Berridge's 6-OHDA rats (taste reactivity was rats)
    (r"When Berridge genetically engineered or chemically altered mice so that", "When researchers, Berridge's lab among them, chemically or genetically altered rats and mice so that"),
    (r"the mice would not walk over", "the animals would not walk over"),
    (r"onto the mice's tongues", "onto the animals' tongues"),
    (r"as normal mice\.", "as normal animals."),
    # Šrámek et al. 2000 (Eur J Appl Physiol 81:436): 1 h head-out immersion at 14 °C, dopamine +250 %; nothing measured "for hours" after
    (r"immersing the body in cold water at fourteen degrees Celsius elevated", "sitting in cold water at fourteen degrees Celsius for an hour elevated"),
    (r"that elevation did not crash below baseline ten minutes later\. It stayed steadily elevated for hours\.",
     "that elevation did not spike and crash. It stayed raised for the whole hour."),
]
SAY = [
    (r"\*+", ""),
    (r"B\.F\. Skinner", "B. F. Skinner"),
    (r"\bD2\b", "D two"),
    (r"[‘’]", "'"),
    (r"[“”]", '"'),
    (r"\s*—\s*", ", "),
]
TARGET = 70

raw = SRC.read_text(encoding="utf8")
missing = [a for a, _ in FACT if not re.search(a, raw)]
if missing:
    raise SystemExit(f"FACT patterns that matched nothing: {missing}")
paras = []
for ln in SRC.read_text(encoding="utf8").splitlines():
    s = ln.strip()
    if not s or s.startswith("#") or s.startswith(">"):
        continue
    for a, b in FACT:
        s = re.sub(a, b, s)
    plain = re.sub(r"\*+", "", s).replace("’", "'")
    tag = DEFAULT
    for rx, t in OVERRIDE:
        if re.match(rx, plain):
            tag = t
            break
    paras.append((tag, s))

(STORY / "story script.txt").write_text("\n".join(f"[{k}] {re.sub(r'[*]+', '', t)}" for k, t in paras) + "\n", encoding="utf8")

segs, cur, n = [], [], 0
for k, text in paras:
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
print(f"{len(paras)} paragraphs, {len(segs)} segments, {words} words")
caps = re.findall(r"\b[A-Z]{3,}\b", "\n".join("\n".join(p) for s in segs for p in s))
print("all-caps words:", caps or "none")
from collections import Counter
print("tags:", Counter(k for k, _ in paras))
