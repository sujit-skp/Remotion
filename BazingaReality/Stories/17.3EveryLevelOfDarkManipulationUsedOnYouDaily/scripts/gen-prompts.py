"""Story 17.3 (pattern: Story 17.2 scripts/gen-prompts.py): the WHOLE-FILM Flow batch -> prompts.txt, and the
scene -> part -> beat map -> flow-plan.md. Every Image gets the same quality/no-text tail; every Video the same Veo 3.1
Lite frame-lock wording.
    python -I -X utf8 scripts/gen-prompts.py
Each scene has an ANCHOR phrase from the spoken text: with voiceover.json present its time and part (2.5-min parts,
provisional) are filled in; without it the anchors are still checked, in order, against `voiceover script.txt`.
Rules kept in every prompt: our invented lead Ethan is photoreal and described the same way every time (a NEW look for
this story: wavy auburn hair, freckles, mustard sweater — not 17.1's hoodie Ethan or 17.2's teal-shirt Ethan); no real
person's likeness (Regan, Tversky, Kahneman, Freedman, Fraser, Hasher, Bickman, Asch, Berns, Dutton, Painter, Freyd get
Commons photos or plain figures instead), no brands (the Coke is an unlabelled cola bottle), no readable text (the
DRIVE CAREFULLY sign, prices, wheel numbers, the three lines of the Asch card, DARVO words are drawn in code), screens
face away or show only a soft glow. Levels 7-8 (abuse, gaslighting) stay non-violent: body language only.
"""
import json
import re
from pathlib import Path

STORY = Path(__file__).resolve().parents[1]
DONE_DIR = STORY / "media" / "images" / "flow"
PART_S = 150.0
SKIP: set[int] = set()

