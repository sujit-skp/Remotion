# Story 07: How Brainwashing Actually Works (plan + status)

User decisions (2026-10-21): **full 41 minutes, no cuts** (overrides the channel's 10–15 min default).
**Hybrid format**: ~90% 2D, ~7% real archival photos/maps, ~2% AI images / vectorized portraits, <1% stock video.
Chapters 3–8 were only an outline in the package; Claude writes them word for word during story-review.
**AI images allowed in the film** (user, 2026-10-21): Flow photoreal stills may stand in for scenes with no free photo
(e.g. the shock-switch close-up); Package.md gets `ai-content: yes` ("altered or synthetic content" ticked) for this video.
The hook (0:00–~0:50) is realistic images only, as the package asks; 2D starts at the four doors.
**BGM ON** for this story (user, 2026-10-21): `media/audio/bgm/{drone,pulse,cello}.wav` from `tools/docmusic.py` (new, quiet seamless loops,
-24 LUFS), muted during skits, ducked under the voice (src/Brainwash/music.tsx: UNDER 0.11, PAUSE 0.21 — lowered ~3 dB on user feedback 2026-10-22). Skits voiced with `tools/dialogue.mjs` (no mouth animation).
Voices (user): narrator Andrew HD; Ethan = Brian HD; Brain = Davis HD +8% pitch.

## Status
- **2026-10-21 · Assets**: 28 archival images + 2 PD video clips downloaded with licences
  (`media/archival-credits.json`), 7 vectorized portraits made, 5 Flow image prompts synced into the extension (no AI video: user, 2026-10-21, quality not good enough)
  (`prompts.txt`). Details: `assets-needed.md`. Waiting on the user to run the Flow auto-pilot (not blocking).
- **2026-10-21 · Flow images cleaned** (`DevKathaHQ/tools/prep_images.py`, sparkle removed, corners checked):
  `media/images/flow/flow1-eeg-man-CLEAN.png` EEG man (thumb "ERASE A MIND"), `flow2-switch-finger-CLEAN` finger on switch ("65% OBEYED"),
  `flow3-goggles-tape-CLEAN` goggles + tape recorder ("REAL CIA FILES"), `flow4-metronome-man-CLEAN` split-light man + metronome ("WIRED IN 7 DAYS"),
  `flow6-1950s-lab-CLEAN` 1950s lab with two subjects in headphones (extra, not from prompts.txt: spare thumbnail background).
  **Scene 5 (bedroom + phone, Ch 8 opener) still missing**: if it never comes, Ch 8 opens in 2D.
- **2026-10-21 · Story review DONE**: package 54.5 → v1 **89.5**; hook 25 → **95 STRONG**. `review.md`,
  master `script-beats.md` (8 chapters + 8 skits, every line with ON SCREEN), generated `voiceover script.txt`
  (251 narrator lines, `# SKIT n` markers = where each skit clip goes; strip them before `tts.mjs`), `skits.txt`
  (33 lines, `dialogue.mjs` format, voices TBD), `Story Script.txt`. 5,814 words ≈ 40.7 min.
- **2026-10-21 · Voiceover running**: `scripts/build-vo.py` (9 narrator segments, pauses capped 0.2 s first minute /
  0.33 s after, + 8 skits via dialogue.mjs, joined with 0.45 s around each skit) → `media/audio/voiceover.wav`,
  `voiceover.json` (words with `speaker`, `skits` spans), `voiceover.srt`. Parts in `media/audio/vo-parts/`.
- **2026-10-21 · BGM**: `tools/docmusic.py` (new) → `media/audio/bgm/drone|pulse|cello.wav` (seamless loops, -24 LUFS).
- **2026-10-21 · Look sheet rendered, APPROVED by the user 2026-10-21** (`media/images/preview/`): `cast-sheet.png`,
  `ethan-sheet.png` (10 era outfits + hands/neck close-up), `ui-sheet.png` (era badge, lab card, gold portraits,
  four doors), `archive-sheet.png` (photo treatment: slow zoom, dashed ring, label, per-file credit),
  `sets-sheet-1.png` / `sets-sheet-2.png` (22 sets with characters; single stills in `preview/sets/`).
  Code: `src/Brainwash/lib/{cast,ui,places}.tsx`, `src/Brainwash/castSheet.tsx` (comps BW-Cast/Ethan/UI/Archive/Sets).
  Ethan's look is new (orange shirt, black hair, clean-shaven; the beard was dropped: it read as a mask).
- **2026-10-21 · Voiceover final**: 36.98 min, narrator 155 wpm (Andrew HD at -5%), 8 skits joined. BGM track
  `media/audio/bgm/bgm-full.wav` (scripts/build-bgm.py, zones in `bgm-zones.txt`). Both hard-linked into
  `public/audio/brainwash-{voice,bgm}.wav`; `src/Brainwash/lib/voiceover.json` hard-linked to the story's.
- **2026-10-21 · Hook sample v2** `media/videos/hook-720p.mp4` (1:09): realistic opening per the package (real archive +
  Flow stills, user OK with ai-content: yes), 2D from the four doors. Code `src/Brainwash/part1/hook.tsx`,
  entry `src/Brainwash/sample.tsx` (BW-Hook). Mix -23.5 LUFS. WAITING FOR THE USER'S FEEDBACK on the sample.
- **2026-10-21 · Hook v3** (after the user's reference video, media/RefVid): handwritten key-phrase captions (HandCaption,
  typed as spoken) on top of our labels/cards; every photo shot 3–6 s (counter moved onto the EEG shot, ad 16–20 s,
  2nd CIA page, drugs/shocks/tapes = one 3-panel shot + push into TAPES + FAILED). Rest of our style unchanged (user).
- **2026-10-21 · Parts: 7 of ~5–6 min** (user): P1 0:00–5:03 · P2 5:03–10:34 · P3 10:34–16:05 · P4 16:05–20:39 ·
  P5 20:39–26:20 · P6 26:20–30:53 · P7 30:53–37:00. render-parts.mjs splits each into ≤2.5-min pieces (--max 152).
  SFX rule (user): every repeated sound has a variant family; `scripts/check-sfx.tsx` must pass before each render.
- **2026-10-21 · Part 1 built** (`src/Brainwash/part1/hook.tsx` + `ch1.tsx`, comps in `src/Brainwash/compositions.tsx`,
  BW-Part1 in Root.tsx): stills checked every 3 s + re-checked fixes; 109 SFX cues pass. 4K render DONE 2026-10-21 23:58 (verified: 3840×2160, 30 fps, AAC stereo, 5:03.7, -23.8 LUFS, joins clean) →
  `media/videos/How Brainwashing - Part1-4K.mp4` (log `media/videos/render-part1.log`).
  Render command (from BazingaReality/): `node ../tools/render-parts.mjs BW-Part1 "Stories/07 HowBrainwashingActuallyWorks/media/videos/How Brainwashing - Part1-4K.mp4" --4k --max 152`
- **2026-10-22 · Part 2 built** (`src/Brainwash/part2/ch2.tsx`, BW-Part2; skit bubbles now shared in `lib/skit.tsx`):
  stills every 3 s + fixes re-checked (barracks re-blocked to 6 men, officers exit off the edges, Ethan walks in front;
  POW FILES desk label; bigger props/labels). New SFX families: scrub-synth*, dingdong-synth*, swipe-v*. 207 cues pass.
  4K render DONE + verified (3840×2160, 30 fps, AAC, 5:31.1, -23.7 LUFS, join at 2:50 clean) → `media/videos/How Brainwashing - Part2-4K.mp4` (log `media/videos/render-part2.log`, --max 170).
- **2026-10-22 · User feedback on Parts 1–2 applied**: real photo first for named people (PersonIntro: Rayner, Sargant,
  Lifton; Watson as a real-photo PersonCard; 8 new person photos in media/images/archival/person-*), plus signs moved between
  the conveyor items, dingdong gain 0.45, radio pose (sheet in one hand), cigarette pack instead of a floating cigarette.
  Parts 1 + 2 re-rendered in 4K and verified 2026-10-22 ~12:20 (3840×2160, 30 fps, AAC, -23.8 LUFS; P1 5:03.7, P2 5:31.1;
  full-size frames of every fix checked; dingdong peaks -6.6 dB vs voice peaks -5.5 dB).
- **2026-10-22 · Voice glitch fixed** (user: 4:14 "since" cut, "Watson showed Albert a rabbit" came too soon): Azure gave 7 words zero
  length (since, a single thought, prisons, wrong, eyes); cap-pauses.py cut their sound. scripts/cap-pauses.py now finds each
  such word's real end from the audio. All 9 segments re-capped, VO rejoined (37.00 min), BGM rebuilt, Parts 1+2 re-rendering.
- **2026-10-22 · Quality gate found 3 Azure DROPOUTS** (words never spoken): "a single thought" + "prisons" (seg1, Part 2),
  "ruler." (skit4, Part 4). build-vo.py now scans every take and re-records automatically; seg1 + skit4 re-recorded and
  confirmed spoken (dB measured). cap-pauses.py fixed for words sharing one start time. Part 1 unaffected (end 304.02 s =
  file 304.03 s). Part 2 re-rendered + gate passed (3840×2160, 30 fps, 5:33.4, -23.9 LUFS, re-recorded words audible,
  dingdong peaks below voice, joins clean; lab card 2 now waits for Lifton's photo intro — checked at 2:49–2:52).
- **2026-10-22 · Smaller parts from Part 3 on** (user: small parts → fewer mistakes): ~2 min each, 13 parts for 10:34–37:00
  (P3 10:34–12:20 confession/Schein · P4 –14:10 21 return/Manchurian/Dulles · P5 –16:05 Gottlieb/Olson/Hebb/Cameron ·
  P6 –18:00 psychic driving/Orlikow/Skit 3/files · P7 –20:40 Asch/Berns · P8 –22:40 Skit 4/ally/Milgram setup ·
  P9 –24:40 shock steps/26 of 40/Skit 5 · P10 –26:20 agentic/variations/Burger/Stanford · P11 –28:20 Stanford truth/Skit 6 ·
  P12 –30:50 Keech/dissonance/Skit 7 · P13 –33:20 Lifton signs/Jonestown/Skinner/Skit 8 · P14 –35:10 answer/prebunking/step 1 ·
  P15 –37:00 steps 2–3/recap/close); cut points in sentence pauses. Each part: build → gate → 4K → gate → show the user
  BEFORE starting the next.
- **2026-10-22 · Part 3 DONE + gate passed** (`src/Brainwash/part3/p3.tsx`, BW-Part3, 10:37.5–12:26.9): 3840×2160, 30 fps, 1:49.4,
  -24.1 LUFS; SFX 254 cues pass (new squeak-synth*, pop-v*, drip group); no SFX above the speech-led mix peak; fixed in the
  gate: pointing arms through bodies, tiny ice blocks + fake hands, small piles, card over Ethan's face, homecoming crowd
  (one row, nearest-the-house leaves first), caption over the window. Lewin + Schein: no free photo → name cards.
  → media/videos/How Brainwashing - Part3-4K.mp4. WAITING for the user before Part 4.
- Next: Part 4 (12:27–~14:10): Manchurian Candidate → hidden-switch fear → CIA/Dulles → MKUltra → Gottlieb, Olson: confession & rebirth → Schein's surprise → 21 return → Manchurian Candidate → Dulles →
  MKUltra, Olson, Hebb → Cameron (depatterning, psychic driving, Velma Orlikow).
- **2026-10-22 · Part 4 DONE + gate passed** (`src/Brainwash/part4/p4.tsx`, BW-Part4, 12:26.9–13:56.7, ends before "At McGill University"):
  3840×2160, 30 fps, 1:29.8, -24.1 LUFS, peak -5.5 dB; SFX check 291 cues OK. Novel/film → switch fear → CIA → Dulles (photo) →
  APPROVED/MKULTRA → Gottlieb (photo on Subproject 8 page) → fronts → LSD → Olson (photo, retreat → hotel, 1953→1975) → wire/wipe doors.
  Teacup handle fill fixed in places.tsx (Part 2 file unchanged unless re-rendered). → media/videos/How Brainwashing - Part4-4K.mp4.
  WAITING for the user before Part 5 (starts "At McGill University": Hebb isolation → Cameron).
- **2026-10-22 · Voice fact fix**: cut "A couple of miles away," from seg2 (the Allan Memorial is on the slope right above McGill,
  ~1 km, not miles). Spliced in digital silence (seg2 243.70→245.03 s, −1.33 s); scripts updated; voiceover rejoined (no dropouts),
  BGM rebuilt. Words before 14:40 are identical, so Parts 1–4 are unaffected; everything after shifts 1.33 s earlier.
- **2026-10-22 · Part 5 DONE + gate passed** (`src/Brainwash/part5/p5.tsx`, BW-Part5, 13:56.7–15:40.1, ends before "Then came part two"):
  3840×2160, 30 fps, 1:43.4, -24.4 LUFS, peak -6.3 dB; SFX check 327 cues OK. Hebb (name tag, no free photo) → cubicle → fog/visions →
  ghost recording → map up the hill → Cameron (photo) → Ravenscrag 1870s → Allan Memorial today → patients → DEPATTERN/REWRITE + card 3 →
  ECT photo → drug sleep → fading family photo → Velma Orlikow (name tag) → Orlikow v. United States (1980).
  → media/videos/How Brainwashing - Part5-4K.mp4. WAITING for the user before Part 6 (starts "Then came part two": psychic driving,
  CIA money via the Society for the Investigation of Human Ecology, skit 3, "So did it work?").
- **2026-10-22 · Part length (user): every part from Part 7 on is 2.5–3 min** (not ~2 min). Part 6 (15:40–17:31) was already
  rendering at 1:51 and stays. The remaining 17:31 → 37:02 (~19.5 min) ≈ 7 parts; cut each on a scene/beat boundary. render-parts
  still splits pieces at ≤ 2.5 min internally (--max 152) and joins them, so nothing else changes.
- **2026-10-22 · Part 6 DONE + gate passed** (`src/Brainwash/part6/p6.tsx`, BW-Part6, 15:40.1–17:30.9, ends before "So far, every story
  has needed"): 3840×2160, 30 fps, 1:50.7, -23.9 LUFS, peak -5.8 dB; SFX check 364 cues OK. Psychic driving (Flow 3, AI caption) →
  helmet → 1957 money via the Society front → Skit 3 → wipe yes / rewrite no → 1973 Helms (photo) + shredder → 1975 hearings (Olson) →
  1977 records box + real page → 1988 settlement / Canada later → the lesson (doors 3+4).
  → media/videos/How Brainwashing - Part6-4K.mp4. WAITING for the user before Part 7 (2.5–3 min, from "So far, every story has needed":
  Asch at Swarthmore).
- **2026-10-22 · Part 7 DONE + gate passed** (`src/Brainwash/part7/p7.tsx`, BW-Part7, 17:30.9–20:30.3, ends before "Asch showed that
  a group"): 3840×2160, 30 fps, 2:59.5 (two pieces 152 s + 27.5 s, join checked), -23.6 LUFS, peak -5.9 dB; 1.1 Mb/s (all flat 2D,
  no photo grain — full-res crop is clean); SFX check 412 cues OK. Asch (name tag) + card 4 → line card → six A's → results 1/3, 3/4,
  1/4 → group size → private answers → three reasons → Berns 2005 (name tag; look sheet fixed: Berns = DrMid, a man) → vision room →
  amygdala → Cyberball 2003 → campfire → Skit 4 (ruler) → one ally / FIND ONE ALLY.
  → media/videos/How Brainwashing - Part7-4K.mp4. WAITING for the user before Part 8 (2.5–3 min, from "Asch showed that a group":
  Milgram).
- **2026-10-22 · Part 8 DONE + gate passed** (`src/Brainwash/part8/p8.tsx`, BW-Part8, 20:30.3–23:26.7, ends before "Then Milgram
  changed the setup"): 3840×2160, 30 fps, 2:56.4 (pieces 152 + 24.4 s, join checked), -23.8 LUFS, peak -3.6 dB = the narrator's own
  loudest words (voice alone peaks at the same moments, 1288 s / 1327.8 s), SFX below the voice; SFX check 464 cues OK. Bridge →
  Yale photo + Milgram photo first → real 1961 ad → ordinary men → rigged draw (Wallace ACTOR) → two rooms + card 5 → Flow 2 (AI
  caption) → panel/XXX → 45 V sample → 15→45 V → staircase / Small Yes / Korea → 300 V pounding, 315 silence → four prods →
  prediction 1/1000 → 26/40 = 65% → Wallace fine → Skit 5 (wheel) → agentic state.
  → media/videos/How Brainwashing - Part8-4K.mp4. WAITING for the user before Part 9 (2.5–3 min, from "Then Milgram changed the
  setup": the variations, then Stanford).
- **2026-10-22 18:25 · Part 9 PLAN (not built yet — usage limit near; resume here):** `src/Brainwash/part9/p9.tsx`, BW-Part9,
  from at("Then Milgram changed the setup") 1406.7 → at("For decades this was told") 1579.3 (2:52.6). Scenes:
  1 variations bars (phone ≈1 in 5 · touch-plate 30% · 40 women 65% · Bridgeport office ≈ half · two rebels → obedience drops)
  2 "There it is again. The ally." — Asch's partner + Milgram's two rebels side by side, FIND ONE ALLY card
  3 methods debate (volunteers upset) → 2009 Jerry Burger (name tag; no free photo) partial replication, stopped at 150 V, 70%
  4 recap staircase "obey a person in a lab coat, one small step" → "what happens when nobody gives orders"
  5 Aug 1971 ad (archival ch6-spe-ad) "$15 a day" → Zimbardo (real photo first: ch6-zimbardo-portrait) → two dozen men split by coin
  6 arrests (ch6-spe-arrest-8612 photo 3–6 s) → basement Corridor set, smock + number + stocking cap; guards khaki, batons, mirrored
    shades (Ethan guard/prisoner eras exist) → photo ch6-spe-guards-yard
  7 two weeks planned → within days: night head counts, rebellion, one breakdown released (~36 h) → Zimbardo as superintendent
  8 Christina Maslach (real photo first: person-maslach) objects; dozens of visitors (parents, a priest, psychologists) → stopped,
    DAY 6 OF 14 calendar → "the ally, again". Check every photo's credit in media/archival-credits.json before using it.
- **2026-10-22 18:55 · Part 9 CODE WRITTEN** (`src/Brainwash/part9/p9.tsx`, registered as BW-Part9; tsc + eslint clean; check-sfx 498 cues
  OK). NOT yet checked visually. Next: stills every 2 s (OFFSET=1406.697) → fix overlaps/held objects/crops → 4K render → gate → show.
- **2026-10-22 ~19:10 · User (going out 3 h): "do not stop — after Part 9 make Part 10, 11, 12… one by one, not all at once."**
  So: no review wait between parts until the user is back; build → gate → 4K → gate → log, then the next part.
- **2026-10-22 · Part 9 DONE + gate passed** (BW-Part9, 23:26.7–26:19.3): 3840×2160, 30 fps, 2:52.6 (2 pieces, join checked),
  -24.0 LUFS, peak -4.8 dB; SFX check OK. Variations → ally again → Burger 2009 (name tag) → ad 1971 → Zimbardo photo first → arrest
  photo → basement/guards → yard photo → went bad → Maslach photo first → day 6 of 14. → media/videos/How Brainwashing - Part9-4K.mp4.
- **2026-10-22 · Part 10 DONE + gate passed** (BW-Part10, 26:19.3–29:10.4): 3840×2160, 30 fps, 2:51.1 (2 pieces, join checked),
  -24.2 LUFS, peak -5.5 dB; SFX OK. Plaque photo → simple story → prisoner photo + briefing/movie/faked → BBC 2002 (name tags) →
  Halloween 1976 → icons → Skit 6 → recap/doors/DEC 21 → Mrs Keech 1954 → Festinger + card 6 → the night (12:00, 4:45 a.m.).
- **2026-10-22 · Part 11 DONE + gate passed** (BW-Part11, 29:10.4–32:10.0): 3840×2160, 30 fps, 2:59.6 (2 pieces, join checked),
  -24.1 LUFS, peak -6.6 dB; SFX OK. NO PRESS → CALL US → alone vs group → book quote → dissonance blocks → $1/$20 (1959) →
  callbacks → Aronson & Mills → Skit 7 → Lifton's signs → love bombing / small commitments → Guyana map + Jim Jones photo first →
  Nov 18 1978 candle (silent) → four doors.
- Remaining after Part 11: Part 12 (32:10 → "Step one." 34:37, 2:27) and Part 13 (34:37 → end 37:01.5, 2:24, with the end card:
  the WhenYouDie tile, logo, SUBSCRIBE).
- **2026-10-22 · Part 12 DONE + gate passed** (BW-Part12, 32:10.0–34:37.1): 3840×2160, 30 fps, 2:27.1, -23.8 LUFS, peak -4.8 dB;
  SFX OK. Final-file check caught a doubled pigeon (SkinnerLab already draws one) → fixed and re-rendered. Pocket → Skinner photo
  first + real box → schedules → slot machine → phone feed → Skit 8 → honest answer / not a ray gun / four doors → McGuire 1961 →
  prebunking 2022 → ≈40 minutes → three steps.
- **2026-10-22 · Part 13 DONE + gate passed** (BW-Part13, 34:37.1–37:01.5): 3840×2160, 30 fps, 2:24.4, -24.1 LUFS, peak -5.5 dB;
  SFX check 645 cues OK. Caught before render: "Step one." matched an earlier line (anchor now after "Here's how to use it"); the
  summary rules re-anchored after their door names. Three steps → four rules → roll call mosaic (credits line) → ordinary people →
  end card (When You Die tile, logo, SUBSCRIBE).
- **ALL 13 PARTS DONE in 4K** — durations sum to 2221.50 s = voiceover 2221.51 s (contiguous, no gaps/overlaps).
  NEXT (waiting for the user): user review of Parts 9–13 → join into the full film (+ 2 s fade) → dense stills check of the whole
  film → 8K thumbnails (Flow scenes 1–4, 6) → Package.md (ai-content: yes, CC photo credits) → community cards → Pinterest pins → 3 Shorts.
- **2026-10-22 · User: do step 1 (join + fade) and 2 (whole-film stills check), 4 (Package.md) and from 5 only the community post (NO
  Pinterest pins). Thumbnails (3) and Shorts (6) wait for the user.**
  - Join: BW-Part13 now has the 2 s fade to black (compositions.tsx `part(..., fade=true)`), BW-Full added (full audio track);
    `renders/join-full.sh` → media/videos/How Brainwashing Actually Works - FULL-4K.mp4.
  - Package.md written: 4 titles (title.py: 100/94/94/94), recommended 1; ai-content: yes; 7 timestamps; description 4,842 chars with
    references + CC photo credits; tags 398 chars; pinned comment; community post (4 cards BW-Post1–4, 2160×2160 PNG from
    src/Brainwash/community.tsx, caption, poll). Note: the user's original doc said "41 minutes", "250,000 times" and "shut down in six
    days" — not used; the package follows the film as made (37 min).
- **2026-10-22 · Steps 1 + 2 DONE.** FULL film: media/videos/How Brainwashing Actually Works - FULL-4K.mp4 — 3840×2160, 30 fps,
  37:01.5, AAC 320k, -23.9 LUFS, LRA 4.4, peak -4.2 dB, 1.36 GB (NVENC cq18, ~4.6 Mb/s; user: no re-render needed).
  Whole-film stills check on the FINAL file: 740 frames (every 3 s) + both sides of all 12 joins + the last 3 s — joins are clean
  scene cuts, last 2 s fade to black, no crops/overlaps/empty frames found. Waiting for the user: thumbnails (3) and Shorts (6).
- **2026-10-22 · Long-form thumbnails redone + Shorts in progress.** Thumbs 2–5: Flow images cleaned (scripts/remove-gemini-wm.py, patch
  blend), figures cut out with rembg birefnet-general-lite (media/images/preview/cutout-professor-*.png), calm story backgrounds (MKUltra
  page / NASA night map + pins / dark lab / ECT photo), red eye glow, 8K. Package.md: 5 titles each paired with a thumbnail (title.py).
  Shorts (src/Brainwash/shorts/, entry.tsx, comps BW-Short1–3): scripts + scored hooks (74/77/67) in Stories/…/shorts/<short>/,
  VO Andrew HD (-5%; Short 2 -11%), dropout-checked, audio in media/audio/shorts/. User: BIG characters, NO captions, hybrid (Flow
  stills + archive photos between drawings; still images only, no AI video), thumbnails from Flow. Flow prompts in prompts.txt:
  Scenes 5–7 Shorts thumbnails (9:16), 8–13 photo shots (9:16). WAITING for the user's Flow images → wire photo shots (PhotoShot in kit),
  make 3 vertical 8K thumbs (cutout + glow + label), stills check, render 4K (--scale=2), Package.md SHORT sections.
- **2026-10-22 23:30 · STATUS for resume (user switching account).**
  DONE: film FULL-4K, Package.md (5 title+thumbnail pairs), long-form thumbs 1–5 (8K, cutouts on story backgrounds), community post.
  Shorts: scripts/VO/audio done; src/Brainwash/shorts/ (kit, Short1–3, entry) built — big characters, no captions, stamps in the top
  band; stills checked. Flow images for the Shorts are IN: media/images/originals/shorts/scene1–9.jpg (1536×2752, still have the Gemini
  mark). Map: scene1–3 = Shorts thumbnails (Milgram panel+professor / Asch classroom+professor / doomsday leader); scene4 grey-coat man
  w/ clipboard → Short 1; scene5 learner strapped in → Short 1; scene6 classroom row turning → Short 2; scene7 sweating eyes → Short 2;
  scene8 believers at the window → Short 3; scene9 dawn phone → Short 3.
  NEXT: 1) clean all 9 with scripts/remove-gemini-wm.py (vertical: watermark box scales by width), save to media/images/flow/
  short-*.png, hard-link into public/brainwash/flow/; 2) PhotoShot each photo (3–5 s) into its Short at the matching beat;
  3) 3 vertical 8K Short thumbnails (1080×1920 --scale=4): rembg birefnet-general-lite cutout + story background + red eye glow on
  the person in control + black label box + logo (style of src/Brainwash/thumbs.tsx); 4) stills check; 5) render 4K
  (npx remotion render src/Brainwash/shorts/entry.tsx BW-ShortN … --scale=2 --gl=angle) to media/videos/shorts/; 6) Package.md
  ## SHORT 1–3 sections (YouTube title/description + Instagram caption 1,900–2,100 chars, thumbnail line).
  Extension: DevKathaHQ/extension/content.js now accepts portrait cards (fix + timeout debug dump) — leave it; story_data.js reset.
