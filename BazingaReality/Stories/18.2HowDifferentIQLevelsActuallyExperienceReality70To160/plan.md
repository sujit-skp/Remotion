# 18.2 How Different IQ Levels Actually Experience Reality (70 to 160): plan

## CLOSED 2026-12-29 (user: "voice sounds fine, delete the voiceover and finish 18.2 and do the cleanup")
Film: `media/videos/How Different IQ Levels Actually Experience Reality - FULL-4K.mp4` (3840x2160, 20:48, -24.1 LUFS, peak -6.0 dBTP).
Whole-film QC 19:17: FAIL on the frame count only (37441/37444, the 3 almost-black frames of Part 10 the user chose to ignore); no black or
frozen stretch, no join jump; whole sheet looked at, clean. Four Flow thumbnails rendered at 8K + the user's 2 Gemini ones; `Package.md` ready.
Deleted: voiceover, full mix, parts, look sheets, part logs and QC sheets, bundles. A re-render would need a new voiceover.
Open: upload; git commit when the user asks. Everything below is history.

## History (2026-12-29, "approved, re-record the opening and start part 1")
Look sheet, script and the 84-point hook are APPROVED. Opening re-recorded (seg00, seg15). Part loop runs to the last part.
User 2026-12-29: a failed QC does NOT stop the loop; note the fault under FIX BEFORE THE JOIN, go on with the next part, fix it at the end. State of every render: `renders/part-loop.status`.

- Part 1 = `src/IQLevels/act1.tsx`, 0 to 119.91 s: RENDERED, QC PASS 2026-12-29 14:25.
- Part 2 = `act2.tsx`, to 245.63 s: RENDERED 2026-12-29 14:48; QC = FAIL on one line only, join 1|2 JUMP (6.6 % changed). Frames looked at
  (`renders/join-1-2.jpg`): one steady zoom, looks like a false alarm. ACCEPTED by the user 2026-12-29 (Paris 1905, class, snapshot, bell curve, four skills, what IQ does not measure, the hill with four doors).
  Part 3 opens with the dive through door 70 (`CURVE_KEYS`, `CURVE_GATE`, `CurveG`, `CURVE_OUT`).
- Part 3 = `act3.tsx`, to 371.97 s: RENDERED 2026-12-29 16:03, QC PASS (join 2|3 smooth). Frozen.
- Part 4 = `act4.tsx`, 371.97 to 514.57 s: stills, dives, flags and join 3|4 checked and fixed, RENDERED 16:32; QC FAIL on one line only, join 3|4 JUMP (7.7 %), twice (16:33, 16:40).
  Measured in the rendered files: 19.8 / 16.4 / 9.7 at the join / 6.3 / 10.3 % per frame = one steady zoom, false alarm. Frozen (chair, full life,
  steps, peak, tuned, cafe, machine, crystal).
- Part 5 = `act5.tsx`, 514.57 to 636.88 s: RENDERED 2026-12-29 16:55; QC FAIL on one line only, join 4|5 JUMP (6.6 %), twice (16:56, 17:03).
  Measured in the rendered files: 13.5 / 8.3 at the join / 15.0 % per frame = one steady zoom, false alarm. Frozen (park, couch, blind spot,
  hill to 130, Raven, pattern room).
- Part 6 = `act6.tsx`, 636.88 to 759.17 s (meeting, dominoes, careers + Sweden, Stanford 1990, tap lab, 3 of 120, the curse): stills, dives,
  flags and join 5|6 checked and fixed; RENDERED 17:19. QC FAIL on one line only, join 5|6 JUMP (9.4 %), twice (17:19, 17:22); measured
  18.3 / 14.1 at the join / 7.5 / 22.4 % per frame = one zoom, false alarm. Frozen. One click at 702 s turned down in code (sound is made at the join).
- Part 7 = `act7.tsx`, 759.17 to 885.02 s (stepping stones, no way out, game night, ten futures, hill to 160, the edge, the sample, online
  test, hall): stills, dives, flags and join 6|7 checked and fixed; RENDERED 17:44. QC FAIL on one line only,
  join 6|7 JUMP (7.4 %), twice (17:44, 17:47); measured 21.8 / 13.1 at the join / 16.2 / 32.2 % per frame = one zoom, false alarm. Frozen.
