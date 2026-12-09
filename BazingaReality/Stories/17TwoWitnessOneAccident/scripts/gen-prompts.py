"""Story 17 (pattern: Story 16 gen-prompts.py): the WHOLE-FILM Flow batch → prompts.txt, and the scene → part → beat map
→ flow-plan.md. Every Image gets the same quality/no-text tail; every Video the same Veo 3.1 Lite frame-lock wording.
    python -I -X utf8 scripts/gen-prompts.py
User, 2026-12-09: "we can have some images and some videos from flow … I mark as AI" → stills + a few clips (8).
Script rules kept OUT of every prompt: no image of the impact moment or its replays, no van interior, never Neil's hands
at the wheel, no phone in Neil's hand, no flashing beacon (the film's question). Our cast is photoreal but described the
same way every time; no real person's likeness, no brands, no readable text; family-friendly, fully clothed.
Parts are provisional (13-part plan in plan.md); a scene not made yet keeps the drawing.
"""
from pathlib import Path

STORY = Path(__file__).resolve().parents[1]
DONE_DIR = STORY / "media" / "images" / "flow"
SKIP: set[int] = set()

BEA = "an ordinary woman baker in her early thirties with dark curly chin-length hair, wearing a coral dress and a cream apron"
DAD = "her father, a cheerful bald man in his sixties with a short grey beard and glasses, wearing a mustard shirt and a cream apron"
VIC = "an ordinary man in his forties with messy ginger hair, wearing a plain blue button-up shirt and navy trousers"
RUTH = "a pharmacist in her fifties with grey hair in a neat bun and glasses, wearing a white pharmacist's coat over a sage-green dress"
NEIL = "an ordinary delivery driver in his thirties with short dark hair, wearing a plain orange polo shirt and a navy cap"
NINA = "a depot supervisor in her forties with straight black hair and a fringe, wearing a plum-coloured dress"
STREET = ("a small sunny British high street: a bakery with a striped coral-and-cream awning, a big window with a tall stack of "
          "golden bread loaves and a round bright yellow clock above its door, a pharmacy next door, a bus stop further along")

IMG_TAIL = ("Rich saturated colour, natural daylight, ultra-detailed. No text, lettering, numbers, captions, labels, logos or "
            "watermarks of any kind. No border, no black bars, pure full-bleed edge-to-edge. A single full-bleed frame, not a "
            "grid or multi-panel layout. 16:9 widescreen composition. Still image only.")
VID_HEAD = ("Animate the attached image (the scene image you just created) into one 8-second video with the Google Veo 3.1 Lite "
            "model, 16:9 widescreen. Keep the exact same frame, subjects, faces, clothes, colours, lighting and composition as the "
            "image; locked camera, no zoom, no pan, no cuts, no new people, animals or objects. Very minimal, gentle motion only: ")
VID_TAIL = " Slow, smooth, natural movement throughout. No text or captions, no speech."
P = "Photorealistic cinematic photograph of "

