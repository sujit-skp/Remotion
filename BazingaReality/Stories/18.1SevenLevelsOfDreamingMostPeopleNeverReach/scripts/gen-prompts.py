"""Story 18.1 (pattern: Story 17.3 scripts/gen-prompts.py): the WHOLE-FILM Flow batch -> prompts.txt, and the
scene -> part -> beat map -> flow-plan.md. Every Image gets the same quality/no-text tail; every Video the same Veo 3.1
Lite frame-lock wording.
    python -I -X utf8 scripts/gen-prompts.py
Each scene has an ANCHOR phrase from the spoken text: with voiceover.json present its time and part (2.5-min parts,
provisional) are filled in; without it the anchors are still checked, in order, against `voiceover script.txt`.
Rules kept in every prompt: our invented lead Ethan is photoreal and described the same way every time (NEW look: short
tousled dark-brown hair, light stubble, navy T-shirt = the man on this story's Gemini thumbnails); no real person's likeness
(Konkoly, Aserinsky, Kleitman, Stickgold, Revonsuo, Walker, van der Helm, Loewi, Wamsley, Barrett, Hearne, Worsley, LaBerge,
Llinas, Pare get Commons photos or plain figures), no brands (the Tetris scenes show plain glowing cubes, never the game or
its piece shapes), no readable text, no animal experiment (the two frog hearts are drawn in code), trauma shown as body
language only.
"""
import json
import re
from pathlib import Path

STORY = Path(__file__).resolve().parents[1]
DONE_DIR = STORY / "media" / "images" / "flow"
PART_S = 150.0
SKIP: set[int] = set()
VIDEOS = False  # user, 2026-12-28: "lets avoid videos" -> stills only (the motion lines below stay unused)

ETHAN = ("a man in his early thirties with short tousled dark-brown hair, light stubble and blue-grey eyes, wearing a "
         "plain navy-blue crew-neck T-shirt")
IMG_TAIL = ("Rich saturated colour, ultra-detailed. No text, lettering, numbers, captions, labels, logos or watermarks of any "
            "kind; any screen faces away or shows only a soft blank glow. No border, no black bars, pure full-bleed "
            "edge-to-edge. A single full-bleed frame, not a grid or multi-panel layout. 16:9 widescreen composition. Still image only.")
VID_HEAD = ("Animate the attached image (the scene image you just created) into one 8-second video with the Google Veo 3.1 Lite "
            "model, 16:9 widescreen. Keep the exact same frame, subjects, faces, clothes, colours, lighting and composition as the "
            "image; locked camera, no zoom, no pan, no cuts, no new people, animals or objects. Very minimal, gentle motion only: ")
VID_TAIL = " Slow, smooth, natural movement throughout. No text or captions, no speech."
P = "Photorealistic cinematic photograph of "