- Part 8 = `act8.tsx`, 885.02 to 1004.61 s (study, Princeton joke, legends, race, solitude, pillars, peer, podium, Yale, two teams, balance,
  courtroom): stills, zooms, flags and join 7|8 checked and fixed; RENDERED 18:10. QC FAIL on one line only, join 7|8 JUMP (5.7 %),
  twice (18:10, 18:13); measured 12.7 / 7.9 at the join / 3.5 / 13.5 % per frame = one zoom, false alarm. Frozen. mixcheck reads SFX 42 dB
  (Parts 1, 2, 8) or 20 dB (Parts 3 to 7) under the voice only because of a 0.3 ms alignment step; measured aligned they are equal.
- Part 9 = `act9.tsx`, 1004.61 to 1135.63 s (mirror, kit, four doors, gallery, false consensus, default setting, Cornell, one key, two hills,
  debate, Flynn, rising, recenter): stills, zooms, flags and join 8|9 checked and fixed (join measured 21.8 / 14.8 / 10.5 / 27.0 % = smooth);
  RENDERED 18:32 from bundle `b9b`. QC FAIL on one line only, join 8|9 JUMP (11.1 %), twice (18:33, 18:36); measured 26.5 / 22.0 / 15.4 at
  the join / 10.4 / 26.8 % per frame = one zoom, false alarm. Sheet clean. Frozen.
- Part 10 = `act10.tsx`, the LAST, 1135.63 to 1248.13 s (why, causes, Norway, not a stone, two habits, pause, missing steps, four, desk, two
  realities, filter, next + 2 s fade): stills, zooms, flags and join 9|10 checked and fixed (measured 17.5 / 8.9 at the join / 10.0 / 19.9 %);
  4K render STARTED 18:47 from bundle `b10c` (`part.sh 10 <bundle> 1`). Result: `renders/part-loop.status`.
  RENDERED 18:54. QC FAIL on two lines: 3372/3375 frames (3 almost-black frames missing at 112.37 s, inside the last fade to black) and join
  9|10 JUMP (7.9 %; measured smooth before the render). USER 2026-12-29: "ignore part10" = leave both as they are, no repair, no re-render.
  So the film has 37441 frames instead of 37444, and the whole-film QC will say FAIL on the frame count for that reason only.
- NEXT after its QC and the 2-min rest: `full-audio.sh <b10c> 10`, `join-full.sh 10`, whole-film QC, then thumbnails, then clean-up. NO community cards for 18.2 (user 2026-12-29); the text post + poll stay in Package.md.
- PACKAGE drafted while Part 9 rendered: `Package.md` (titles linted, 12 DOIs checked on Crossref), `src/FlowThumbs` FT182-1…4. Still to do after the join: render the thumbnails, look at them, check the chapter times.
- Per part: write actN → add it to `compositions.tsx` → `scripts/gate.sh N from to <new bundle>` → look at every sheet + dive strips + full-size
  stills → `renders/part.sh N <bundle>` (render, QC, 2-min GPU rest).
- FIX BEFORE THE JOIN: nothing so far.
- A QC fault that looks like a false alarm: run that part's QC again (user, 2026-12-29), plus `scripts/join-measure.py` for a join JUMP.
  Part 2's second QC (15:45) said the same; the zoom is steady through the join, so it is a false alarm.
- VOICEOVER: 20:46, 3,263 words, 157 wpm, Andrew HD, peak -3.0 dBFS. Listen once: seg 11 "wall", seg 30 "hundred"; "Kahan" not checked.
- FACTS: fixed in the spoken text only (list + sources in `scripts/prep-vo.py`). Not opened: the paper of Persson et al. 2021.
- LOOK SHEET: comps `IQ-Look-Cast`, `IQ-Look-1..14` (`src/IQLevels/look-entry.tsx`, sets `lib/places.tsx`, cast `lib/cast.tsx`). All 15
  looked at; overlaps fixed. The IAS photo shows engineer James Pomerene, NOT von Neumann: always with his name tag.