- **2026-10-22 23:52 · STORY 07 COMPLETE.** Shorts rendered: media/videos/shorts/Short1-Obey-4K.mp4 (0:54.6, -23.3 LUFS, peak -6.7),
  Short2-WhichLine-4K.mp4 (0:47.6, -23.2, -5.4), Short3-Doomsday-4K.mp4 (0:51.2, -24.0, -5.7) — all 2160×3840 30 fps with audio.
  Hybrid: drawings + 6 Flow photo shots (Gemini mark removed) + Milgram's real photo; no captions; big characters.
  Short thumbnails: media/images/shorts/Short1-Obey / Short2-WhichLine / Short3-Doomsday -V-8K.png (4320×7680).
  Package.md: SHORT 1–3 sections (YouTube title + description, Instagram caption 1,968–2,090 chars). Not committed (commit only when asked).

- **2026-10-23 · Shorts v2.** 3 new ≤30 s Shorts (ElevenLabs "Brian", KEY2): Short1-TheSwitch-4K (26.5 s), Short2-BabyAndRat-4K
  (22.7 s), Short3-WorldDidntEnd-4K (24.7 s) in media/videos/shorts/; all 2160×3840 30 fps, ~-23.7 LUFS (film standard), peak ≤ -5.6 dB.
  Frame-sheet check fixed: Short 2 stamps over rabbit/coat (feared items 0.8×, stamp y 170), Santa pompom floated off the hat
  (lib/props SantaMask hat reshaped — Part 1 of the film still has the old hat, not re-rendered), Short 3 "SAVED AT MIDNIGHT" over
  a face (moved to y 220); Shorts 2+3 re-rendered. Short 2 thumbnail: Flow refused the distressed-baby prompt, so Flow made the
  scientist only (rat + steel bar) and the real 1920 photo is pinned beside him → media/images/shorts/Short2-BabyAndRat-V-8K.png
  (label TAUGHT FEAR / TO A BABY, 1920). Old Short2-WhichLine thumb deleted. Extension now loaded via tools/flow-load.mjs (reset after).
- **2026-10-23 · Shorts v3 DONE (one continuous scene each, user-approved style).** Each Short is a 1080×1920 vertical cutaway set
  (Milgram lab with a tall 8-row shock cabinet / Watson's lab with the feared things on the wall / the 1954 house under the night
  sky with a reporter in the yard): open on everything, camera glides to each beat, pull back at the end; no cuts, no captions.
  Code: src/Brainwash/shorts/Short1–3.tsx (old cut-based versions replaced). 4K files (same names): Short1-TheSwitch 26.5 s
  -23.6 LUFS, Short2-BabyAndRat 22.7 s -23.8, Short3-WorldDidntEnd 24.7 s -23.9; all 2160×3840 30 fps, peaks ≤ -5.8 dB, frames
  checked. Duplicates removed: media/videos/parts (render pieces, 844 MB), media/audio/vo-parts *.wav + *-original.* (406 MB).
