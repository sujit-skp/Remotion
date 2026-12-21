"""Story 17.2 (pattern: Story 17.1 scripts/prep-vo.py).
17.2FiveRealLabTestsYourBrainFailsRightNow.md (the user's script, untouched) -> `story script.txt` (one spoken paragraph per
line with a delivery [tag]) -> `voiceover script.txt` (one sentence per line, `# SEG n` every ~100 words at a paragraph edge).
Quiz beats get a THINK pause: the segment ends after that paragraph and the next one starts after `gap=` seconds
(`# SEG n gap=3.0`), so the viewer has time to answer. Markdown * and ** are dropped; all-caps words are spoken lower-case.
FACT lines change the SPOKEN text only where the script states more than its sources support (see plan.md).

    python -I -X utf8 scripts/prep-vo.py
"""
import re
from collections import Counter
from pathlib import Path

STORY = Path(__file__).resolve().parents[1]
SRC = STORY / "17.2FiveRealLabTestsYourBrainFailsRightNow.md"

DEFAULT = "calm wonder"
# paragraph overrides: (regex on the paragraph's start, tag) — first match wins
OVERRIDE = [
    (r"^(Test Number (One|Two|Three)|Let us move immediately|Now get ready for Test|That brings us to Test)", "confident"),
    (r"^(Right now, without moving|Not in a dramatic)", "quiet intensity"),
    (r"^(Here is how it works|Now, switch it|Try it right now|Listen carefully|Picture four cards|Every card has|"
     r"Right now, looking|Card (one|two|three|four)|So your four cards|Now, here is the rule|If a card has a vowel|"
     r"Here is your question|Take (five|three)|Rule:|Which two cards|Lock in|We are going to run|Here is the problem|"
     r"A baseball bat|The bat costs|How much does|Now, here is the live test|Do not write anything|Here is the list|"
     r"Okay\. Hold those|Now, I am going to read|Word (one|two|three|four|five)|Yes or no|Be completely honest|"
     r"Now, rewind)", "tense curiosity"),
    (r"^(Let us bring in Ethan|Ethan tries|Ethan slams|Inside Ethan's head|Easy, right|Check your score|"
     r"Keep track of your score|Now, shake it off)", "wry humor"),
    (r"^(Yes, \"|No, \"|Yes, \")", "playful"),
    (r"^(If you picked|And ten cents is|The correct answer|I never said|If you said|Roughly half|Here is the terrifying|"
     r"Even more shocking|Looking is not the same|Because your brain is not wired|Because of a phenomenon)", "dramatic"),
    (r"^(Now tally|Test (One|Two|Three|Four|Five):|If you scored|And here is the real takeaway|None of these failures|"
     r"Automaticity lets|In a prehistoric|In the modern world|So the next time|Pause for two seconds)", "warm encouragement"),
    (r"^(Why does a grown adult|Now pause and ask|Now, why did half|Why did your brain|Because human memory|"
     r"That hub node)", "thoughtful reflection"),
]
# THINK pauses: (regex on the paragraph's start, seconds of silence after it)
THINK = [
    (r"^Lock in your answer right now", 3.0),
    (r"^Take three seconds\. Lock in your answer", 3.0),
    (r"^Now, here is the live test", 1.6),
    (r"^Drowsy\.", 1.0),
    (r"^Okay\. Hold those words", 2.5),
    (r"^Yes or no\?", 1.2),
    (r"^Check your score\.", 1.0),
]
FACT = [
    (r"has been replicated thousands of times", "has been repeated in labs around the world"),
    (r"Most people who think they are sharp", "Plenty of people who think they are sharp"),
    # Wason: ~90 % FAIL the task (all wrong answers together); "E and 4" is only the most common wrong answer
    (r"Even when Wason gave this exact test to university mathematics students and trained logicians, roughly \*\*ninety percent\*\* of them got it completely wrong on their first try\.",
     "Even bright university students fall for it: in study after study, roughly **ninety percent** of people get it wrong on their first try."),
    (r"just like roughly ninety percent of people in Peter Wason's lab", "just like the most popular answer in Peter Wason's studies"),
    (r"ask yourself \*why\* ninety percent of smart, educated humans pick E and 4", "ask yourself *why* so many smart, educated humans pick E and 4"),
    # Frederick 2005 (J Econ Perspect 19:25) was written at MIT Sloan; Kahneman (2011): "less selective universities" > 80 %
    (r"Princeton psychologist Shane Frederick", "MIT researcher Shane Frederick"),
    (r"At other universities, the failure rate climbed past eighty percent\.", "At less selective universities, the failure rate climbed past eighty percent."),
    # the glucose / ego-depletion idea has not held up in replications
    (r"Checking the math takes a tiny bit of glucose and mental effort\.", "Checking the math takes a little mental effort."),
    # Simons & Chabris 1999 (Perception 28:1059): 75-s videos, two teams of three, the gorilla turns to the camera
    (r"filmed a short, one-minute video of six college students", "filmed a short video, just over a minute long, of six people"),
    (r"stops dead center, looks straight into the camera, thumps", "stops in the middle, turns to face the camera, thumps"),
    (r"Even when researchers asked directly, \*\"Did you see a gorilla walk across the screen\?\"\* they swore there was no gorilla—until the researchers rewound the tape and played it back without asking them to count\.",
     "Even when asked directly, *\"Did you see a gorilla walk across the screen?\"* many were sure there had been no gorilla, until they watched the tape again without counting."),
    # Drew, Võ & Wolfe 2013 (Psychol Sci 24:1848): 20 of 24 missed it; eye tracking: 12 of those 20 looked right at it
    (r"a typical cancer nodule", "a typical lung nodule"),
    (r"even though eye-tracking cameras proved their eyes looked directly at it\.", "and eye-tracking showed that most of the ones who missed it had looked right at it."),
    # Roediger & McDermott 1995: many gave "remember" judgments to the lure; no source for "the sound of the voice"
    (r"often with people swearing they vividly remembered the sound of the researcher's voice saying it", "and many people said they clearly remembered hearing it"),
    (r"Harvard students, trained logicians, and expert radiologists", "Harvard and MIT students, and expert radiologists"),
]
KEEP_CAPS = {"MIT", "DRM", "CT"}
SAY = [
    (r"\*+", ""),
    (r"\bSt\. Louis\b", "Saint Louis"),
    (r"[‘’]", "'"),
    (r"[“”]", '"'),
    (r"\s*—\s*", ", "),
    (r"\b[A-Z]{2,}\b", lambda m: m.group(0) if m.group(0) in KEEP_CAPS else m.group(0).lower()),
]
TARGET = 70

