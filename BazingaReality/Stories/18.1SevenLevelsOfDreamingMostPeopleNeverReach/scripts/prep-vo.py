"""Story 18.1 (pattern: Story 17.3 scripts/prep-vo.py).
18.1SevenLevelsOfDreamingMostPeopleNeverReach.md (the user's script, untouched) -> `story script.txt` (one spoken paragraph
per line with a delivery [tag]) -> `voiceover script.txt` (one sentence per line, `# SEG n` every ~100 words at a paragraph
edge). FACT entries (literal text) change the SPOKEN text only where the script states more than its sources support, or
where a line depends on the publishing order (plan.md lists every one with its source).

    python -I -X utf8 scripts/prep-vo.py
"""
import re
from collections import Counter
from pathlib import Path

STORY = Path(__file__).resolve().parents[1]
SRC = STORY / "18.1SevenLevelsOfDreamingMostPeopleNeverReach.md"

DEFAULT = "calm wonder"
OVERRIDE = [  # (regex on the paragraph's start, tag): first match wins
    (r"^(In a quiet sleep|That was not a scene)", "quiet intensity"),
    (r"^(Most of us treat|Picture Ethan|Ethan |That sudden jolt|Still, at Level Five)", "wry humor"),
    (r"^(Your brain does not simply|That is Level One|But you do not even|Once you cross|Which brings us|Once your brain|"
     r"Which leaves us)", "confident"),
    (r"^(But the truly|The results were|Five hours later|One night, Loewi|And that brings us|In 1975)", "dramatic"),
    (r"^(Why do we fall|For centuries|Wait|For decades|History is full)", "tense curiosity"),
    (r"^(Stickgold's study|Threat Simulation|Remember that|Walker calls|Notice what|Indeed|As Llin|That realization)",
     "thoughtful reflection"),
    # the ending: "warm encouragement" came out at ~197 wpm, so it keeps the default calm wonder
]
FACT = [
    # --- Konkoly et al. 2021 (Curr Biol 31:1417, PMC8162929, read 2026-12-28): 158 trials = 18.4 % correct, 3.2 % wrong,
    # 17.7 % ambiguous, 60.8 % no response; the example was a 90-min daytime nap; questioner's sex not given
    ('"What is eight minus six?" she asks.', '"What is eight minus six?" the voice asks.'),
    ("they remembered hearing the math problems woven right into their dreams—sometimes booming from the sky like a narrator, sometimes playing through a car radio.",
     "some of them remembered hearing the questions woven right into their dreams. One heard a voice from outside, like the narrator of a movie. Another heard math problems coming through a car radio."),
    ("left, right, left, right—two distinct signals.", "left, right, left, right. Two distinct signals."),
    ("gave correct, verified eye-movement or facial-twitch answers eighteen percent of the time—and wrong answers only three percent of the time, with the rest being no response.",
     "gave correct answers, with their eyes or tiny facial twitches, eighteen percent of the time—and clearly wrong answers only three percent of the time. The rest were unclear, or simply silent."),
    ("until you realize that for all of human history, the number of confirmed real-time conversations with a sleeping brain was zero.",
     "until you realize that a real, two-way conversation with a person inside a dream used to belong to science fiction."),
    # the seven levels are our own ladder
    ("To understand how a sleeping person can solve",
     "The seven levels are our own map, not an official scale, but each one rests on real research. To understand how a sleeping person can solve"),
    ("solves Nobel Prize-winning puzzles", "helps solve a Nobel Prize-winning puzzle"),
    # --- Aserinsky & Kleitman 1953 (Science 118:273): 20 of 27 awakenings in REM = detailed dreams
    ("almost all of them reported vivid, story-like dreams.", "they got detailed dreams about three times out of four."),
    # 95 %: often repeated, no traceable study
    ("roughly ninety-five percent of that nightly cinema has vanished without a trace.",
     "most of that nightly cinema has vanished. One popular estimate says ninety-five percent of it, and while nobody can measure that exactly, you know the feeling."),
    ("The answer lies in brain chemistry.", "A leading explanation lies in brain chemistry."),
    ("the chemical ink required to write those experiences into permanent storage has been turned off.",
     "the chemical ink that helps write those experiences into permanent storage has nearly run dry."),
    ("Nearly every human on Earth visits this level every single night, completely unaware",
     "Nearly everyone visits this level, almost every single night, unaware"),
    # hypnic jerk: hypothesis, cause not settled
    ("As your muscles relax and your heart rate slows, your brainstem's motor-control systems sometimes misinterpret the rapid drop in muscle tension as a literal physical fall. In a split second, it fires an emergency jolt",
     "Nobody has fully proven why it happens, but one popular idea is this. As your muscles relax and your heart rate slows, your brainstem may misread the drop in muscle tension as a literal physical fall. In a split second, it fires an emergency jolt"),
    # --- Stickgold et al. 2000 (Science 290:350): 27 people, 17 reported Tetris images; 3 of 5 amnesic patients
    ("As the players drifted off to sleep each night, the researchers woke them during the first few minutes of sleep onset—the hypnagogic phase—and asked what was going through their minds. Over sixty percent of the participants reported seeing vivid, glowing Tetris blocks falling and rotating behind their closed eyes.",
     "As the players drifted off to sleep at night, they were interrupted again and again at the edge of sleep—the hypnagogic phase—and asked what was going through their minds. Over sixty percent of the participants reported seeing Tetris pieces falling and rotating behind their closed eyes."),
    ("when Stickgold invited a small group of people with severe anterograde amnesia to play",
     "when Stickgold invited five people with severe amnesia to play"),
    ("Each time they sat down to play Tetris, they had no recollection of ever having seen the game before. Yet when they drifted into Level Two sleep onset, they too reported seeing falling, rotating geometric shapes",
     "They could not recall having played the game before. Yet when they drifted into Level Two, three of the five also reported seeing the game's falling, rotating shapes"),
    ("Stickgold's study proved that Level Two dreaming does not depend on your conscious memory system at all.",
     "Stickgold's study suggested that Level Two dreaming does not need your conscious memory system at all."),
    # Level 3
    ("have given us a clear anatomical answer.", "have given us a strong clue."),
    ("negative emotions—anxiety, fear, frustration, being chased, or failing an exam you forgot to study for—are far more common in dreams than pure bliss.",
     "bad feelings and bad situations, like fear, frustration, being chased, or failing an exam you forgot to study for, show up in dreams more often than pure bliss."),
    ("While Threat Simulation Theory is still actively debated among sleep scientists—many researchers point out that dreams also process mundane memories and social relationships, not just mortal threats—Level Three reveals something profound.",
     "Threat Simulation Theory is still actively debated. Many researchers point out that dreams also process mundane memories and social relationships, not just mortal threats. But Level Three does reveal something profound."),
    ("carried zero physical risk, while sharpening the neural circuits needed to survive the next day.",
     "carried almost no physical risk, and may have sharpened the skills they needed to survive the next day."),
    ("Only your heart, your diaphragm, and your eyes are left free to move.",
     "Your heart keeps beating, your diaphragm keeps you breathing, and your eyes stay free to move."),
    ("That safety lock is also why,", "That safety lock may also be why,"),
    ('Your motor cortex is screaming "Run!" but the sensory feedback coming back from your paralyzed muscles tells your brain that your legs aren\'t budging.',
     'Your motor cortex is screaming "Run!" but no feedback comes back from your paralyzed legs to say that they are moving.'),
    ("It is actively running simulations.", "It seems to be actively running simulations."),
    # --- van der Helm et al. 2011 (Curr Biol 21:2029): amygdala down after sleep, vmPFC coupling up, less REM gamma = more relief
    ("According to neuroscientist Matthew Walker and his colleagues at the University of California, Berkeley, it isn't just time. It is time spent in REM sleep.",
     "According to neuroscientist Matthew Walker at the University of California, Berkeley, it may not be just time. It may be time spent in REM sleep."),
    ("In a landmark 2011 study", "In a 2011 study"),
    ("showed a dramatic reduction in amygdala reactivity, paired with stronger top-down control from their prefrontal cortex.",
     "showed a clear drop in amygdala reactivity, paired with a stronger connection to their prefrontal cortex."),
    ("turns out to be the secret ingredient of Level Four. REM sleep is the only time in the entire twenty-four-hour cycle when your brain is completely free of norepinephrine, the primary neurochemical of stress and anxiety. Inside that chemically calm sanctuary, your brain can pull up",
     "may be the secret ingredient of Level Four. REM sleep is the one time in the day when norepinephrine, a key chemical of stress and alertness, drops to almost nothing. Walker's idea is that inside this chemically calm sanctuary, your brain can pull up"),
    ("It carefully strips the bitter emotional sting away from the factual memory.",
     "Bit by bit, it strips the bitter emotional sting away from the factual memory."),
    ("And it also helps explain why severe trauma", "The idea is still being tested, but it may help explain why severe trauma"),
    ("nighttime norepinephrine levels often remain abnormally elevated during sleep. Because the stress chemical never fully switches off, the brain tries",
     "norepinephrine can stay unusually high at night. If the stress chemical never fully switches off, the brain tries"),
    ("Understanding this mechanism has even helped researchers explore why certain medications that dampen nighttime adrenaline can reduce trauma-related nightmares for some patients.",
     "It is one reason researchers have tested medications that block some of adrenaline's effects at night, and for some patients, though not all, the nightmares eased."),
    # --- Loewi: his own later account; year disputed (1920 / 1921); prize shared with Henry Dale
    ("one of the most astonishing is rigorously documented in the annals of Nobel Prize history. In 1921, a German-born",
     "one of the most astonishing comes from a Nobel Prize winner's own account. Around 1920, a German-born"),
    ("That dream-born experiment proved chemical neurotransmission, and in 1936, Otto Loewi won the Nobel Prize in Physiology or Medicine.",
     "That dream-born experiment helped prove that nerves speak in chemicals, and in 1936, Otto Loewi shared the Nobel Prize in Physiology or Medicine."),
    # --- Wamsley et al. 2010 (Curr Biol 20:850, PMC2869395, read 2026-12-28): 99 subjects, 4 of 50 nappers, tenfold
    ("Five hours later, everyone was tested on the maze again.", "Five hours after the training, everyone was tested on the maze again."),
    ("But there was a tiny subgroup of nappers who blew everyone else out of the water: the participants who reported actually dreaming about the maze during their nap. Their performance improved dramatically—roughly ten times more than the nappers who didn't dream about the maze at all.",
     "But a tiny group of nappers, just four people, reported actually dreaming about the maze. Their performance improved roughly ten times more than the nappers who didn't dream about it at all. Four people is a small number, so treat it as a clue, not a law."),
    ("During sleep, your brain loosens", "In dreams, your brain seems to loosen"),
    ("the rigid, linear rules of waking logic and begins linking", "the rigid, linear rules of waking logic and begin linking"),
    ("That is why a problem that feels", "That may be why a problem that feels"),
    # --- Barrett 1993 (Dreaming 3:115): 76 students, one week; about half dreamed of it, about half of those found an answer
    ("think about it for fifteen minutes right before falling asleep, and visualize it as a concrete image. Over the course of a week, roughly half of the students dreamed directly about their chosen problem, and a substantial portion of those dreams contained genuinely useful solutions.",
     "and think about it for fifteen minutes right before falling asleep. Within a week, roughly half of the students had dreamed about their chosen problem, and around half of those felt that a dream had given them an answer."),
    # --- Hearne & Worsley, Hull, 12 Apr 1975 (Lucidity Letter): pre-agreed left-right signals; "eight" not in a source we could open
    ("he would deliberately move his eyes left and right eight times in a row.",
     "he would deliberately move his eyes left and right, again and again, in a pattern no ordinary dream would make."),
    ("recorded eight unmistakable, deliberate left-right sweeps—", "recorded those deliberate left-right sweeps—"),
    ("publishing landmark papers that finally convinced the mainstream neuroscience community that lucid dreaming is a real, measurable hybrid state of consciousness. Brain scans later revealed what makes Level Six possible: during a lucid dream, that fact-checking dorsolateral prefrontal cortex—the exact region that normally goes dark at Level Three—suddenly switches back on while the rest of the brain remains immersed in REM sleep.",
     "publishing studies that helped convince mainstream science that lucid dreaming is real and measurable. Then in 2012, a small brain-scan case study caught a glimpse of what may make Level Six possible: during lucid dreaming, areas including that fact-checking dorsolateral prefrontal cortex—the very region that goes quiet at Level Three—became more active again, while the dreamer stayed in REM sleep."),
    # --- Saunders et al. 2016 (Conscious Cogn 43:197): 55 % once in life, 23 % monthly or more
    ("only a small fraction reach Level Six regularly.", "fewer than one in four reach Level Six even once a month."),
    ("Maintaining lucidity is a delicate balancing act: too little prefrontal activation and you slip back into Level Three belief; too much excitement and you wake up entirely.",
     "And staying there is a delicate balancing act. Lose focus, and you slip back into Level Three belief. Get too excited, and you wake up entirely."),
    # --- Llinas & Pare 1991 (Neuroscience 44:521)
    ("Decades ago, Llinás noticed something unsettling when he compared the electrical activity of a dreaming brain to a waking brain.",
     "In 1991, he and Denis Paré published an unsettling comparison of the dreaming brain and the waking brain."),
    ("waking consciousness and REM dreaming are fundamentally the exact same intrinsic process.",
     "they argued, waking consciousness and REM dreaming are fundamentally the same kind of process."),
    ("As Llinás famously put it, waking consciousness is essentially a dream", "In other words, on this view, waking consciousness is essentially a dream"),
    # habits: share of REM lost is an estimate
    ("Sleep research points to two remarkably simple, grounded habits.", "Two simple habits are a good place to start."),
    ("cutting your sleep from eight hours to six doesn't just cost you twenty-five percent of your sleep—it can rob you of more than half of your REM dreaming.",
     "cutting your sleep from eight hours to six doesn't just cost you a quarter of your sleep. It can cost you a much bigger share of your dreaming."),
    ("gives your hippocampus a fighting chance", "gives your memory a fighting chance"),
    # publishing order: 18.2 is the IQ film, Hallucination is 18.3
    ("That is where we are going next, inside the eight levels of hallucination your own brain can create on command.",
     "That is a story for another night, inside the eight levels of hallucination your own brain can create."),
]
KEEP_CAPS = {"REM", "PET", "MRI"}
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
