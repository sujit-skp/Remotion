# 17.3 Every Level of Dark Manipulation Used on You Daily — plan

## Status (2026-12-21)
- Script renamed to `17.3EveryLevelOfDarkManipulationUsedOnYouDaily.md` (was
  `video_3_every_level_of_dark_manipulation_used_on_you_daily.md`); content untouched.
- User: "start this story, check how 17.1, 17.2 are done and flow is free so prepare the prompts for media" → same as
  17.1/17.2: no story-review stop, voiceover straight away, Flow batch loaded into the extension now.
- Voiceover: `scripts/prep-vo.py` → `story script.txt` + `voiceover script.txt` (88 paragraphs, 35 segments, 2,922
  spoken words ≈ 19 min); `scripts/build-vo.py` (copied from 17.2: Andrew HD, PAUSE_CAP 0.45, dropout re-tries; no think
  gaps in this story; `say.json` empty) → `media/audio/voiceover.wav`, `voiceover.json`, `voiceover.srt`. Log:
  `media/audio/build-vo.log`.
- Flow: `scripts/gen-prompts.py` → `prompts.txt` (42 stills, 9 Veo clips) + `flow-plan.md` (scene → time → part).
  LOADED 2026-12-21: `node tools/flow-load.mjs "BazingaReality/Stories/17.3EveryLevelOfDarkManipulationUsedOnYouDaily"`
  (downloads → `media/images/inbox` via the Flow helper server). Reset after the batch (`node tools/flow-load.mjs --reset`).
- Ethan here is a NEW photoreal look (wavy auburn hair, freckles, clean-shaven, mustard crew-neck over a white collar),
  not 17.1's hoodie Ethan or 17.2's curly/teal Ethan (fresh lead per story). Drawn Ethan to match.
