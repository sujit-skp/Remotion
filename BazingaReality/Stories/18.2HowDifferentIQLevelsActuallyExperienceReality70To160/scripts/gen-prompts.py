"""Story 18.2 (pattern: Story 18.1 scripts/gen-prompts.py): the WHOLE-FILM Flow batch, stills only -> prompts.txt, and the
scene -> time -> part -> beat map -> flow-plan.md.
    python -I -X utf8 scripts/gen-prompts.py
Each scene has an ANCHOR phrase from the spoken text, checked in order. Source, first one that exists: voiceover.json (real
times), `voiceover script.txt`, else the user's original script (times ESTIMATED at 158 words a minute, marked ~).
Scenes already cleaned (media/images/flow/sceneNNN-CLEAN.png) are left out, so prompts.txt = only what is still to make.
Rules kept in every prompt: Ethan is photoreal and described the same way every time (the man on this story's Gemini
thumbnails, olive-grey T-shirt so he differs from 18.1's navy); Ethan himself stands in for EVERY IQ level, so no other person
is ever pictured as "a low-IQ person" or "a genius"; no real person's likeness (Binet, Simon, Wechsler, Cowan, Raven, Newton,
von Neumann, Kahan, Ross, Dunning, Kruger, Flynn get Commons photos or plain figures); no children; no brands; no readable text.
"""
import json
import re
from pathlib import Path

STORY = Path(__file__).resolve().parents[1]
DONE_DIR = STORY / "media" / "images" / "flow"
PART_S, WPM = 150.0, 158
SKIP: set[int] = set()

FACE = "a man in his early thirties with short tousled dark-brown hair, light stubble and blue-grey eyes"
ETHAN = FACE + ", wearing a plain olive-grey crew-neck T-shirt"
CALM = "a woman in her thirties with curly black hair tied back, wearing a plain mustard-yellow shirt"
KITCHEN = "an ordinary family kitchen in the evening with pale-green cupboards, a white tiled floor and a steel stove"
P = "Photorealistic cinematic photograph of "
IMG_TAIL = ("Rich saturated colour, ultra-detailed. No text, lettering, numbers, captions, labels, logos or watermarks of any "
            "kind; any screen faces away or shows only a soft blank glow. No border, no black bars, pure full-bleed "
            "edge-to-edge. A single full-bleed frame, not a grid or multi-panel layout. 16:9 widescreen composition. Still image only.")

