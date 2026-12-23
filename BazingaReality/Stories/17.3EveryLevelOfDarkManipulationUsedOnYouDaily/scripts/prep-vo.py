"""Story 17.3 (pattern: Story 17.2 scripts/prep-vo.py).
17.3EveryLevelOfDarkManipulationUsedOnYouDaily.md (the user's script, untouched) -> `story script.txt` (one spoken paragraph
per line with a delivery [tag]) -> `voiceover script.txt` (one sentence per line, `# SEG n` every ~100 words at a paragraph
edge). Markdown * and ** are dropped; all-caps words are spoken lower-case.
FACT entries (literal text) change the SPOKEN text only where the script states more than its sources support (plan.md).

    python -I -X utf8 scripts/prep-vo.py
"""
import re
from collections import Counter
from pathlib import Path

STORY = Path(__file__).resolve().parents[1]
SRC = STORY / "17.3EveryLevelOfDarkManipulationUsedOnYouDaily.md"

DEFAULT = "calm wonder"
# paragraph overrides: (regex on the paragraph's start, tag) — first match wins
OVERRIDE = [
    (r"^(Right now, you probably|You believe you|And if someone tried|Here is the problem)", "quiet intensity"),
    (r"^(Over the next twenty|Every single level|Let us start at the ground)", "confident"),
    (r"^(Level (One|Two|Three|Four|Five|Six|Seven|Eight):|Now let us climb|Now we step up|Now we climb|Now we move into|"
     r"Now we reach|Now we enter|Finally, we arrive)", "confident"),
    (r"^(Imagine Ethan|Ethan smiles|Five minutes later|Ethan is shopping|Ethan's pink brain|Ethan did not just|"
     r"Watch how it plays|Ethan catches)", "wry humor"),
    (r"^(Step (one|two|three):)", "tense curiosity"),
    (r"^(The result was staggering|Unsurprisingly|Two weeks later|Every single time|Subsequent studies|"
     r"When the exact same actor|When the real participant|Years later|Even though the wheel|Look at what just happened|"
     r"You may not be bonded|Neuroscience says|Psychology says)", "dramatic"),
    (r"^(The counter-move|Slow the moment|Because the exact second|So the ultimate shield)", "warm encouragement"),
    (r"^(Why did a three-inch|Why\? Because|Psychologists call this|Manipulators hijack|Manipulators use|Manipulators know|"
     r"Manipulators—|Humans are wired|Dark manipulators|Think about how|The answer is|During the cold|But when a manipulator|"
     r"Have you ever watched|This is the top|When DARVO|Look back down|From a free|Notice the single|Not one of these)",
     "thoughtful reflection"),
]
FACT = [
    # Regan 1971 (J Exp Soc Psychol 7:627): in the favour condition liking for Joe barely changed how many tickets were bought
    ("even when they rated Joe as *unlikeable* on a survey afterward",
     "and it barely mattered whether they actually liked Joe"),
    # evolutionary story = interpretation, not a measured fact (Gouldner 1960: the norm of reciprocity is near universal)
    ("For tens of thousands of years, human tribes survived because if someone shared meat with you today, you shared with them tomorrow. Failing to repay a favor meant being branded a freeloader and exiled.",
     "Reciprocity is one of the oldest rules of human life. For most of our history, if someone shared meat with you today, you shared with them tomorrow, and people who never paid back risked being seen as freeloaders."),
    # Tversky & Kahneman 1974 (Science 185:1124): MEDIAN estimates 25 and 45
    ("guessed an average of **twenty-five percent**", "gave a typical guess of **twenty-five percent**"),
    ("guessed an average of **forty-five percent**", "gave a typical guess of **forty-five percent**"),
    # Freedman & Fraser 1966 (J Pers Soc Psychol 4:195): "a large, poorly lettered sign"; no size given; other homes, same area
    ("a massive, ugly, six-foot-wide billboard on your front lawn", "a huge, badly lettered sign on your front lawn"),
    ("Then the researchers went to a second neighborhood.", "Then the researchers tried a different group of homes."),
    ("install the giant, ugly six-foot billboard on their front lawn", "put up the huge, ugly sign on their front lawn"),
    # Hasher, Goldstein & Toppino 1977 is behavioural psychology; Fazio et al. 2015 (knowledge); Nadarevic & Assfalg 2017 (warnings)
    ("Neuroscience says the exact opposite.", "Psychology says the exact opposite."),
    ("Every single time a statement was repeated", "Each time a statement was repeated"),
    ("still works *even when people already know the correct fact*, and even when they are explicitly warned that the source is unreliable.",
     "can still work *even when people already know the correct fact*, and warning people about it weakens it without switching it off."),
    # Bickman 1974 (J Appl Soc Psychol 4:47): dime test 89 % guard vs 33 % civilian (checked); uniform colour not sourced
    ("—no real legal authority, no badge of a police officer, just a grey uniform and a cap—",
     "—no real legal authority, no police power, just the uniform—"),
    ("People literally handed their money to strangers just because a man in a uniform told them to.",
     "People handed over their own coins for a stranger's parking meter, just because a man in a uniform told them to."),
    # Berns et al. 2005 (Biol Psychiatry 58:245): mental rotation of 3D figures; independence -> amygdala + caudate activity
    ("replicated Asch's experiment inside an fMRI scanner. He discovered that when participants stood up against the group, the **amygdala**—the brain's fear and pain center—lit up intensely. Disagreeing with the tribe literally registers inside your brain as a physical threat.",
     "ran a version of Asch's experiment inside an MRI scanner, using rotated shapes instead of lines. When participants stood up against the group, activity rose in the **amygdala**, a region tied to fear and emotional threat. Standing alone against the tribe seems to register in your brain as a threat."),
    # Dutton & Painter 1981/1993: unusually strong bonds; no comparison with healthy couples was measured
    ("often form attachments *stronger* than people in healthy, consistently loving relationships.",
     "often form surprisingly *strong* attachments to the very person hurting them."),
    ("The answer is not weakness. It is biochemistry.", "The answer is usually not weakness. It is biology."),
    # stand-alone viewers may not have seen 17.1 (Skinner)
    ("Remember B.F. Skinner's variable-ratio slot machine?", "Think of B. F. Skinner's variable-ratio schedule, the logic behind a slot machine."),
    ("your brain floods with dopamine and relief", "your brain's reward system fires with relief"),
    ("You are not bonded to the person. You are chemically addicted to the cycle of tension and relief.",
     "You may not be bonded to the person at all. You may be hooked on the cycle of tension and relief."),
    # Level 8 (Freyd 1997) is a theory paper; later DARVO studies are surveys/experiments
    ("Every single level is backed by a real, peer-reviewed psychology experiment",
     "Every single level is backed by real, published psychology research"),
    ("Every single one of them works by rushing you", "Almost every one of them works best when you are rushed"),
]
KEEP_CAPS = {"MRI"}
SAY = [
    (r"\*+", ""),
    (r"[‘’]", "'"),
    (r"[“”]", '"'),
    (r"\s*—\s*", ", "),
    (r"\.\.\.", "…"),
    (r"\b[A-Z]{2,}\b", lambda m: m.group(0) if m.group(0) in KEEP_CAPS else m.group(0).lower()),
]
TARGET = 70

raw = SRC.read_text(encoding="utf8")
missing = [a for a, _ in FACT if a not in raw]
if missing:
    raise SystemExit(f"FACT texts that matched nothing: {missing}")
for a, b in FACT:
    raw = raw.replace(a, b)
paras = []
for ln in raw.splitlines():
    s = ln.strip()
    if not s or s.startswith("#") or s.startswith(">"):
        continue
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
    sents = [x.strip() for x in re.split(r'(?<=[.?!"…])\s+(?=["A-Z])', text) if x.strip()]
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
print(f"{len(paras)} paragraphs, {len(segs)} segments, {words} words (~{words / 156:.1f} min at 156 wpm)")
spoken = "\n".join("\n".join(p) for s in segs for p in s)
caps = [c for c in re.findall(r"\b[A-Z]{2,}\b", spoken) if c not in KEEP_CAPS]
print("all-caps words:", caps or "none")
print("tags:", Counter(k for k, _ in paras))
