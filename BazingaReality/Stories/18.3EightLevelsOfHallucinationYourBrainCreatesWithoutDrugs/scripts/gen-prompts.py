"""Story 18.3 (pattern: Story 18.2 scripts/gen-prompts.py): the WHOLE-FILM Flow batch, stills only -> prompts.txt, and the
scene -> time -> part -> beat map -> flow-plan.md.
    python -I -X utf8 scripts/gen-prompts.py
Each scene has an ANCHOR phrase from the spoken text, checked in order. Source, first one that exists: voiceover.json (real
times), `voiceover script.txt`, else the user's original script (times ESTIMATED at 158 words a minute, marked ~).
Scenes already cleaned (media/images/flow/sceneNNN-CLEAN.png) are left out, so prompts.txt = only what is still to make.
Rules kept in every prompt: Ethan is photoreal and described the same way every time (the man on this story's Gemini
thumbnails, dark slate-grey T-shirt; 18.1 navy, 18.2 olive); no real person's likeness (Hadjikhani, Metzger, Hebb, Heron,
Shackleton, Blanke and his patient, Bonnet, Lullin, Sacks, Rees, Luhrmann, Seth get Commons photos or plain figures); no
children; no brands; no readable text; eerie is fine, never gory.
"""
import json
import re
from pathlib import Path

STORY = Path(__file__).resolve().parents[1]
DONE_DIR = STORY / "media" / "images" / "flow"
PART_S, WPM = 150.0, 158
SKIP: set[int] = set()

FACE = "a man in his early thirties with short tousled dark-brown hair, light stubble and blue-grey eyes"
ETHAN = FACE + ", wearing a plain dark slate-grey crew-neck T-shirt"
BALLS = "the two halves of a plain white ping-pong ball taped over his eyes and large plain black headphones on his ears"
BEDROOM = "a cosy bedroom at night with a wooden bed, cream linen and deep-blue walls"
P = "Photorealistic cinematic photograph of "
IMG_TAIL = ("Rich saturated colour, ultra-detailed. No text, lettering, numbers, captions, labels, logos or watermarks of any "
            "kind; any screen faces away or shows only a soft blank glow. No border, no black bars, pure full-bleed "
            "edge-to-edge. A single full-bleed frame, not a grid or multi-panel layout. 16:9 widescreen composition. Still image only.")

