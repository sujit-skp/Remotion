"""Story 18.2 (pattern: Story 18.1 scripts/prep-vo.py).
18.2HowDifferentIQLevelsActuallyExperienceReality70To160.md (the user's script, untouched) -> `story script.txt` (one spoken paragraph
per line with a delivery [tag]) -> `voiceover script.txt` (one sentence per line, `# SEG n` every ~100 words at a paragraph
edge). FACT entries (literal text) change the SPOKEN text only where the script states more than its sources support, or
where a line depends on the publishing order (sources in the comments).

    python -I -X utf8 scripts/prep-vo.py
"""
import re
from collections import Counter
from pathlib import Path

STORY = Path(__file__).resolve().parents[1]
SRC = STORY / "18.2HowDifferentIQLevelsActuallyExperienceReality70To160.md"

DEFAULT = "calm wonder"
OVERRIDE = [  # (regex on the paragraph's start, tag): first match wins
    (r"^(You have four|Yet the two people|For Ethan)", "quiet intensity"),
    (r"^(Ethan |There is a subtle myth)", "wry humor"),
    (r"^(What they do not measure|The world is not designed|That is the quiet|Yet here is the most|And extreme intelligence)",
     "thoughtful reflection"),
    (r"^(That assumption breaks|Still, because modern|First, a crucial)", "confident"),
    (r"^(Now, what happens if|But here is the part|And there is another catch|Before the listeners)", "tense curiosity"),
]
FACT = [
    # --- opening: the 84-point hook the user approved 2026-12-29 (review.md)
    ("Imagine two people standing in the exact same kitchen at seven in the evening.",
     "You have four kitchen disasters and ten seconds before dinner burns. Why does your brain freeze, when hers never does? Two people are standing in the exact same kitchen at seven in the evening."),
    # --- kitchen: the breaker cut the dishwasher, so it cannot beep; never teach "ignore the water" next to electrics
    ("the breaker box in the hallway just clicked off", "a breaker in the hallway just clicked off"),
    ("the dark hallway, the beeping dishwasher—all of it", "the dark hallway, the silent dishwasher—all of it"),
    ("ignore the puddle for ten seconds because water doesn't get worse in ten seconds, check the circuit breaker last because the dishwasher probably tripped a ground fault.",
     "stay out of the puddle because water and electricity don't mix, and check the circuit breaker last, because the dishwasher probably tripped it."),
    # --- Binet 1905 (psychclassics.yorku.ca): a ministry commission; "his present mental state", no prognosis
    ("created the very first practical intelligence test.", "created what is widely seen as the first practical intelligence test."),
    ("The French government had simply asked Binet for a diagnostic tool to identify schoolchildren who were struggling in standard classrooms so they could be given extra help. Binet himself warned that his scale was a rough snapshot of current academic readiness, not a permanent stamp on a child's value.",
     "A French government commission simply needed a way to identify schoolchildren who were struggling in standard classrooms, so they could be taught in special classes. Binet himself wrote that his scale looked only at a child's present state. It was a rough snapshot, not a prediction, and not a permanent stamp on a child's value."),
    # --- what a score "feels like" is illustration, not a finding
    ("changes the texture of daily life in ways most people never stop to imagine. Let's step inside each of those four worlds, starting at an IQ of seventy.",
     "can change the texture of daily life in ways most people never stop to imagine. No score can tell you exactly how a life feels, so think of this as a guided tour, not a diagnosis. Let's step inside each of those four worlds, starting at an IQ of seventy."),
    # --- DSM-5: IQ alone is not a diagnosis, adaptive functioning counts
    ("roughly the second percentile of the population. It is a world defined not by",
     "roughly the second percentile of the population. The number alone is not a diagnosis. Specialists also look at how a person manages everyday life. And that life is defined not by"),
    ("At an IQ around seventy, that workbench is smaller, and the speed at which new pieces can be sorted onto it is slower.",
     "At an IQ around seventy, that workbench is smaller on average, and new pieces are often sorted onto it more slowly."),
    ("cross-reference line 4B with", "cross-reference line four B with"),
    ("For someone at an IQ of seventy, it is a brick wall.", "For someone at an IQ of seventy, it can be a brick wall."),
    # --- "calibrated for an IQ of one hundred": no source -> told as an idea
    ("it is because almost the entire modern world is calibrated for an IQ of one hundred.",
     "a big part of the answer may be simple. Things made for everybody are usually tuned to the typical mind."),
    ("the deep, practical wisdom built from lived experience.", "the knowledge and skills you build up over a lifetime."),
    ("In fact, one of the greatest advantages of living at the center of the bell curve is social fluency. Communication works best when",
     "In fact, one of the quiet advantages of living at the center of the bell curve may be social fluency. Conversation tends to flow best when"),
    # --- Raven + 130: tendencies, not certainties
    ("look at one of the purest tests of abstract reasoning ever designed:", "look at one of the best-known tests of abstract reasoning:"),
    ("the brain doesn't just see individual objects; it automatically sees the hidden architecture connecting them. Working memory holds more variables at once, and pattern recognition fires faster and across wider conceptual distances.",
     "the brain doesn't just see individual objects. It is quick to see the hidden architecture connecting them. Working memory tends to hold more variables at once, and patterns tend to jump out faster."),
    ("In everyday life, this means you are constantly seeing second-order", "In everyday life, this can mean seeing second-order"),
    ("the mind at one hundred thirty immediately sees the invisible dominoes", "the mind at one hundred thirty may already see the invisible dominoes"),
    # --- Whitley et al. 2010 (J Epidemiol Community Health 64:419): 1,109,475 Swedish men, HR 1.15 per SD decrease
    ("High-IQ individuals statistically face lower risks of certain accidents and tend to excel in fields requiring rapid abstract modeling.",
     "In one study that followed more than a million Swedish men, higher scores even went along with fewer hospital visits for accidents. That is a link, not proof of a cause."),
    # --- Newton 1990 (Stanford PhD, "The rocky road from actions to intentions"): 120 songs, 3 recognised
    ("The tapper picked a famous song", "The tapper picked a well-known song"),
    ("The tappers predicted fifty percent.", "The tappers predicted about fifty percent."),
    ("out of one hundred twenty songs tapped, the listeners guessed correctly only two and a half percent of the time.",
     "out of one hundred twenty songs tapped, the listeners guessed just three. That is two and a half percent."),
    # term: Camerer, Loewenstein & Weber 1989 (J Polit Econ 97:1232)
    ("Psychologists call this the Curse of Knowledge: once your brain understands a pattern deeply, it becomes almost impossible to un-know it",
     "This is called the Curse of Knowledge, a name three economists came up with in 1989. Once your brain understands a pattern deeply, it becomes very hard to un-know it"),
    ("the Curse of Knowledge happens in miniature all day long.", "the Curse of Knowledge can happen in miniature all day long."),
    ("Overthinking is just high-speed pattern recognition aimed inward at your own anxieties.",
     "Overthinking can look a lot like pattern recognition aimed inward, at your own worries."),
    # --- von Neumann: Halmos 1973 "The Legend of John von Neumann" + Life 1957; no published IQ score found
    ("one of the founding minds of modern computing, game theory, and quantum mechanics. Colleagues—themselves Nobel Prize-winning physicists—joked that von Neumann wasn't quite human, just a demigod who had carefully studied how humans behaved so he could imitate them. He could divide two eight-digit numbers in his head as a six-year-old, memorize entire pages of a phone book at a glance, and solve complex differential equations mentally faster than early computers could run them.",
     "who helped lay the foundations of modern computing, game theory, and the mathematics of quantum mechanics. We could not find a real IQ score for him, so he is here as an extreme mind, not as a number. The joke around Princeton was that von Neumann wasn't human at all, just a demigod who had studied humans so carefully that he could imitate them perfectly. The legends say he could divide two eight-digit numbers in his head at the age of six, and memorize entire pages of a phone book at a glance. They say he once raced his own electronic computer on a test problem, and finished first."),
    ("Living at that extreme edge means experiencing a profound, almost structural solitude of thought.",
     "Living at that extreme edge may bring a profound, almost structural solitude of thought."),
    ("as the gap between one hundred and forty.", "as the gap between an average score and a score of forty."),
    ("becomes extraordinarily rare.", "can become extraordinarily rare."),
    # --- Kahan et al. 2017 (Behav Public Policy 1:54): numeracy, not IQ; Persson et al. 2021 did not replicate it, Connor et al. 2020 partly
    ("In fact, research by Yale Law professor Dan Kahan and his colleagues has shown a startling phenomenon called identity-protective cognition. When people with very high analytical and numeracy skills are presented with complex data that threatens their political or tribal identity, they do not become more objective than everyone else. Instead, they often use their superior reasoning power to become even better at inventing clever arguments to defend what they already wanted to believe. A faster brain",
     "Yale Law professor Dan Kahan and his colleagues tested people who were very good with numbers, and pointed to something they call identity-protective cognition. When those people were shown data that threatened their political or tribal identity, they did not become more objective than everyone else. Instead, they seemed to use their reasoning power to defend what they already wanted to believe. Later studies have found mixed results, so the size of the effect is still argued over. But the warning is worth keeping. A faster brain"),
    # --- three effects
    ("We are all wired to overestimate", "We all tend to overestimate"),
    ("often underestimate how rare their own insight really is.",
     "often underestimate how rare their own insight really is. Some researchers argue that part of this pattern is a statistical illusion, and that debate is still going."),
    # Flynn: Trahan 2014 (2.93 points per decade); Bratsberg & Rogeberg 2018 (Norway: reversal, environmental causes)
    ("across dozens of countries—so much so", "across many countries—so much so"),
    ("It happened because of better nutrition, universal schooling, less childhood disease, and a modern environment filled with abstract symbols and visual puzzles. The Flynn Effect proved that intelligence is not a rigid stone carved at birth. It is a living interaction",
     "The leading explanations are better nutrition, more schooling, less childhood disease, and a modern environment filled with abstract symbols and visual puzzles. In some countries, like Norway, the rise has since gone into reverse, and researchers point to the environment there too. The Flynn Effect suggests that intelligence is not a rigid stone carved at birth. It is a living interaction"),
    ("two practical habits that immediately make you a sharper thinker and a better communicator.",
     "two practical habits that can make you a clearer thinker and a better communicator."),
    ('"Four-K ultra-high-definition self-deception.', '"Ultra high definition self-deception.'),
]
KEEP_CAPS = {"IQ", "PDF", "DNA", "IKEA", "VIP"}
SAY = [
    (r"\*+", ""),
    (r"[‘’]", "'"),
    (r"[“”]", '"'),
    (r"\s*—\s*", ", "),
    (r"\bfMRI\b", "MRI"),
    (r"\.\.\.", "…"),
    (r"\b[A-Z]{2,}\b", lambda m: m.group(0) if m.group(0) in KEEP_CAPS else m.group(0).lower()),
]
TARGET = 70