# (scene, anchor phrase in the spoken text, beat, image prompt)
S = [
    # ---------------- hook + what IQ is
    (1, 'same kitchen at seven', 'the kitchen crisis, nobody in it yet',
     KITCHEN + ", a puddle of soapy water spreading across the tiles from an open dishwasher, a pot boiling over with white foam and steam on the stove, and a completely dark hallway through the doorway."),
    (2, 'freezes with a dish towel', 'Ethan: every alarm at the same volume',
     ETHAN + ", standing frozen in " + KITCHEN + ", a dish towel hanging from one hand, eyes wide and overwhelmed, thick steam swirling around him and soapy water on the floor."),
    (3, 'turn off the burner first', 'the calm one: burner first',
     CALM + ", calmly turning a knob on the stove in " + KITCHEN + ", relaxed focused face, a pot of foaming pasta water settling, steam drifting away."),
    (4, 'check the circuit breaker last', 'the breaker last',
     "a close-up of a dry hand holding a torch toward an open household electrical panel with plain unmarked switches in a dark dry hallway."),
    (5, 'same mental lens', 'the same view through two lenses',
     "a pair of round spectacles held up in front of a sunset city skyline, the left lens showing the city perfectly sharp and the right lens showing it as swirling soft coloured blur."),
    (6, 'in standard classrooms', '1905: the classroom behind the test',
     "an empty French school classroom of the early 1900s, rows of worn wooden desks with inkwells, a clean blank blackboard, morning sun through tall windows, nobody in view."),
    (7, 'rough snapshot', 'a rough snapshot, not a stamp',
     "an early-1900s wooden table by a window with a few simple test objects laid out neatly: plain wooden blocks, two small brass weights, a key, a coin with no markings and a ball of string, warm light."),
    (8, 'statistical bell curve', 'people standing in a bell curve',
     "a huge crowd of ordinary adults seen from high above on a pale plaza, standing close together so that the crowd forms one smooth bell-shaped hill, tall in the middle and thin at both ends, long morning shadows."),
    (9, 'does not measure kindness', 'what the score cannot see',
     "a stranger holding a bright umbrella over an elderly woman at a rainy city crossing in the evening, both smiling, warm reflections on the wet street."),
    (10, 'each of those four worlds', 'four doors, four worlds',
     "four tall closed doors side by side in a dark hall, each with a differently coloured glow shining out around its edges: amber, green, blue and violet."),
    # ---------------- IQ 70: hidden friction
    (11, 'hidden friction', 'the same street, against the wind',
     ETHAN + ", leaning hard into a fierce wind on an ordinary city pavement, clothes and hair blown back, while other people stroll past him in calm still air, seamless and surreal."),
    (12, 'mental workbench', 'working memory = a workbench',
     "a tidy wooden workbench in a warm workshop, one lamp above it, a few simple hand tools hanging on the wall and the worktop empty and ready."),
    (13, 'four meaningful chunks', 'about four chunks at a time',
     "exactly four glowing glass cubes, amber, blue, green and violet, sitting side by side and filling the top of a small wooden workbench in a dark workshop."),
    (14, 'workbench is smaller', 'a smaller bench: things slide off',
     "a very small wooden workbench in a dark workshop overcrowded with glowing glass cubes, two of the cubes caught in mid-air as they fall off the edge."),
    (15, 'single government form', 'one ordinary form',
     ETHAN + ", sitting at a kitchen table at night behind tall stacks of paper forms whose print is only a soft illegible blur, pen in hand, tired but determined."),
    (16, 'brick wall', 'for him it is a brick wall',
     "a tall solid red-brick wall standing in the middle of a bright modern public office, completely blocking the way to the service counter, one empty chair in front of it, surreal."),
    (17, 'doctor speaks quickly', 'the doctor talks too fast',
     ETHAN + ", sitting in a bright doctor's office and trying hard to follow while a doctor in a white coat talks quickly with both hands blurred in motion."),
    (18, 'move the pallets', 'five steps, three hidden assumptions',
     ETHAN + ", in a high-visibility vest in a large warehouse, listening with a worried face to a busy supervisor who points in another direction, wooden pallets with plain boxes around them."),
    (19, 'forty page software', 'forty pages of terms',
     ETHAN + ", sitting on a couch while an endless strip of white paper with faint illegible print pours over his lap, across the floor and out of the room, his face blank with exhaustion, funny."),
    (20, 'love their families fiercely', 'deep friendships, a full life',
     ETHAN + ", laughing with adult friends and relatives of all ages around a crowded dinner table in a warm garden at dusk, string lights above."),
    (21, 'hands on skills', 'mastery in the hands',
     "a close-up of skilled hands planing a long curl of wood from a beautiful half-finished chair in a sunlit workshop, golden dust in the air."),
    # ---------------- IQ 100: the world built for you
    (22, 'highway signs', 'the world spaced to fit',
     "a wide smooth highway at golden hour seen through a car windscreen, evenly spaced large green overhead signs that are completely blank, calm traffic."),
    (23, 'walks into a coffee shop', 'the coffee shop fits',
     ETHAN + ", chatting easily with a smiling barista at the counter of a sunny coffee shop, the menu board behind them completely blank."),
    (24, 'learn complex trades', 'average is astonishingly capable',
     "a baker in a flour-dusted apron proudly lifting golden loaves out of a big oven in a busy small bakery before sunrise."),
    (25, 'sprinting to keep up', 'the same pace',
     "two friends jogging side by side in perfect step along a tree-lined river path in the morning, relaxed and talking."),
    (26, 'leans back on his couch', 'the VIP treatment',
     ETHAN + ", leaning back on a couch like a king with his hands behind his head, a red carpet rolled out to his feet in an ordinary cosy living room, delighted face, funny."),
    (27, 'hidden blind spot', 'the blind spot',
     "a close-up of a car's wing mirror showing an empty road, while a cyclist rides right beside the car just outside the mirror's view, golden light."),
    # ---------------- IQ 130: the hidden architecture
    (28, 'one square missing', 'one square missing',
     "a wooden tray with a three-by-three grid of coloured glass tiles with simple geometric shapes, eight tiles in place and one empty square glowing softly, on a dark table."),
    (29, 'hidden architecture connecting', 'seeing the lines between things',
     "a city at night from above with fine glowing threads of blue and gold light connecting the buildings, streets and bridges into one delicate web."),
    (30, 'room applauds the incentive', 'everyone claps, he sees month three',
     ETHAN + ", standing at the back of a bright meeting room with a worried thoughtful face while all his colleagues in front of him clap and cheer."),
    (31, 'invisible dominoes falling', 'the dominoes',
     "a long curving row of person-sized plain white dominoes toppling one after another through an empty modern office, seen from the first one, dramatic light."),
    (32, 'with their knuckles', 'the tapper',
     "a close-up of a person's knuckles tapping on a wooden table, a second person across the table leaning in and listening with a puzzled face, softly out of focus."),
    (33, 'booming crystal clear', 'the melody inside the tapper',
     "a woman sitting at a small table with her eyes closed and a blissful smile, one hand resting on the tabletop, a full symphony orchestra glowing in golden light in the darkness behind her."),
    (34, 'straight to step e', 'A to E, with nothing between',
     ETHAN + ", standing on the far bank of a wide river and waving back, one stepping stone at each bank and only deep water where the middle stones should be, friends stranded on the near bank."),
    (35, 'complicated board game', 'the board game',
     ETHAN + ", leaning over a table and excitedly explaining a complicated board game with plain unmarked wooden pieces while three friends stare at him in blank silence, warm evening room, funny."),
    (36, 'ten possible futures', 'ten futures at once',
     ETHAN + ", seen from behind at the start of a misty field at night where one path splits into ten faintly glowing paths, some golden and some leading into dark storm clouds."),
    # ---------------- IQ 160: where the ruler breaks
    (37, 'one in thirty thousand', 'one seat in a stadium',
     "a vast full stadium at night, tens of thousands of people in darkness, one single seat lit by a bright narrow beam of light from above."),
    (38, 'ruler itself starts to break', 'the ruler breaks down',
     "a long plain wooden ruler with simple unnumbered notches on dark velvet, solid at the near end and crumbling into splinters and floating dust at the far end."),
    (39, 'pages of a phone book', 'a page at a glance (von Neumann story)',
     "a very thick old open book on a 1930s wooden desk, its thin pages covered in tiny completely illegible print, a green-shaded lamp, one page caught in mid-turn, nobody in view."),
    (40, 'solitude of thought', 'the solitude',
     ETHAN + ", sitting alone with a small lantern on a tiny rock island in a calm dark sea under a huge starry sky, one other tiny light very far away on the horizon."),
    (41, 'tribal identity', 'the same chart, two tribes',
     "two groups of adults facing each other across a long table, one group in plain blue shirts and the other in plain orange shirts, both pointing at the same blank sheet of paper between them, tense mood."),
    (42, 'persuasive defense attorney', 'defending your own blind spots',
     FACE + ", wearing a dark suit, making a passionate speech in an empty wooden courtroom to a tall mirror that stands where the judge should sit, his own reflection nodding back, surreal."),
    (43, 'fool yourself in higher', 'self-deception in high definition',
     ETHAN + ", looking into a bathroom mirror in which his reflection wears a golden crown and a proud smile, while he himself wears no crown and looks unsure, funny."),
    (44, 'struggle to apologize', 'the hard part is still sorry',
     ETHAN + ", standing outside a closed front door in the evening rain with a small bunch of flowers, one hand raised to knock but hesitating."),
    # ---------------- three effects + habits
    (45, 'default setting of the universe', 'everyone is their own default',
     "tired commuters sitting side by side in an evening train, each with a small softly glowing miniature world floating above their head, every world a different colour and landscape."),
    (46, 'overestimate their mastery', 'the top of a very small hill',
     "a beginner hiker in brand-new gear posing triumphantly on top of a tiny grassy mound, enormous snowy mountains towering unnoticed behind them, funny."),
    (47, 'generation after generation', 'generation after generation',
     "four generations of adult women of one family standing in a row in a sunny garden, from a great-grandmother in her nineties to a granddaughter in her twenties, smiling."),
    (48, 'better nutrition', 'what changed: the world around us',
     "a sunlit kitchen table with fresh fruit, bread, a glass of milk, a stack of plain unmarked books and a wooden puzzle, bright and hopeful."),
    (49, 'rigid stone carved', 'not a stone: something alive',
     "a large carved grey stone block split open by a vigorous young green tree growing out of it, sunlight through the leaves."),
    (50, 'pause before assuming', 'habit 1: show the missing steps',
     ETHAN + ", sitting beside a friend at a table and patiently laying out plain wooden blocks one by one in a row to explain something, the friend's face lighting up with understanding."),
    (51, 'offload it onto paper', 'habit 2: put it on paper',
     "a close-up of a hand drawing four simple empty boxes joined by arrows on a white sheet of paper, a mug of tea beside it, calm morning light."),
    (52, 'inventing things that', 'next: things that are not in the room',
     ETHAN + ", sitting alone in " + KITCHEN + ", now tidy and dimly lit, staring at a faint translucent human-shaped shimmer of light sitting in the chair opposite him, eerie and wondrous."),
]


