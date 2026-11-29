PROJECT: Cucu Adventures paper pop-up film, Story 16 "The Buffalo Who Knew That Wasn't Grandma". Workspace = CucuAdventures/.
You already built the cast/sets/props in popup/buffalo/art.js. Now build the FILM in popup/buffalo/main.js + hud.js.
Template: popup/dot/main.js (Story 14) — keep ALL its machinery: window.QA (Z-FIGHT, ROOM VISIBLE, SPEAKER OFF SCREEN,
EMPTY FRAME, crops, text-over-character), keepOnPage(), applyGlides(), autoFrame, QAFAST, page turns, signs, sound events,
book open/close, watermark. Replace only the Story 14 set, choreography, camera keys, signs and sound events.
Rules: CucuAdventures/CLAUDE.md sections "SPEED" and "STRICT working rules" (read them).
Inputs (do not edit): popup/buffalo/timeline.json (film times per line/word; line ids below), popup/buffalo/holds.json
(holds before lines 1, 10, 20, 27, 35, 43, 50, 60, 67, 76; 35 and 43 are PAGE TURNS), Stories/16 .../voiceover.json,
Stories/16 .../Story Script.txt. Speakers: NARRATOR, BUTTERCUP, GRANDMA, WILLOW, WILLOW GRANNY (WILLOW GRANNY = Willow's
voice faking Grandma: the hud shows it as Willow speaking from behind the door — never as Grandma).
Time everything from timeline.json (line/word times), never hard-coded seconds.