# (scene, anchor phrase in the spoken text, beat, image prompt)
S = [
    # ---------------- hook: the ping-pong ball
    (1, 'slice it cleanly in half', 'the two half balls',
     "a close-up of a plain white ping-pong ball cut cleanly into two hollow halves on a wooden table, a roll of clear tape and plain black headphones beside them, soft red light from one side."),
    (2, 'soft red lamp', 'Ethan in the experiment',
     ETHAN + ", lying back in an armchair in a dark cosy living room with " + BALLS + ", bathed in the glow of a red lamp, calm."),
    (3, 'glowing curtain of red', 'nothing but red',
     "a perfectly smooth glowing curtain of soft red light filling the whole view, with the very first faint ripples running across it."),
    (4, 'geometric tunnels', 'tunnels open',
     "a deep glowing red tunnel made of repeating geometric shapes, triangles and honeycomb patterns, spiralling away into the dark."),
    (5, 'animals or landscapes', 'whole landscapes drift past',
     "a dreamlike red mist in which a faint herd of deer, a mountain range and a calm human face are forming out of the haze, all in shades of red."),
    (6, "world that isn't there", 'the brain invents a world',
     "an ordinary living room whose far wall is dissolving into a vast glowing imaginary landscape with floating islands and waterfalls, an empty armchair facing it."),
    (7, 'two pieces of plastic', 'Ethan does not believe it',
     ETHAN + ", holding up the two hollow halves of a white ping-pong ball between his fingers and smirking at them with one eyebrow raised, bright living room, funny."),
    (8, 'medieval fantasy', 'a film behind the eyelids',
     ETHAN + ", asleep in an armchair with " + BALLS + ", while a tiny glowing medieval castle with knights on horseback and a dragon rises out of red mist above his head, funny and epic."),
    (9, 'eight levels of non drug', 'eight steps to climb',
     "exactly eight wide stone steps rising through mist toward a bright doorway, each step glowing in a different colour, seen from the bottom."),
    # ---------------- level 1: pareidolia
    (10, 'bumper of a parked car', 'an angry car',
     "the front of a parked unbranded old car seen straight on, its headlights and grille looking exactly like an angry scowling face, no badge and no number plate, evening street."),
    (11, 'electrical outlet', 'a shocked socket',
     "a close-up of a plain white wall power outlet whose slots look like a tiny shocked face, warm lamp light and a soft shadow on the wall."),
    (12, 'passing cloud', 'a profile in a cloud',
     "one big white cloud in a bright blue sky shaped like the profile of a human face looking left, green hills below."),
    (13, 'rocks toast', 'breakfast looks back',
     "a slice of toast on a plate with brown burn marks that happen to look like a simple smiling face, a cup of coffee beside it, sunny breakfast table, funny."),
    (14, 'hidden in the bushes', 'better a false alarm',
     "a dense green forest thicket at dusk where leaves, shadows and two gaps of light accidentally form the shape of a watching face, no real person or animal there."),
    # ---------------- level 2: the sleep border
    (15, 'railway switchyard', 'the switches of sleep',
     "a huge railway switchyard at night seen from above, many tracks crossing, half of them glowing warm gold and the other half dreamy violet, one set of points in the middle sparking."),
    (16, 'spider crawling', 'the spider that was never there',
     "a large shadowy spider half-dissolving into smoke on the wall of " + BEDROOM + ", a hand reaching for the switch of a bedside lamp."),
    (17, 'in an empty apartment', 'somebody said my name',
     "a long empty apartment hallway at night with one door slightly open and faint ripples of light travelling through the air like a voice, nobody in view."),
    (18, 'cymbal crash', 'the bang beside the pillow',
     "two big golden orchestra cymbals crashing together with a burst of light and dust right above an empty white pillow in a dark bedroom, surreal."),
    (19, 'bolts upright', 'Ethan and the meteor',
     ETHAN + ", sitting bolt upright in bed in " + BEDROOM + ", hair standing up, eyes huge, clutching the blanket, funny."),
    (20, 'shadowy intruder', 'sleep paralysis',
     ETHAN + ", lying flat and motionless in bed in " + BEDROOM + ", only his wide eyes turned toward a tall featureless shadow figure standing in the far corner."),
    # ---------------- level 3: the void
    (21, 'featureless visual field', 'staring into nothing',
     ETHAN + ", seen from behind, standing small in a completely uniform softly glowing white space with no edges, no corners, no shadows and no horizon."),
    (22, 'dissolve into a foggy depth', 'the void turns into fog',
     "a flat pale wall dissolving into deep drifting mist with soft flashes of blue, orange and violet light and vague phantom shapes inside it."),
    (23, 'tuned between stations', 'the volume at maximum',
     "a close-up of an old wooden radio with a blank glowing dial and a big knob turned all the way up, sparkling static bursting from the speaker as glowing dust in a dark room."),
    # ---------------- level 4: sensory starvation
    (24, 'small soundproof cubicle', 'the cubicle',
     "a small windowless 1950s laboratory cubicle with padded pale walls, one narrow neatly made bed, a plain pillow and an air-conditioning grille, even flat light, nobody in view."),
    (25, 'cotton gloves', 'nothing to see, nothing to feel',
     "a young adult man lying on a narrow bed in a small pale 1950s cubicle, wearing frosted translucent goggles, white cotton gloves and long plain cardboard tubes over his forearms, relaxed and bored."),
    (26, 'movie theater', 'a cinema you cannot leave',
     "one single person seen from behind in the middle of a huge empty dark cinema, the screen blazing with swirling abstract colours that spill out over the seats."),
    (27, 'yellow men', 'rows of tiny figures',
     "long neat rows of tiny lemon-yellow painted wooden toy figures with small black caps marching across a white bed sheet, macro view, whimsical."),
    (28, 'eyeglasses marching', 'the marching glasses',
     "dozens of pairs of ordinary eyeglasses walking on their own folded arms down the middle of a quiet 1950s street in the morning, seamless and funny."),
    (29, 'procession of squirrels', 'squirrels with sacks',
     "a long procession of red squirrels walking upright in single file across a snowy field, each with a small brown sack over its shoulder, purposeful, bright winter sun, funny."),
    (30, 'floating above the bed', 'out of the body',
     "a faint translucent glowing human outline floating just above a narrow bed on which a person lies asleep under a white sheet, dim blue room."),
    (31, 'for a microwave', '45 seconds is too long',
     ETHAN + ", leaning on a kitchen counter in front of a plain running microwave with a glowing window, desperately bored, already reaching for the phone in his pocket, funny."),
    (32, 'builds its own entertainment', 'an empty stage fills itself',
     "a dark empty theatre stage on which glowing trees, birds and a moon are building themselves out of threads of light, rows of empty seats in front."),
    # ---------------- level 5: the presence
    (33, 'solo mountain climbers', 'someone just behind the shoulder',
     "a lone climber in an orange jacket trudging along a snowy ridge in blowing snow, a faint translucent human shape walking right behind, matching every step."),
    (34, 'mountains of south georgia', 'one track too many',
     "exactly four parallel lines of footprints crossing a vast untouched glacier below jagged icy mountains at dawn, one of the lines glowing faintly blue, nobody in view."),
    (35, 'your own body begins', 'the body map',
     ETHAN + ", standing in a dark studio with a thin glowing blue outline around his body that has slipped a little to one side and no longer fits him."),
    (36, 'silent person sitting right behind', 'the shadow copies her',
     "a woman with short red hair sitting on the edge of a clinic bed and leaning forward, a featureless dark shadow figure sitting right behind her in exactly the same pose, soft clinical light."),
    (37, 'robotic lever', 'the robot experiment',
     ETHAN + ", blindfolded with a plain black cloth, standing in a bright modern laboratory and moving a small robotic lever on a stand in front of him, a second robotic arm behind him touching his back."),
    (38, 'half second delay', 'half a second late',
     "a close-up of the soft rounded tip of a white robotic arm just about to touch the back of a grey T-shirt, a faint motion trail behind the tip, bright laboratory."),
    (39, 'phantom copy of yourself', 'a copy, slightly out of step',
     ETHAN + ", standing in a dim hallway with a translucent copy of himself right behind his shoulder, the copy slightly out of step with him, eerie but calm."),
    # ---------------- level 6: Charles Bonnet
    (40, 'miniature men and women', 'tiny people on the carpet',
     "tiny elegant men and women in 18th-century dress, as small as chess pieces, strolling across a patterned carpet in a candlelit 18th-century drawing room, macro view, an empty armchair behind them."),
    (41, 'birds perched', 'carriages and birds',
     "a tiny ornate horse-drawn carriage rolling along a polished wooden floor between the legs of antique furniture while small colourful birds perch on the backs of the chairs, soft window light."),
    (42, 'victorian crowds', 'calm at the window',
     "an elderly woman with white hair sitting calmly by a bright window and smiling with curiosity at a faint crowd of tiny people in Victorian clothes walking along her windowsill."),
    (43, 'pitch black cells', "the prisoner's cinema",
     "a completely dark bare stone cell in which soft floating lights in blue, green and gold form drifting shapes and patterns in the air, nobody in view."),
    (44, 'accept a blank screen', 'the brain refuses a blank screen',
     "a blank white canvas on an easel in a dim studio with vivid flowers, birds and tiny houses growing out of its empty surface."),
    # ---------------- level 7: grief
    (45, 'in rural wales', 'rural Wales',
     "a small stone cottage with one warmly lit window in a green valley with stone walls and sheep at dusk, soft rain, early 1970s mood."),
    (46, 'favorite chair', 'the favourite chair',
     "an empty worn leather armchair by a fireplace with a folded pair of reading glasses and a knitted cardigan over the arm, warm light resting on the seat as if somebody were there."),
    (47, 'key in the lock', 'the sound you still expect',
     "a close-up of an old front door from the inside at evening, a key in the lock, warm hallway light and an old coat still hanging on a hook beside it."),
    (48, 'overrides the empty room', 'two cups',
     "an elderly man sitting at a small kitchen table with two cups of tea, looking with a gentle smile at the empty chair opposite, where the morning light forms a soft warm glow."),
    (49, 'sign of a broken brain', 'the same voices, two stories',
     "two identical empty wooden chairs side by side in a dark room, one surrounded by cold jagged blue ribbons of light and the other by warm soft flowing golden ribbons of light."),
    # ---------------- level 8: the controlled hallucination
    (50, 'dark bony vault', 'sealed in the dark',
     "a softly glowing pink human brain floating in the middle of a completely dark round vault of pale smooth stone, tiny sparks of electricity arriving along thin threads."),
    (51, 'relentless prediction machine', 'best guesses, projected outward',
     "an old film projector in a dark room throwing a beam of light into thick fog, the beam forming a complete lifelike city street in the air."),
    (52, 'slowly pokes it', 'is this mug real?',
     ETHAN + ", sitting at a kitchen table and very slowly poking a plain white coffee mug with one finger, deeply suspicious face, morning light, funny."),
    (53, 'the people you love are real', 'what is real',
     ETHAN + ", laughing and hugging two old friends in a sunny park, bright and warm."),
    (54, 'qualified doctor', 'worth talking about',
     ETHAN + ", sitting in a bright friendly doctor's office and talking calmly with a kind female doctor who listens closely."),
    (55, 'steered by someone else', 'next: someone else at the controls',
     "a big hand in shadow holding thin glowing strings that lead down to a crowd of ordinary adults walking across a night-time square, seen from above, ominous."),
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
       f"(Bazinga Reality story 18.3 — WHOLE-FILM batch. Set Flow's aspect ratio to 16:9. {len(todo)} scenes, stills only, no video. "
       "Our invented lead Ethan is photoreal and described the same way every time; no real person, no children, no brands, no "
       "readable text. Shown framed inside our 2D sets, captioned as AI. The scene → part map is in flow-plan.md.)", ""]
for n, _, _, img in todo:
    out += [f"Scene {n}", f"Image: {P}{img} {IMG_TAIL}", ""]
plan = ["# Story 18.3 Flow plan (scene → part → beat)", "",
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
