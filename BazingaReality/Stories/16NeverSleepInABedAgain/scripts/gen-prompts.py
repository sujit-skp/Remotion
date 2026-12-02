"""Story 16: write the whole-film Flow batch (Parts 2–17 + the Scene 8 redo) → prompts.txt, and the scene → part map
→ flow-plan.md. Every Image gets the same quality/no-text tail; every Video the same Veo 3.1 Lite frame-lock wording.
    python -I -X utf8 scripts/gen-prompts.py
Generic ordinary people only (no real person's likeness, no brands, no readable text); family-friendly, fully clothed.
"""
from pathlib import Path

# user, 2026-12-02: "lets keep only images no videos because generating videos takes alot of time" → no Video lines.
IMAGES_ONLY = True
# scenes already made (their images exist) are left out of prompts.txt (user: "remove the prompts which are already done")
DONE_DIR = Path(__file__).resolve().parents[1] / "media" / "images" / "flow"
# Scene 8 redo dropped (user, 2026-12-02: "8 images are already done so it should start with 9") — the hotel card keeps its drawing.
SKIP = {8}

STORY = Path(__file__).resolve().parents[1]
THEO = "an ordinary man in his early thirties with short dark hair, wearing plain blue pyjamas"
IMG_TAIL = ("Rich saturated colour, natural light, ultra-detailed. No text, lettering, numbers, captions, labels, logos or "
            "watermarks of any kind. No border, no black bars, pure full-bleed edge-to-edge. A single full-bleed frame, not a "
            "grid or multi-panel layout. 16:9 widescreen composition. Still image only.")
VID_HEAD = ("Animate the attached image (the scene image you just created) into one 8-second video with the Google Veo 3.1 Lite "
            "model, 16:9 widescreen. Keep the exact same frame, subjects, faces, clothes, colours, lighting and composition as the "
            "image; locked camera, no zoom, no pan, no cuts, no new people, animals or objects. Very minimal, gentle motion only: ")
VID_TAIL = " Slow, smooth, natural movement throughout. No text or captions, no speech."