def norm(s):
    return re.sub(r"[^a-z0-9'\s-]", "", s.lower().replace("’", "'").replace("—", " ").replace("-", " ")).split()


vo, txt = STORY / "voiceover.json", STORY / "voiceover script.txt"
toks, tstart = [], []
if vo.exists():
    src, mark = "voiceover.json", ""
    for w in json.loads(vo.read_text(encoding="utf8"))["words"]:
        for tok in norm(w["word"]):
            toks.append(tok); tstart.append(w["start"])
else:
    f, mark = (txt if txt.exists() else STORY / (STORY.name + ".md")), "~"
    src = f.name + f", times estimated at {WPM} words a minute"
    toks = norm(re.sub(r"\[[^\]]+\]|^# SEG.*$", " ", f.read_text(encoding="utf8"), flags=re.M).replace("…", " "))
    tstart = [i * 60 / WPM for i in range(len(toks))]
times, pos, bad = {}, 0, []
for n, anchor, *_ in S:
    a = norm(anchor)
    hit = next((i for i in range(pos, len(toks)) if toks[i:i + len(a)] == a), None)
    if hit is None:
        bad.append(f"scene {n}: anchor {anchor!r} not found after word {pos}"); continue
    times[n] = tstart[hit]; pos = hit
if bad:
    raise SystemExit("\n".join(bad))

