"""Story 17.2 (pattern: Story 17.1 scripts/gen-prompts.py): the WHOLE-FILM Flow batch -> prompts.txt (NOT loaded into
the extension; the user says when), and the scene -> part -> beat map -> flow-plan.md. Every Image gets the same
quality/no-text tail; every Video the same Veo 3.1 Lite frame-lock wording.
    python -I -X utf8 scripts/gen-prompts.py
Each scene has an ANCHOR phrase from the spoken text: with voiceover.json present its time and part (2.5-min parts,
provisional) are filled in. Rules kept in every prompt: our invented lead Ethan is photoreal and described the same way
every time (a NEW look for this story, not 17.1's hoodie Ethan); no real person's likeness (Stroop, Wason, Frederick,
Kahneman, Simons, Chabris, Deese, Roediger, McDermott get real Commons photos instead), no brands, no readable text, screens
face away or show only a soft glow. Letters, numbers and colour words of the tests (E K 4 7, BLUE in red ink, the word list)
are drawn in code, never in Flow. The gorilla film is not ours: Flow makes a captioned AI re-staging.
"""
import json
import re
from pathlib import Path

STORY = Path(__file__).resolve().parents[1]
DONE_DIR = STORY / "media" / "images" / "flow"
PART_S = 150.0
SKIP: set[int] = set()