# (scene, anchor phrase in the voiceover, beat, image prompt, video motion or None)
S = [
    # ---------------- intro
    (1, 'motionless on a narrow bed', 'a sleeper in the lab, wired up',
     P + "a young male volunteer sleeping on his back on a narrow bed in a dim blue-lit sleep laboratory, small electrodes and thin coloured wires taped to his forehead, temples and scalp, completely calm face.",
     None),
    (2, 'speaks into a microphone', 'the researcher in the next room',
     P + "a sleep researcher seen from behind in a dark control room, leaning toward a desk microphone, soft out-of-focus glow from monitors, a window looking onto a dim bedroom.",
     None),
    (3, 'eyes suddenly flick left', 'eyes answer under closed lids',
     P + "an extreme close-up of a sleeping young man's closed eyelids with small electrodes taped beside his eyes, soft blue night light, every eyelash sharp.",
     'beneath the closed eyelids the eyes clearly glide left, right, left, right, then rest; the eyelids stay closed.'),
    (4, 'coming through a car radio', 'math problems through a dream car radio',
     P + "the inside of a vintage car at night, the old radio dial glowing warm amber in the dashboard, and through the windscreen a dreamlike violet sky full of huge soft clouds instead of a road.",
     None),
    (5, 'nightly power-down', 'sleep as a blank black screen',
     P + "an apartment building at night seen from across the street, almost every window dark, one last warm window glowing.",
     None),
    (6, 'sitting on the edge of his bed', "Ethan: I didn't dream at all",
     P + ETHAN + ", sitting on the edge of his unmade bed in early morning light, rubbing one eye sleepily, hair messy.",
     None),
    (7, 'bottom of the ladder', 'the ladder of seven levels',
     P + "a tall wooden ladder rising from an ordinary bed in a dark bedroom up through an open ceiling into a glowing starry sky with soft clouds, magical and cinematic.",
     None),
    # ---------------- Level 1: the forgotten dream
    (8, 'University of Chicago', '1953: the first sleep recordings',
     P + "a 1950s university laboratory at night with a large vintage brain-wave recording machine, a row of ink pens drawing wavy lines on a wide strip of moving paper, warm desk lamp, nobody in view.",
     'the ink pens twitch and draw wavy lines as the wide strip of paper slowly moves forward.'),
    (9, 'watching sleeping infants', 'watching infants sleep',
     P + "a peaceful baby asleep in a simple 1950s crib under a soft blanket, gentle warm night light.",
     None),
    (10, 'pour your morning coffee', 'most of it is gone by coffee',
     P + "a steaming mug of coffee on a kitchen windowsill at sunrise, the rising steam forming faint dreamy cloud-like swirls that fade away into the light.",
     None),
    (11, 'breath on cold glass', 'it fades like breath on cold glass',
     P + "a close-up of a patch of misty breath on a cold dark window pane at dawn, soft blue light, tiny water droplets.",
     'the misty patch of breath slowly shrinks and fades away from the cold glass.'),
    (12, 'bolting upright', 'the greatest movie idea of his life',
     P + ETHAN + ", sitting bolt upright in bed at dawn with wide excited eyes and an open mouth, as if struck by a brilliant idea, blanket falling away.",
     None),
    (13, 'stares blankly at the screen', 'and it is gone',
     P + ETHAN + ", sitting in bed holding a phone whose back faces the camera, staring at it with a completely blank, puzzled expression, morning light.",
     None),
    # ---------------- Level 2: the hypnagogic border, Tetris 2000
    (14, 'drifting off on a couch', 'drifting off on the couch',
     P + ETHAN + ", dozing off on a living-room couch in the evening, head tipping sideways, warm lamp light, a blanket half over him.",
     None),
    (15, 'fall off a roof', 'the hypnic jerk',
     P + ETHAN + ", falling backwards through soft moonlit clouds with arms and legs flung out and a startled face, a bed with white sheets floating far below him, surreal dream.",
     None),
    (16, 'swirling behind your eyelids', 'patterns behind the eyelids',
     P + "glowing geometric patterns, spirals and honeycombs of soft violet, teal and gold light floating in deep darkness, like the shapes seen behind closed eyelids.",
     'the glowing patterns slowly turn, ripple and drift in the darkness.'),
    (17, 'play the video game', 'volunteers play for hours',
     P + "a young volunteer seen from behind playing on a bulky late-1990s desktop computer in a small university room at night, the screen only a soft out-of-focus coloured glow.",
     None),
    (18, 'falling and rotating behind', 'blocks fall behind closed eyes',
     P + "a woman asleep on a pillow in a dark room while plain glowing coloured cubes drift down through the air above her like slow snow, dreamlike.",
     None),
    (19, 'could not recall having played', 'playing with no memory of it',
     P + "an older man with a kind, puzzled face sitting at a table in a bright quiet room, looking at a small game controller in his hands as if he had never seen one before.",
     None),
    # ---------------- Level 3: the believer
    (20, 'opens into a grocery store', 'home, except the hall is a grocery store',
     P + "a cosy family-home hallway with framed pictures and a carpet that opens straight into a brightly lit supermarket aisle with plain unlabelled packages, seamless and surreal.",
     None),
    (21, 'driving a forklift', 'the dog drives the forklift',
     P + "a golden retriever sitting upright in the driver's seat of a yellow forklift in a bright warehouse, front paws on the steering wheel, calm and proud, funny and surreal.",
     'the dog looks left and right like a careful driver, ears bobbing slightly, front paws resting on the wheel.'),
    (22, 'simply off duty', 'the fact-checker is off duty',
     P + "an empty office desk at night with a switched-off desk lamp, an empty swivel chair turned away and a tidy stack of blank papers, blue moonlight through the blinds.",
     None),
    (23, 'failing an exam', 'the exam you forgot',
     P + ETHAN + ", sitting at a small desk in a huge silent exam hall, staring in panic at a blank sheet of paper, rows of other people writing calmly around him.",
     None),
    (24, 'recognize a predator', 'the ancient threat simulator',
     P + "a prehistoric person in furs asleep beside the glowing embers of a campfire at the mouth of a cave at night, two faint shining animal eyes far away in the dark forest behind.",
     None),
    (25, 'wading through wet cement', 'legs in wet cement',
     P + ETHAN + ", trying to run down a long dreamlike corridor with his legs sunk to the knees in thick grey mud, straining forward with a desperate face.",
     None),
    # ---------------- Level 4: the night therapist (van der Helm & Walker 2011)
    (26, 'gone to bed furious', 'going to bed furious',
     P + ETHAN + ", lying in bed in the dark with arms crossed over the blanket, wide awake, jaw tight and angry, cold blue light.",
     None),
    (27, 'in an MRI machine', '2011: emotional pictures in the scanner',
     P + "a modern MRI scanner room with a volunteer lying on the scanner bed about to slide in, clean soft blue light, calm.",
     None),
    (28, 'slept a full night', 'a full night of sleep in the lab',
     P + "a woman asleep on her side in a tidy sleep-laboratory bedroom, thin wires taped to her forehead and temples, warm dim night light, peaceful.",
     None),
    (29, 'chemically calm sanctuary', 'the chemically calm sanctuary',
     P + "a perfectly still mountain lake under a full moon, mirror-smooth water, soft mist, one small wooden boat resting on it, deep calm.",
     None),
    (30, 'in a cold sweat', 'the nightmare loop',
     P + "a tired middle-aged man sitting up on the edge of his bed in a dark bedroom at night, head bowed, one hand over his face, damp T-shirt, a single lamp behind him, quiet and respectful mood.",
     None),
    (31, 'after an awkward dinner', 'he called his boss Mom',
     P + ETHAN + ", at a restaurant dinner table with one hand clapped over his mouth in horror, while an older woman in a smart blazer across the table raises her eyebrows in surprise.",
     None),
    # ---------------- Level 5: the problem solver (Loewi; Wamsley 2010; Barrett 1993)
    (32, 'scribbled a few frantic notes', '1920s: notes in the night',
     P + "a close-up of a hand scribbling hurriedly with a pencil on a small scrap of paper on a 1920s bedside table, the marks an unreadable scrawl, a small oil lamp glowing in the dark.",
     'the hand scribbles quickly with the pencil and the lamp flame flickers softly.'),
    (33, 'straight to his laboratory', 'three in the morning, to the lab',
     P + "a 1920s university laboratory at night with wooden benches, brass instruments, glass vessels and tubes of clear liquid, one lamp just switched on, moonlight in the tall windows, nobody in view.",
     None),
    (34, 'three-dimensional virtual maze', 'the maze',
     P + "a huge stone maze seen from high above at dusk, long shadows, one tiny person with a glowing lantern standing inside it.",
     None),
    (35, 'took a nap', 'ninety minutes: half of them nap',
     P + "a student taking an afternoon nap on a simple bed in a quiet university room, thin wires taped to the forehead, soft daylight through closed curtains.",
     None),
    (36, 'exploring bat caves', 'one dreamed of bat caves',
     P + "a vast cave with a beam of moonlight falling through an opening in the roof, small bats flying far up in the light, a path winding into the dark.",
     None),
    (37, 'before falling asleep', 'dream incubation: 15 minutes before sleep',
     P + "a young woman sitting up in bed at night, thoughtfully looking at an open notebook with tiny blurred writing, warm bedside lamp.",
     None),
    (38, 'raccoon trading shiny spoons', 'the raccoon barter economy',
     P + "a raccoon standing behind a tiny wooden market stall covered with shiny silver spoons, holding one spoon up proudly in its paws, warm lantern light, funny and charming.",
     'the raccoon turns the shiny spoon in its paws and tilts its head.'),
    # ---------------- Level 6: the lucid dreamer (Hearne 1975, LaBerge, Konkoly 2021)
    (39, 'walks into the cockpit', 'the passenger takes the controls',
     P + ETHAN + ", sitting in the pilot's seat of an aeroplane cockpit seen from behind over his shoulder, hands on the controls, flying toward a glowing dreamlike sky of golden clouds and stars; the instruments show only soft plain lights.",
     None),
    (40, 'University of Hull', '1975: the sleep lab in Hull',
     P + "a small 1970s university sleep laboratory in England at dawn, a chart recorder with paper spilling onto the floor, a narrow bed visible through a doorway, nobody in view, warm and grey light.",
     None),
    (41, "needle on Hearne's machine", 'the left-right signal arrives',
     P + "a macro close-up of a chart-recorder pen drawing a row of large, sharp, regular zigzag waves on plain paper, 1970s, warm light, no printed marks.",
     'the pen swings widely left and right, drawing big regular zigzags as the paper slowly moves.'),
    (42, 'gentle taps on', 'questions by a tap on the hand',
     P + "a close-up of a researcher's fingertips gently touching the back of a sleeping person's hand on white sheets, dim blue sleep-laboratory light.",
     None),
    (43, 'visit Mars', 'I can fly, visit Mars',
     P + ETHAN + ", flying with his arms spread wide above a red Martian desert with a huge starry sky, joyful face, barefoot in pyjama trousers, epic dream.",
     'he glides forward very slowly, his T-shirt and hair rippling in the wind, smiling.'),
    (44, 'delicate balancing act', 'staying lucid is a balancing act',
     P + "a person walking a tightrope between two soft clouds high in a moonlit sky, arms out for balance, seen from the side, dreamlike.",
     None),
    # ---------------- Level 7: the waking dream (Llinas & Pare 1991) + habits
    (45, 'the Waking Dream', 'a waking street that is half a dream',
     P + "an ordinary sunny city street with people walking, whose far end melts softly into glowing dreamlike clouds and floating buildings, seamless and surreal.",
     None),
    (46, 'pitch black and completely silent', 'inside the dark skull: tiny pulses',
     P + "deep black space crossed by a delicate branching web of nerve-like threads with tiny sparks of blue and gold light travelling along them, elegant and abstract.",
     'the tiny sparks of light travel along the threads and softly pulse in the darkness.'),
    (47, 'on a tight leash', 'the dream on a leash',
     P + "a large glowing hot-air balloon held close to the ground by strong ropes in a green field at dusk, straining gently upward.",
     None),
    (48, 'the leash comes off', 'the leash comes off',
     P + "a glowing hot-air balloon floating free high above the clouds in a sky full of stars, its loose ropes hanging below it.",
     'the glowing balloon drifts slowly upward and its loose ropes sway gently.'),
    (49, 'final two hours of sleep', 'protect the last two hours',
     P + "a person sleeping deeply under a white blanket in a calm bedroom just before sunrise, first pink light at the edge of the curtains.",
     None),
    (50, 'lying still with your eyes closed', 'thirty seconds before the phone',
     P + ETHAN + ", lying still in bed in soft morning light with his eyes closed and a faint smile, his phone lying face down on the bedside table.",
     None),
    (51, 'while you are completely wide awake', 'next: worlds while wide awake',
     P + ETHAN + ", sitting wide awake in an armchair in a dark living room lit by soft red light, staring in wonder at faint ghostly shapes of light floating in front of him.",
     None),
]

