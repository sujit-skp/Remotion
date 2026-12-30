"""Story 18.3 (pattern: Story 18.2 scripts/prep-vo.py).
18.3EightLevelsOfHallucinationYourBrainCreatesWithoutDrugs.md (the user's script, untouched) -> `story script.txt` (one spoken paragraph
per line with a delivery [tag]) -> `voiceover script.txt` (one sentence per line, `# SEG n` every ~100 words at a paragraph
edge). FACT entries (literal text) change the SPOKEN text only where the script states more than its sources support, or
where a line depends on the publishing order (sources in the comments).

    python -I -X utf8 scripts/prep-vo.py
"""
import re
from collections import Counter
from pathlib import Path

STORY = Path(__file__).resolve().parents[1]
SRC = STORY / "18.3EightLevelsOfHallucinationYourBrainCreatesWithoutDrugs.md"

DEFAULT = "calm wonder"
OVERRIDE = [  # (regex on the paragraph's start, tag): first match wins
    (r"^(You have one ping|You haven't taken|For the first few|Right as you|And when REM)", "quiet intensity"),
    (r"^(Ethan |Ethan stares)", "wry humor"),
    (r"^(That doesn't mean|One important|Why does a grieving|Because many people|Level Seven)", "thoughtful reflection"),
    (r"^(The McGill studies|Level Five isn't|Which brings us)", "confident"),
    (r"^(If ten minutes|Level Five takes|For a long time|When the current|Eight years later)", "tense curiosity"),
    (r"^And if you want", "warm encouragement"),
]
FACT = [
    # --- opening: hook scored 89 (review.md, 2026-12-29); the lamp only lights the room, nobody shines it in their eyes
    ("Take an ordinary white ping-pong ball and slice it cleanly in half.",
     "You have one ping-pong ball and ten minutes before your healthy brain starts seeing things. Why does it never warn you what's fake? Take an ordinary white ping-pong ball and slice it cleanly in half."),
    ("lie back in a chair, and shine a soft red lamp directly at your face.", "lie back in a chair, and let a soft red lamp glow in front of you."),
    # --- onset: no paper gives a fixed minute (popular sources say 5 to 15; lab sessions run 25 min, Sci Rep 2024, s41598-024-52372-1)
    ("Then, around the ten-minute mark, something eerie happens.", "Then, for many people, somewhere around the ten-minute mark, something eerie happens."),
    ("from inventing a world that isn't there.", "from inventing a world that isn't there. Not everyone sees something, and if you have ever had seizures or psychosis, please just watch this one."),
    ("a harmless glitch your brain already ran today", "a harmless glitch your brain has probably already run today"),
    # --- Level 1
    ("You look at a two-prong electrical outlet and see", "You look at an electrical outlet and see"),
    ("For decades, people swore it was", "For decades, some people swore it was"),
    # Hadjikhani et al. 2009, NeuroReport 20(4):403-407: 165 ms, ventral fusiform cortex, similar time and place to faces
    ("published a study in the journal NeuroImage using", "published a study in the journal NeuroReport using"),
    ("They found that a specialized region called the fusiform face area—the brain's dedicated face-recognition hub—lit up within roughly one hundred seventy milliseconds of seeing a face-like object, almost identically to how it responds to a real human face.",
     "They found that part of the fusiform cortex—a key region for recognizing faces—lit up about one hundred sixty-five milliseconds after seeing a face-like object, at nearly the same time and place as it does for a real human face."),
    ("From an evolutionary standpoint, this hair-trigger sensitivity makes complete sense.", "One popular explanation comes from evolution."),
    ("for a face cost you nothing. Your brain is wired to prefer", "for a face cost you almost nothing. So your brain seems wired to prefer"),
    # --- Level 2: cause of exploding head syndrome is a hypothesis; "typically painless" (Cephalalgia 2020, 0333102420902705)
    ("it is completely painless and medically benign. Right as you are drifting off to sleep, your brain's auditory neurons misfire all at once instead of powering down gradually, producing a deafening, phantom bang—like a gunshot, a slammed door, or a cymbal crash right beside your pillow.",
     "it is usually painless and considered harmless. Right as you are drifting off to sleep, you hear a deafening, phantom bang—like a gunshot, a slammed door, or a cymbal crash right beside your pillow. The leading idea is that neurons in your brainstem fire all at once instead of powering down gradually."),
    ("across almost every culture on Earth", "in cultures all over the world"),
    # --- Level 3: Metzger 1930 (Psychol. Forschung 13:6-29) used a blank wall: fog of indefinite depth; ping-pong balls came about 1951
    ("first systematically studied in the 1930s by German Gestalt psychologist Wolfgang Metzger. Metzger had volunteers", "introduced in 1930 by the German Gestalt psychologist Wolfgang Metzger. Metzger had volunteers"),
    ("Within minutes, the volunteers reported that the flat surface seemed to dissolve into a foggy depth, followed by flashes of color, drifting mist, and phantom shapes.",
     "The flat surface seemed to dissolve into a fog with no clear depth. Later researchers added the ping-pong balls, the red light, and the static, and people reported flashes of color, drifting mist, and phantom shapes."),
    ("your sensory neurons adapt and stop firing new signals. Your visual cortex", "your senses adapt, and less and less new information gets through. Your visual cortex"),
    ("In response, it cranks up its internal", "In response, researchers think, it cranks up its internal"),
    # --- Level 4: Bexton, Heron & Scott 1954 / Heron 1957 via Lloyd et al. (22 male students, $20 a day, many lasted 2-3 days, "like having
    #     a dream while awake") and Time, 1957 "Twilight of the Brain" (yellow men, squirrels, prehistoric animals, false teeth, two bodies).
    #     "Couldn't change the channel" and the marching eyeglasses: no source found -> cut. Zuckerman 1969: complex reports in 15-20 %
    ("and listened to the steady hum of an air conditioner.", "and heard nothing but a steady hum."),
    ("Almost none of them lasted more than forty-eight to seventy-two hours.", "Many of them lasted only two or three days."),
    ("Within a day or two, their starved brains began erupting with vivid, uncontrollable hallucinations—what Heron described in Scientific American as being like sitting in a movie theater where you couldn't change the channel. Volunteers reported seeing rows of little yellow men with black caps, eyeglasses marching down a street, geometric wallpaper patterns, and in one famous account, a procession of squirrels with sacks marching purposefully across a snowy field. Some even felt strange distortions in their own bodies, as if their minds had detached and were floating above the bed.",
     "Then their starved brains began putting on a show. Volunteers said it was like having a dream while awake, a movie they could not switch off. First came dots and patterns. Then came rows of little yellow men with black caps, prehistoric animals, a set of gigantic false teeth floating down a river on a raft, and in one famous account, a procession of squirrels with sacks marching purposefully across a snowy field. Two students even felt a second body lying right beside them on the bed."),
    ("The McGill studies proved that the human brain does not simply rest when you starve it of input. It requires a steady stream of external stimulation to stay anchored to reality.",
     "Later reviews found that scenes this detailed came to only about one volunteer in five or six. But the lesson of McGill survived: the human brain does not simply rest when you starve it of input. It needs a steady stream of stimulation to stay anchored to reality."),
    # --- Level 5: Shackleton, South (1919), ch. 10: "it seemed to me often that we were four, not three"; Worsley and Crean said the same
    ("Sir Ernest Shackleton and his men famously felt an extra presence guiding them across the frozen mountains of South Georgia in 1916.",
     "In 1916, Sir Ernest Shackleton and two of his men marched for thirty-six hours across the frozen mountains of South Georgia. He later wrote that it often seemed to him that they were four, not three. He said nothing at the time. Then both of his companions confessed to the same feeling."),
    # Arzy, Seeck, Ortigue, Spinelli & Blanke 2006, Nature 443:287 + BPS digest 1 Oct 2006 (what she said)
    ("they applied a tiny, painless electrical pulse", "they applied a tiny electrical current"),
    ("The instant the current turned on, the woman looked over her shoulder. She told the doctors she felt a shadowy, silent person sitting right behind her, mimicking her exact posture. When she leaned forward, the shadow leaned forward. When she hugged her knees, the shadow wrapped its arms around her. When the doctors turned the current off, the ghost vanished instantly.",
     "When the current turned on, the woman told the doctors that a shadowy, silent person was right behind her, almost touching her body. When she sat up and hugged her knees, the shadow sat up too, and wrapped its arms around her. When she tried to read a card, she said the shadow wanted to take it away. And the doctors could bring the ghost back, again and again, by stimulating the same spot."),
    # Blanke et al. 2014, Curr Biol, doi 10.1016/j.cub.2014.09.049; two asked to stop (Scientific American, Nov 2014)
    ("published a follow-up study in Current Biology proving you don't even need", "published a follow-up study in Current Biology showing you don't even need"),
    ("and several of them suddenly felt the eerie presence of an invisible person standing right behind them in the room.",
     "and several of them suddenly felt the eerie presence of an invisible person standing right behind them in the room. Two were so disturbed that they asked to stop."),
    ("Level Five isn't a spirit in the room. It is your brain's own body-map,", "So Level Five may not be a spirit in the room. It looks like your brain's own body-map,"),
    # --- Level 6: Lullin's age is 87, 89 or 90 depending on the source; he had had cataract surgery
    ("the strange experiences of his eighty-nine-year-old grandfather, Charles Lullin.", "the strange experiences of his grandfather, Charles Lullin, who was almost ninety."),
    ("but he had lost almost all of his eyesight to cataracts.", "but after cataracts he had lost most of his eyesight."),
    ("who saw everything from Victorian crowds to cartoon figures.", "who saw everything from people in Eastern dress to cartoon figures."),
    ("The mechanism is the same principle", "The leading explanation is the same principle"),
    # Sacks, TED2009: "about 10 percent of the visually impaired people get visual hallucinations ... no more than one percent acknowledge them"
    ("they hide it from their families and doctors.", "they hide it from their families and doctors. Sacks said that about one in ten visually impaired people see things like this, and only about one in a hundred admits it."),
    # --- Level 7: Rees 1971, BMJ 4:37-41: 293 widowed people, "almost half"; presence 39.2 %, seen 14.0 %, heard 13.3 %; 27.7 % had told
    #     anyone; a majority found it helpful (figures via the 50-year review, Cambridge)
    ("published a landmark study in the British Medical Journal that quietly overturned decades of assumptions about bereavement.", "published a landmark study in the British Medical Journal."),
    ("To his astonishment, nearly half of them—forty-seven percent—reported having vivid sensory experiences of their deceased spouse. Some felt an unmistakable physical presence in the room; others saw their partner sitting in their favorite chair, or heard their voice call out from the hallway. Most of them had never told a single soul, not even their closest friends, out of fear of being labeled crazy. Yet the vast majority said the experiences felt deeply comforting.",
     "Nearly half of them said they had sensed their dead husband or wife in some way. Most often it was a quiet feeling that the person was still in the room. Some saw their partner, perhaps in a favorite chair, and some heard their voice. Only about one in four had ever told anyone, often out of fear of being laughed at. Yet most of them said these moments helped."),
    ("Why does a grieving brain generate these presences? Because for years or decades, your brain built", "Why does a grieving brain generate these presences? One idea is that for years or decades, your brain built"),
    ("your brain's deep predictive circuits take months to update.", "your brain's deep predictions take much longer to update."),
    # Luhrmann et al. 2015 (online 2014), Br J Psychiatry 206:41-44: 60 people who met criteria for schizophrenia, 20 per site
    ("comparing people who heard voices across the United States, Ghana, and India. While the American participants were far more likely to experience the voices as harsh, intrusive, and frightening—a sign of a broken brain—participants in Ghana and India were significantly more likely to describe their voices as playful, familiar, or like family members offering advice.",
     "comparing people with serious psychotic illness who heard voices, twenty each in the United States, Ghana, and India. The Americans more often described their voices as violent and intrusive, a sign of a broken brain. Many people in Ghana and India described a relationship: voices that were playful, or familiar, or even family members offering advice."),
    # --- Level 8: "controlled hallucination" is older than Seth (Being You traces it to a 1990s seminar by Ramesh Jain)
    ("That phrase comes from British neuroscientist Anil Seth,", "The phrase itself is older, but the person who made it famous is British neuroscientist Anil Seth,"),
    # --- outro: no promise about the publishing order
    ("our next two videos in this series dive straight into the seven levels of dreaming and the eight levels of dark manipulation.",
     "two more videos on this channel are waiting for you: the seven levels of dreaming, and the levels of dark manipulation."),

]
KEEP_CAPS = {"NASA", "REM"}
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