ETHAN = ("a man in his early thirties with short curly black hair, a neat short beard and warm brown skin, wearing a teal "
         "button-up shirt with the sleeves rolled up")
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
    # ---------------- intro: your brain is going to lie to you; Ethan's trophy
    (1, "comes from a real university lab", "a real university lab",
     P + "a bright modern university psychology lab, a young volunteer seated at a computer with the screen facing away from the camera, a researcher with a clipboard standing behind, calm daylight.",
     None),
    (2, "polishing a little trophy", "Ethan's 'Definitely Above Average' trophy",
     P + ETHAN + ", standing in a bright living room holding a small shiny gold trophy cup, grinning with smug confidence.",
     "he polishes the trophy slowly with his sleeve, admires it and smiles smugly."),
    # ---------------- Test 1: Stroop
    (3, "nineteen thirty-five by psychologist", "1935: Stroop's colour-and-ink test",
     P + "a vintage 1930s psychology laboratory desk with four small glass bottles of red, blue, green and yellow ink, a fountain pen and a stack of blank white cards, warm lamp light, dark wood.",
     None),
    (4, "inside brain scanners", "still used inside brain scanners",
     P + "a modern MRI scanner in a bright clean hospital room, a volunteer lying on the scanner bed about to slide in, soft blue light.",
     None),
    (5, "Ethan tries to breeze through it", "Ethan stumbles over the colour words",
     P + ETHAN + ", sitting at a desk staring at a laptop whose back faces the camera, mouth half open mid-word, eyebrows raised in flustered confusion.",
     None),
    (6, "a four-year-old who cannot read", "a four-year-old names colours easily",
     P + "a happy four-year-old child sitting on a carpet pointing at a row of bright red, blue, green and yellow wooden blocks, playroom daylight.",
     None),
    (7, "fast, automatic highway", "reading = a fast automatic highway",
     P + "a wide multi-lane highway at dusk seen from above, long streaks of white and red car lights racing past, city glow on the horizon.",
     None),
    (8, "lights up like a fire alarm", "the conflict detector lights up like a fire alarm",
     P + "a round red fire alarm bell mounted on a clean white wall, its red warning light glowing brightly, shallow depth of field.",
     None),
    # ---------------- Test 2: Wason
    (9, "nineteen sixty-six by cognitive psychologist", "1966: the Wason selection task",
     P + "a 1960s university lecture hall with rows of students in period clothes bent over paper tests, pencils moving, warm afternoon window light.",
     None),
    (10, "Picture four cards lying flat", "four cards lying flat on a table",
     P + "four plain white playing-card-sized cards lying in a neat row on a green felt table under a single warm overhead lamp, their faces completely blank, dark room around.",
     None),
    (11, "Ethan slams his hand on the table", "Ethan slams the table: 'Easy!'",
     P + ETHAN + ", slapping his palm down on a green felt table beside a row of four blank white cards, grinning with total confidence, warm lamp light.",
     "his hand slaps the table, the cards jump slightly, and he leans back grinning."),
    (12, "Flipping E is correct", "flip the card over",
     P + "a hand turning over one plain white card on a green felt table, the card mid-flip in the air, its sides blank, warm lamp light, close-up.",
     None),
    (13, "confirmation bias", "your brain looks to feel right",
     P + "an ordinary woman relaxing on a sofa in the evening reading a tablet whose back faces the camera, nodding with a satisfied, self-assured smile.",
     None),
    # ---------------- Test 3: bat and ball / System One and Two
    (14, "baseball bat and a ball cost", "a bat and a ball cost $1.10",
     P + "a wooden baseball bat and a white baseball with red stitching lying on a shop counter next to a few plain coins, bright daylight, close-up.",
     None),
    (15, "students at Harvard, Princeton, and MIT", "half of Harvard, Princeton and MIT wrote ten cents",
     P + "a large university exam hall with rows of students writing quickly, one student in front leaning back with a confident smile and his pencil down early, soft daylight, no readable paper.",
     None),
    (16, "System One is your fast", "System One: the fast, lazy autopilot",
     P + "a relaxed man dozing in a hammock between two palm trees on a sunny afternoon, a straw hat tipped over his eyes.",
     None),
    (17, "rubber-stamped it without checking", "System Two rubber-stamps without checking",
     P + "a bored office clerk in a brown cardigan at a cluttered desk stamping a tall pile of blank papers without looking at them, yawning, warm office light.",
     "he keeps stamping paper after paper without looking, then yawns widely."),
    (18, "It was a mirror", "it was a mirror",
     P + ETHAN + ", looking at his reflection in a bathroom mirror with a puzzled, slightly embarrassed frown, soft morning light.",
     None),
    # ---------------- Test 4: the invisible gorilla
    (19, "Simons and Christopher Chabris at Harvard", "1999: Simons and Chabris's video",
     P + "a red-brick university building with white-trimmed windows on a crisp autumn day, golden leaves on the lawn, no signs.",
     None),
    (20, "passing two basketballs", "count the passes of the white team",
     P + "six young adults in a plain university hallway, three in white T-shirts and three in black T-shirts, weaving in a loose circle and passing two orange basketballs, late-1990s home-video look.",
     None),
    (21, "a person wearing a full-body black gorilla suit", "the gorilla walks in and thumps its chest",
     P + "a person in a full-body black gorilla costume standing in the middle of a plain university hallway, facing the camera and thumping its chest, while young adults in white and black T-shirts keep passing orange basketballs around it, late-1990s home-video look.",
     "the person in the gorilla costume thumps its chest twice while the players keep passing the basketballs around it."),
    (22, "Did you notice anything unusual", "'Did you notice anything unusual?'",
     P + "a young volunteer sitting in front of an old CRT television in a small lab room, turned toward a researcher with a bewildered expression, the TV screen showing only a soft blank glow.",
     None),
    (23, "ruthless spotlight of attention", "the spotlight of attention",
     P + "a single bright theatre spotlight lighting one empty wooden chair in the middle of a dark stage, everything else in deep shadow.",
     None),
    (24, "the handle on the nearest door", "the door handle you never really saw",
     P + "an ordinary brass door handle on a painted wooden interior door, close-up, soft daylight.",
     None),
    (25, "expert radiologists", "2013: radiologists search lung scans",
     P + "a radiologist in a dark hospital reading room leaning toward large monitors that are turned away from the camera, the screens' cool glow lighting her focused face.",
     None),
    (26, "Looking is not the same as seeing", "looking is not the same as seeing",
     P + ETHAN + ", hunched over a laptop at a café table, totally absorbed, while behind him a person in a bright yellow banana costume walks past the window unnoticed, daylight.",
     "the person in the banana costume strolls past behind him and waves; he never looks up from the laptop."),
    # ---------------- Test 5: DRM false memory
    (27, "Washington University in", "1995: Roediger and McDermott's word lists",
     P + "a 1990s university psychology lab with a researcher reading aloud from a sheet of paper to a student volunteer across a small table, a cassette recorder between them, soft fluorescent light, no readable paper.",
     None),
    (28, "Here is the list", "bed, rest, awake, tired, dream…",
     P + "a cosy bed with a thick rumpled blanket and soft pillows in a dim bedroom, a small warm night lamp glowing on the nightstand.",
     None),
    (29, "picture the color of your front door", "picture the colour of your front door",
     P + "a bright cheerful turquoise front door of a small house with a potted plant on each side, sunny morning.",
     None),
    (30, "Word five", "yawn, drowsy",
     P + "a fluffy orange cat curled on a soft grey blanket in warm afternoon light, eyes half closed, mid-yawn.",
     "the cat finishes a big slow yawn, blinks, and settles its head down."),
    (31, "not a video recorder", "memory is not a video recorder",
     P + "an old dusty camcorder sitting alone on a wooden shelf in soft window light, cobwebs at the corner.",
     None),
    (32, "a web of associations", "memory is a web of associations",
     P + "a city at night seen from high above, glowing streets running in from every direction and meeting at one brightly lit central square.",
     "lights brighten along the streets one after another, flowing in toward the bright central square."),
    (33, "back in the closet", "the trophy goes back in the closet",
     P + ETHAN + ", placing a small gold trophy cup onto a high closet shelf with a sheepish, good-humoured smile, soft indoor light.",
     None),
    # ---------------- takeaway: fast, not accurate
    (34, "In a prehistoric forest", "fast and mostly right kept you alive",
     P + "a prehistoric hunter in fur clothing crouching in a misty ancient forest, head snapped toward a rustle in the bushes, spear ready, dramatic light through the trees.",
     None),
    (35, "In the modern world", "the modern world of fast decisions",
     P + "a busy modern city crossing at rush hour, crowds of people hurrying across in every direction, tall glass buildings, bright daylight, no readable signs.",
     None),
    (36, "Wake up System Two", "pause for two seconds; wake up System Two",
     P + ETHAN + ", sitting calmly on a wooden dock at sunrise over a still lake, looking out thoughtfully, a cup of tea in his hands.",
     "ripples spread slowly across the water; he takes a slow breath and looks up at the light."),
]