def norm(s):
    return re.sub(r"[^a-z0-9' -]", "", s.lower().replace("-", " ")).split()


vo = STORY / "voiceover.json"
toks, tstart = [], []
if vo.exists():
    for w in json.loads(vo.read_text(encoding="utf8"))["words"]:
        for tok in norm(w["word"]):
            toks.append(tok); tstart.append(w["start"])
else:
    txt = re.sub(r"\[[^\]]+\]|^# SEG.*$", " ", (STORY / "voiceover script.txt").read_text(encoding="utf8"), flags=re.M)
    toks = norm(txt.replace("…", " "))
times, pos = {}, 0
for n, anchor, *_ in S:
    a = norm(anchor)
    hit = next((i for i in range(pos, len(toks)) if toks[i:i + len(a)] == a), None)
    if hit is None:
        raise SystemExit(f"scene {n}: anchor {anchor!r} not found after token {pos}")
    if tstart:
        times[n] = tstart[hit]
    pos = hit

out = ["TITLE", "18.1SevenLevelsOfDreamingMostPeopleNeverReach", "",
       "(Bazinga Reality story 18.1 — WHOLE-FILM batch. Set Flow's aspect ratio to 16:9. "
       f"{len(S)} scenes, stills only, no video. Our invented lead Ethan is photoreal and "
       "described the same way every time; no real person, no brands, no readable text. Shown framed inside our 2D sets, "
       "captioned as AI. The scene → part map is in flow-plan.md.)", ""]