CHARACTER SIZE (the user's top note, 2026-11-29: "characters are very very small, make them look bigger"):
- In every dialogue/action shot the speaking or acting character fills ~45–60% of the frame height; in the widest
  establishing shots never less than ~30%. Prefer medium and two-shots over wide shots; wide shots only to establish a
  place (≤ 3 s) or for the final group shot.
- Cast scale vs the set as fixed in art.js (characters big, door ~1.25× Buttercup's height) — never shrink the cast to fit.

STAGING RULES (these cost 2 hours on Story 14 — obey from the start):
- Cast + story props within |x| ≤ .15 and z ≤ .23; action in the middle third of the page.
- 4–6 named framings (medium shots, camera raised: fit(..., { e: .25–.3 })), proven with QA, then REUSED. Held shots static.
- Every character / moving prop / pop-up on its own depth (base z + i × .0025).
- Glides between parts of a set; change of place = page turn. Characters never pop in/out on camera (walk in/out or are
  there before the cut). Pose values stepped: Math.floor(t * 5) / 5.
- Nothing in the watermark corner (x < 230, y < 140); bubbles' tails point at the speaker; no text over faces or text.

SETS: spread 1 = cottage (art.js cottage), spread 2 = orchard (page turn before line 35), back to the cottage (page turn
before line 43). Add a small CURTAIN on the low daisy window that can lift (line 55) — draw it in art.js if missing.
Grandma: bonnet OFF until line 67, then Willow hands the bonnet back and Grandma wears it. Willow: bonnet ON until line 67.
The kitchen chair is plain until the knitting starts (line 25); the chair-with-scarf version from then until line 62.

SHOT PLAN (line ids from timeline.json):
- 0 hook over the book cover / opening (as the template). 1–2: Buttercup walks up the path with the basket, sets the rolls on
  the doorstep; 2 the voice from behind the closed door (WILLOW GRANNY). 3 one step forward, three steps back (startle pose).
  4–5 thought clouds above Buttercup (template thought-cloud style): Buttercup's head in a pickle barrel; muddy hoofprints on a
  clean floor. 6 he looks down at clean hooves. 7 Buttercup speaks (puzzled). 8–9 thought cloud: Buttercup whistling on the
  path, a little "pfft" sound word; Grandma listening.
- 10 the door opens a sliver; 11 Willow peeks round the door in the bonnet (ears visible); 12 Buttercup thinks (finger to
  chin). 13 Buttercup asks; 14 rattle (sound word "rattle!"); 15 WILLOW GRANNY "One, of course!" (only the bonnet + ears
  visible at the door); 16 Buttercup shakes his head; 17–18 thought cloud: Grandma setting out TWO cups; hot water warming a
  sparrow's feet in a cup. 19 he picks up the basket and walks round to the side. JOIN-IN SIGN at 16: "How many cups?"
- 20–21 glide to the rain barrel + low daisy window; 22 Buttercup crouches and peeks (crouch pose). 23–25 the camera looks
  into the kitchen: Willow's grey tail with the WHITE tip, paws tangled in red wool, Willow knitting the scarf onto the chair.
  26 Buttercup whispers (back at the window). JOIN-IN SIGN at 23: "Spot the tail!"
- 27 Buttercup straightens; 28 peeps again; 29 slippers by the fire, coat on its peg, empty boot spot (glide across the
  kitchen props). 30–32 the boot prints on the path: close, farther, far (camera low along the path, prints highlighted one
  pair at a time). 33 JOIN-IN SIGN "Follow the heels with your finger!" during the line + its pause; 34 Buttercup turns and
  trots off toward the orchard (right).
- PAGE TURN. 35 orchard: Grandma steadying the ladder, the postman up it with the kite. Buttercup trots in. 36–42 Grandma and
  Buttercup talking (two-shot framing, reuse it); 38 Grandma's eyebrows up; 40 thought cloud: Willow knitting a scarf for a
  little wolf brother. The postman stays on the ladder (small idle moves), kite in the tree.
- PAGE TURN. 43 cottage: Buttercup + Grandma outside by the window; sound word "achoo!" from inside; 44 "crash!" sound word,
  the chair tips toward the cupboard. 45 Buttercup peeps. 46 the wool tangle: chair → cupboard handle, twice round the teapot,
  once round Willow's left ear (tangled pose). 47 WILLOW GRANNY "I'm not quite ready!". 48–49 Buttercup thinking about his
  whistle.
- 50 Buttercup sits outside the window; 51 asks; 52 blows: "pfft" sound word, 53 a daisy shakes its petals; 54 tries again
  "pfft, wee!"; 55 the curtain lifts a little; 56 Willow (own voice, bonnet still on) at the window; 57 Buttercup; 58 still;
  59 the front door opens a crack.
- 60–62 kitchen: they unwind Willow's ear, free the teapot, untie the chair (the scarf comes off it). 63–65 Willow holds up
  the strip; medium shot where the loose loops vs tidy stitches read; Buttercup runs his hoof along it. 66 Buttercup speaks.
- 67 Grandma sets out THREE cups on the table; Willow hands back the bonnet (Grandma wears it). 68 Willow speaks (bonnet
  off). 69–70 Buttercup whistles (whistle pose), JOIN-IN SIGN "Whistle along!"; 71 a second note from the chair; 72 everyone
  looks at the chair; 73 the robin under the chair; 74 Willow gives the robin the scarf end, robin in its nest; 75 Grandma
  leans close; 76 moral line (warm wide shot of all four); 77 goodbye + book closes (as the template).

SOUND EVENTS: keep the template's event types; SFX names must exist in public/sfx (check the folder listing). Use: footsteps,
door creak (10, 59), rattle (14), sneeze (43), crash (44), pops for thought clouds, a soft whistle note for 71 if one exists.
Rotate variants; no sound twice within ~30 s if a variant exists.

CHECKS YOU RUN (keep it short — target 15–20 minutes total, hard stop 25):
1) node --check popup/buffalo/main.js popup/buffalo/hud.js popup/buffalo/art.js
2) node popup/engine/render.mjs buffalo stills "Stories/16 TheBuffaloWhoKnewThatWasntGrandma/qa/s" 5 60 150 250 330
   → must print no [pageerror]. That is the ONLY render you run (no QA runs, no extra stills) unless it errors.
Do not render video. Do not edit popup/engine, popup/dot or other films. Hand back as soon as the whole film is built and loads.
The supervisor runs the QA and fixes the remaining issues. Report: the framings you defined (names + what they show), the
line ranges of each scene, and anything you skipped.
SPEED: write main.js in one go from the template, then targeted edits only. Do not view images.