# (scene, part, beat, image prompt, video motion or None)
S = [
    (8, 1, "comment corner — strange hotel bed (REDO, fully clothed)",
     "Photorealistic cinematic photograph of an ordinary woman in her early thirties with dark shoulder-length hair, wearing a plain loose grey crew-neck cotton t-shirt, sitting up in an unfamiliar hotel bed at dawn with crisp white sheets over her legs, wide awake but exhausted, tired eyes with dark circles, both hands resting on the blanket over her knees, looking toward the camera. Grey-blue dawn light through heavy hotel curtains, a plain hotel room behind her. Fully clothed, modest, family-friendly.",
     "she blinks slowly twice, lets out a slow tired breath so her shoulders drop, and rubs one eye gently with her fingers; the curtain edge moves a little."),
    # ---------------- Part 2: Hour One — 11 PM, the First-Night Effect, the 2016 Brown study
    (9, 2, "11 PM: the streetlamp's diagonal rectangle of orange light on the ceiling, seen from the floor mat",
     f"Photorealistic cinematic photograph looking straight up from the floor of a dark bedroom at night: the plain white ceiling with one diagonal rectangle of warm orange streetlamp light falling across it through a window, the top edge of a tall bed frame and a door frame at the edges of the view. Quiet, still, slightly eerie, deep blue shadows.",
     "the orange rectangle of streetlight on the ceiling flickers very softly and shifts a tiny bit as leaves outside move; the shadows stay still."),
    (10, 2, "sleep lab Night One: volunteer with scalp wires, technician's monitor down the hall",
     "Photorealistic cinematic photograph of a small hospital-style sleep laboratory bedroom at night: an ordinary young woman in her twenties lies awake in a narrow lab bed, eyes open, many thin coloured EEG wires glued to her scalp running to a small box, a soft red standby light on the wall. Through an open doorway down a dim corridor, the glow of a technician's monitor. Cool blue light, slightly clinical, uneasy mood.",
     None),
    (11, 2, "2016 study: MEG brain scanner (generic lab)",
     "Photorealistic cinematic photograph of a modern brain imaging laboratory: an ordinary young man lies relaxed on a narrow padded bed with his head inside a large white helmet-shaped magnetoencephalography (MEG) brain scanner, eyes closed, in a quiet shielded room with soft blue lighting. Clean, scientific, calm.",
     None),
    (12, 2, "two hemispheres fall out of sync: right calm blue waves, left amber and alert",
     "Photorealistic scientific visualisation of a glowing translucent human brain seen from above against a dark navy background, clearly split into its two halves: the right half glows calm deep blue with slow smooth rolling light waves, the left half glows warm amber with faster, flickering, alert light. Elegant, cinematic, high detail.",
     "the blue right half pulses with slow, smooth rolling waves of light while the amber left half flickers a little faster and brighter; the brain itself does not move."),
    # ---------------- Part 3: beeps in one ear, second session, dolphins, ducks, the sensory mosaic
    (13, 3, "tones played into one ear while the volunteer sleeps",
     "Photorealistic cinematic close-up photograph of an ordinary young man asleep on his side in a sleep-lab bed at night, a small white in-ear earphone in his visible ear with a thin wire, a few EEG electrodes on his forehead, soft blue light, peaceful but the room feels watchful.",
     None),
    (14, 3, "bottlenose dolphin resting at the surface with one eye open",
     "Photorealistic cinematic nature photograph of a single bottlenose dolphin resting motionless just below the calm surface of a clear blue sea at dusk, its back and blowhole near the surface, one eye visibly open, soft golden light rays through the water.",
     "the dolphin drifts very slowly and rises a little to breathe at the surface, gentle ripples spread, light rays shimmer in the water."),
    (15, 3, "mallard ducks asleep in a row at the pond's edge; the edge duck keeps its outer eye open",
     "Photorealistic cinematic nature photograph of six mallard ducks resting in a neat row on the grassy edge of a calm pond at dawn: the ducks in the middle sleep with heads tucked and eyes closed, the duck at the far end of the row has its head up and its outward-facing eye open, watching. Soft mist on the water, warm dawn light.",
     "the ducks breathe slowly, the edge duck turns its head slightly and blinks once, tiny ripples move on the pond and the mist drifts."),
    (16, 3, "on the floor, geometry flips: the doorway looms, the ceiling is far away",
     f"Photorealistic cinematic photograph from floor level in a dark bedroom at night, as if lying on the floor: the open doorway looms very tall and dark above, the ceiling seems far away, the underside of a tall bed frame and its legs tower beside the view, a thin floor mat edge in the foreground. Wide-angle, slightly uneasy, cool blue light with a warm line from the hallway.",
     None),
    # ---------------- Part 4: the night watch, Day Two bruised, bony landmarks, the garden hose
    (17, 4, "1:14 … 2:38 … 4:50: awake on the floor, rolled onto his side",
     f"Photorealistic cinematic photograph of {THEO}, lying on his side on a thin floor mat in a dark bedroom at night, wide awake, eyes open in the dark, one hand under his cheek, the faint glow of a bedside clock (its display blurred and unreadable) on the floor nearby.",
     "he blinks slowly, sighs, and rolls a little from his side toward his back; the faint clock glow stays steady."),
    (18, 4, "Day Two: the tip of the shoulder bruised, a slow-motion wrestling match",
     f"Photorealistic cinematic photograph of {THEO}, sitting up on a thin floor mat in soft morning light, grimacing, rubbing the tip of his shoulder with one hand and rolling his neck, a tall unused bed in the background.",
     None),
    (19, 4, "capillaries pinched shut — like stepping on a soft garden hose",
     "Photorealistic cinematic close-up photograph of a bare foot stepping on a soft green garden hose lying on a lawn, the hose squeezed flat under the heel, a few drops of water spraying from the nozzle end, bright daylight.",
     None),
    # ---------------- Part 5: rolling 40 times a night, ninety-nine percent of history, Border Cave, NASA foam
    (20, 5, "200,000 years ago: grass bedding laid over ash in a rock shelter (Border Cave)",
     "Photorealistic cinematic reconstruction photograph inside a rock-shelter cave in southern Africa long ago at night: a thick bed of dry grass laid over a pale layer of ash on the cave floor beside a small glowing fire, simple animal hides nearby, warm firelight on the rock walls. No people.",
     None),
    (21, 5, "raised frames, firm surfaces: an ancient wooden bed with a woven rope lattice",
     "Photorealistic cinematic photograph of an ancient wooden bed frame on four carved legs with a tightly woven rope lattice as its sleeping surface and a thin wool pad, standing in a plain mud-brick room lit by a small oil lamp. Museum-quality detail, warm light. No people.",
     None),
    (22, 5, "1960s: viscoelastic foam that slowly recovers its shape",
     "Photorealistic cinematic 1960s-style colour photograph in an engineering laboratory: a hand presses deep into a thick block of pale yellow viscoelastic memory foam on a workbench, leaving a clear handprint, vintage lab equipment softly out of focus behind.",
     "the hand lifts away and the deep handprint in the yellow foam slowly, smoothly rises and fills back in."),
    # ---------------- Part 6: the showroom, the hammock effect, the thick pillow
    (23, 6, "ninety seconds in a bright showroom feels heavenly",
     "Photorealistic cinematic photograph of a bright modern mattress showroom: an ordinary man in his thirties in casual clothes lies on his back on a plush display bed, eyes closed, blissful smile, surrounded by rows of neatly made beds under bright store lights.",
     None),
    (24, 6, "hips plunge deepest — the hammock effect",
     f"Photorealistic cinematic side-view photograph of {THEO}, lying on his back on a very soft sagging mattress in a dim bedroom, his hips sunk deep into the mattress while his chest and knees sit higher, the mattress dipping like a hammock under him.",
     None),
    (25, 6, "forward head posture on a train",
     "Photorealistic cinematic photograph inside a commuter train in the morning: several ordinary adults sit with heads jutting forward and down over their phones, necks bent, soft daylight through the windows. Phone screens show only soft blank light.",
     None),
    (26, 6, "a four-inch pillow locks the neck into the same forward curve",
     f"Photorealistic cinematic photograph of {THEO}, asleep on his back in bed with his head propped high on a very thick tall pillow so his chin tucks down toward his chest, neck bent forward, dim bedside light.",
     None),
    # ---------------- Part 7: frozen in a twist, the 2021 video study, Tetley, the gorilla nest
    (27, 7, "overnight video: frozen for hours in a half-twisted posture",
     "Photorealistic night-vision infrared camera image, black-and-white with a faint green tint, looking down at a person asleep in a deep memory-foam bed, body frozen in a half-twisted corkscrew posture, hips turned one way and shoulders the other.",
     "the sleeper barely moves, only slow breathing; faint infrared noise flickers in the image."),
    (28, 7, "a mountain gorilla in its leafy nest, head on its forearm",
     "Photorealistic cinematic wildlife photograph of a mountain gorilla lying on its side in a nest of bent leafy branches on the forest floor, its head resting on its own forearm, eyes half closed, misty green rainforest light.",
     "the gorilla breathes slowly, its eyes close softly, leaves stir in a light breeze and mist drifts."),
    (29, 7, "ground sleepers: cheek on the forearm, knees bent, on a woven mat under the stars",
     "Photorealistic cinematic photograph of an ordinary man sleeping on his side on a simple woven mat on the ground outdoors at night under a starry sky, cheek resting on his forearm, hips and knees gently bent, a small low campfire glowing nearby. Respectful, calm.",
     None),
    # ---------------- Part 8: the thermal attack, sleep architecture, temperature drop, foam as an insulator
    (30, 8, "distal vasodilation: warm hands and feet radiate heat (thermal camera)",
     "Photorealistic thermal-camera image of a person lying in bed seen from above, false-colour thermal palette: the hands and feet glow bright yellow and orange as they release heat, the body core cooler purple and blue, the room dark blue.",
     None),
    (31, 8, "polyurethane foam = the insulation in walls and coolers",
     "Photorealistic cinematic close-up photograph of a cut block of yellow polyurethane foam insulation beside the open wall of a house under construction with foam panels between the studs, and an open picnic cooler showing its thick foam lining, daylight.",
     None),
    (32, 8, "1:30 AM: the foam becomes a warm, humid heat pocket",
     f"Photorealistic cinematic photograph of {THEO}, asleep sunk deep in a thick memory-foam bed under a heavy comforter at night, a light sheen of sweat on his forehead, a faint warm haze of heat rising off the bed, restless expression, warm orange tint against a dark blue room.",
     "the faint heat haze shimmers and rises slowly from the bed, he shifts his head restlessly once and his brow tightens; nothing else moves."),
    # ---------------- Part 9: waking drained, two laws of physics, the field research
    (33, 9, "7 AM after eight hours: hungover, foggy, drained",
     f"Photorealistic cinematic photograph of {THEO}, sitting on the edge of a big plush bed in the morning, slumped, rubbing his face with both hands, groggy and drained, bright morning light through the curtains.",
     None),
    (34, 9, "cool, denser air pools along the floor; a thin breathable mat",
     "Photorealistic cinematic photograph of a thin breathable cotton floor mat with a thin pillow on a wooden floor beside an open window at night, a faint cool mist flowing in low along the floor, curtains moving, calm blue light. No people.",
     None),
    (35, 9, "hunter-gatherer camp at dusk: sleeping close to the ground",
     "Photorealistic cinematic wide photograph of a small hunter-gatherer camp of simple grass huts in East African savanna at dusk, people resting on animal hides on the ground near a low fire, seen from a respectful distance with no close-up faces, warm orange sky fading to blue.",
     None),
    # ---------------- Part 10: the cooling curve, flattened bedrooms, stimulus control
    (36, 10, "they woke near the coldest point of the night, just before dawn",
     "Photorealistic cinematic photograph of a quiet savanna landscape in the cold blue hour just before dawn, a little ground mist, a few simple shelters in the distance, the first pale light on the horizon, frost-cold colours.",
     "the ground mist drifts slowly and the first light on the horizon brightens very slightly."),
    (37, 10, "the bed as a command centre: scrolling, emails, snacks",
     "Photorealistic cinematic photograph of an ordinary woman in her thirties in pyjamas sitting up in bed at night surrounded by a glowing laptop, a phone, a bowl of popcorn and papers on the duvet, blue screen light on her tired face. Screens show only soft blank light.",
     None),
    (38, 10, "down means off: lying down only when the eyes are truly heavy",
     f"Photorealistic cinematic photograph of {THEO}, lying down on a thin floor mat in a calm dark bedroom, eyes closing, phone face down on a shelf across the room, peaceful.",
     None),
    # ---------------- Part 11: the night watch stands down, slow-wave rebound, the body remodels
    (39, 11, "slow-wave rebound: a night of shockingly deep sleep",
     f"Photorealistic cinematic photograph of {THEO}, sleeping deeply and peacefully on his back on a thin floor mat in the soft blue light before dawn, completely relaxed face, one arm resting on his chest.",
     "his chest rises and falls with slow deep breaths, the dawn light warms very slightly; nothing else moves."),
    (40, 11, "waking clear-headed, as if someone wiped the windshield",
     f"Photorealistic cinematic photograph of {THEO}, sitting up on a floor mat in bright morning sunlight, eyes open and bright, a relaxed smile, stretching his neck, clear fresh morning mood.",
     None),
    (41, 11, "like fingertips toughening on guitar strings",
     "Photorealistic cinematic macro photograph of fingertips pressing steel strings on the fretboard of an acoustic guitar, warm light, sharp detail on the strings and the skin.",
     None),
    # ---------------- Part 12: week six posture, the ten seconds, waist-high beds and 18-inch chairs
    (42, 12, "week six: no rusty hinge while waiting for coffee",
     f"Photorealistic cinematic photograph of an ordinary man in his early thirties with short dark hair in a t-shirt, standing tall and relaxed with good posture in a sunny kitchen, waiting for a coffee machine, shoulders back.",
     None),
    (43, 12, "a waist-high bed: sit, pivot, flop sideways",
     "Photorealistic cinematic photograph of an ordinary man flopping sideways onto a tall waist-high bed in a bright modern bedroom, mid-motion, relaxed.",
     None),
    (44, 12, "every morning: from zero elevation straight up",
     f"Photorealistic cinematic photograph of {THEO}, mid-way through standing up from a floor mat in a bright bedroom, one knee down and one foot planted, pushing up with his legs, morning light.",
     "he rises smoothly from the floor to standing using only his legs, then stands tall; slow and steady."),
    # ---------------- Part 13: the Sitting-Rising Test and what it predicts
    (45, 13, "the Sitting-Rising Test: lower to cross-legged, stand back up",
     "Photorealistic cinematic photograph in a bright clinic exercise room: an ordinary man in his sixties in a t-shirt and track pants, barefoot on a mat, lowering himself into a cross-legged seat without using his hands while a friendly clinician in a polo shirt watches. Clean, encouraging.",
     "the older man slowly lowers himself into a cross-legged seat without his hands, steady and controlled; the clinician nods."),
    (46, 13, "older adults who can still get down to the floor and up",
     "Photorealistic cinematic photograph of a group of cheerful older adults of mixed backgrounds in their sixties and seventies sitting cross-legged on mats in a sunny community hall, laughing together.",
     None),
    (47, 13, "month three: stretch across the floor like a cat in the sun",
     f"Photorealistic cinematic photograph of {THEO}, stretching long on a floor mat in a patch of warm morning sunlight like a cat, arms over his head, eyes closed, smiling.",
     None),
    # ---------------- Part 14: forum zealots, the 2003 mattress trial, the S-curve, real injuries
    (48, 14, "the macho extreme: bare concrete and a thin sheet",
     "Photorealistic cinematic photograph of a bare grey concrete floor in a dim room with only a thin white sheet spread on it, a man in a t-shirt lying stiffly on his side on it, uncomfortable expression, cold light.",
     None),
    (49, 14, "the trial: rock-hard versus medium-firm",
     "Photorealistic cinematic photograph of two plain hospital-style mattresses side by side on simple frames in a bright clinical room: the left one thin and board-hard, the right one thicker and medium-firm, crisp white sheets. No people.",
     None),
    (50, 14, "the spine is not a straight dowel: a graceful double S-curve",
     "Photorealistic cinematic photograph of an anatomical model of a human spine on a stand, seen from the side so its gentle double S-curve is clear, soft studio lighting on a light background.",
     None),
    # ---------------- Part 15: shikibuton on tatami, the Korean yo on ondol, the three hazards
    (51, 15, "a firm cotton shikibuton on woven tatami",
     "Photorealistic cinematic photograph of a traditional Japanese room with woven tatami mats, a neatly laid firm white cotton shikibuton futon with a thin pillow, paper sliding doors glowing with soft daylight. No people.",
     "soft daylight through the paper doors shifts slowly as a shadow of leaves moves across them."),
    (52, 15, "the Korean yo on a warmed ondol floor in winter",
     "Photorealistic cinematic photograph of a traditional Korean room in winter with a warm yellow oiled-paper floor, a padded cotton yo mat and quilt laid out, snow visible through a lattice window, cosy warm light. No people.",
     None),
    (53, 15, "moisture and mold under a mat laid straight on cold tile",
     "Photorealistic cinematic photograph of the corner of a thin cotton floor mat folded back from a cold grey tile floor, revealing damp patches and small dark mildew spots on its underside, cool light.",
     None),
    (54, 15, "dust settles in the lowest twelve inches of a room",
     "Photorealistic cinematic photograph of fine dust particles floating in a beam of sunlight just above a wooden bedroom floor beside a floor mat, warm light, dark background.",
     "the dust particles drift and sparkle slowly downward through the beam of light."),
    # ---------------- Part 16: who should skip it, the three truths
    (55, 16, "pregnancy: supportive pressure relief and easy bed exits",
     "Photorealistic cinematic photograph of an ordinary pregnant woman in her thirties, fully clothed in a comfortable long-sleeved maternity dress, resting comfortably on her side on a supportive medium-firm bed with a pillow between her knees, soft daylight, calm and family-friendly.",
     None),
    (56, 16, "older adults with fragile joints and balance limits",
     "Photorealistic cinematic photograph of an ordinary older man in his seventies in comfortable clothes carefully getting up from a low floor cushion, one hand on the seat of a sturdy chair for support, warm living-room light.",
     None),
    (57, 16, "your brain is still an ancient sentry",
     "Photorealistic cinematic photograph of an ancient stone watchtower on a hill at night under a starry sky, one small warm light in its window, calm and watchful.",
     None),
    # ---------------- Part 17: how to do it well, the ending
    (58, 17, "the good setup: a natural mat over tatami, a thin pillow",
     "Photorealistic cinematic photograph of a calm airy minimalist bedroom: a three-to-four-inch natural cotton floor mat on woven tatami over a low slatted wooden base, one thin pillow, a light linen blanket, a cracked-open window and plants, soft morning light. No people.",
     None),
    (59, 17, "air the mat upright every morning",
     "Photorealistic cinematic photograph of a thick cotton futon mat hung over a sunny balcony railing to air out in the morning, blue sky, a few green plants.",
     "the futon sways very gently in the breeze and the plant leaves move a little in the sunlight."),
    (60, 17, "get down to the floor and stand back up without using your hands",
     "Photorealistic cinematic photograph of an ordinary woman in her forties in casual clothes sitting cross-legged on the living-room floor in the evening with a book, about to rise without using her hands, warm lamp light, relaxed.",
     None),
    (61, 17, "tonight: pause for one second before climbing in",
     f"Photorealistic cinematic photograph of {THEO}, standing in the doorway of his dim bedroom at night, looking thoughtfully at a tall, inviting plush bed piled with soft pillows in the middle of the room, warm lamp light.",
     "he takes one slow breath and tilts his head slightly, thinking; the lamp light glows softly."),
]

out = ["TITLE", "16NeverSleepInABedAgain", "",
       "(Bazinga Reality story 16 — WHOLE-FILM batch for Parts 2–17 + the Scene 8 redo (user, 2026-12-02: \"create all the "
       "prompts for flow\"; images only, no videos). Set Flow's aspect ratio to 16:9. Only scenes not made yet are listed. "
       "Generic people only. The scene → part map is in flow-plan.md. Part 1's batch: prompts-part1-done.txt.)", ""]
plan = ["# Story 16 Flow plan (scene → part → beat)", "",
        "Generated by scripts/gen-prompts.py with prompts.txt. Files land as media/images/flow/sceneNNN-CLEAN.png and "
        "media/videos/flow/sceneNNN-CLEAN.mp4 (scripts/flow-clean.sh), linked into public/flow/bd/.", "",
        "| scene | part | clip | beat |", "|---|---|---|---|"]
for n, part, beat, img, vid in S:
    if IMAGES_ONLY:
        vid = None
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