# (scene, part, beat, image prompt, video motion or None)
S = [
    # ---------------- Part 1: the hook + Bea's first ninety seconds
    (1, 1, "the street before anything happens (booth monitor / 'through this window')",
     P + STREET + ". A closed red umbrella lies on the bakery's front step. Quiet late-morning light, no vehicles on the road, no people. Wide shot from across the road.",
     "the awning flutters softly in a light breeze and a few leaves drift along the pavement; nothing else moves."),
    (2, 1, "inside the bakery, Bea already on her way to the door",
     P + BEA + ", stepping quickly out from behind a bakery counter piled with bread toward the glass front door, a worried look toward the street. Warm bakery interior, flour dust in the sunlight.",
     "she takes two quick steps toward the door and reaches for the handle; dust motes drift in the light."),
    (3, 1, "across the street: Vic has put down his shopping and runs",
     P + "a paper shopping bag with a baguette poking out, set down on the pavement beside a bus stop shelter; in the background " + VIC + " jogging away toward the road, seen from behind. Sunny street, slightly blurred background.",
     "the man in the background jogs a few steps further away toward the road; the bag stays still."),
    (4, 1, "'would you sign your name under their story?' — a blank statement form and a pen",
     P + "a blank witness statement form with empty ruled lines and a signature line lying on a wooden desk, a ballpoint pen resting across it, soft window light. The paper is blank, nothing written on it.",
     None),
    # ---------------- Part 2: Vic's account, Ruth's question, the freeze
    (5, 2, "a carton of eggs: the only serious injury of the afternoon",
     P + "an open cardboard egg carton inside a paper shopping bag on a pavement, one egg cracked with a little yolk running, the other eggs fine. Close-up, gentle comic mood.",
     None),
    (6, 2, "Vic texts his wife from the bus stop",
     P + VIC + ", standing at a bus stop holding a paper shopping bag in one hand and typing a message on his phone with the other, relieved expression; the phone screen faces away from the camera.",
     None),
    (7, 2, "Ruth arrives from the pharmacy",
     P + RUTH + ", stepping out of a pharmacy doorway onto a sunny pavement, frowning with concern at something down the street, one hand on her glasses.",
     "she steps forward out of the doorway and adjusts her glasses, frowning; the shop door swings softly behind her."),
    (8, 2, "a supervisor who takes phone-use complaints very seriously",
     P + "a delivery depot office wall with a pinboard holding a simple pictogram poster of a mobile phone crossed out in red, a clipboard and a row of van keys on hooks. No words anywhere.",
     None),
    # ---------------- Part 3: the parts you supplied for free
    (9, 3, "six exhausted men turning a crank under the bonnet",
     P + "the open bonnet of a plain blue delivery van with no logo, revealing, instead of an engine, six tiny exhausted men in grease-stained overalls turning a big hand crank together. Whimsical but photoreal, daylight.",
     None),
    (10, 3, "a two-second glimpse through a bakery window: 'delivery driver slowing down', not 'blue rectangle getting bigger'",
     P + "the view from inside a bakery past a stack of bread loaves, through the shop window, of a plain blue delivery van with no logo passing slowly on the sunny street outside, the van slightly motion-blurred. Nothing else happening.",
     None),
    (11, 3, "telling somebody the story tonight — giving it an order",
     P + BEA + " (without the apron, in the coral dress), sitting at a cosy kitchen table in the evening telling an animated story to a friend over cups of tea, gesturing with her hands, warm lamp light.",
     None),
    (12, 3, "a family story told about you as a small child",
     P + "a happy multi-generation family laughing together around a dinner table at home in the evening, one adult in the middle of telling a funny story with big gestures, warm light, plates of food.",
     "the family laughs, one person wipes a tear of laughter, the storyteller gestures; the candles flicker."),
    # ---------------- Part 4: source monitoring; Loftus & Palmer 1974 begins
    (13, 4, "the sandwich in the video player",
     P + "a small child of about four in pyjamas in a 1990s living room, carefully pushing a slice of sandwich into the slot of an old black VHS video player under a chunky television, seen from the side, warm lamp light, funny and innocent.",
     "the child pushes the sandwich slowly further into the video slot and looks back over a shoulder with a proud grin."),
    (14, 4, "a photograph, a retelling, a mental picture — the old family album",
     P + "an old family photo album lying open on a sofa, faded 1990s snapshots of a small child at birthday parties and in a living room, soft afternoon light. The photos are small and slightly blurred.",
     None),
    (15, 4, "1974: students watching films of traffic accidents",
     P + "a 1970s university classroom: rows of students in 1970s clothes watching a short film projected onto a pull-down screen from a film projector at the back, the projected picture is a blurred road scene with two cars, beams of projector light through dust.",
     None),
    (16, 4, "a speed question tucked into the questionnaire",
     P + "a 1970s paper questionnaire on a school desk, a student's hand holding a pencil above an empty answer box, the printed questions blurred and unreadable, warm classroom light.",
     None),
    # ---------------- Part 5: the speedometer, the broken glass
    (17, 5, "move the needle nine miles an hour by changing the caption",
     P + "a car's analogue speedometer close-up at night with a glowing needle, the dial markings soft and out of focus, the needle the only sharp thing.",
     "the speedometer needle swings slowly upward and settles a little higher; the dial glow pulses softly."),
    (18, 5, "broken glass — there was none in the film",
     P + "scattered pieces of broken glass glittering on grey road tarmac in sunlight, close-up, no cars or people in view.",
     None),
    (19, 5, "a week later, the students come back for more questions",
     P + "a 1970s university classroom with students seated in rows quietly filling in paper questionnaires with pencils, one student pausing and thinking, soft daylight from tall windows.",
     None),
    (20, 5, "a tick in a box: the wobble disappears",
     P + "a close-up of a pen making a tick mark in an empty square box on a printed paper form, the rest of the form blurred and unreadable.",
     None),
    # ---------------- Part 6: two signatures, one source
    (21, 6, "Vic and Bea compare notes on the pavement",
     P + VIC + " and " + BEA + " standing on a sunny pavement outside a bakery, talking intently, he gestures toward the street, she nods; a blue delivery van parked in the soft-focus background (outside only, the cab not visible).",
     "they keep talking: he gestures toward the street, she nods slowly; the awning moves a little in the breeze."),
    (22, 6, "write your accounts separately — different buildings if you like",
     P + "an ordinary person sitting alone at a small table in a quiet empty room writing on a sheet of paper with a pencil, concentrating, soft window light, the writing blurred.",
     None),
    (23, 6, "three friends say the restaurant is terrible",
     P + "three friends at a café table pulling disgusted faces while warning a fourth friend about a restaurant, exaggerated comic expressions, bright daylight.",
     None),
    (24, 6, "one bad bowl of soup in February",
     P + "a single sad-looking bowl of lukewarm soup on a restaurant table in winter, a spoon beside it, grey window light, rain on the glass.",
     None),
    # ---------------- Part 7: the lake on your side of the train; Neil at the depot
    (25, 7, "a lake on your side of the train",
     P + "the view through a train window of a calm lake with a single duck swimming near the shore, green hills, the window frame at the edges of the picture, bright day.",
     "the landscape slides gently past the train window and the duck paddles; light reflections move on the glass."),
    (26, 7, "the depot: Nina with a photograph of the dent and two statements",
     P + NINA + ", sitting at a desk in a small delivery-depot office holding a printed photograph of a small dent on the rear of a silver hatchback, two sheets of paper beside it, serious expression, fluorescent light.",
     None),
    (27, 7, "Neil with half a sandwich, wishing he'd joined a union",
     P + NEIL + ", sitting on an office chair across a desk holding half a sandwich, looking worried and tired, a paper lunch bag on his lap, fluorescent depot office light.",
     None),
    (28, 7, "a receipt stapled to the bag so it's almost impossible to open",
     P + "a brown paper takeaway lunch bag folded over at the top with a white paper receipt stapled right across the fold, close-up on a table, comic frustration.",
     None),
    # ---------------- Part 8: the receipt, Nina's rule
    (29, 8, "he lifted his jacket to get at the phone in his pocket (after getting out)",
     P + NEIL + " standing outside on a pavement, lifting the hem of an open navy jacket to reach into his trouser pocket, seen from the waist up, a bit flustered.",
     None),
    (30, 8, "label every line with a reason",
     P + "an investigation board on an office wall: printed photos of a street, a van and a dented car joined by red strings, with small blank cards pinned along each string, a marker pen on the ledge.",
     None),
    (31, 8, "Nina calls Bea back",
     P + NINA + ", at her depot desk talking on a landline telephone receiver, leaning forward and smiling encouragingly, an open notebook in front of her.",
     None),
    (32, 8, "spot your old school friend in a blurry group photo",
     P + "an old, slightly blurry school class photograph of about twenty children in rows, faded colours, held in a hand.",
     None),
    # ---------------- Part 9: lineups, confidence, the walrus moustache
    (33, 9, "a lineup — the person seen was not in it",
     P + "a police identification lineup room: six ordinary men of different looks standing against a wall with horizontal height lines, seen through a one-way window, neutral faces, cool lighting.",
     None),
    (34, 9, "five clean-shaven men and a walrus applying for a mortgage",
     P + "a row of six head-and-shoulders photographs of men on a table: five clean-shaven ordinary men and one with a gigantic bushy walrus moustache, comic but photoreal.",
     None),
    (35, 9, "a fair lineup: the presenter doesn't know which one",
     P + "a witness at a table looking carefully at a spread of six similar photographs of men, while an officer across the table looks down at a clipboard, neutral expression, quiet room.",
     None),
    (36, 9, "after three conversations and a photo in the group chat",
     P + "a smartphone lying on a café table showing a busy group chat full of message bubbles and a small photo, the text too small and blurred to read, cups around it.",
     None),
    # ---------------- Part 10: the original records; listen to the crash again
    (37, 10, "the answer you wrote down — sealed",
     P + "a sealed envelope with a red wax seal lying on a wooden desk beside a pen, soft lamp light.",
     None),
    (38, 10, "Bea's original voice message",
     P + BEA + ", standing outside a bakery holding her phone near her mouth to record a voice message, slightly breathless and worried, the phone screen facing away.",
     None),
    (39, 10, "a van going that slowly — how could it make that noise?",
     P + RUTH + " bending to look closely at a small dent on the rear corner of a silver hatchback parked at a kerb, puzzled.",
     None),
    (40, 10, "fifteen feet to the left: Bea's dad, the ladder, the tray (after the reveal)",
     P + DAD + ", standing on a stepladder behind a bakery counter, looking down in dismay at a metal baking tray and bread rolls scattered across the tiled floor below him, comic.",
     "he looks down and slowly puts a hand to his forehead; one bread roll rolls a little across the floor."),
    # ---------------- Part 11: the replay answers; you are Nina
    (41, 11, "the bright yellow circle in the scene: the clock on the bakery wall",
     P + "a round bright yellow clock mounted on a bakery's cream wall above a wooden door, close-up, sunny day.",
     None),
    (42, 11, "the red umbrella",
     P + "a closed red umbrella lying in the gutter of a sunny street beside the kerb, close-up.",
     None),
    (43, 11, "you're Nina: what goes on the record",
     P + NINA + ", at her desk writing carefully on a sheet of paper with two other sheets laid out beside it, a thoughtful expression, desk lamp.",
     None),
    (44, 11, "Neil and Ruth both find Nina's sentence unsatisfying",
     P + NEIL + " and " + RUTH + " standing side by side on a pavement, both reading the same letter and both looking unimpressed, arms crossed, comic.",
     None),
    # ---------------- Part 12: the alternate morning; the family argument
    (45, 12, "alternate morning: separate voice notes before anyone talks",
     P + BEA + " standing alone at the side of a bakery recording a voice note on her phone held near her mouth, calm and thoughtful, morning light.",
     None),
    (46, 12, "'Can you show me where you were standing?'",
     P + VIC + " standing at a bus stop pointing down at the spot on the pavement where he had stood, explaining to someone off-camera, sunny day.",
     None),
    (47, 12, "a photograph from each position",
     P + RUTH + " behind a bakery counter holding up her phone to take a photograph toward the shop window past a stack of bread loaves, the phone screen facing away.",
     None),
    (48, 12, "before the loudest uncle takes charge of the historical record",
     P + "a big family holiday dinner where a loud uncle stands at the head of the table telling a story with huge gestures while the rest of the family laugh and roll their eyes, warm festive light.",
     "the uncle waves his arms mid-story while relatives laugh and shake their heads; candles flicker."),
    (49, 12, "the missing birthday cake",
     P + "an empty cake stand on a party table with a few crumbs and a dropped candle, colourful party decorations around, comic mystery.",
     None),
    (50, 12, "the holiday when everybody got on the wrong train",
     P + "a family with suitcases standing on a train platform looking at each other in confusion as a train pulls away behind them, bright day, comic.",
     None),
]