raw = SRC.read_text(encoding="utf8").replace("’", "'").replace("“", '"').replace("”", '"')
for a, b in FACT:
    if raw.count(a) != 1:
        raise SystemExit(f"FACT text found {raw.count(a)}x: {a[:90]!r}")
    raw = raw.replace(a, b)
paras = []
for ln in raw.splitlines():
    s = ln.strip()
    if not s or s.startswith("#") or s.startswith(">"):
        continue
    plain = re.sub(r"\*+", "", s)
    tag = next((t for rx, t in OVERRIDE if re.match(rx, plain)), DEFAULT)
    paras.append((tag, s))

(STORY / "story script.txt").write_text("\n".join(f"[{k}] {re.sub(r'[*]+', '', t)}" for k, t in paras) + "\n", encoding="utf8")

# paragraphs here are long (up to ~150 words): cut a long one into chunks at sentence edges, so one Azure call stays ~100 words
segs, cur, n = [], [], 0
for k, text in paras:
    for a, b in SAY:
        text = re.sub(a, b, text)
    sents = [x.strip() for x in re.split(r'(?<=[.?!"…])\s+(?=["A-Z])', text) if x.strip()]
    chunks, c, cn = [], [], 0
    total = len(text.split())
    for x in sents:
        w = len(x.split())
        if c and total > TARGET + 40 and cn + w > (total / round(total / 85 + 0.3)) + 12:
            chunks.append(c); c, cn = [], 0
        c.append(x); cn += w
    if c:
        chunks.append(c)
    for j, ch in enumerate(chunks):
        w = sum(len(x.split()) for x in ch)
        if cur and n + w > TARGET + 40:
            segs.append((cur, cont)); cur, n = [], 0
        if not cur:
            cont = j > 0          # this segment starts mid-paragraph -> a short join gap
        cur.append([f"[{k}] {x}" for x in ch]); n += w
if cur:
    segs.append((cur, cont))
out = []
for i, (s, mid) in enumerate(segs):
    out.append(f"# SEG {i}" + (" gap=0.35" if mid else "") + "\n")
    out += ["\n".join(p) + "\n" for p in s]
(STORY / "voiceover script.txt").write_text("\n".join(out), encoding="utf8")
spoken = "\n".join("\n".join(p) for s, _ in segs for p in s)
bare = re.sub(r"\[[^\]]+\]", "", spoken)
print(f"{len(paras)} paragraphs, {len(segs)} segments, {len(bare.split())} words (~{len(bare.split()) / 156:.1f} min at 156 wpm)")
print("words per segment:", [sum(len(re.sub(r'\[[^\]]+\]', '', x).split()) for p in s for x in p) for s, _ in segs])
print("all-caps words:", sorted(set(re.findall(r"\b[A-Z]{2,}\b", bare)) - KEEP_CAPS) or "none", "| stretched:", re.findall(r"\w*(\w)\1\1\w*", bare) or "none")
print("tags:", Counter(k for k, _ in paras))
