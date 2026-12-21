"""Story 17.1 (pattern: Story 17 scripts/gen-prompts.py): the WHOLE-FILM Flow batch -> prompts.txt, and the
scene -> part -> beat map -> flow-plan.md. Every Image gets the same quality/no-text tail; every Video the same Veo 3.1 Lite
frame-lock wording.
    python -I -X utf8 scripts/gen-prompts.py
Rules kept in every prompt: our invented lead Ethan is photoreal and described the same way every time; no real person's
likeness (Olds, Milner, Berridge, Schultz, Skinner, Lembke get real Commons photos instead), no brands, no readable text,
phone screens face away or show only a soft glow; lab animals calm and unharmed (no wounds, no distress).
Parts are provisional (~10 parts of ~2.4 min by word count); a scene not made yet keeps the drawing.
"""
from pathlib import Path

STORY = Path(__file__).resolve().parents[1]
DONE_DIR = STORY / "media" / "images" / "flow"
SKIP: set[int] = set()

ETHAN = ("an ordinary man in his late twenties with short wavy brown hair and light stubble, wearing a plain mustard-yellow "
         "hoodie over a white T-shirt")
CREATURES = ("small fuzzy grey creatures the size of a cat, with big round ears, round eyes and tiny hands, an original "
             "friendly-mischievous design, not scary")
IMG_TAIL = ("Rich saturated colour, ultra-detailed. No text, lettering, numbers, captions, labels, logos or watermarks of any "
            "kind; any screen faces away or shows only a soft blank glow. No border, no black bars, pure full-bleed "
            "edge-to-edge. A single full-bleed frame, not a grid or multi-panel layout. 16:9 widescreen composition. Still image only.")
VID_HEAD = ("Animate the attached image (the scene image you just created) into one 8-second video with the Google Veo 3.1 Lite "
            "model, 16:9 widescreen. Keep the exact same frame, subjects, faces, clothes, colours, lighting and composition as the "
            "image; locked camera, no zoom, no pan, no cuts, no new people, animals or objects. Very minimal, gentle motion only: ")
VID_TAIL = " Slow, smooth, natural movement throughout. No text or captions, no speech."
P = "Photorealistic cinematic photograph of "