- STILL TO DO: acts 8 to about 10 (`full-audio.sh` and `join-full.sh` are already copied).
  About 9 parts of 2-2.5 min. Flow stills 14, 30, 37 miss their beat: draw those beats in 2D.

## Earlier: preparation (2026-12-29)
User, 2026-12-29: "check how 18.1 is being prepared, and prepare the prompts and assign them to flow I will run the flow so that when
we start working on this story we will have contents and also get the archives". That was done first; the rest is above.

- FLOW STILLS READY (2026-12-29): the user ran all 52 (no clips). Every one looked at, star removed (`scripts/flow-clean.sh` +
  `still_dewm.py`) → `media/images/flow/sceneNNN-CLEAN.png`, hard-linked to `public/flow/iq/sceneNNN.png`; originals deleted. Sheets:
  `renders/flow-sheet-*.jpg`, `flow-stars-*.jpg` (`scripts/flow-sheet.py FROM TO`). By hand: 23 (brand-like logo on the till removed),
  15 (faint star trace smoothed). Re-cleaning is not possible any more, so keep the CLEAN files.
- STILLS THAT MISS THEIR BEAT (usable elsewhere; retake or draw the beat instead):
  14 = cubes all over a cluttered workshop, not one small overcrowded bench; 30 = the colleagues seem to applaud Ethan himself, not the
  incentive plan; 37 = four empty lit seats, not one. Small print to keep out of close-ups: 1 (fridge magnets), 6 (wall charts), 39 (page).
- `flow-plan.md` times are ESTIMATES from the original script (~19.8 min at 158 wpm); re-run `scripts/gen-prompts.py` once
  `voiceover.json` exists. If an anchor phrase was edited out of the spoken text it stops and names the scene.
- ARCHIVE: `scripts/get-archive.py` → `media/images/archive/`, licences in `media/images/archival-credits.json` (re-run is safe). 26 files,
  all looked at. Small: ross 589 px, wechsler 600 px, binet-simon-test 643 px, recruit-test 760 px wide (show them small). sorbonne: crop the
  photographer's knee at the bottom. binet-photogravure's credit field is only a Wellcome link: credit "Wellcome Collection".
  morse-keys: museum case with glass glare, crop to the keys.
  No free photo found for: Nelson Cowan, Justin Kruger, Elizabeth Newton → plain figures with name tags.
  Commons search was mostly down, so only categories and Wikipedia lead images were checked.
- Ethan = the man on this story's thumbnails, in an OLIVE-GREY T-shirt (18.1: navy). Second person in the kitchen: a calm woman, curly
  black hair tied back, mustard shirt. Ethan stands in for every IQ level: nobody else is pictured as "a low-IQ person" or "a genius".

## Checked before the voiceover (results: comments in `scripts/prep-vo.py`)
- von Neumann: is any real IQ score of his recorded? If not, say he is an example of an extreme mind, not "IQ 160". The phone book,
  eight-digit division and "demigod" stories are anecdotes: tell them as such and find who told them.
- "identity-protective cognition": the study used a numeracy test, not IQ; check later replications.
- Dunning-Kruger: part of the effect is argued to be statistical. Flynn Effect: gains slowed or reversed in some countries; "proved" → "suggests".
- "almost the entire modern world is calibrated for an IQ of one hundred", highway signs, film rhythm: no source, tell as an idea.
- What an IQ of 70 / 100 / 130 "feels like" is illustration, not a finding. IQ ~70 alone is not a diagnosis.
- Newton 1990: 120 songs, 2.5 %, 50 % predicted: check in a source. "Curse of Knowledge" is a later/other authors' term: check who coined it.
- "High-IQ individuals … lower risks of certain accidents": needs the study.
- Kitchen: if the breaker cut the dishwasher, why is it still beeping? Also a puddle plus electrics: do not teach "ignore the water".
