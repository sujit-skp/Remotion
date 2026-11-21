# How To Trick Your Brain — v3 (smooth rebuild)

The user didn't like v2's transitions (≈45 short scenes with hard cuts, plus time-map skips). v3 rebuilds ALL
the animation for the same v2 script + voiceover (kept as-is: `../../voiceover script.txt`, `../../voiceover.wav/json`,
10:37.4; Andrew HD; no music). Everything v3 goes in this folder (plan, stills, renders). v2 stays untouched.

Line timings: `sentences-v2.txt` (this folder). Code: `src/TrickBrain3/` (new; reuses `src/TrickBrain/lib` cast/sets
and part props where they fit). Compositions `TB3-Full` (+ parts via render-parts).

## The rule: no hard cuts
Two connected worlds, so every change of place is a camera move:
- **OUTSIDE — the apartment:** one wide cutaway apartment (side view, rooms side by side): front door/hall · office ·
  kitchen · living room (TV, sofa) · bedroom; plus the park outside the front door. The camera glides room to room.
- **INSIDE — Brain HQ:** a control room inside Hero's head: big screen, alarm siren (the amygdala: a tiny red guy with
  a siren button), levers ESCAPE / WORK, an energy meter, a coin jar (cheap), a planning board with 4 trick cards
  (#4 = "?!"), a nap pod (recharge). The Brain mascot runs it.
- **Transitions** (each one designed below):
  - **HEAD-DIVE:** the camera zooms into Hero's head; the skull outline opens into HQ.
  - **EYE-OUT:** the camera pulls back through HQ's window-eyes into the apartment.
  - **SCREEN-THROUGH:** a zoom into HQ's big screen becomes the world on it.
  - **GLIDE:** a pan across the cutaway apartment.
  - **MATCH:** a shape fills the frame and becomes the next scene (e.g. the dopamine candy).
- Inside sequences the camera keeps moving (pushes, pans), so a scene never sits still for more than ~4 s. Labels land
  on the exact words. Big characters (Hero ~1.6–1.9, Brain ~0.8–1.4). Bright colours, nothing cropped, no text over characters.

## Quality gates (mandatory; the user flagged v2's "×10" title cropped at the top edge at 0:28)
- **Nothing cropped, judged on SCREEN (after the camera), not in the set.** Every label, title, stamp, bubble,
  tag, card and character must sit ≥ 60 px inside the 1920×1080 frame for its whole visible life, at the camera
  zoom/focus at that moment. A label placed at world y=110 is fine at zoom 1.0 and cropped at zoom 1.3: place
  labels relative to the CURRENT view (compute from the Shot keys), or keep the camera still while they show.
- Builders: render a still at every label's pop time and +1 s, plus every camera keyframe; check the edges.
- Final pass (me): a dense sweep with one still every 1.5 s through the whole film (scale 0.25, 4×4 sheets);
  every frame is checked for edge crops, text over faces, black edges, dull colours. Fix, then the 4K render.

## Sequences (times = v2 voiceover seconds)

**S1 · 0.00–29.06 · Cold open + the desk** (OUTSIDE office → HEAD-DIVE → EYE-OUT)
- 0–4.4: Hero at the desk with a "2 MIN" task card. The wall clock whizzes through 60 min ("60 MIN GONE").
  The phone gets grabbed instantly ("TIKTOK: 0 SEC").
- 5.0 "Your brain thinks work could kill you": HEAD-DIVE into HQ. Red alarm; the Brain screams at the big screen,
  where the 2-min card looks like a monster ("IT'S A TRAP!").
- 6.8: EYE-OUT back to the desk.
- 7.8–17.7: The desk stare. Desktop icons shuffle; "1 HOUR LATER"; the classmate's profile.
- 18.1–28.2: The little voice. A small Brain on Hero's shoulder ("LAZY!"), the GUILT cloud, "5 more minutes" ×10.

**S2 · 29.06–68.40 · Not lazy → the plan** (OUTSIDE → HEAD-DIVE → HQ)
- 29.1: A "LAZY" label stuck on Hero cracks and falls off.
- 32.8 "survival instinct": HEAD-DIVE.
- 37.7: In HQ, the Brain is a bodyguard with a shield, blocking a "HARD THINGS" monster on the screen.
- 46.3: A TIME-MANAGEMENT clock gets ✗; an EMOTION dial swings.
- 53.3: The planning board. Four cards pin up, and #4 shakes as "?!" ("the last one sounds completely wrong").
- 61.4: FIGHT ✗ → TRICK ✓; a menu board shows "PRODUCTIVITY — easiest!".
- ~64: The title "HOW TO TRICK YOUR BRAIN" lights up as a neon sign in HQ.

**S3 · 68.40–116.61 · Your brain is cheap** (HQ → SCREEN-THROUGH → savanna → GLIDE → living room → EYE-IN to HQ)
- 68.4: Chapter tag "WHY YOUR BRAIN STALLS"; "YOU ARE NOT LAZY" confetti.
- 71.8 "cheap": the Brain clutches the coin jar while the energy meter needle sits at "SAVE".
- 75.8: The screen shows a caveman saving a calorie; SCREEN-THROUGH into the savanna.
- 86: A saber-toothed tiger chases the caveman. GLIDE right: the savanna becomes the apartment living room, where a
  TAX RETURN monster chases Hero.
- 94.1: The tax form roars.
- 97.6: Back to HQ: the camera pulls out of the HQ screen.
- 102–116: The negotiation table, CAKE vs SOGGY BROCCOLI; the cake slides close on "right here, right now".

**S4 · 116.61–167.56 · The science** (HQ → EYE-OUT office → HEAD-DIVE → HQ)
- 116.6: The HQ wall flips to a brain cross-section.
- 119.4: BOREDOM / ANXIETY / DREAD cards drift in; the salience wiring lights up; the amygdala guy slams the siren
  ("THREAT!").
- 134.7: He yanks the ESCAPE lever; EYE-OUT. Hero swivels to TikTok and the RELIEF meter rises.
- 140.4: Relief fades; GUILT and STRESS weights drop; the task tower grows ("loom larger").
- 152: The loop arrow TASK → BAD FEELING → ESCAPE → GUILT spins.
- 155.9: HEAD-DIVE. In HQ, the WILLPOWER battery is empty; a "BETTER SYSTEM" blueprint unrolls.
- 162.6: The Brain and a mini-Hero shake hands; the gears mesh.

**S5 · 167.56–271.36 · Trick 1: the 2-Minute Gateway** (EYE-OUT office → GLIDE hall/front door → park → MATCH)
- 167.6: Chapter tag; the "#1" card flies off the HQ board as we EYE-OUT.
- 170.2: An "EFFORT TO START" wall rises between Hero and the desk.
- 180.7: The wall shrinks to a speed bump; Hero steps over it.
- 185: JAMES CLEAR with the "ATOMIC HABITS" book; a "< 2 MIN" stopwatch.
- 196.6–212.5: The swap cards flip on the office wall, on the words: BOOK→SENTENCE, KITCHEN→ONE DISH,
  3 MILES→SHOES, STUDY→OPEN NOTES.
- 212.9: "RIDICULOUS" stamp; "2 REASONS".
- 218.8: Reason 1. A tiny 2-min task tiptoes past the dozing guard Brain (shown in a thought bubble, not a cut);
  the pushback wall goes poof.
- 234: Reason 2. A ball rolls across the floor; GLIDE with it to the hall and the "GATEWAY" doorway.
- 247: Hero puts on his shoes at the front door and walks out; GLIDE into the park. In the office (shown in a
  thought bubble), pages fill with one sentence, then two, then three.
- 258.9: "SHOWING UP" banner in the park.
- 264.4: Teaser. A long road ahead; the Brain sits down ("NOPE"); a dopamine candy dangles on a fishing line.
  MATCH: the candy swells to fill the frame.

**S6 · 271.36–370.88 · Trick 2: Temptation Bundling** (MATCH → HQ → EYE-OUT → GLIDE through 4 rooms)
- 271.4: Chapter tag. The candy becomes HQ's vending machine; the Brain, as a sugar-high toddler, bounces after it.
- 283.5: Two lanes on the HQ screen, HARD WORK (reward far away) vs DISTRACTION (instant ping).
- 288.7: Puzzle pieces WANT + NEED click together.
- 295.5: KATHERINE MILKMAN at a whiteboard; a padlock chains FUN ↔ BORING ("only while").
- 308.9: EYE-OUT; GLIDE through the apartment, one bundle per room: laundry + podcast headphones ·
  treadmill + next episode · kitchen $7 coffee + inbox · bedroom meditation → Instagram after a 10:00 timer.
- 329.3: The camera rises above the rooms. Hero holds a dopamine molecule in a little cage ("HOSTAGE"); the task card
  flips into a golden TICKET.
- 340.4: A heart links task ↔ good feeling.
- 347.9: Two clipboards, GUILTY PLEASURES / PUTTING OFF; Hero as cupid matches pairs.
- 362.0: Teaser. A "ZERO MOTIVATION" cloud rolls in, but the rooms themselves rearrange (furniture slides), while
  "MIND: SAME".

**S7 · 370.88–472.22 · Trick 3: Engineer your environment** (GLIDE through the same apartment)
- 370.9: Chapter tag.
- 374.8 kitchen: a cookie → "want".
- 381.6 office: the phone lights up and pulls Hero's head like a tractor beam.
- 386.4: The WILLPOWER battery fizzles; a "LAZIEST OPTION" sign.
- 392.3: A friction see-saw (BAD +, GOOD −).
- 399.2: GLIDE to the bedroom. The night before: gym clothes, shoes and water laid out ("forgetful toddler" bonnet gag).
- 411.8 office: the document is already open ("STEP 1 DONE").
- 420.1 bedroom: a book on the pillow.
- 427.3: An "ANNOYANCE BARRIER" sign; the phone is carried to another room.
- 436: Hero walks down the hall ("Nah, never mind").
- 443.5 office monitor: FREEDOM / COLD TURKEY bricks wall off the sites; the babysitter face.
- 452.4 living room: a "+20 s" timer; the TV unplugs and the remote goes into a drawer in another room.
- 462.3: The "PATH OF LEAST RESISTANCE" slide.
- 468.7: Teaser. The sofa glows; the "?!" card from the HQ board floats in.

**S8 · 472.22–575.69 · Trick 4: Strategic laziness** (living room → HEAD-DIVE HQ → EYE-OUT → GLIDE out to the park)
- 472.2: Chapter tag; the "?!" flips to a pillow, "REST?!".
- 475.7: A "GRIND 24/7" hustle billboard.
- 483.9: The energy meter cracks ("RECIPE FOR DISASTER").
- 492.3: A pillow becomes a TOOL (in a toolbox).
- 501.2: COLLAPSE (avoiding) ✗ vs SCHEDULED REST ✓ (a calendar).
- 508.4: HEAD-DIVE. The prefrontal cortex panel recharges in the nap pod; "INTELLECTUAL EXCUSE FOR A NAP".
- 517.3: EYE-OUT. A "DO NOTHING" block gets pinned in the calendar; Hero stares at the wall, then daydream puffs.
- 532: The 10-MINUTE DEAL contract is signed.
- 543.7: Everyone keeps going; the masked "2 MIN" task sneaks back in ("TRICK #1").
- 549.8: The escape hatch opens; prison bars lift.
- 555: A break that's really a spreadsheet → feed swap ✗ ("procrastinating on your break").
- 563: Hero gets up, stretches, and walks out the front door to the park (GLIDE).
- 569.8: "SMART" badge.

**S9 · 575.69–637.38 · Recap + close** (park → HEAD-DIVE → HQ board → EYE-OUT to the desk)
- 575.7: In the park, Hero waves a white flag at the Brain ("WAR OVER"); HEAD-DIVE.
- 581.3: HQ's planning board. The four cards light up one by one on their words: SHRINK IT / BRIBE IT /
  RIG THE ROOM / REST (the "?!" from S2 is now solved).
- 611.4: "Productivity isn't forcing" ✗ → "WIRING + SYSTEM" ✓.
- 623.1: SMARTER.
- 627.2: The Brain winks, holding the coin jar ("bribery and deception").
- 631.9: EYE-OUT all the way to Hero at the desk, starting a 2-minute task with a smile; a comment box types
  "Trick #…"; end.

## SFX
About 1 cue per 1.5–2 s from `public/sfx`, with variants rotated (`rotateVariants`). Transitions get their own
family: HEAD-DIVE = whoosh + soft neuron-zap; EYE-OUT = whoosh-soft; SCREEN-THROUGH = glitch/whoosh; MATCH = pop.

## Build split (if 3 builders)
- A: S1–S3 (0–116.6). A also builds the shared HQ set, the cutaway apartment and the HEAD-DIVE / EYE-OUT transition
  components first, so B and C can use them.
- B: S4–S6 (116.6–370.9).
- C: S7–S9 (370.9–637.4).
Each sequence is one component with its own `Shot` camera; the composition plays the sequences back to back
(a sequence's last frame = the next one's first frame, so the joins are continuous).

## Foundation (built 2026-10-08, `src/TrickBrain3/`, details in its README.md)
- **Windows** (`seqs.ts` `SEQS`, whole frames inside the pauses): S1 0–29.033 · S2 29.033–68.367 · S3 68.367–116.600 ·
  S4 116.600–167.533 · S5 167.533–271.333 · S6 271.333–370.867 · S7 370.867–472.200 · S8 472.200–575.667 ·
  S9 575.667–640.900 (last word 637.385 + 3.5 s). (29.06 / 68.40 / 472.22 were a few ms after the next word, so every
  boundary was snapped to the last frame at or before the next line's first word.)
- **Comps**: `TB3-Full` (19 227 frames) and `TB3-S1`…`TB3-S9` (stills: OFFSET = the sequence start).
- **Words**: `at("trick number one")` → 167.562, `endOf(phrase)`, `WORDS` (case/punctuation-blind, hyphens split, throws if missing).
- **Camera / crop rule**: `SafeShot({now, keys, worldW})` clamps every frame inside the set; `screenPos`, `inView`,
  `keepInView` check/place labels ≥ 60 px inside the frame after the camera; `circleOnScreen`, `rectOnScreen`, `headOf`.
- **HQ** (`sets/HQ.tsx`, world 2600): pod 230 · planning board 660 (neon sign above, y 200) · eye windows 1080/1520 (y 240,
  r 135) · big screen 1300 (`HQ_SCREEN` 608×342 at y 450, content in 1920×1080 coords) + console · Amygdala 1820 + red
  button 1945 + siren 1890 · levers 2200 (ESCAPE 2140 pulls left, WORK 2260 pulls right) · energy meter 2440 + coin jar 2480.
  Props: `screen, eyeView, eyeBlur, lids, alarm, amygdala, escapeLever, workLever, energy, energyLabel, energyEnds,
  energyCrack, coins, coinJar, cards[i]{shown, faceUp, solved, highlight}, board, recharge, neon, neonOn, console, children`.
  Exports `HQ_X, HQ_EYES, HQ_SCREEN, HQ_CARDS, HQ_VIEW, TrickCard, NeonSign, CoinJar, Candy`. The Brain is placed by builders.
- **Apartment** (`sets/Apartment.tsx`, world 7800): park 0–1280 · brick front wall + FRONT DOOR 1460 · hall 1640–2400 ·
  office 2400–4320 (v2 HomeOffice: desk 3580, Hero sitting at 3200) · kitchen 4320–5500 · living 5500–6800 (sofa 5950,
  TV 6420) · bedroom 6800–7800 (bed 7420). Props: `frontDoor, officeScreen / officeScreenFrame, clock, iconsOrder,
  hallDrawer(+children), dishwasherOpen, cookieJarOpen, coffee, tvOn, tvScreen, unplug, sofaGlow, rearrange, back, children`.
  Exports `ROOMS, APT_VIEW, OFFICE, HALL, KITCHEN, LIVING, BEDROOM, PARK`.
- **Transitions** (`transitions.tsx`, SVG groups inside a Stage): `HeadDive{head, outside, inside}`,
  `EyeOut{eye, inside, outside}`, `ScreenThrough{rect, outer, inner}`, `MatchFill{x, y, r0, color, shape, mode fill|reveal,
  from|to}`; all take `now, start, dur, reverse?`. Portals in screen coords; inner ends exactly full-frame; no black edges.
- **Handoffs** (`HANDOFF` in seqs.ts): s1s2 office desk `APT_VIEW.officeDesk` [1.35, 3380, 560], Hero sitting worried,
  clock 10 · s2s3 HQ [1.15, 780, 510], neon lit, cards #1–3 up / #4 "?!", Brain 1130 · s3s4 HQ [1.3, 1300, 600], table at
  1300 top 760, Brain 1560 · s4s5 HQ [1.3, 760, 600], Brain 1010 + mini-Hero 1190 (0.9) · s5s6 flat `MATCH_COLOR` (#ff3d9a) ·
  s6s7 apartment [1, 4910, 540], rearrange 1, ZERO MOTIVATION StormCloud, Hero 4660 · s7s8 `APT_VIEW.living` [1.1, 6150, 540],
  sofaGlow 1, "?!" card at (5790, 330) s 1.2, Hero 5590 · s8s9 park [1.45, 640, 640], Hero walking left (heroX(t), 110 px/s).
- Stills of the foundation: `stills/foundation/` (HQ fixtures, rooms + glide, HeadDive 0/25/50/75/100 %, EyeOut,
  ScreenThrough, MatchFill fill + reveal).

## Status
- 2026-10-08: storyboard written. The user said "use as many builders as you want"; capped at 4 (usage note). Phase 1: the foundation builder is running (HQ set, apartment, transitions, skeleton s1–s9, TB3-Full). Phase 2: 3 sequence builders (S1–S3 / S4–S6 / S7–S9) once the foundation is done. Phase 3: join/transition stills check, then the 4K render into this folder.
- 2026-10-08: foundation done (see "Foundation"); sequence builders can start on s1–s9.

## S1–S3 status (paused 2026-10-08, builder A)
- Done: `src/TrickBrain3/s1.tsx`, `s2.tsx`, `s3.tsx` + `props-a/common.tsx` (crop-safe labels via keepInView, LazyNote, MonsterCard,
  ScreenGlitch, NegTable, VerdictRow…) and `props-a/savanna.tsx`. All beats, transitions (S1 HeadDive 5.0 / EyeOut 6.9; S2 HeadDive 35.6;
  S3 ScreenThrough in 81.95, reverse out 97.3) and SFX are built; tsc + eslint clean. Handoffs s1s2 / s2s3 / s3s4 use the HANDOFF cams.
  S3 shows the chapter as the neon sign flipping to "WHY YOUR BRAIN STALLS" (back to the title before 98 s). S2 neon sign drops in and lights at ~67.
- Stills sweep done once for S1–S3 (scratch $TEMP/tb3-a); fixes applied for S1/S2 issues but NOT yet re-checked.
- Left (next steps, in order):
  1. S3: move "YOU ARE NOT LAZY" onto the big screen (screen content, gold, 2 lines) and camera keys [68.75 handoff] → [70.2, 1.15, 1000, 520]
     → [71.8, 1.18, 1020, 525] (title currently overlaps card #2).
  2. S3 negotiation: labels "INSTANT GRATIFICATION"/"IMPORTANT TASK" sit over the BRAIN OS screen — OK but consider a plain screen there;
     check against s4.tsx's table/plates (my end state: cake plate x 1170 s 0.78 glowing, broccoli x 1430 s 0.6, table via NegTable) and match z-order.
  3. Re-render stills (OFFSET=0 SCALE=0.5, bundle $TEMP/tb3-a/bundle) at S1 9–15, 33–38, 46–55, 66–69, S3 68–74 and both boundaries ±0.2 s; look at sheets.
  4. Copy 3–4 contact sheets to renders/v3/stills/S1-S3/.

## S7–S9 status (paused, builder C)
- Done: `src/TrickBrain3/props-c/kit.tsx` (screen-space clamped labels STag/STitle/SStamp/SThought, `track` walk keys with trapezoid speed + "slide" keys, props: Seesaw, Book, Sneakers, Billboard, Slide, Gate, NightstandDrawer, NightWindow, Mortarboard, BrainWink, Coin, Buzz, TaskMask, HandPhone/Remote, Rattle). `s7.tsx` fully built (one continuous GLIDE: kitchen cookie → office phone beam / willpower / LAZIEST OPTION / see-saw / toddler bonnet / night before / doc open → bedroom book → hall drawer + gate + "Nah, never mind" → monitor blocker + babysitter → living room +20 SEC, unplug, remote into bedroom drawer, slide, sofa glow + "?!" card = HANDOFF.s7s8) with ~85 SFX cues. One stills pass done; fixes applied after it (at() searches from S.from, Hero no longer under the desk lamp, Hero sits at the chair for LAZIEST OPTION/see-saw/toddler, smaller see-saw, label moves, monitor brick clip, late Hero entry at the end). tsc + eslint clean.
- Left: re-check S7 stills after those fixes (esp. 383–405, 444–454, 466–472.2 handoff, card vs Hero hair); build `s8.tsx` and `s9.tsx` (still placeholders) per the storyboard and my design notes: S8 living room ("?!" → REST, GRIND 24/7 billboard, ENERGY battery cracks + RecipeCard burn, pillow into Toolbox, collapse ✗ vs calendar ✓, HEAD-DIVE at 508.4 into nap pod with Brain + mortarboard, EyeOut 517.3 back to living room, WeekPlanner DO NOTHING, Contract, laptop keep-going + masked TinyTask, Hatch/Bars, spreadsheet→feed FAKE BREAK, Hero speed-walks out the front door to the park = HANDOFF.s8s9); S9 park white flag + Brain hops into head → HEAD-DIVE 581.3 → board cards highlight on recap words (zoom 1.3, fy 470, labels right of board, no Brain in those shots) → big screen FORCING ✗ / WIRING + SYSTEM ✓ → neon to WORK SMARTER → Brain wink with coin jar at 2300 → EyeOut 631.9 to Hero at the desk (cam ~[1.2, 3420, 560]) + CommentBox screen-space top right, hold to 640.9.
- Next steps: bundle to $TEMP/tb3-c/bundle, stills of S7 again, then write s8/s9, stills, sheets to renders/v3/stills/S7-S9/.

## S4–S6 status (paused, 2026-10-08, builder B)
- **S4 (s4.tsx) built**: table sinks → screen flips to brain cross-section (salience, amygdala) → BOREDOM/ANXIETY/DREAD cards get sucked into the screen → alarm, THREAT!, amygdala runs and yanks ESCAPE → EYE-OUT (right eye) → office: TikTok + RELIEF meter, TEMPORARY, GUILT/STRESS weights, task tower (LOOMS LARGER), vicious-cycle loop → HEAD-DIVE → HQ screen GOOD NEWS → empty WILLPOWER → BETTER SYSTEM blueprint → mini-Hero + Brain handshake, gears. Stills checked once, fixes applied (not yet re-checked).
- **S5 (s5.tsx) built**: full storyboard (card #1 flies into left eye, EYE-OUT, wall → speed bump, JAMES CLEAR + ATOMIC HABITS, < 2 MIN, 4 wall swap cards, RIDICULOUS, 2 REASONS, thought bubble slip-past, ball GLIDE to GATEWAY HABIT arch, shoes, front door, park, pages bubble, SHOWING UP, HALF THE BATTLE, NOPE, candy rod, MatchFill to MATCH_COLOR). Stills checked once; a batch of layout fixes was just applied, unverified.
- **S4→S5 join deviates from HANDOFF.s4s5** (both sides are mine): camera `S45.cam` [1.15, 800, 520] instead of [1.3, 760, 600] (that one crops the neon title at the top), Brain x 930 s 0.95, mini-Hero x 1235 s 1.05 (were overlapping). S3→S4 start matches HANDOFF.s3s4, but the table/screen look is my own `NegotiationTable` + default "BRAIN OS" screen; check it against the S3 builder's last frame.
- **S6 (s6.tsx) NOT started** (still the placeholder). Plan written in my notes: MatchFill reveal into HQ vending machine (x≈1750) + toddler Brain with BrainBonnet chasing candy; 283.5 lanes HARD WORK vs DISTRACTION on HQ screen; 293/294 WANT+NEED puzzle pieces click; 295.5 KATHERINE MILKMAN at a whiteboard in front of the board (FUN–chain–padlock–BORING, ONLY WHILE); 308.9 EYE-OUT (left eye); bundles per room with Hero zipping right: hall laundry+headphones 310.4, office treadmill+monitor episode 315, kitchen $7 coffee+laptop inbox 319, living room meditation 10:00 → Instagram 324.4; 329.3 cage HOSTAGE, 338.0 TaskCard → golden ticket, 342–344.7 heart link, 347.9 two ListBoards, 356.8 cupid matchmaker arrows; 362 Hero walks back to the kitchen 4660, camera to [1, 4910, 540], ZERO MOTIVATION StormCloud (4910, 230, s 0.9) at 366.2, rearrange 0→1 at 368.1, MIND: SAME gone by 370.5 (HANDOFF.s6s7).
- **Next steps**: 1) rebundle ($TEMP/tb3-b/bundle) and re-check S4 (126–137, 160–167.5) + S5 stills after the fixes; 2) build s6.tsx (kit in props-b/kit.tsx: Lbl, NameTag, Thought, Meter, Loop, VendingMachine, TokPhone, Tick); 3) full stills pass S4–S6 (every 2 s + transitions), copy sheets to stills/S4-S6/.

## On resume (coordinator note)
- Audit every `at("…")` in s1–s6 (and props-a/props-b) for phrases said more than once ("completely wrong", "trick number one", "two-minute", "tiktok", "tax return", "willpower", "zero motivation"…): a search must start from the sequence start (`at(phrase, SEQ.from)`), else the beat lands on the wrong occurrence. Builder C already does this.
- Builder A: fix the "YOU ARE NOT LAZY" banner overlapping card #2 in S3; match the S3→S4 negotiation table with s4.tsx; stills pass.
- Builder C: build S8 + S9 (notes in "S7–S9 status (paused, builder C)").
- S3→S4 join: S4 draws its own negotiation table and the default "BRAIN OS" screen, while S3 ends on its own version. Make the two match exactly (the S3 builder adopts S4's table, or the other way round).
- S4→S5 join: builder B used camera [1.15, 800, 520], Brain 930, mini-Hero 1235 instead of HANDOFF.s4s5 (the contract framing cropped the neon title). Fine, since B owns both sides.
- Order on resume: A (fixes + join), B (re-check S4/S5, build S6), C (build S8, S9). Then the coordinator does the join checks, the dense crop sweep, and the 4K render to renders/v3/.
- 2026-10-08 resume: at() lookups in s1–s3 now never search before their sequence start; "YOU ARE NOT LAZY" moved onto the HQ big screen
  (no overlap); S3 end matches S4's first frame (S4's table geometry, plates at x ± w/4 s 0.8, cake glow 0.6, S4's OsScreen, Brain 1560 / 0.9
  worried, cam [1.3, 1300, 600]). One small difference left: S4 passes an eyeView (office + Hero) to HQ, S3 shows the default eye view, so
  the blurred eye windows change at 116.6. S1–S3 ready for 4K. Sheets in stills/S1-S3/.
- S3→S4 eye windows: S3 ends with the HQ default eye view, while S4 starts with the office + Hero in the eye windows. Builder B makes S4 START with the default eye view (as S3 ends) and changes it later, off the join. S1–S3 are then final; they were rendered to 4K as their own segments.
- 4K segments: S1–S3 queued to render as renders/v3/segments/TB3-S{1,2,3}-4K.mp4 (log: segments-log.txt) after the 720p preview. Final film = all 9 segment videos concatenated (-c:v copy) + the TB3-Full audio rendered once.
- Backup before Antigravity: renders/v3/code-backup-before-AG-2026-10-08/ (src/TrickBrain3 without voiceover.json, Root.tsx, plan.md). To go back: copy TrickBrain3/ over src/TrickBrain3/ (keep the voiceover.json hard link) and Root.tsx over src/Root.tsx.
- 2026-10-09 (Antigravity session complete):
  - S4/S5 fixes & verification completed with stills.
  - S6 fully built (Trick 2: Temptation Bundling) with treadmill, laundry, coffee, and Katherine Milkman whiteboard scenes; stills verified.
  - S7 re-checked; seamless joins confirmed.
  - S8 fully built (Trick 4: Strategic Laziness) with HeadDive/EyeOut nap pod, contract, and office monitor break; screen-space overlay stamp/tag clamp fixes applied.
  - S9 fully built (Recap & Close) with 4-trick Big Screen recap, WORK SMARTER neon, Brain winking with coin jar, and CommentBox; verified.
  - All 6 sequence boundaries checked at ±0.2s: continuous and seamless.
  - Dense crop sweep: 350 stills evaluated across all sequences (scale 0.25); all labels clamped ≥ 60 px from edges, no labels covering faces.
  - 4K segments S4–S9 rendered sequentially via render-parts.mjs with NVENC GPU encoding.
  - S9 reframed at 611–623s to keep neon sign and planning board fully in frame with >= 60 px margins (top margin 122 px, left margin 271 px); extended fadeout to dark to 3.1s total (gradual 2.7s fade from 637.8s to 640.5s, plus 0.4s pure black silence hold to 640.9s); S9 4K segment re-rendered.
  - Full soundtrack rendered (`full-audio.wav`, 19,227 frames).
  - Final film concatenated without re-encoding (`-c:v copy -c:a aac -b:a 320k`): `renders/v3/How To Trick Your Brain-v3-4K.mp4`.
  - ffprobe verified: 3840×2160, 30 fps, stereo AAC 48kHz, duration 640.92s, 1.88 GB. Complete film delivered.