- Real researchers (Regan, Tversky, Kahneman, Freedman, Fraser, Hasher, Goldstein, Toppino, Bickman, Asch, Berns, Dutton,
  Painter, Freyd) → Commons photos (PersonIntro) where a free one exists, else plain figures; never Flow. Everything with
  words or numbers (the DRIVE CAREFULLY sign, $400/$190 prices, wheel 10/65, Asch's three lines, DARVO steps, quotes) is
  drawn in code. Levels 7–8 Flow stills show body language only, no violence.
- Code (decided, not created): `src/DarkLevels/` (comps `DL-`), Flow files `public/flow/dl/`; `scripts/flow-clean.sh`,
  `flow-ts.py`, `still_dewm.py`, `veo_clean.py` copied from 17.2 and retargeted.

## Spoken-only fact fixes (`FACT` in prep-vo.py; the user's .md is unchanged)
- Regan 1971 (J Exp Soc Psychol 7:627–639): "even when they rated Joe as unlikeable" → "it barely mattered whether they
  actually liked Joe" (favour overrode liking). Coke 10¢, tickets 25¢, twice as many tickets: kept.
- Reciprocity "tens of thousands of years … exiled" (unsourced evolutionary story) → "one of the oldest rules of human
  life … risked being seen as freeloaders" (Gouldner 1960).
- Tversky & Kahneman 1974 (Science 185:1124): the 25 % / 45 % were MEDIANS → "a typical guess of".
- Freedman & Fraser 1966 (JPSP 4:195): "six-foot-wide billboard" (no size given; "large, poorly lettered sign") →
  "a huge, badly lettered sign"; "a second neighborhood" → "a different group of homes". 17 % / 76 %: kept.
- Hasher, Goldstein & Toppino 1977 (JVLVB 16:107): "Neuroscience says" → "Psychology says"; "Every single time" →
  "Each time"; "still works even when people know … even when warned" → "can still work even when people already know
  the correct fact (Fazio et al. 2015), and warning people weakens it without switching it off (Nadarevic & Aßfalg 2017)".
- Bickman 1974 (J Appl Soc Psychol 4:47): dime/meter 89 % guard vs 33 % civilian CHECKED (Simply Psychology summary
  quoting the paper); "grey uniform and a cap" (unsourced) → "just the uniform"; "handed their money to strangers" →
  "handed over their own coins for a stranger's parking meter".
- Berns et al. 2005 (Biol Psychiatry 58:245): used mental rotation, not lines; independence ↔ amygdala + caudate →
  "ran a version … using rotated shapes … activity rose in the amygdala, a region tied to fear and emotional threat …
  seems to register as a threat" (was "fear and pain center", "literally a physical threat").
- Dutton & Painter 1981/1993: "attachments stronger than healthy relationships" (not measured) → "surprisingly strong
  attachments to the very person hurting them"; "It is biochemistry" → "usually not weakness. It is biology"; "floods
  with dopamine" → "reward system fires with relief"; "chemically addicted" → "may be hooked on the cycle".
- "Remember B.F. Skinner's variable-ratio slot machine?" → "Think of B. F. Skinner's variable-ratio schedule, the logic
  behind a slot machine" (works for viewers who skipped 17.1).
- "backed by a real, peer-reviewed psychology experiment" (Level 8 is Freyd's 1997 theory paper) → "real, published
  psychology research"; finale "Every single one … works by rushing you" → "Almost every one … works best when you are rushed".
- Kept (sources): Asch 1951 (75 % conformed at least once; one ally → conformity down ~80 %), Freyd 1997 DARVO
  (Feminism & Psychology 7:22), Hasher 60 statements / 3 sessions 2 weeks apart. VERIFY before the package: Regan's exact
  Coke quote (as quoted in Cialdini's Influence), "seven actors" (Asch used 7–9).

## VO result (2026-12-21)
- VO DONE: 18:53 (1133.0 s), 2,922 words, 155 wpm; 48 kHz mono WAV. Dropouts re-recorded automatically (seg00, seg02,
  seg25 ×2); final dropout check clean; NO zero-length words.
- Not hard-linked yet (no src folder): when building, link media/audio/voiceover.wav → public/audio/darklevels-voice.wav
  and voiceover.json → src/DarkLevels/lib/voiceover.json.
- flow-plan.md timed (prompts.txt unchanged by the re-run): stills per provisional 2.5-min part 8/6/4/4/7/6/5/2; part 8
  is the last ~23 s and merges into part 7 when the real parts are cut.

## Flow media (2026-12-21/22)
- Flow batch done: 42 stills + 8 clips (Flow never made scene 39's clip → its still). Cleaned by `scripts/flow-clean.sh`
  → media/images/flow (42) + media/videos/flow (8), hard-linked to public/flow/dl/; `scripts/flow-ts.py` (fixed: it still
  read 17.2's public/flow/lt with N=36) → src/DarkLevels/lib/flow.ts. Contact sheet renders/flow-sheet.jpg looked at:
  subjects as prompted, Ethan consistent. Star check renders/flow-stars.jpg: scene 35 kept a star (very dark image) →
  re-cleaned by hand (alpha 0.50 + inpainted rim), checked zoomed.
- Clip corners (renders/clip-corners.jpg): scene 2 has a Veo SPARKLE effect in the corner (content, blurred by the
  cleaner) → Part 1 shows scene 2 as a still; scene 35's clip: the Veo star was NOT removed (wrong box) → fix
  veo_clean for it before Part 6 (or use the still). Others clean. Extension reset. Originals still in Downloads.

## Build (Claude; Gemini paused since 2026-12-03)
- Code src/DarkLevels/ (comps DL-), lib copied from src/LabTests/lib; voice public/audio/darklevels-voice.wav,
  lib/voiceover.json (hard links). Scripts retargeted: scripts/neon-scan.sh, scripts/grid.sh, renders/part.sh.
- User (2026-12-22): part loop, ONE part ahead only ("do not prepare for all the parts at once this will eat the session
  limit"): part N renders → prepare N+1 (code only) → QC N → render N+1 → prepare N+2 …
- PART 1 (0 → 151.78 s, act1.tsx + lib/sets1.tsx): STORE → EXIT door → STAGE (villain drawing, Flow s2 still, s3, heart on
  strings) → heart → STAIRS (8 levels, Flow s4, trap, shield; Ethan walks into the step-1 door) → STAND (sample, cup in
  his hands, promoter, $$$ box, knot, Flow s5→s6, "…Yes.") → Flow frame → LAB 1971 (Regan plain figure + tag, Flow s7,
  easels, subject, Joe "actually an actor", colas, Flow s8 clip, "So I bought one for you, too!", 10¢).
  Checks done: tsc/eslint, SFX variety, stills every 3 s, all 4 dives every 2nd frame, layout QA (qa/act1: only known
  false alarms left after fixes), full-size stills of every new prop/pose. Neon: 6 laps. 4K render started 2026-12-22.
- PART 2 PREPARED (code only, no stills yet: GPU busy): act2.tsx + lib/sets2.tsx, ACT2_END ≈ 301.9 s ("…hijacked their
  judgment."). Opens in act1's lab (scene extended past the cut; Part 1 frames unchanged): other half / raffle 25¢ /
  staggering → dive into Flow s9 → RESULTS (2×, Reciprocity Trap) → clock → CAVE (Flow s10 clip, meat today/tomorrow,
  freeloader) → fire → COUNTER (balance, string cut, price tag, zero debt, LEVEL 2 door) → SHOP (laptop, listing $400
  struck/$190, brain cloud, Flow s11→s12) → listing → LAB 1974 (Tversky plain figure, Kahneman real photo, Flow s13, the
  rigged wheel 10/65, UN card, Flow s14, 25%/45%). NEXT for Part 2 after Part 1's QC: stills every 3 s + dive strips +
  layout QA + full-size props + `scripts/neon-scan.sh 151.78 301.9`, then render.

## NEXT
- When the Flow batch is done: `ONLY=stills bash scripts/flow-clean.sh`, then the clips (GPU free), `flow-ts.py`, reset
  the extension.
- Then the 17.2 way: code in `src/DarkLevels/` copied from `src/LabTests/lib`, Part 1 → 4K → user review. Apply the
  "Story 17.2 Part 1 misses" list (BazingaReality/CLAUDE.md) from the start.

## Session 2026-12-22 — RESUME HERE (user: "save in plan and drop a text for next session tomorrow")
- PART 1 DONE: media/videos/parts/part01-4K.mp4 rendered 00:10–00:23 (13 min), QC PASS: 3840x2160, 4554/4554 frames,
  151.8 s, -23.6 LUFS, peak -3.1 dBTP, no black/freeze, SFX median 42.7 dB under the voice, 0 spots under 10 dB
  (renders/qc-part01.txt + qc-part01.jpg looked at). Waiting for the user's look review of Part 1.
- PART 2 (151.78 → 301.9 s) CODED + PARTLY CHECKED, NOT RENDERED:
  done: tsc/eslint, check-sfx (130 cues, OK), neon scan 151.78–301.9 (6 laps written to lib/neon-shots.json), stills every
  3 s (fixed after them: Tversky tag under Kahneman's photo → photo x 880 + Flow s13 frame x 1420; wheel numbers now stay
  upright (a turned 65 read "59"); shop Flow frame moved in from the right edge (x 1630, 380×214) and the listing card
  x 1020, card on the wall from the start (no empty neon); globe frame shown from the start; result cards say
  "10 → TYPICAL GUESS 25%" / "65 → TYPICAL GUESS 45%" (medians, matches the VO "typical guess")).
  Accepted: heads cut for < 1 s during the pushes into the fire (198 s) and the LEVEL 2 door (225 s).
  NOT done yet: look at the dive strips (RENDERED after the stop: %TEMP%/dl-p2-dives/grid0–N.jpg, not looked at yet — re-run if gone:
  every 2nd frame at 0.25 scale from 0.1 s before to 0.1 s after each dive: 165.61 (+1.1), 186.60 (+1.2), 198.02 (+1.1),
  225.38 (+1.1), 257.59 (+1.1)); stills re-check of the fixed spots (264, 270, 279, 291, 297, 228, 246); layout QA
  `node ../tools/layout-qa.mjs <bundle> DL-QA Stories/17.3…/qa/act2 --from 151.78 --to 301.9`; full-size stills of the new
  props/poses (meat held by the cave men, balance + gift/sack/price flag, laptop in Ethan's hands, Kahneman frame, wheel).
  Shop/Lab74 geometry moved after the neon scan → re-run `bash scripts/neon-scan.sh 151.78 301.9` before the render.
- THEN: bundle → `bash renders/part.sh 2 <bundle copy>` (from BazingaReality/) → while it renders prepare Part 3 (code only)
  → QC part 2 → render Part 3 → … ONE part ahead only (user 2026-12-22).
- Part 3 starts at "Manipulators use anchoring everywhere…" (302.18 s) inside act2's LAB 1974 scene (dl-lab74 ends at
  ACT2_END now: extend it or travel out on that line). Remaining Level 2: Saturday/3-hours anchor (Flow s15), counter-move
  "If I had never heard that first number…"; Level 3 Foot-in-the-Door (Flow s16–s19) next.
- Open: scene 35 clip still has its Veo star (fix veo_clean box or use the still, Part 6). Scene 39: no clip (still).
  Clip originals + 41 still originals in Downloads/DevKathaHQ/17.3…/ (delete once the clean copies are checked in the film).
  VERIFY before the package: Regan's exact Coke quote (as quoted in Cialdini's Influence); Asch "seven actors" (7–9).
- Not committed (user commits when asked).

## Session 2026-12-22 (afternoon) — Part 2 gate done, rendering; Part 3 being prepared
- PART 2 GATE (all on bundle %TEMP%/dl-p2-bundle, built 00:28 after the last code edit): dive strips grid0–6 looked at
  (5 dives: gateways clear and centred, crossfades clean; "1974" chip cut ~0.5 s while the camera settles after the
  listing dive — fine at 259.6); fixed spots 228/246/257/259/264/270/279/291/297 re-checked full-size (Tversky tag clear,
  wheel numbers upright, shop frame inside the edge, "typical guess" cards; "$400" → "$???" on "never worth" is by
  design); full-size props: meat in the cave man's hand, laptop held by both sides, balance pans + gift/tag/sack OK.
  Neon re-scan 151.78–301.9: same 6 laps (neon-shots.json unchanged). Layout QA qa/act2: 36 events, all known false
  alarms (AI frames read as heads + their captions, board titles on their boards, cave arch at the sides, one push
  transient, caption pills 52 px from the bottom as in Part 1). Join: Part 1's rendered last frame = Part 2 frame 0.
- Part 2 4K render started ~17:35 (renders/part.sh 2, status in renders/part-loop.status).
- PART 2 DONE 17:46: media/videos/parts/part02-4K.mp4, QC PASS (3840x2160, 4503/4503 frames, 150.1 s, -23.6 LUFS,
  peak -6.2 dBTP, no black/freeze, SFX 43.0 dB under the voice); renders/qc-part02.jpg looked at.
- PART 3 (301.9 → 461.27 s "…a cage you helped build.", act3.tsx + lib/sets3.tsx; act2's Lab74 got hold keys after the cut
  + a glide to the globe frame + the "ANCHORS: PRICES, NEGOTIATIONS, REQUESTS" pill — Part 2 frames unchanged):
  lab74 → dive into the globe (Flow s14) → OFFICE (Ethan seated, the boss, weekend calendar, Flow s15, bubbles "Can you
  cover the entire weekend?" / "No." / "Fine… just three hours?", counter-move: chips 65 / $400 / THE WHOLE WEEKEND erased,
  thought cloud) → LEVEL 3 door (x 2700) → FLIP (board L2 big→small / L3 small→big, mirror with the reflection on a
  string "WHO I AM") → dive into the mirror → STREET 1966 (Freedman & Fraser plain figures, tag "STANFORD · 1966";
  billboard Flow s16 → s17; house A + ghost DRIVE CAREFULLY sign, ✗, 17 % YES; house B: volunteer, sticker + magnifier,
  Flow s18, tick, real sign 76 % YES; FOOT-IN-THE-DOOR; push to homeowner B) → dive into his head → MIND (Brain, SELF-
  IMAGE file typed as spoken, padlock, NO bounces) → dive into the padlock → FENCE (Ethan, picket fences close in on each
  "just…", cage on "a cage", Flow s19). Freedman/Fraser → plain figures (photo search: see the note below).
  Gate: tsc/eslint clean; check-sfx OK (186 cues); stills every 3 s (fixed: chip sizes, tag/badge collision, heads on
  billboards, reflection scale, fence looked like chairs, cage bars on the face, sun under bubbles, empty neon on the
  cage frame removed); 5 dive strips every 2nd frame OK (door moved so the calendar is off-screen in the held shot);
  full-size stills of every new prop/pose (fixed: cloud vs caption/calendar, mirror string on hair, ✗/chip on the sign
  words, volunteer spiky hair through the cap, tick on hair); layout QA qa/act3 (fixed: billboard B neon sliver at the
  right edge, house A eave sliver at the left, roofs near the top, identity caption over Ethan's legs → top); rest =
  known false alarms. Neon scan 301.9–461.27: 6 laps (office calendar, mirror, billboard A, billboard B, mind card, sun);
  Part 1–2 laps unchanged. Join: Part 2 rendered last frame = Part 3 frame 0.
- Part 3 4K render started 18:10.
- PART 4 PREPARED (code only, no stills yet: GPU busy): act4.tsx + lib/sets4.tsx, ACT4_END = 596.64 (start of the LEVEL 5
  door dive after "…Level Five: The Borrowed Costume."; Part 5 opens with that dive: export Room / ROOM_OUT / ROOM_KEYS).
  Fence (act3, after the cut, Part 3 frames unchanged): counter-move (cage lifts, fence moves back, LIFETIME CONTRACT tears,
  shield) → LEVEL 4 door at x 2350 (world 3050) → PLAZA (loudspeaker repeats "The sky is green." ×1–5, Ethan ✗ FALSE →
  annoyed → "…TRUE?") → horn → LAB 1977 (Hasher/Goldstein/Toppino plain figures (photo search: see the note below); journal cover; Flow s20;
  60 cards T/F, ×3 repeats; FEELS-TRUE meter; ILLUSORY TRUTH EFFECT; lamp dims when warned) → lamp → LAZY (Brain + sofa,
  zzz, claim slides faster ×1–5, PROCESSING FLUENCY, FEELS FAMILIAR = MUST BE TRUE) → card → ROOM (TV Flow s21 + notes,
  partner's 3 lines + Flow s22, lines absorbed into Ethan's head, counter-move cloud EVIDENCE? / OR JUST REPEATED?, LEVEL 5
  door). "The sky is green." is a made-up obvious lie for the picture (the script says "something obviously false").
  Done: tsc/eslint, check-sfx OK (235 cues). NEXT after Part 3's QC: stills every 3 s, 5 dive strips, full-size props,
  layout QA, neon scan 461.27–596.64, join check, render.

- PART 3 DONE 18:22: part03-4K.mp4, QC PASS (3840x2160, 4781/4781 frames, 159.37 s, -24.1 LUFS, peak -7.9 dBTP, no
  black/freeze, SFX 42.9 dB under the voice); qc-part03.jpg looked at.
- PART 4 GATE (bundle %TEMP%/dl-p4-bundle): tsc/eslint, check-sfx OK (235 cues); stills every 3 s (fixed: LEVEL 4 door
  moved to x 2700 / world 3400 and LEVEL 5 door to x 3100 / world 3800 so the photos and fences stay off-screen in the held
  door shots; journal off-screen in the board shot (journal x 1040, cam 2220); 1977 badge dropped (it touched the photo
  frame; the tag + journal say 1977); lamp label to the left; host clear of Ethan); 4 dive strips OK; full-size props
  (fixed: the board was NOT half true/half false → now exactly 30/30, highlighted card = a repeated FALSE card; meter
  label clear of the board's neon); layout QA qa/act4 (fixed: board neon at the right edge, clouds/lines < 60 px from the
  top, the "exact opposite" caption over Ethan's legs in the push) → only known false alarms left. Neon scan
  461.27–596.64: 5 laps (horn, lab frame, board, sofa, TV), earlier laps unchanged. Join: Part 3 rendered last frame =
  Part 4 frame 0 (Ethan mid-blink in frame 0: blinks are timed per part, a normal 4-frame blink).
- Part 4 4K render started 18:39. NEXT: prepare Part 5 (code only) from the LEVEL 5 door dive (ROOM_OUT, 596.54) —
  Level 5 Borrowed Costume (Bickman 1974, Flow s23–s27).
- PHOTO CHECK (correction, 2026-12-22 ~18:55): the earlier "no free photos" for Freedman/Fraser and Hasher/Goldstein/
  Toppino had NOT been searched. Standard web searches (Commons + en.wikipedia) now found no portrait of Solomon Asch,
  Leonard Bickman, Lynn Hasher or Jonathan Freedman (only Asch-experiment diagrams and namesakes). Fraser, Goldstein,
  Toppino were not searched one by one; the Wikipedia infoboxes were not opened. → plain figures + name tags for all of
  them; if the user wants, search Commons by name before the final join.
- VERIFY before the package: the VO says Bickman's actor wore "a rented security guard uniform" ("rented" not confirmed;
  nothing on screen says rented).
- PART 4 DONE 18:49: part04-4K.mp4, QC PASS (3840x2160, 4061/4061 frames, 135.37 s, -23.7 LUFS, peak -6.1 dBTP, no
  black/freeze). Its mixcheck line "20.5 dB under the voice" was a MEASURING ARTEFACT: Part 4 starts at frame 13838, not a
  whole sample at mixcheck's 16 kHz, so the voice could not be cancelled (Parts 1–3 start on frames divisible by 3).
  Re-measured at 48 kHz (scratch script resid48.py): median 43.3 dB under, but 4 spots < 10 dB (488.5 s 7.0, 537.3 s 7.4,
  549.3 s 7.6, 556.9 s 8.9; 564.1 s 9.5): dive/slide whooshes + a boing on speech → gains lowered in act4 ACT4_SFX
  (0.45–0.55, boing 0.3). The part MP4 keeps its old audio (intermediate); the final film's audio is rendered once from
  code at the join, so the fix lands there — re-measure that window in the joined film. mixcheck.py should align at 48 kHz
  (or sub-sample) for parts that start off the 16 kHz grid — tool fix not done.
- PART 5 GATE: act5.tsx + lib/sets5.tsx (LEVEL 5 dive → BROOKLYN 1974 → COSTUME rack + manipulator → LEVEL 6 door →
  RECAP + crowd → ASCH 1951; ACT5_END 742.42 before "Years later"). tsc/eslint, check-sfx OK (286 cues); stills every 3 s
  (fixed: manipulator sliver at the rack shot's edge, actor's hand on the pedestrian, request card vs heads); 4 dive strips
  OK (crowd moved off the card's neon); layout QA qa/act5 (fixed: rack cut in the manipulator shot → rack/frame/cast/door
  re-laid (world 4700, door 4000, camB 2600); clouds/badges < 60 px from the top; "standing alone" caption → top; Asch
  table at the left edge; the crop-in on the participant replaced by a spotlight (it cut his neighbours)) → only known
  false alarms. Full-size props (fixed: badge on the chest, raised hands instead of arms across necks). Neon 596.64–742.38:
  5 laps (first run failed: end frame 1 past the film end), earlier laps unchanged. Join: Part 4 last frame = Part 5 frame 0.
- Part 5 4K render started 19:10. NEXT: Part 6 from "Years later, in two thousand and five…" (742.69) in the Asch room
  (export Asch/ASCH_KEYS from act5; Berns 2005 MRI, Flow s29).
- PART 5 DONE 19:22: part05-4K.mp4, QC PASS (3840x2160, 4373/4373 frames, 145.77 s, -24.4 LUFS, peak -6.6 dBTP, no
  black/freeze); qc-part05.jpg looked at. Its "20.7 dB" is the same 16 kHz artefact (start frame 17899); at 48 kHz:
  median 42.7 dB under, one spot -1.0 dB at 703.4 s = the LEVEL 6 door whoosh on "…Manufactured Crowd" → gain 0.3 in
  ACT5_SFX (fixes the joined film's audio; re-measure there).
- PART 6 CODED (act6.tsx + lib/sets6.tsx, ACT6_END 883.03 before "During the cold phase"): act5's Asch room continues
  (camera centres the line card; top pill "2005 · ASCH'S TEST IN A BRAIN SCANNER") → MRI 2005 (Berns plain figure —
  photo NOT searched, amygdala, threat) → CROWD FACTORY (cardboard crowd, "Everybody…"/"Nobody else…", fake-review phone,
  ally + "C", conformity ↓ ~80 %, LEVEL 7 door) → FRIEND (80 % bad bar, "why don't they just leave?", Dutton & Painter
  plain figures — photos NOT searched, ABUSE ↔ AFFECTION, TRAUMATIC BONDING) → SLOT (Skinner, reels calm / frown /
  unpredictable, lever, Flow s33). Whooshes on speech pre-set at 0.6. tsc/eslint, check-sfx OK (333 cues). Stills running.
- PART 6 GATE: stills every 3 s (fixed: Berns's head on the Flow s29 frame → frame above the scanner; Flow s31 vs
  Ethan's hair; shield above Ethan; TRAUMATIC BONDING pill now from "They called it…"); 4 dive strips OK; layout QA
  qa/act6 (fixed: cardboard crowd cut at the phone shot's left edge → phone/frame/cam/door moved (world 5000, door 4300,
  camB 2800); photos < 60 px from the edges; captions over legs in two pushes → top; caption 5 px from the top) → left:
  the Asch table 4 px inside 60 at Part 6 frame 0 (= Part 5's rendered last frame, kept for the join) + known false
  alarms; full-size props OK (lilac far-end band moved out of the phone shot). Neon 742.42–882.98: 4 laps, earlier laps
  unchanged. Join: Part 5 rendered last frame = Part 6 frame 0. Part 6 4K render started 19:33.
- PART 6 DONE 19:45: part06-4K.mp4, QC PASS (3840x2160, 4219/4219 frames, 140.63 s, -23.5 LUFS, peak -5.3 dBTP, no
  black/freeze, SFX 42.9 dB under — valid: Part 6 starts on the 16 kHz grid; 48 kHz check: min 16.1 dB, no loud spot);
  qc-part06.jpg looked at.
- PART 7 CODED (not checked visually yet): act7.tsx + lib/sets7.tsx, ACT7_END 1019.18 (before "When darvo is paired").
  act6's Slot continues after the cut (Part 6 frames unchanged): Flow s34 cold phase, STRESS gauge, "?" marks, hearts
  jackpot + Flow s35 on "a scrap of warmth", pills; camera centres the reels → dive (SLOT_OUT) → PATTERN (chart: rare highs
  vs consistency, shield, Flow s36, LEVEL 8 door x 2700 / world 3400) → LADDER (8 rungs, "MY OWN MEMORY?" cloud cracks,
  Freyd plain figure — photo NOT searched, Flow s37, DARVO board; camB 1440, world 2800) → dive into the board → OFFICE2
  (DARVO skit: report "by ETHAN" on the desk, coworker's quoted lines as bubbles, step cards 1 DENY / 2 ATTACK / 3 REVERSE
  THE ROLES, working-memory cloud GRIEVANCE → GUILT · CONFUSION · ADRENALINE, Ethan "I'm sorry…", Flow s38 → s39).
  Done: tsc/eslint clean, check-sfx OK (378 cues). NOT done: stills every 3 s, 3 dive strips (SLOT_OUT ≈ 908.54,
  LEVEL 8 ≈ 929.10, DARVO ≈ 954.54), full-size props, layout QA (qa/act7), neon scan 883.03–1019.15, join check, render.

## Session 2026-12-22 (evening) — RESUME HERE (user: "let the current task finish, save everything in plan, write a text
## for new session")
- RENDERED + QC PASS (media/videos/parts/): part01 (0–151.80 s), part02 (→301.90), part03 (→461.27), part04 (→596.63),
  part05 (→742.40), part06 (→883.03). Film so far 14:43 of 18:53.
- Part 7 (883.03 → 1019.18) is CODED and code-checked; do its visual gate (list above), then
  `npx remotion bundle src/DarkLevels/entry.tsx --out-dir=$TEMP/dl-p7-bundle` and
  `bash Stories/17.3EveryLevelOfDarkManipulationUsedOnYouDaily/renders/part.sh 7 $TEMP/dl-p7-bundle` (from BazingaReality/).
- Part 8 (1019.18 → 1133.0, the LAST part: register it with FILM_COMPLETE = true in compositions.tsx so it gets the 2 s
  fade; part.sh 8 <bundle> 1 → QC allows 2.5 s black at the end). Script: gaslighting ("When darvo is paired…" — continue
  act7's Office2 after the cut, export Office2/OFF2_KEYS), "outsource its own reality check", COUNTER-MOVE Level 8:
  externalize your reality (write things down: dates, exact quotes, facts — Flow s40), refuse the bait, broken-record core
  fact, step out; then the finale: look back down the 8 levels (the STAIRS from Part 1 work as a callback), the single
  thread (no magic), works best when you are rushed (Flow s41: chessboard), the shield = speed control: slow down (Flow s42
  + clip), 24 hours, check outside the room, separate gift/ask, uniform/logic, relief/love; name the tactic → it loses its
  power. Flow s40–s42 are unused so far.
- Part loop rule (user): ONE part ahead only; keep the GPU busy ("do not let gpu sit idle"): start stills/QA/renders the
  moment the GPU frees, write the next part while it works.
- AFTER Part 8: whole-film join (renders/join-full.sh from 17.1/17.2 pattern, full audio rendered once in chunks — the
  SFX gain fixes for Parts 4–5 only take effect there), re-measure the fixed spots (488.5, 537.3, 549.3, 556.9, 564.1,
  703.4 s) at 48 kHz in the joined film, whole-film stills at every join, then package (Package.md, thumbnails, community
  cards) and the open VERIFY items: Regan's Coke quote; Asch "seven actors" (7–9); Bickman "rented" uniform; photos of
  Fraser/Goldstein/Toppino/Berns/Dutton/Painter/Freyd not searched (Asch/Bickman/Hasher/J. Freedman: none found).
- Tool notes: mixcheck.py (qc-video.sh) misreads parts whose start frame is not divisible by 3 (16 kHz grid) → use
  %TEMP%/../claude/s/108009127223/scratchpad/resid48.py / loud48.py (48 kHz) or fix mixcheck to align at 48 kHz.
  neon-scan end must be ≤ the film end minus 1 frame (742.42 failed; 742.38 ok).
- Parts are kept until the final join passes QC (then delete media/videos/parts/). Not committed (user commits).

## Session 2026-12-22 (night) — Part 7 gate + render, Part 8 build
- PART 7 GATE (bundle %TEMP%/dl-p7-bundle): stills every 3 s (46) + 3 dive strips every 2nd frame (reels 908.54, LEVEL 8
  door 929.10, DARVO board 954.54: gateways centred, nobody in front, clean crossfades). Fixed: empty neon Flow frames
  for 8–10 s in PATTERN (s36) and LADDER (s37) → both pictures now arrive with the dive; Ethan's shoulder over the chart
  neon (x 1300 → 1340); shield on his hair (y 115, s 0.8); DARVO board neon sliver at the right edge of the first ladder
  shot + its 22-px "REVERSE VICTIM & OFFENDER" → LADDER world 3000, board x 2260 w 540, two 30-px lines, Ethan 900,
  frame 1180, Freyd 1560, camB 1640, memory cloud x 630 (clear of the ladder); pink frame edge in the pan to the LEVEL 8
  door → PATTERN world 3600, door x 2850; OFFICE2 bubble tails in the coworker's/Ethan's hair → bubbles y 120, tails to
  y 190; grievance cloud on Ethan's hair → x 900, w 420, y 192. Layout QA qa/act7 (43 events): fixed Ethan's hand 40 px
  from the left edge (Freyd shot), step cards at 60 px from the right (x 1630), bubbles/cloud 52–56 px from the top;
  the rest = known false alarms (AI frames as heads, bottom pills, dive transients). Re-checked every fixed shot.
  tsc/eslint clean. Neon 883.03–1019.15: 4 laps (slot frame, chart, DARVO board, office lamp). Join: Part 6 rendered
  last frame = Part 7 frame 0 (host mid-blink, normal).
- After the cut (Part 8 only): the "…apologizing" pill ends at ACT7_END + 0.3 and "I'm sorry…" at + 1.2.
- Part 7 4K render started ~20:00 (renders/part.sh 7).
- PART 7 DONE 20:15: part07-4K.mp4, QC PASS (3840x2160, 4084/4084 frames, 136.13 s, -23.2 LUFS, peak -3.9 dBTP, no
  black/freeze). Its "21.9 dB" = the 16 kHz artefact (start frame 26491); at 48 kHz: median 43.3 dB under, min 14.3 dB,
  no spot < 10 dB. qc-part07.jpg looked at.
- PART 8 CODED (act8.tsx + lib/sets8.tsx, registered, FILM_COMPLETE = true, ACT8_END = last word 1133.03 + 2.4 =
  1135.43): OFFICE2 continues (act7's Office2 got optional keys/fade/children, Part 7 picture unchanged): gaslighting
  cards CONTRADICTED MEMORY / HIDDEN FACTS / DISMISSED EMOTIONS, a folder covers the report, REALITY CHECK chip floats
  to the coworker's side, eye/ear "?" cloud → dive into the report → JOURNAL (2850): WRITE IT DOWN pad (DATES / EXACT
  QUOTES / FACTS, scribbles only), Flow s40, bait hook "DEFEND YOUR TONE?" ✗, broken-record disc + "THE REPORT IS
  MINE." chip, Ethan walks out the EXIT door → LOOKBACK (2400): 8-rung ladder + the 8 tactics as spoken, red thread,
  ✗ MAGIC / MIND CONTROL / SUPERHUMAN INTELLIGENCE, racing stopwatch, Flow s41 → dive into the chessboard → SPEED
  (1920): shield, speed dial FAST → SLOW, SLOW IT DOWN checklist (24 h / facts outside the room / gift ≠ ask /
  uniform ≠ logic / relief ≠ love), Flow s42 + clip on "Check the facts outside the room", Part 1's heart on strings:
  NAMED: DARVO tag, strings become visible, fall on "loses its power". tsc/eslint clean; check-sfx OK (431 cues).
  Scripts ready: renders/full-audio.sh + renders/join-full.sh (from 17.2, DL-, 8 parts).
- VERIFY results (web, 2026-12-22): Asch "seven actors" = the standard description (Simply Psychology: seven
  confederates) → OK. Regan's line matches Cialdini's reported quote in substance ("him" → "the experimenter";
  secondary sources differ "bought"/"brought") → OK as spoken. Bickman "rented" uniform: NO source found (sources say
  "a guard's uniform") → it is in Part 5's voice; keep "rented" out of the package text; tell the user.
- PART 8 GATE (bundle %TEMP%/dl-p8-bundle): stills every 3 s (39) + 3 dive strips (report 1038.43, EXIT door 1066.62,
  chessboard 1101.38: centred, nobody in front, clean). Fixed: Ethan pointed away from the pad (leftArm when facing
  left); bait card on the pad's neon + near his hair (Ethan 1380, hook 1150); the report's cover slid across the
  coworker's legs on removal (now fades in place); LOOKBACK thread hidden under the chips (drawn on top now), empty right
  half for 20 s (Part 1's Flow s4 staircase there until "Not one of these…"), host's staff near the chips (x 1100);
  SPEED empty for 6 s after landing (dial there from the landing, its SPEED CONTROL label pops on the words); "≠" has no
  glyph in the font (tiny fallback) → rows "SEPARATE GIFT FROM ASK / UNIFORM FROM LOGIC / RELIEF FROM LOVE"; dial
  SLOW/FAST labels on the arc/needle → moved in; s40 frame 15 px from Ethan's hair (x 1660); the core-fact chip cut at
  the frame edge in the push to the EXIT door and on Ethan's arms (layout QA) → chip above the disc (y 125), disc and
  chip fade as he walks out. Layout QA qa/act8 (29 events): the chip fixed; rest = known/intended (AI frames as heads,
  the fishing line from the top edge, thread over chips, NAMED tag on the strings, bottom pills, dive transient).
  Re-checked every fixed shot full-size. tsc/eslint clean, check-sfx OK (431 cues).
- Part 8 neon 1019.17–1135.38: 3 laps (journal pad, ladder, checklist board). Join: Part 7 rendered last frame = Part 8
  frame 0 (Ethan mid-blink, normal). Part 8 4K render started 20:26.
- PART 8 DONE 20:35: part08-4K.mp4, QC PASS (3840x2160, 3488/3488 frames, 116.27 s, -23.9 LUFS, peak -6.4 dBTP, no
  black/freeze before the 2 s fade). "21.3 dB" = 16 kHz artefact (start frame 30575); at 48 kHz (this session's
  scratchpad resid48.py pads the voice past its end): median 42.8 dB under, min 12.5 dB. qc-part08.jpg looked at.
- ALL 8 PARTS RENDERED + QC PASS. Full audio (renders/full-audio.sh, 3 chunks) started 20:37 → then join-full.sh.
- PACKAGE written: Package.md (5 title+thumbnail pairs linted 98/98/98/98/80, description ~4,006 chars, 14 sources —
  12 DOIs checked on Crossref, tags 369 chars, comments/replies, community caption + poll). Thumbnail specs FT173-1…5 in
  src/FlowThumbs/thumbs.tsx (s2 showman, s25 guard flipped, s31 crowd, s36 hook, s4 staircase); community cards
  src/DarkLevels/community.tsx + stills-entry.tsx (DL-Post1–4). Not rendered yet (GPU busy with the audio).
- FILM DONE 20:50: media/videos/Every Level of Dark Manipulation Used on You Daily - FULL-4K.mp4 — full audio exact
  (54,500,800 samples = 34,063 frames × 1600), joined through MPEG-TS: 34,063/34,063 frames. QC PASS (renders/qc-film.*):
  3840x2160, 30 fps, 1135.43 s (18:55), -23.7 LUFS, peak -3.1 dBTP, no black/freeze outside the 2 s end fade, SFX median
  43.1 dB under the voice, 0 spots under 10 dB. 48 kHz spot check (scratchpad loud48/peak48): the Part 4–5 fixed spots
  (488.5, 537.3, 549.3, 556.9, 564.1, 703.4) and the 4 tightest 0.4-s windows (281.4, 484.6, 950.2, 952.0: light pops)
  all peak 20–31 dB below the voice peak. Both sides of all 7 joins looked at in the final file: continuous (blinks only).
- PACKAGE DONE 21:05: 5 thumbnails 7680x4320 PNG (26–41 MB) in media/images/thumbnails/ (flow1-pulling-your-strings,
  flow2-just-a-uniform, flow3-fake-crowd [label 140 px so the yellow coat stays clear], flow4-its-a-hook,
  flow5-how-far-down), 4 community cards 2160x2160 in media/images/community-post/ (fixed after a look: DARVO chip width,
  Ethan added to card 3, grey glow removed on card 4). All looked at.
- STORY 17.3 DELIVERED (film + package) 2026-12-22 ~21:05. Kept on purpose until the user has watched it: media/videos/
  parts/ (1.1 GB, cheap re-renders), voiceover.wav, vo-parts/, full-audio.wav (the CLAUDE.md delete rules apply once the
  user calls it final). Open for the user: "rented" (Bickman uniform) is in Part 5's voice with no source; photos of
  Fraser/Goldstein/Toppino/Berns/Dutton/Painter/Freyd were never searched (plain figures + name tags in the film).
  Not committed (user commits when asked).


**FINAL 2026-12-23 (user):** cleaned — parts, per-part QC/logs, voiceover WAVs, vo-parts, full-audio.wav and qa frames deleted. Kept: film, qc-film.*, BGM, Flow media, thumbnails, voiceover.json/SRT, scripts. Any change now needs a new voiceover and a re-render from code.