ETHAN = ("a man in his late twenties with wavy auburn hair, light freckled skin and a clean-shaven face, wearing a "
         "mustard-yellow crew-neck sweater over a white collared shirt")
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
    # ---------------- intro: your decisions are not yours; manipulation is quiet and polite
    (1, "decisions belong to you", "you believe your decisions are yours",
     P + ETHAN + ", pushing a full shopping cart down a bright supermarket aisle, smiling with easy confidence, colourful shelves with plain unlabelled packages.",
     None),
    (2, "swinging a pocket watch", "not a hypnotist swinging a pocket watch",
     P + "a theatrical vintage stage hypnotist in a black tailcoat holding up a swinging gold pocket watch on a chain, red velvet curtain behind, dramatic spotlight.",
     "the gold pocket watch swings slowly from side to side on its chain while the hypnotist stares calmly ahead."),
    (3, "It is polite", "it is quiet, it is polite",
     P + "a friendly smiling salesperson in a neat blazer warmly shaking hands with a customer in a bright modern showroom, soft daylight, no signs.",
     None),
    (4, "climb all eight levels", "we climb all eight levels",
     P + "a long stone staircase rising steeply into soft mist, eight wide steps lit by warm side lights, the top fading into darkness, cinematic and mysterious.",
     None),
    # ---------------- Level 1: reciprocity (Regan 1971)
    (5, "hands him a free sample", "a stranger hands Ethan a free sample",
     P + ETHAN + ", in a supermarket accepting a small paper sample cup from a smiling promoter at a tasting stand, looking pleasantly surprised.",
     None),
    (6, "Saying no feels rude", "saying no feels rude",
     P + ETHAN + ", sitting at a desk in a car showroom looking uneasy and cornered while a smiling salesman across the desk slides a pen and a blank form toward him.",
     None),
    (7, "Dennis Regan at Cornell", "1971: Regan's art-rating study",
     P + "a 1970s university psychology lab with wood-panelled walls, two young men in period clothes standing side by side looking at abstract paintings on easels, a clipboard on a small table, warm light.",
     None),
    (8, "returned with two bottles", "Joe brings back two bottles of cola",
     P + "a 1970s young man's hand holding out a cold unlabelled glass bottle of cola toward the camera, a second bottle in his other hand, condensation on the glass, warm lab light, close-up.",
     "he holds the cola bottle out a little further in friendly offer; a drop of condensation runs down the glass."),
    (9, "selling raffle tickets", "Joe sells raffle tickets",
     P + "a strip of plain red raffle tickets with no printing lying on a wooden desk next to a few old coins, 1970s, shallow depth of field.",
     None),
    (10, "shared meat with you", "share meat today, they share tomorrow",
     P + "a small group of prehistoric people in fur clothing around a campfire at night, one handing a piece of roasted meat to another, warm firelight on their faces.",
     "the fire flickers and one person hands the roasted meat to the other, who nods in thanks."),
    # ---------------- Level 2: anchoring (Tversky & Kahneman 1974)
    (11, "shopping online for a jacket", "Ethan shops online for a jacket",
     P + ETHAN + ", sitting on a sofa with a laptop whose back faces the camera, eyes wide and grinning with excitement as if he found an amazing deal.",
     None),
    (12, "never worth four hundred", "a jacket never worth $400",
     P + "a stylish brown leather jacket on a hanger in a boutique under a warm spotlight, a small blank white price tag hanging from the sleeve.",
     None),
    (13, "a rigged wheel of fortune", "1974: the rigged wheel of fortune",
     P + "a vintage carnival-style wheel of fortune with bright blank coloured segments and no numbers, standing on a table in a 1970s university room, warm light.",
     "the wheel spins and slowly clicks to a stop."),
    (14, "nations in the United Nations", "how many UN nations are in Africa?",
     P + "a large classroom globe turned to show the continent of Africa, warm afternoon light from a window, shallow depth of field, no labels.",
     None),
    (15, "cover the entire weekend", "first the outrageous anchor: the whole weekend",
     P + ETHAN + ", at his office desk looking alarmed while a smiling manager in a grey suit leans on the desk asking a favour, late afternoon office light.",
     None),
    # ---------------- Level 3: foot in the door (Freedman & Fraser 1966)
    (16, "went door to door", "1966: door to door in California",
     P + "a sunny 1960s California suburban street with neat ranch houses, green lawns and palm trees, a man in a 1960s suit and tie knocking on a front door.",
     None),
    (17, "on your front lawn", "a huge ugly sign on the lawn",
     P + "a huge, crude, blank wooden sign board on two posts standing on the neat front lawn of a pretty 1960s house, blocking most of the view of the house, sunny, slightly comic.",
     None),
    (18, "little three-inch sticker", "a tiny sticker in the window",
     P + "a small blank square sticker on the corner of a house window pane, a 1960s living room softly visible behind the glass, close-up, sunny.",
     None),
    (19, "a cage you helped build", "a cage you helped build",
     P + "a lone ordinary man standing inside a tall iron cage in an empty grassy field at dusk, looking around in quiet confusion, golden light.",
     None),
    # ---------------- Level 4: illusory truth (Hasher, Goldstein & Toppino 1977)
    (20, "read participants sixty", "1977: sixty trivia statements",
     P + "a 1970s university lab room where a researcher reads aloud from a sheet of paper to a few students at desks, a reel-to-reel tape recorder on the table, soft light, no readable paper.",
     None),
    (21, "marketing jingles", "propaganda and jingles",
     P + "a vintage 1970s radio glowing warmly on a kitchen table in a cosy home kitchen, morning light, steam rising from a coffee cup beside it.",
     None),
    (22, "You're always too sensitive", "'You're always too sensitive'",
     P + "a young woman sitting at a kitchen table looking down, quietly hurt, while a man stands with his back to the camera, out of focus in the foreground, evening light.",
     None),
    # ---------------- Level 5: authority costume (Bickman 1974)
    (23, "streets of Brooklyn", "1974: the streets of Brooklyn",
     P + "a busy 1970s Brooklyn street with brownstone houses, pedestrians in period clothes and old parked cars, sunny afternoon, no readable signs.",
     None),
    (24, "parking meter", "a dime for a stranger's parking meter",
     P + "a 1970s pedestrian's hand dropping a coin into an old street parking meter on a city sidewalk, an old car parked beside it, close-up, sunny.",
     None),
    (25, "security guard uniform", "a man in a guard's uniform",
     P + "a stern man in a 1970s security guard uniform and peaked cap on a city sidewalk, pointing firmly at something on the ground, pedestrians glancing at him, sunny, no badges with text.",
     None),
    (26, "expensive suits", "titles, lab coats and expensive suits",
     P + "a man in a sharp expensive suit speaking with total confidence at the head of a glass-walled boardroom table, hands spread, the others listening intently, cool daylight.",
     None),
    (27, "so I must be wrong", "'they sound sure, so I must be wrong'",
     P + ETHAN + ", sitting at a meeting table nodding uncertainly with a doubtful half-smile while a confident man in a suit talks across from him.",
     None),
    # ---------------- Level 6: the manufactured crowd (Asch 1951; Berns 2005)
    (28, "seven actors", "1951: Asch's line test, seven actors",
     P + "a 1950s college classroom with eight young men in jackets and ties sitting in a row at a long table, the one near the end looking uneasy and unsure at the others, chalkboard behind left blank, warm light.",
     "the young men in the row nod confidently one after another while the uneasy one glances at them and hesitates."),
    (29, "inside an MRI scanner", "2005: Berns repeats it in a brain scanner",
     P + "a modern MRI scanner room with a volunteer lying on the scanner bed sliding in, cool blue light, clean and calm.",
     None),
    (30, "fake reviews", "fake reviews, bots and inflated likes",
     P + "a person lying in bed at night scrolling a phone whose screen faces away from the camera, face lit by its cold glow, tired eyes.",
     None),
    (31, "even one other person", "one person breaks away from the crowd",
     P + "a crowd of people in grey coats on a city plaza all facing the same way, and one person in a bright yellow coat facing the opposite direction, seen from slightly above, overcast light.",
     None),
    # ---------------- Level 7: the intermittent bond (Dutton & Painter)
    (32, "toxic relationship", "why don't they just leave?",
     P + "a capable professional woman sitting alone on the edge of her bed at night, staring at her phone in her hands with tired, conflicted eyes, dim lamp light.",
     None),
    (33, "neurological slot machine", "the relationship becomes a slot machine",
     P + "a single glowing casino slot machine in a dim casino, its lights bright, the reels showing only plain coloured shapes, close-up, no readable text.",
     "the slot machine's lights blink and the reels spin and slow to a stop."),
    (34, "During the cold phase", "the cold phase",
     P + "a couple sitting at opposite ends of a sofa in a cold blue-lit living room, turned away from each other in silence, tense body language.",
     None),
    (35, "scrap of warmth", "a scrap of warmth",
     P + "the same couple now hugging warmly on the sofa in soft golden lamp light, the woman's eyes closed with relief.",
     "the couple hold the hug and sway very slightly; the warm lamp light glows."),
    (36, "that is a hook", "that is not love, that is a hook",
     P + "a single shiny fishing hook hanging on a line in clear blue water with sunlight rays streaming down from the surface, close-up.",
     None),
    # ---------------- Level 8: reality erosion (Freyd 1997, DARVO)
    (37, "University of Oregon", "1997: Jennifer Freyd names DARVO",
     P + "a university campus in Oregon with old brick buildings among tall evergreen trees on a misty, rainy day, no signs.",
     None),
    (38, "Ethan calmly brings it up", "Ethan calmly raises the lie",
     P + ETHAN + ", standing in an office calmly holding up a single blank sheet of paper toward a coworker in a blue shirt who looks away defensively, daylight.",
     None),
    (39, "the one apologizing", "now Ethan is the one apologizing",
     P + ETHAN + ", with his hands raised in an apologetic gesture and a flustered, guilty face, while a coworker in a blue shirt stands turned away with arms crossed looking offended, office daylight.",
     "he keeps gesturing apologetically and looks down; the coworker stays turned away with arms crossed."),
    (40, "Write things down", "externalise your reality: write it down",
     P + "a hand writing with a pen in an open notebook on a wooden desk, the lines on the page too small and blurred to read, warm desk lamp, close-up.",
     None),
    # ---------------- finale: speed control
    (41, "look at the chessboard", "step back and look at the chessboard",
     P + "a hand pausing thoughtfully above a wooden chess piece on a chessboard mid-game, soft window light, shallow depth of field.",
     None),
    (42, "Ask for twenty-four hours", "slow the moment down",
     P + ETHAN + ", walking calmly out of a busy shop into bright sunlight with his hands in his pockets and a relaxed, knowing smile.",
     "he walks a few slow steps forward into the sunlight, smiling calmly."),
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

out = ["TITLE", "17.3EveryLevelOfDarkManipulationUsedOnYouDaily", "",
       "(Bazinga Reality story 17.3 — WHOLE-FILM batch. Set Flow's aspect ratio to 16:9. "
       f"{len(S)} scenes; {sum(1 for s in S if s[4])} also get an 8-second Veo clip. Our invented lead Ethan is photoreal and "
       "described the same way every time; no real person, no brands, no readable text. Shown framed inside our 2D sets, "
       "captioned as AI. The scene → part map is in flow-plan.md.)", ""]
plan = ["# Story 17.3 Flow plan (scene → part → beat)", "",
        "Generated by scripts/gen-prompts.py with prompts.txt. Real researchers get Commons photos (PersonIntro) or plain "
        f"figures, never Flow. Parts are provisional ({PART_S / 60:.1f}-min parts from the voiceover timings).", "",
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
      "timed from voiceover.json" if times else "anchors checked against voiceover script.txt (times '?')")