plan = ["# Story 18.1 Flow plan (scene → part → beat)", "",
        "Generated by scripts/gen-prompts.py with prompts.txt. Real researchers get Commons photos (PersonIntro) or plain "
        f"figures, never Flow. Parts are provisional ({PART_S / 60:.1f}-min parts from the voiceover timings).", "",
        "| scene | time | part | clip | beat |", "|---|---|---|---|---|"]
for n, anchor, beat, img, vid in S:
    vid = vid if VIDEOS else None
    t = times.get(n)
    tm = f"{int(t // 60)}:{int(t % 60):02}" if t is not None else "?"
    part = int(t // PART_S) + 1 if t is not None else "?"
    if n in SKIP:
        plan.append(f"| {n} | {tm} | {part} | | {beat} (SKIPPED: drawing kept) |")
        continue
    if (DONE_DIR / f"scene{n:03}-CLEAN.png").exists():
        plan.append(f"| {n} | {tm} | {part} | | {beat} (DONE) |")
        continue
    out += [f"Scene {n}", f"Image: {img} {IMG_TAIL}"]
    if vid:
        out.append(f"Video: {VID_HEAD}{vid}{VID_TAIL}")
    out.append("")
    plan.append(f"| {n} | {tm} | {part} | {'yes' if vid else ''} | {beat} |")
(STORY / "prompts.txt").write_text("\n".join(out), encoding="utf8")
(STORY / "flow-plan.md").write_text("\n".join(plan) + "\n", encoding="utf8")
print(sum(1 for l in out if l.startswith("Scene ")), "scenes to make,", sum(1 for l in out if l.startswith("Video:")), "clips;",
      "timed from voiceover.json" if times else "anchors checked against voiceover script.txt (times '?')")