# (scene, part, beat, image prompt, video motion or None)
S = [
    # ---------------- Part 1: 11:45 pm hook, the 2027 promise, the myth
    (1, 1, "11:45 pm, in bed, one last video",
     P + ETHAN + ", lying in bed in a dark bedroom late at night, exhausted with heavy eyes, his face lit blue by the phone he holds above him; the phone's back faces the camera.",
     "his thumb flicks up on the phone and the blue glow on his face flickers; his eyes blink slowly; nothing else moves."),
    (2, 1, "silence feels too loud",
     P + "a smartphone lying face down on a rumpled duvet in a dark bedroom at night, a thin glow leaking around its edges, a charging cable trailing off the bed.",
     None),
    (3, 1, "millions telling themselves the same thing",
     P + "a late-night city train carriage full of ordinary commuters of different ages, every one of them looking down at a glowing phone, faces lit from below, no one talking.",
     None),
    (4, 1, "this is the year I fix my focus",
     P + "a brand-new blank planner notebook lying open on a clean wooden desk on a crisp January morning, a pen across the empty pages, a cup of tea steaming, winter sunlight through the window.",
     None),
    # ---------------- Part 2: Ethan's January second; Olds & Milner
    (5, 2, "Jan 2: blank notebook, staring at the wall",
     P + ETHAN + ", sitting at a tidy desk with a blank notebook in front of him, staring blankly at the wall, one leg bouncing, a closed desk drawer beside him, daylight.",
     "his leg keeps bouncing and his fingers drum on the desk; he glances at the closed drawer and back at the wall."),
    (6, 2, "staring at a jar of mustard",
     P + ETHAN + ", standing at an open refrigerator in a bright kitchen, staring blankly at a single jar of yellow mustard with a plain unlabelled lid on the shelf, the fridge light on his face, comic.",
     None),
    (7, 2, "watching a stranger pressure-wash a driveway",
     P + "a dirty grey concrete driveway being pressure-washed, one bright clean stripe cutting through the grime, the jet of water spraying, seen from above, sunny day, no person's face visible.",
     "the water jet sweeps slowly sideways and the clean stripe grows wider; spray mist drifts."),
    (8, 2, "1954 lab: the lever in the cage",
     P + "a calm white laboratory rat in a 1950s wire-mesh cage on a wooden lab bench, pressing a small metal lever with its front paws, a thin wire cable rising from a tiny cap on its head, a vintage oscilloscope glowing in the background, warm 1950s lab light.",
     None),
    # ---------------- Part 3: wanting vs liking (Berridge)
    (9, 3, "the warm chocolate chip cookie",
     P + "a warm chocolate chip cookie broken in half with melted chocolate stretching between the halves, on a small plate, cosy kitchen light, close-up.",
     None),
    (10, 3, "measuring 'liking' in faces",
     P + "a happy baby in a high chair tasting something sweet from a spoon, relaxed contented face, eyes half closed with pleasure, soft home light.",
     None),
    (11, 3, "no dopamine: no drive to walk over",
     P + "a calm small brown laboratory mouse sitting quietly in a clean clear-walled cage, looking away from a small pile of food pellets a short distance from it, soft neutral lab light.",
     None),
    (12, 3, "high dopamine: frantic chasing",
     P + "a small brown laboratory mouse sprinting along a clear plastic maze toward a food pellet, slight motion blur on its legs, bright clean lab light.",
     None),
    # ---------------- Part 4: Schultz's juice, Skinner's pigeon, the slot machine
    (13, 4, "the light flashes, the juice arrives",
     P + "a calm rhesus monkey in a 1990s research lab looking at a small round light glowing on a panel in front of it, a thin juice spout near its mouth, soft clinical light, no restraints visible.",
     None),
    (14, 4, "the pigeon and the variable-ratio box",
     P + "a pigeon in a vintage 1950s experimental box with a small lit round key on the wall and a food hopper below it, pecking at the key, warm lamp light.",
     "the pigeon pecks the lit key several times, turns its head, and pecks again."),
    (15, 4, "a precision-engineered slot machine",
     P + "a glowing casino slot machine at night with no brand or symbols readable, its reels spinning in a blur, coloured lights reflecting on the chrome, dark background.",
     "the reels keep spinning in a blur and the coloured lights chase around the cabinet."),
    (16, 4, "boring, annoying, hilarious, boring again",
     P + ETHAN + ", slumped on a sofa in a dim living room in the evening, scrolling his phone, caught mid-laugh while his other hand reaches for the remote, the phone's back to the camera.",
     None),
    # ---------------- Part 5: the pleasure-pain seesaw
    (17, 5, "a playground seesaw inside your brain",
     P + "an empty red-and-blue playground seesaw resting perfectly level in a sunny park, soft green grass, clear blue sky.",
     None),
    (18, 5, "sugary snacks while scrolling",
     P + ETHAN + ", on a sofa at night eating from a bowl of colourful sugary sweets while holding his phone, the screen's glow on his face, the phone's back to the camera.",
     None),
    (19, 5, "the little creatures hop on the pain side",
     P + "three " + CREATURES + ", climbing onto the raised end of a red-and-blue playground seesaw in a sunny park, one pulling another up by the hand.",
     "the little creatures scramble up onto the seesaw's raised end and it starts to tip down slowly."),
    (20, 5, "the seesaw tipped hard toward pain",
     P + "a playground seesaw tilted steeply, one end pressed into the grass under a big crowd of " + CREATURES + " sitting on it, the other end high in the air, overcast light.",
     None),
    # ---------------- Part 6: deficit; the useless 24-hour detox; four weeks
    (21, 6, "a book can't lift the seesaw",
     P + ETHAN + ", sitting in an armchair holding an open paperback book, staring past it with a bored, restless look, a quiet grey afternoon room.",
     None),
    (22, 6, "the phone goes into a drawer",
     P + "the hands of " + ETHAN + ", placing a smartphone into a wooden desk drawer and pushing it shut, close-up, morning light.",
     None),
    (23, 6, "day two: irritable, foggy, bored",
     P + ETHAN + ", at a kitchen table on a grey morning rubbing his tired eyes with one hand, a cold untouched cup of coffee in front of him, irritable and foggy.",
     None),
    (24, 6, "no need for a wooden cabin",
     P + "a small wooden cabin alone in snowy mountains with no power lines, smoke from the chimney, pine trees, soft winter light.",
     None),
    # ---------------- Part 7: Phase One (Day Zero) + Phase Two begins
    (25, 7, "phone charging outside the bedroom",
     P + "a smartphone charging on a small hallway shelf at night outside a half-open bedroom door, the hallway dark, a warm bedside lamp glowing inside the bedroom.",
     None),
    (26, 7, "the ten-dollar alarm clock",
     P + "a simple cheap analogue alarm clock with a plain dial marked by dots instead of numbers, on a wooden nightstand beside a glass of water, morning light.",
     None),
    (27, 7, "self-binding: make the relapse awkward",
     P + "a hand placing a smartphone into a small wooden box with a lid on a high shelf in a closet, the box half closed, soft light.",
     None),
    (28, 7, "day two: a quiet, heavy morning",
     P + ETHAN + ", waking up in a calm bedroom in morning light, reaching to an empty nightstand and finding no phone there, a little puzzled.",
     None),
    # ---------------- Part 8: withdrawal dip, cross-addiction, urge surf, cold water
    (29, 8, "waiting in line, the hand reaches",
     P + ETHAN + ", standing in a queue at a coffee counter, his hand drifting to an empty jeans pocket, restless expression.",
     None),
    (30, 8, "cross-addiction",
     P + ETHAN + ", sitting on a sofa surrounded by snack wrappers and a pile of delivery boxes, headphones around his neck, guilty comic expression.",
     None),
    (31, 8, "cravings behave like a wave",
     P + "a single ocean wave rising and cresting near a calm beach, translucent green-blue water, soft afternoon light.",
     "the wave rises, crests, breaks gently and flattens out into calm water."),
    (32, 8, "pressing gently on the pain side: cold water",
     P + "an ordinary adult sitting up to the shoulders in an outdoor cold-water tub on a winter morning, breath steaming, eyes closed and calm, frosty garden behind.",
     None),
    (33, 8, "effort first: a brisk walk",
     P + ETHAN + ", walking briskly around a residential block without headphones on a crisp winter day, cheeks red, looking up at bare trees.",
     None),
    # ---------------- Part 9: Phase Three + Phase Four
    (34, 9, "day fifteen: 35 minutes in a book",
     P + ETHAN + ", curled in an armchair completely absorbed in a paperback book, a warm afternoon light across the pages, a mug beside him.",
     None),
    (35, 9, "an original idea on a walk",
     P + ETHAN + ", stopping on a quiet tree-lined path in golden evening light, a sudden look of a new idea on his face.",
     "he stops walking, his face lights up with a small smile and he looks up; leaves drift down."),
    (36, 9, "coffee tastes good again",
     P + "a steaming cup of coffee on a sunny windowsill in the morning, a hand around the cup, steam curling in the light.",
     None),
    (37, 9, "a conversation with full attention",
     P + ETHAN + ", at a café table laughing with a friend, leaning in, fully attentive, no phone on the table, bright daylight.",
     None),
    (38, 9, "the work rewards him again",
     P + ETHAN + ", focused at his desk working on a hard project, a notebook full of blurred sketches and sticky notes without writing, daylight, calm concentration.",
     None),
    # ---------------- Part 10: day thirty-one trap; three rules; the fog lifts
    (39, 10, "day 31: we're cured, just fifteen minutes",
     P + ETHAN + ", holding his phone and hesitating, his thumb hovering above it, a tempted half-smile, the phone's back to the camera.",
     None),
    (40, 10, "the pathways only go dormant",
     P + "an old footpath across a summer meadow, the grass partly grown back over it but the trail still clearly visible, soft evening light.",
     None),
    (41, 10, "rule one: protect the first sixty minutes",
     P + ETHAN + ", stretching by an open bedroom window at sunrise, no phone anywhere, calm face, golden light.",
     None),
    (42, 10, "rule two: one thing at a time",
     P + ETHAN + ", walking a friendly golden dog in a green park, both hands free, smiling, no phone, bright day.",
     None),
    (43, 10, "the fog lifts",
     P + "a green valley at sunrise with morning fog lifting off the fields, a small figure standing on a hilltop in the distance, warm light.",
     "the fog slowly lifts and thins over the valley as the sunlight brightens."),
]

out = ["TITLE", "17.1HowToActuallyResetYourDopamineIn2027", "",
       "(Bazinga Reality story 17.1 — WHOLE-FILM batch. Set Flow's aspect ratio to 16:9. "
       f"{len(S)} scenes; {sum(1 for s in S if s[4])} also get an 8-second Veo clip. Our invented lead Ethan is photoreal and "
       "described the same way every time; no real person, no brands, no readable text. Shown framed inside our 2D sets, "
       "captioned as AI. The scene → part map is in flow-plan.md.)", ""]
plan = ["# Story 17.1 Flow plan (scene → part → beat)", "",
        "Generated by scripts/gen-prompts.py with prompts.txt. Real scientists get Commons photos (PersonIntro), never Flow. "
        "Parts are provisional (~10 parts by word count).", "",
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