raw = SRC.read_text(encoding="utf8")
missing = [a for a, _ in FACT if not re.search(a, raw)]
if missing:
    raise SystemExit(f"FACT patterns that matched nothing: {missing}")
paras = []
for ln in raw.splitlines():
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
    think = next((sec for rx, sec in THINK if re.match(rx, plain)), 0.0)
    paras.append((tag, s, think))

(STORY / "story script.txt").write_text("\n".join(f"[{k}] {re.sub(r'[*]+', '', t)}" for k, t, _ in paras) + "\n", encoding="utf8")

segs, gaps, cur, n, next_gap = [], [], [], 0, 0.0
for k, text, think in paras:
    for a, b in SAY:
        text = re.sub(a, b, text)
    sents = [x.strip() for x in re.split(r'(?<=[.?!"])\s+(?=["A-Z])', text) if x.strip()]
    w = len(text.split())
    if cur and n + w > TARGET + 40:
        segs.append(cur); gaps.append(next_gap); cur, n, next_gap = [], 0, 0.0
    cur.append([f"[{k}] {x}" for x in sents]); n += w
    if think:
        segs.append(cur); gaps.append(next_gap); cur, n, next_gap = [], 0, think
if cur:
    segs.append(cur); gaps.append(next_gap)
out = []
for i, s in enumerate(segs):
    out.append(f"# SEG {i}" + (f" gap={gaps[i]}" if i and gaps[i] else "") + "\n")
    out += ["\n".join(p) + "\n" for p in s]
(STORY / "voiceover script.txt").write_text("\n".join(out), encoding="utf8")
words = sum(len(re.sub(r"\[[^\]]+\]", "", "\n".join(p)).split()) for s in segs for p in s)
print(f"{len(paras)} paragraphs, {len(segs)} segments, {words} words, think pauses {sum(gaps):.1f} s")
spoken = "\n".join("\n".join(p) for s in segs for p in s)
caps = [c for c in re.findall(r"\b[A-Z]{2,}\b", spoken) if c not in KEEP_CAPS]
print("all-caps words:", caps or "none")
print("tags:", Counter(k for k, _, _ in paras))