def norm(s):
    return re.sub(r"[^a-z0-9' -]", "", s.lower().replace("-", " ")).split()


vo = STORY / "voiceover.json"
times = {}
if vo.exists():
    toks, tstart = [], []
    for w in json.loads(vo.read_text(encoding="utf8"))["words"]:
        for tok in norm(w["word"]):
            toks.append(tok); tstart.append(w["start"])
    pos = 0
    for n, anchor, *_ in S:
        a = norm(anchor)
        hit = next((i for i in range(pos, len(toks)) if toks[i:i + len(a)] == a), None)
        if hit is None:
            raise SystemExit(f"scene {n}: anchor {anchor!r} not found after token {pos}")
        times[n] = tstart[hit]
        pos = hit

out = ["TITLE", "17.2FiveRealLabTestsYourBrainFailsRightNow", "",
       "(Bazinga Reality story 17.2 — WHOLE-FILM batch. Set Flow's aspect ratio to 16:9. "
       f"{len(S)} scenes; {sum(1 for s in S if s[4])} also get an 8-second Veo clip. Our invented lead Ethan is photoreal and "
       "described the same way every time; no real person, no brands, no readable text. Shown framed inside our 2D sets, "
       "captioned as AI. The scene → part map is in flow-plan.md.)", ""]
plan = ["# Story 17.2 Flow plan (scene → part → beat)", "",
        "Generated by scripts/gen-prompts.py with prompts.txt. Real scientists get Commons photos (PersonIntro), never "
        f"Flow. Parts are provisional ({PART_S / 60:.1f}-min parts from the voiceover timings).", "",
        "| scene | time | part | clip | beat |", "|---|---|---|---|---|"]
for n, anchor, beat, img, vid in S:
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
      "timed from voiceover.json" if times else "no voiceover.json yet (times '?')")