todo = [s for s in S if s[0] not in SKIP and not (DONE_DIR / f"scene{s[0]:03}-CLEAN.png").exists()]
out = ["TITLE", STORY.name, "",
       f"(Bazinga Reality story 18.2 — WHOLE-FILM batch. Set Flow's aspect ratio to 16:9. {len(todo)} scenes, stills only, no video. "
       "Our invented lead Ethan is photoreal and described the same way every time; no real person, no children, no brands, no "
       "readable text. Shown framed inside our 2D sets, captioned as AI. The scene → part map is in flow-plan.md.)", ""]
for n, _, _, img in todo:
    out += [f"Scene {n}", f"Image: {P}{img} {IMG_TAIL}", ""]
plan = ["# Story 18.2 Flow plan (scene → part → beat)", "",
        f"Generated by scripts/gen-prompts.py with prompts.txt, from {src}. Real researchers get Commons photos (archive/) or plain "
        f"figures, never Flow. Parts are provisional ({PART_S / 60:.1f} min each).", "", "| scene | time | part | beat |", "|---|---|---|---|"]
for n, _, beat, _ in S:
    t = times[n]
    state = " (SKIPPED: drawing kept)" if n in SKIP else "" if any(s[0] == n for s in todo) else " (DONE)"
    plan.append(f"| {n} | {mark}{int(t // 60)}:{int(t % 60):02} | {int(t // PART_S) + 1} | {beat}{state} |")
(STORY / "prompts.txt").write_text("\n".join(out), encoding="utf8")
(STORY / "flow-plan.md").write_text("\n".join(plan) + "\n", encoding="utf8")
per = {}
for t in times.values():
    per[int(t // PART_S) + 1] = per.get(int(t // PART_S) + 1, 0) + 1
print(len(todo), "scenes to make; per part", per, "| film", f"{mark}{(tstart[-1]) / 60:.1f} min |", src)