out = ["TITLE", "17TwoWitnessOneAccident", "",
       "(Bazinga Reality story 17 — WHOLE-FILM batch (user, 2026-12-09: \"some images and some videos from flow\"). Set Flow's "
       "aspect ratio to 16:9. 50 scenes; 8 also get an 8-second Veo clip. Our invented cast is photoreal and described the same "
       "way every time; no real person, no brands, no readable text. Shown framed inside our 2D sets, captioned as AI. The "
       "scene → part map is in flow-plan.md.)", ""]
plan = ["# Story 17 Flow plan (scene → part → beat)", "",
        "Generated by scripts/gen-prompts.py with prompts.txt. Never in a prompt: the impact or its replays, the van's interior, "
        "Neil's hands, a phone in Neil's hand, a flashing beacon. Parts are provisional (13-part plan in plan.md).", "",
        "| scene | part | clip | beat |", "|---|---|---|---|"]
for n, part, beat, img, vid in S:
    if n in SKIP:
        plan.append(f"| {n} | {part} | | {beat} (SKIPPED: drawing kept) |")
        continue
    if (DONE_DIR / f"scene{n:03}-CLEAN.png").exists():
        plan.append(f"| {n} | {part} | | {beat} (DONE) |")
        continue
    out += [f"Scene {n}", f"Image: {img} {IMG_TAIL}"]
    if vid:
        out.append(f"Video: {VID_HEAD}{vid}{VID_TAIL}")
    out.append("")
    plan.append(f"| {n} | {part} | {'yes' if vid else ''} | {beat} |")
(STORY / "prompts.txt").write_text("\n".join(out), encoding="utf8")
(STORY / "flow-plan.md").write_text("\n".join(plan) + "\n", encoding="utf8")
print(sum(1 for l in out if l.startswith("Scene ")), "scenes to make,", sum(1 for l in out if l.startswith("Video:")), "clips")
