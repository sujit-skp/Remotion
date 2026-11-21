# Story 11: How Scammers Steal Your Money (plan + status)

Source: the user's production bible `howScammersStealYourMoney.md` (keep untouched; 5,912 spoken words ≈ 42 min, hook + 8
chapters, an ETHAN / PINK BRAIN skit per chapter). Template: Story 10 (`Stories/10 …/` + `src/NoSleep/`): `script-beats.md`
master → `scripts/gen-scripts.py` → `voiceover script.txt`, `skits.txt`, `Story Script.txt`; `review.md`.

## v2 — "Cybercrime Neon" (user, 2026-11-16)

### ✅ v2 FILM DONE 2026-11-19 23:45 (see the FINAL FILM lines below) — earlier note: ONLY RENDERING + QC REMAIN (2026-11-19, user near usage limit)
- Done in 4K + QC passed: Parts 1–5 (`mediav2/part01…05-v2-4K.mp4`). Part 6 4K was rendering at the stop
  (`mediav2/part06-v2-4K.mp4`; check it exists, else re-run it). All 11 parts are CODED + registered (SCV2-Part1…11, SCV2-Full).
- Stills checked: Parts 2–6 dense; Parts 7–11 at a frame every 6 s (2026-11-19): no blockers found.
- **Part 6 v2 4K DONE + QC PASSED**: `part06-v2-4K.mp4` 3840×2160 30 fps, 169.03 s (exp. 169.048), 211 MB, −23.1 LUFS,
  LRA 4.9, peak −4.4 dBFS; 57 frames looked at; P5→P6 join continuous (the pink dots mid-frame are the coral wipe starts).
- **Part 7 v2 4K DONE + QC PASSED** (queue, 21:51): `part07-v2-4K.mp4` 3840×2160 30 fps, 167.77 s (exp. 167.779), 153 MB,
  −24.0 LUFS, peak −5.2 dBFS; no black frames; 56 frames looked at; P6→P7 join continuous.
- **Parts 8, 9, 10 v2 4K DONE + QC PASSED** (queue): P8 167.67 s (exp 167.646) −23.8 LUFS peak −5.5; P9 156.73 s (exp 156.74)
  −24.0 LUFS peak −5.7; P10 151.73 s (exp 151.72) −23.7 LUFS peak −5.2; all 3840×2160 30 fps, no black frames; frames every
  3 s looked at; joins 7→8, 8→9, 9→10 continuous (P8 opens with the coral wipe dot starting — same as v1, left as is).
- **Part 11 v2 4K DONE + QC PASSED**: 181.37 s (exp 181.384), −24.1 LUFS, peak −6.8 dBFS, no black frames, frames every
  3 s looked at, 10→11 join continuous, last frame fades to dark. ALL 11 PARTS DONE (queue finished 23:08).
- **Final join running** (`renders/join-full-v2.sh`: SCV2-Full audio in 3 chunks → concat → mux, 2 s audio fade) →
  `mediav2/How Scammers Steal Your Money v2 - FULL-4K.mp4`.
- **FINAL FILM v2 JOINED (2026-11-19 23:27)**: `mediav2/How Scammers Steal Your Money v2 - FULL-4K.mp4` — h264 3840×2160
  30 fps, video 1807.80 s / AAC audio 1807.87 s (30:08), 2.24 GB, −23.8 LUFS, LRA 4.7 LU, peak −4.0 dBFS (= v1's numbers).
  Temp audio deleted by the script. Whole-film check on the FINAL file: no black stretches (blackdetect), both sides of
  all 10 joins continuous, a frame every 10 s overview looked at, last 2 s fade to dark navy. **STORY 11 v2 COMPLETE.**
  Not committed (src/ScamV2, recolor-v2.py, v2-render-queue.sh, join-full-v2.sh, render-parts --cq) — commit when asked.
  Open: hook TV slide $197 B → $442 B (pre-existing, user to decide). Parts kept in mediav2/ for re-render-only-what-changes.
- **Queue STARTED 2026-11-19** (`scripts/v2-render-queue.sh 7 8 9 10 11`): waits for Part 6, then renders 7→11 unattended.
  Check `mediav2/queue.log`; if it stopped, re-run the script with the parts still missing.
- To finish: `bash "Stories/11 howScammersStealYourMoney/scripts/v2-render-queue.sh" 7 8 9 10 11` from BazingaReality/ (waits for a
  running render, renders each part 4K --cq 13, retries once on a Chrome crash, logs ffprobe + loudness + expected length to
  `mediav2/queue.log`, 5-min GPU rest between parts). Then per part: frames every 3 s + both sides of each join (visual QC).
- Then the final join: full audio from `SCV2-Full` in ~10-min chunks (memory: full-audio-in-chunks), concat the 11 parts
  `-c:v copy`, mux, 2 s fade at the end (pattern: v1 `renders/join-full.sh`) → `mediav2/How Scammers Steal Your Money v2 - FULL-4K.mp4`,
  then ffprobe + ebur128 + whole-film frame check. Commit only when the user asks.

### ▶ RESUME HERE (2026-11-19) — PART LOOP (user, 2026-11-19): render part N in 4K → QC → if it passes start N+1's
### render (after the 5-min GPU rest) and prepare N+2 meanwhile → … to Part 11. No approval stops between parts.
- **Part 2 v2 built** (2026-11-19): `src/ScamV2/part2/ch1b.tsx` (copied, `recolor-v2.py src/ScamV2 part2/ch1b.tsx` — the script
  now takes a file list so lib/ is never remapped twice), comp `SCV2-Part2` (184.994 → 339.961 s). Neon: Paris set
  (lib/paris.tsx: wall lamp + light pool, café table rim, easel frame `star="easel"`, doorway, dark floor + pink edge;
  lib/sets.tsx Paris1925: chandelier arc + lit flames + pool, round-table rim, window `star="suitewin"`), props (DIS card,
  easel plate, headline, FOR SALE, letterhead, SCRAP/PROOF stamps, ? rings, lit bulb, envelope, whistle, brochure, $50,
  alarm bell, IQ ring); dim texts → #AAB4CC; TOP SECRET → red neon chip; bell moved 70 px right (clears the moon; Part 3
  shares KitchenView). Stars: P2A/P2B/P2C_STARS, 18 windows, 0 overlaps (`npx tsx src/ScamV2/print-stars.tsx` — add each new
  part's module to it). Checks: tsc/eslint clean, check-sfx OK, 62 stills every 2.5 s + 14 full-size, 720p test
  (720p test of 198–232 s looked at, then deleted — user 2026-11-19: no more 720p tests, straight to 4K).
- **Part 2 v2 4K DONE + QC PASSED (2026-11-19)**: `mediav2/part02-v2-4K.mp4` 3840×2160 30 fps, 154.97 s (expected 154.967),
  191 MB, −24.2 LUFS, LRA 5.0, peak −4.9 dBFS; 52 frames (every 3 s) looked at; 4K crop of the easel neon crisp; P1→P2 join
  continuous. freezedetect lists 4–7 s held shots (same story beats as v1; the star is too small for 480p detection).
- **Parts 3 + 4 prepared in code** (copy + recolor + neon + P3*/P4*_STARS, 0 overlaps): Part 3 = 339.961→503.220 s,
  Part 4 = 503.220→662.286 s; lib/callchain.tsx + DuskStreet got neon.
- **Part 3 stills checked** (66 every 2.5 s on CPU + full-size): fixes — heart/stomach arrow 70 px left (clear the moon),
  FTC/CIA archive frames y 392 (clear the signs), FTC tiles ×0.88 at y 302 (between sign and caller's hair), CIA cards ×0.9
  at y 280, x desk ∓195 (clear the CIA man's head + sign), son-photo glow green. **Part 3 4K render started** →
  `mediav2/part03-v2-4K.mp4`. Next: QC it → 5-min rest + Part 4 stills → Part 4 4K; prepare Part 5 meanwhile.
- **Parts 5, 6, 7 prepared in code** (2026-11-19, not stills-checked yet): lib/kit.tsx neon (ArchiveFrame, PhotoSlide,
  Stamp, Laptop `star="laptop"`, BrowserWin dark title bar, NumberCard); BankBranch (neon sign, glass `bankcounter`),
  SmallTown (dark plains + green ridge, moon, bank outline `townbank`, elevator) neon. Part 5 = 662.286→813.553,
  Part 6 = →982.601, Part 7 = →1150.380. Fixed recolour casualties: dark gift-card ribbon/glow, dark piggy → pink,
  Atlantis alert readable, cash bag, lit laptop glows, brown stairs → indigo. 58 star windows, 0 overlaps.
- **Part 8 prepared** (→1318.026; white title bars → dark + neon, money bags, flat-lamp star in skit 5).
- **Part 3 v2 4K DONE + QC PASSED**: `mediav2/part03-v2-4K.mp4` 3840×2160 30 fps, 163.27 s (exp. 163.259), 176 MB,
  −23.6 LUFS, LRA 5.1, peak −5.3 dBFS; 55 frames every 3 s looked at; P2→P3 join continuous; 4K neon crop crisp.
- **Part 4 stills checked** (64 on CPU + full-size): fixes — cereal box dark + green tube, scammer login title bar dark +
  white text, "“YOUR BANK”" caller title white (also in Part 5's Stair3 so the join matches). **Part 4 4K render started**
  → `mediav2/part04-v2-4K.mp4`. Loop next: QC 4 → rest + Part 5 stills → Part 5 4K → …
- **Parts 9, 10, 11 prepared in code** → ALL 11 PARTS CODED (2026-11-19). Compound (barred window `compoundwin`, door,
  desks) + HKOffice (monitor `hkmonitor`, desk; video-grid faces' eyes/mouths were light-on-skin → dark, stray peach tile →
  dark) neon; white title bars (case file, remote-access, FBI card) → dark + neon; job-ad bar; SUBSCRIBE text white.
  Ends: P9 1474.766, P10 1626.486, FILM_END 1807.870 (= v1). `SCV2-Full` registered (for the final join).
  99 star windows, 0 overlaps. Still to do per part: stills check (CPU, in the GPU rest) → 4K → QC.
- **Part 4 v2 4K DONE + QC PASSED**: `mediav2/part04-v2-4K.mp4` 3840×2160 30 fps, 159.07 s (exp. 159.066), 161 MB,
  −24.2 LUFS, LRA 4.7, peak −6.4 dBFS; 53 frames looked at; P3→P4 join continuous.
- **Part 5 stills checked** (61 on CPU + full-size). Fixes: bank-glass neon top edge has a gap over the teller's head (it ran
  through her face); "PLAY IN 3 ACTS" stage was cream (recolor kept #fbe3c4 as a skin tone) → dark theatre, dark red
  curtains + red tubes, white title, act cards neon; PSA + laptop-page title bars dark; code text readable; PIP + call-panel
  titles white. Same skin-tone leak fixed in P6 (FTC quote bg), P8 (clock wedge), P11 (video tile); dark-on-blue/dark text
  → white in P7/P8/P9/P10; white title bars → dark + cyan in P6/P7. **Part 5 4K render started** → `part05-v2-4K.mp4`.
- **Part 5 v2 4K DONE + QC PASSED**: `part05-v2-4K.mp4` 3840×2160 30 fps, 151.27 s (exp. 151.267), 283 MB, −23.5 LUFS,
  LRA 4.6, peak −6.3 dBFS; 52 frames looked at; P4→P5 join continuous.
- **Part 6 stills checked** (68 on CPU): clean. **Part 6 4K render started** → `part06-v2-4K.mp4`.
- Final join (after Part 11): like v1 `renders/join-full.sh` but from mediav2 parts + SCV2-Full audio in chunks, 2 s fade.

### (previous) RESUME HERE (2026-11-18 00:40) — Part 1 v2 APPROVED ("this is much better"); next = Part 2 v2
- Done: Part 1 v2 round 3 (calm neon, one shooting star) → `mediav2/part01-v2-4K.mp4` (details in "v2 ROUND 3 — DONE IN CODE").
- Next: Part 2 v2 (`SC-Part2` range in src/Scam), then 3 … 11, one at a time, following "Later parts" below, with the
  **neon rules that the user approved**:
  1. NeonLine tubes are static + crisp (no flicker/breathing); draw-on only when a prop appears.
  2. At most ONE shooting star on screen at any frame: tag only the hero prop of each beat (`star="id"`, add the id + pass length
     to `PASS` in lib/neonFx.tsx), list the beats in a per-scene `sparkPlan([[start, end, id], …])` and wrap the scene's `<Svg>` in
     `<SparkPlan now={now} wins={…}>`. No star on pop-ups/chips/cards, none during full-screen slide dives, and never the same
     prop twice in both halves of a ScreenThrough (two copies = two stars). Check: print the windows → 0 overlaps.
  3. Render sharp: `node ../tools/render-parts.mjs SCV2-PartN "Stories/11 howScammersStealYourMoney/mediav2/partNN-v2-4K.mp4" --4k --max 400 --cq 13`
     (from BazingaReality/). If Chrome crashes mid-render, just re-run (Part 1's 1st try died at frame ~3,900, the retry was fine).
  4. Before the 4K: stills check + a short 720p test of the busiest stretch; after: ffprobe + ebur128 + a frame every 3 s + one
     full-size crop of a neon edge.
- Open question for the user: the hook TV slide shows $197 B and then $442 B a few seconds later (pre-existing, not touched).
- Nothing committed yet (src/ScamV2, tools/render-parts.mjs --cq); commit only when the user asks.

- Ask: v1 film is done; v2 in the user's neon palette (#080B16 bg, cyan #00E5FF, blue #246BFD, purple #A855F7, pink #FF2E88,
  red #FF3B3B, green #00FFA3, secondary text #AAB4CC). Output in `mediav2/`.
- Code: `src/ScamV2/` (copy of src/Scam hook + part1 + lib; comp `SCV2-Part1` in Root). `lib/neon.ts` = neon PAL (same keys as
  core PAL); scene hex literals remapped by `scripts/recolor-v2.py` (lights → dark navy, saturated → nearest neon, browns → dark
  indigo, skin kept). Characters keep their own colours + `Rim` (light rim + cyan glow, lib/cast.tsx); PinkBrain + host rimmed.
- **Round 2 feedback (user, 2026-11-16, after the first 4K render):** the two frame pictures were only examples — NO full-frame
  border overlay; put NEON ON THE PROPS in every scene, THROUGHOUT THE STORY (lamps, screens/TVs, the globe's outer ring, pop-ups);
  texts must be readable; host never winks, a little smaller again; mouth must look like it syncs the words.
  Done: `lib/neonFx.tsx` NeonLine (draw-on, glow, flicker, running spark) on: flat floor lamp + light pool, sofa, table, every
  Window frame, wall TV bezel, globe ring + orbit, FBI bar, case-file frame, HQ screen bezel, desk lamp, desk edge, plant pot,
  binder, padlock, head-room screen/console/lever knobs, phones, every Chip (draws on with its pop), NameTag, LabCard, EraBadge,
  principle cards, method cards, news card, laptop, envelope, Lea photo frame. Dim source text (#434C69) → #AAB4CC; hand captions
  white. Host ×0.75 of v1 (`HOST_V2_SCALE`), "wink" → "happy", lip sync = visemes from the word letters (lib/host.tsx; core Host
  got an optional `mouthShape` prop — other stories unchanged).
- **Later parts:** copy partN into src/ScamV2, run recolor-v2.py on it, then add NeonLine to that part's props/sets (Paris1925,
  BankBranch, DuskStreet, SmallTown, Compound, HKOffice in lib/sets.tsx have no neon yet), stills check, render.
- Part 1 v2 round-2 render DONE 2026-11-17 00:20: `mediav2/part01-v2-4K.mp4` 3840×2160, 30 fps, 185.0 s, −23.6 LUFS, peak −4.0 dBFS,
  220 MB; 15 frames looked at (neon props, readable text, host smaller + lip sync).

### v2 ROUND 3 — DONE IN CODE (2026-11-17 ~23:55)
- `lib/neonFx.tsx`: static tubes (no breathing/flicker), tight halo (blur 0.55 × w, width 1.7 × w — user: "crystal clear, not blurry"),
  star = white dot (1.6 × w) + small glow + 6-segment fading tail (5 % of the path), eased, fades in/out; `run`/`twin`/`phase` removed.
- `sparkPlan()` + `<SparkPlan>`: star ids `lamp` `tv` `globe` `console` `binder` `hqscreen`; windows per scene in hook.tsx
  (HOOK_STARS) and part1/ch1.tsx (A_STARS, B_STARS) — 6 windows in Part 1, 0 overlaps; no star during full-screen slide dives.
- `tools/render-parts.mjs`: new `--cq <n>` (NVENC quality, default 18) + spatial AQ; Part 1 v2 4K rendered with `--cq 13`.
- **Part 1 v2 4K RE-RENDERED (2026-11-18 00:35)**: `mediav2/part01-v2-4K.mp4` 3840×2160 30 fps, 185.0 s, 352 MB, −23.6 LUFS,
  LRA 4.8, peak −4.0 dBFS; frame every 3 s + full-size crop checked (crisp). 1st try crashed in Chrome at ~frame 3,900
  (transient; those frames render fine alone) — the retry went through. 720p tests deleted. Awaiting user review.

### v2 ROUND 3 — NEON TOO BUSY (user, 2026-11-17 night) — DONE 2026-11-18
User feedback on the round-2 render (screenshots: the HQ wall-screen bezel top edge with a fat purple spark; a cyan bezel corner
with a thick white bar running down it):
- "At a time there should be only ONE, and it should be slow and smooth. As of now it looks like everything is moving."
- "The neon thing should not be a big pipe, it should be a DOT like a shooting star."
- The HQ screen spark (ss2) is "very big and very fast".

Fix plan (all in `src/ScamV2/lib/neonFx.tsx` + call sites; nothing else changes):
1. **Calm static tubes.** NeonLine draws the tube only: no breathing, no flicker. Thinner halo (blur ≈ 1 × w, halo width
   ≈ 2 × w instead of 3.2 ×, opacity ~0.5); core w unchanged, white-hot core thinner. Draw-on when a prop/pop-up appears stays
   (one-time, it is the "appear" animation).
2. **Spark = a shooting star, not a pipe.** Small bright head (dot ≈ 1.6 × w, white with a small coloured glow) + a short tail
   that fades out behind it (5–6 dash segments of falling opacity and width, total tail ≈ 4–6 % of the path). No thick dash.
3. **Slow + smooth.** One pass of the star takes ~6–9 s along its line (screens/bezels ~9 s, lamps ~6 s), eased in/out, fading in
   at the start and out at the end of its pass — never a hard loop.
4. **Only ONE star on screen at a time.** Remove `run` loops and `twin` everywhere. Add a spark director: NeonLine gets an optional
   `spark?: readonly [start, end]` (absolute voice seconds) and only draws its star inside that window. Each scene/set assigns
   windows in turn from one list per scene (e.g. `sparkSchedule(sceneStart, sceneEnd, ["lamp", "tv", "window", …])` → one
   prop at a time, ~7 s pass, ~3–5 s rest in between), so at most one star moves in any frame. Pop-up chips/cards get no
   running star (their draw-on is enough); the spark goes to the hero prop of the beat (lamp in the opening shot, TV bezel while
   it shows the money slides, globe ring on the $442 B slide, HQ screen while Trump presents, lever console in the head room).
5. **Check before render:** a contact sheet every 2 s + a short 720p test of 0:00–0:30 and the HQ stretch (~1:00–1:20) to see
   the motion, then the 4K render with `node ../tools/render-parts.mjs SCV2-Part1 "Stories/11 howScammersStealYourMoney/mediav2/part01-v2-4K.mp4" --4k --max 400 --force`
   (from BazingaReality/), then ffprobe + ebur128 + frames, delete the 720p test.

## ✅ STORY 11 FILM COMPLETE (2026-11-13, 14:10)
- **Final film**: `media/videos/How Scammers Steal Your Money - FULL-4K.mp4` — h264 3840×2160, 30 fps, 1807.80 s video / 1807.87 s AAC audio (30:08), 928 MB, −23.8 LUFS integrated, LRA 4.7 LU, true peak −4.0 dBFS. Built by `renders/join-full.sh` (audio in 3 chunks, edges 0 / 19869 / 39541 / 54236; leftovers deleted).
- **Whole-film check on the FINAL file**: a frame every 3 s (603 frames, 11 sheets) looked at — no black/broken frames, joins continuous, last 2 s fade to black.
- **Shorts (2026-11-13 afternoon, user: "move ahead")**: scripts `shorts/sN/script.txt` (hooks 81/80/80; Eiffel Tower, Arup deepfake call, Hanes bank CEO; user: "sounds ok"), Andrew HD VO (146–159 wpm, no dropouts), Story 10 pipeline copied to `shorts/scripts/` (build_vo 40 s cap → music → mix −14 LUFS → render.mjs), code `src/ScamShorts/` (s1–s3 + covers.tsx), covers `media/images/shorts/short1–3-8K.png` (drawn, no Flow), `## SHORT 1–3` in Package.md (IG captions 1,929/1,908/1,916). **All 3 Shorts DONE + verified**: `media/videos/shorts/SC-Short1-3-4K.mp4` 2160×3840 30 fps, 38.68 / 37.52 / 38.13 s, −14.5 / −14.2 / −14.2 LUFS, peak −0.8/−0.8/−0.9 dBFS; frames every 3 s looked at on the final files.
- **Package**: `Package.md` + 5 thumbnails (8K) + 4 community cards — done (see 0a). **Not done**: not committed (commit only when the user asks). Known minor: Part 8's first 1–2 frames show the coral wipe dot starting (continuous, left as is).

## ▶ RESUME HERE (updated 2026-11-13, 01:10) — READ "0 · TONIGHT" FIRST, then the whole block

### 0a · 2026-11-13 day session (user: "finish the whole film, don't stop, one by one")
- Renders: queue `2 3 4` started 11:21 (Part 4's 01:01 re-render had died at frame 401 → its MP4 predates the join fix, so it is re-rendered too); Part 5 queued to follow automatically.
- Part 5 registered (`SC-Part5`, 662.286 → 813.553) and checked: stills every 2 s + join (P4 last = P5 first ✓). Fixes: reversed ramp in LaptopSlide (crashed from 764 s); Part 5 images were NOT hard-linked → ALL 43 archive + 10 Flow stills now linked into `public/scam/`; Brain's thought cloud moved off Ethan's head; laptop zoom 2.5@1570 → 2.0@1440 (Ethan's face was half cut + set edge strip); zoom-1.4 keys fx 1240 → 1230; stair laptop x 1660 → 1560 (cut at the edge); bottom chips x 960 → 1200 and "IT LOOKS LIKE PROOF" fades before the pull-out. tsc/eslint clean, check-sfx OK (292 cues).
- **Parts 2 + 3 re-rendered** (11:38 / 11:54): part02 3840×2160 30 fps audio 154.97 s −24.2 LUFS; part03 163.27 s −23.6 LUFS; frames at all 9 fix points looked at in the MP4s ✓.
- **Part 6 built + checked** (`part6/ch4b.tsx`, `SC-Part6`, 813.553 → 982.601): stills every 2 s + full-size props; fixes in the check: pop() with -1e9 hangs (spring is stepped frame by frame → use a settled past time), callers framed in their panels, puzzle halves meet, magnifier on the seal, blank slides filled, Brain's card in its hand; `slam` family added to sfx.ts (slam-synth…2). tsc/eslint clean, check-sfx OK (360 cues). Queued after Part 5.
- **Part 7 built + checked** (`part7/ch5.tsx`, `SC-Part7`, 982.601 → 1150.380): Whitty card (no stage labels — model cut in review), calendar weeks, wrong-number chat (dive), Flow s07 + s08 on the HQ screen only, the app dive (TESTED, backstage typing, frozen, near-win), Hanes case card → Elkhart street (jars, 11 wires $47.1 M, neighbour says no and walks off, CLOSED, 24+ YEARS). tsc/eslint clean, check-sfx OK (419 cues). Queued after Part 6.
- **Part 8 built + checked** (`part8/ch6.tsx`, `SC-Part8`, 1150.380 → 1318.026): skit 5 (two-dollar fortune), UNDO/SEND, PAGE SIX, getaway→maze, three roads, Western Union 1920 (hi-res linked as western-union-1920-hires.jpg), mule dive (own look: bald + glasses, mustard), gift codes resold, Griffin & Mei card, ledger 4,000+, AT LEAST $75 B, Tether (CEO disputed — chip, no invented quote), Tron/wallets/cash dive, police + two traps, recovery ad (title flips to SAME SCAMMERS — mask idea dropped: it touched the face), FTC 1937 photo. check-sfx OK (484 cues). Queued after Part 7.
- **Part 9 built + checked** (`part9/ch7.tsx`, `SC-Part9`, 1318.026 → 1474.766): shame (AARP bars on a 100 % scale), iceberg (FTC ≈ $196 B), skit 6 (Agent Cyber Sherlock, handwriting card), 2 a.m. phone, PAGE SEVEN, hoodie → Flow s09, raided scam farms Bamban + Manila-3 (framed), compound dives (prisoners; job ad, passport, LOCKED, report words — no violence drawn), UN Geneva photos + ≥120,000 / ≈100,000, split screen (worker holds a SCRIPT sheet), AI machine, UNODC +600 % with TED 2019 photo, 10 shops, audio-deepfake diagram, McAfee 3 s → 85 %, voicemail, cloned family voice + FEAR lever. Skits 5 + 6: Ethan moved to x 930 (the floor lamp touched his head). check-sfx OK (539 cues). Queued after Part 8.
- **Part 10 built + checked** (`part10/ch8.tsx`, `SC-Part10`, 1474.766 → 1626.486): HK skyline (framed) → Arup case card → video-conference photo captioned "NOT THE ARUP CALL" (year unknown → no year) → Flow s10 → HK office dive (glitch, 15 transfers / 5 accounts, HK$200 M ≈ US$25 M, checked with head office) → Greig quote card → skit 7 (screen Brain with a tie) → FAKE ×4 → PAGE EIGHT → ledger trail → ≈ $8 M recovered → Interpol HAECHI V → after/before → alarm → decide now (strike-through + Ethan's plan) → three cards. check-sfx OK (594 cues). Queued after Part 9.
- **Part 11 built + checked** (`part11/ch8b.tsx`, `SC-Part11`, 1626.486 → FILM_END 1807.87 = voice end 1805.87 + 2): rule 1 (who calls, hang up, ten minutes, rotary phone + card back, two 1922 switchboards, every scam ✗), rule 2 dive (equation, teller/pocket/family ✗, gift card/crypto/gold/cash ✗, remote access CLOSE), rule 3 (FBI photo + tip, purple pancake / disco walrus, the clone can't answer, second pair of eyes, Exeter), skit 8 (whiteboard), close (shoe box, 4 levers, 4 steps, human not foolish, strings, PLAYBOOK padlock, Story 07 + 09 posters from public/scam/posters/, rules + SUBSCRIBE), last 2 s fade to black in the picture. `SC-Full` added for the audio. check-sfx OK (659 cues). Queued after Part 10.
- **Renders verified so far**: part04 159.07 s −24.2 · part05 151.27 s −23.5 · part06 169.03 s −23.1 · part07 167.77 s −24.0 · part08 167.67 s −23.8 LUFS (all 3840×2160, 30 fps, audio); joins 3→4, 4→5, 5→6, 6→7 identical; 7→8: a tiny coral wipe dot shows on Part 8's first 1–2 frames (MatchFill drawn from PART7_END; not re-rendered).
- **Package ready (before the join)**: 5 thumbnails `media/images/thumbnails/thumb1–5-8K.png` (7680×4320; code `src/Scam/thumbs.tsx`), 4 community cards `media/images/community-post/card1–4.png` (2160×2160), `Package.md` (5 title+thumbnail pairs linted 98–100, description ≈ 4,020 chars, 7 timestamps computed from the VO word times, all 26 archive credits, ai-content: yes, 20 comments + 20 replies, community caption + poll). Claims checked against the voiceover script (fixed: Lustig did NOT sell it twice; Loewenstein = "visceral factors").
- **Join bug found + fixed (13:20)**: part09's first frame was ~40 % into the crossfade to the shame slide (a slide fading in before the cut exists only in the next part's stack → jump). Same on 9→10 (HK photo). ShameSlide → T.shame+0.5, HkPhoto → T.oneCall+0.5; stills either side of 8/9, 9/10, 10/11 now match. The running Part 10 render was stopped; queue now: 11 (13:21) → 9 → 10 (bsxjynjf7 waiter). Rule for new parts: the first new slide's fade (at − 0.45) must start after PARTn−1_END.
- **ALL 11 PARTS RENDERED (13:55)**: part09 156.73 s −24.0 · part10 151.73 s −23.7 · part11 181.37 s −24.1 LUFS (new 9/10 with the join fix); joins 8/9, 9/10, 10/11 match in the MP4s. Join started ~13:57 (`renders/join.log`).
- **Then**: `bash "Stories/11 howScammersStealYourMoney/renders/join-full.sh"` (from BazingaReality/; audio in 3 chunks) → whole-film stills check on the final file → thumbnails + Package.md (ai-content: yes).

### 0 · TONIGHT (2026-11-13 ~01:00) — user went to sleep; NOTHING is rendering
**User feedback on the rendered Parts 2 and 3 (user: "how can you make these mistakes", "don't make these type of mistakes").**
All fixed in code + checked in stills (full size where it was a prop); **Parts 2 and 3 must be RE-RENDERED** (their MP4s
are now out of date). Part 4 rendered fine with the current code and stays.
| # | where (part time) | problem | fix (file) |
|---|---|---|---|
| 1 | Part 2 0:15 (abs ~200 s) | Lustig's newspaper = a flat card on his lap, hands clasped in the middle, tie drawn ON TOP of the paper | core `Toon` new optional `holdSpan` (hands grip the item's sides; default 16 = unchanged everywhere else); `Newspaper` (open broadsheet, masthead, fold) held with `holdSpan={74}`, lowered below the chin (`part2/ch1b.tsx`); `cast.tsx`: Lustig/Poisson/Dealer/Hanes draw no tie while `hold` is set |
| 2 | Part 2 0:15 | "TOWER REPAIRS COST A FORTUNE" card touched the top hat | card scaled 0.8 and moved to (560, 262) — clear of the hat and the PARIS badge |
| 3 | Part 2 1:27 (abs ~272) | "≈ 70,000 FRANCS (one account)" chip covered the dealers' heads; lowercase looked odd | chip y 400 → 235 (above the hats), text "≈ 70,000 FRANCS · ONE ACCOUNT" |
| 4 | Part 2 1:31 (abs ~276) | Poisson's paper hung behind/over his head, tie over it | same `Newspaper` + `holdSpan` as #1 |
| 5 | Part 2 2:31 (abs ~336) | the "IQ" badge sat on the window over the frame bars | IQ moved to the plain wall right of Ethan (1410, 440); the scammer's dashed arrow now hops over it from the right to the bell |
| 6 | Part 3 2:33 (abs ~493) | "!" drawn on Friend's face | "!" moved beside her (1060, 400) |
| 7 | Part 3 2:35 | "phew…" text on her hair | speech bubble left of her head (`Speech`, tail to her mouth) |
| 8 | Part 3 2:37 | "YES ✓" box sitting on her head | speech bubble "Yes, sure!" left of her head |
| 9 | Part 3 2:37 | the stranger held a blank rectangle | a real clipboard (board, metal clip, paper with lines), tilted in the hand |
Checked: stills 203/276/335.5/336.5 (Part 2) and 491.5–499 (Part 3) looked at; newspaper + clipboard at full size; tsc + eslint
clean; check-sfx OK (227 cues). Part 4: `parts/part04-4K.mp4` 3840×2160, 30 fps, audio, 159.07 s, −24.2 LUFS.
**Lesson (apply to every new part):** before calling a part checked, look at EVERY still for (a) text/chips/bubbles touching a
head or face, (b) held props: hands at the prop's sides, prop below the chin, nothing (tie, text) drawn over it, (c) badges/icons
sitting on window frames or other props. Contact sheets are not enough for held props — full size.

**Tomorrow, in order:** 1) re-render Parts 2 and 3: `bash "Stories/11 howScammersStealYourMoney/renders/render-queue.sh" 2 3`
(from BazingaReality/, background) — only when the user says so; 2) finish building Part 5 (below), then 6–11 (no renders until the
user asks).

**Part 5 status (in progress, NOT registered yet):** `src/Scam/part5/ch3b.tsx` written (661.9 → 813.55, PART5_END =
mid-pause before "Act two"), uses the new shared `src/Scam/lib/kit.tsx` (HQStage = HQ + slide stack on the wall screen + dives;
PhotoSlide framed archive photo + credit; FlowSlide with "Illustration · AI image"; Laptop, Stamp, NumberCard). `part4/ch3.tsx`
now exports `Staircase` (+ optional `hideCallAt`, default off = Part 4 unchanged), `STEP`, `stepTop` so Part 5 opens on Part 4's
last frame. tsc/eslint clean. NOT done yet: register CH3B in `compositions.tsx`, stills every 2 s + transitions + the join
still at 661.95, full-size checks (knitting teller, bill stacks, yarn antenna, cash bag, laptop on its stand at the kitchen
table, picture-in-picture caller). Images placed in Part 5: Flow s04 (teller), s05 (pop-up); archive fbi-hq-dusk, phishing-bank.
**Cut plan for the rest** (all ≤ 3 min, cuts in pauses): P5 661.9→813.55 · P6 →982.60 (before "To see how the fattening") ·
P7 →1150.38 (before skit 5) · P8 →1318.03 (before "The second trap is shame") · P9 →1474.77 (before "And then there's one
video call") · P10 →1626.49 (before "Rule one") · P11 →1805.94 + 2 s fade (FILM_END = voice end + 2, like Story 10).


Start a new session with: *"Continue BazingaReality Story 11 (Stories/11 howScammersStealYourMoney). Read BazingaReality/CLAUDE.md, then
plan.md "RESUME HERE" and follow it."* Work from `BazingaReality/`. One builder only (no parallel agents). Don't stop between parts:
build part N while part N−1 renders (user, 2026-11-12). 4K renders. Voice, look sheet, hook: all approved — no approval stops.

### 1 · Where things stand
| part | span (s) | content | code | status |
|---|---|---|---|---|
| 1 | 0 → 185.0 | hook + turn + Ch 1 to "…parts of being human." | `src/Scam/hook.tsx`, `part1/ch1.tsx` | **DONE** `media/videos/parts/part01-4K.mp4` (v2: user fixes) 3840×2160, 185.0 s, −23.6 LUFS |
| 2 | 185.0 → 339.96 | Lustig, Paris 1925 (easel photos) + skit 1 + kitchen alarm bell | `part2/ch1b.tsx`, `lib/paris.tsx` | **FIXED 2026-11-13 (see §0) → RE-RENDER** (old `parts/part02-4K.mp4` outdated) |
| 3 | 339.96 → 503.22 | Ch 2: the call, Loewenstein (head room), Cowles call chain, Dolinski & Nawrat | `part3/ch2.tsx`, `lib/callchain.tsx` | **FIXED 2026-11-13 (see §0) → RE-RENDER** (old `parts/part03-4K.mp4` outdated) |
| 4 | 503.22 → 661.9 | shoe box, dusk hand-over, skit 2, panic burns out, Ch 3 to step 2 (staircase) | `part4/ch3.tsx` | rendered 159.07 s / −24.2 LUFS, then the join 3→4 showed the shoe box already 30 % in on frame 1 → fixed (crossfade starts after A0) → **re-rendering** (queue.log) |
| 5 | 661.9 → 813.55 | Ch 3 step 3 (inside job, teller, inoculation, FBI warning), skit 3 (707.2), Ch 4 "Fake the proof" (743.2) to the edited bank page | `part5/ch3b.tsx` | checked 2026-11-13 (§0a) → **queued** |
| 6 | ~820 → ~985 | Ch 4 rest (Phantom Hacker…), skit 4 (901.8), Ch 5 "Fatten the pig" (938.2) open | `part6/ch4b.tsx` | checked 2026-11-13 → **queued** |
| 7 | ~985 → ~1150 | Ch 5 (pig butchering, Shan Hanes / Elkhart) | `part7/ch5.tsx` | checked 2026-11-13 → **queued** |
| 8 | ~1150 → ~1300 | skit 5 (1150.7), Ch 6 "Move the money" (1184.7) | `part8/ch6.tsx` | checked 2026-11-13 → **queued** |
| 9 | ~1300 → ~1534 | Ch 6 end, skit 6 (1345.1), Ch 7 "The factory behind the phone" (1374.6: compounds, Arup deepfake) | `part9/ch7.tsx` | checked 2026-11-13 → **queued** |
| 10 | ~1534 → ~1680 | skit 7 (1534.0), Ch 8 "Three rules" (1573.8) | `part10/ch8.tsx` | checked 2026-11-13 → **queued** |
| 11 | ~1680 → 1805.87 | Ch 8 end, skit 8 (1736.5), ending | `part11/ch8b.tsx` | checked 2026-11-13 → **queued** (2 s fade in the picture) |

Exact cut = the middle of the pause between two sentences: `export const PARTn_END = (endOf("last words", A0) + at("next words", A0)) / 2;`
(see the end of each part file). Check the queue: `renders/queue.log`; each render `renders/partNN.log`. If a render was
killed, delete the `media/videos/parts/parts/partNN*` leftovers and re-run it.

### 2 · How a part is built (copy part4/ch3.tsx as the template)
- `const A0 = PREV_PART_END; const T = { name: at("spoken words", A0), …, end: endOf("…", A0) }` — every beat on a word
  (`src/Scam/lib/words.ts`; voice timings `src/Scam/lib/voiceover.json` = the story's `voiceover.json`, hard link).
- Scenes = `SceneDef[] { from, to, C }` exported as `CHn_SCENES`, cues as `CHn_SFX`; register both + `part("SC-PartN", …)` in
  `src/Scam/compositions.tsx` (Root.tsx already maps `SC_COMPS`).
- **Seamless joins:** the first frame of part N must equal the last frame of part N−1 — reuse/export the previous view
  (e.g. Part 4 draws Part 3's `GapSlide` under its first slide; Part 5 must start on Part 4's staircase `Staircase call`
  at full screen). Check a still at PREV_END + 0.05 s.
- **Sets** (all in `src/Scam/lib/`): `hq.tsx` HQ = Trump's desk + PLAYBOOK `Binder` (tab n lights) + the big wall `SCREEN`
  (slides are drawn in 1920 × 1080 design space, scaled onto it); `sets.tsx` Flat (sofa/kitchen table; `dusk`), HeadRoom
  (levers TRUST FEAR HURRY GREED KINDNESS + small screen at 664,212 592×256), BankBranch, DuskStreet (`noCar`), SmallTown
  (Kansas: HEARTLAND BANK), Compound, HKOffice (2×2 video grid, `glitch`), HostOffice, Paris1925; `paris.tsx`;
  `callchain.tsx`. Cast `cast.tsx` (Ethan, Cowles, Hanes, Neighbour, Employee, Teller, Caller n, Worker n, Guard, Friend,
  Dealer n, Lustig, Poisson, `NameTag`, `Headset`), `PinkBrain.tsx`, host `host.tsx` (`HostLive`, mouth from the VO).
- **Transitions** (`transitions.tsx`): `ScreenThrough` (dive into / out of the HQ screen; inner = the full-frame slide),
  `HeadDive` (into a head → HeadRoom), `MatchFill` (coral/sepia wipe: `fill` then `mode="reveal"`). Pattern for slide runs:
  `DIVES = [{in, out}]` + `ScreenThrough` (see part1 `SceneB`, part4 `SceneC`). Camera = `SafeShot` keys `[t, zoom, fx, fy]`.
- **Sets without bleed** (Flat, HeadRoom, DuskStreet — 1920 wide): keep fx ≤ 1920 − 960/zoom and fy ≤ 1080 − 540/zoom
  (a pale strip showed in Part 2's kitchen at fx 1340 / z 1.35 — fixed to 1200).
- Labels: `Chip`, `Txt` (no `opacity` prop — wrap in `<g opacity>`), `EraBadge` (chapter pill, e.g. "PAGE FOUR · FAKE THE
  PROOF"). Pop-ins use the damped `pop` from `part1/ch1.tsx` (no wobble — user: "texts are shaking"); `Svg` has
  textRendering=geometricPrecision.

### 3 · User rules for this film (2026-11-12/13)
- **Trump in many scenes, not all**: he presents at HQ (desk/screen) and beside framed archive photos; story scenes, skits,
  head rooms and slide runs play full screen without him.
- **Archive photos never full screen**: framed (HQ screen with Trump, easel, wall frame, `ArchiveFrame` in part3) + name plate
  + credit from `media/archival-credits.json`. Flow stills: captioned "Illustration · AI image".
- **Use ALL the archive + Flow images** (list in §5). No "?" glyphs on characters/props; no text cut at a prop's edge; no
  invented labels (e.g. the 14 fraud types are numbered cards, not made-up names). Transitions ~1.2–1.6 s (not fast).
- Characters never mouth-talk (skits are voiced, no mouths); the Brain is the user's Pink Brain.

### 4 · Quality gate per part (mandatory, in this order)
1. `npx tsc --noEmit -p .` (ignore the old TrickBrain3 error) · `npx eslint src/Scam` · `npx tsx src/Scam/check-sfx.tsx` (must
   say OK; a sound used twice needs a 3+ family — `phone-buzz`, `notification`, `heartbeat` are already used once each).
2. Stills: `npx remotion bundle src/Scam/part1/entry.tsx --out-dir=<scratch>/b`, then
   `SCALE=0.35 OFFSET=<part start> node scripts/stills.cjs <scratch>/b SC-PartN <dir> t1 t2 …` (absolute seconds; a frame every
   2 s + every transition); tile 12 per sheet with `python -I -X utf8 "Stories/11 howScammersStealYourMoney/scripts/tile-stills.py" <dir>` (writes sheetNN.png) and LOOK at every sheet. Then full size (SCALE 0.5)
   for every new prop/pose. Fix → re-check the changed shots. Misses found so far: hats/ties not following a seated body
   (fixed in cast `bodyDy`), accessories not fading, overlapping chips, crowded characters, tiny text, set edge showing.
3. Render: `bash "Stories/11 howScammersStealYourMoney/renders/render-queue.sh" N` (from BazingaReality/, background).
4. After render: `ffprobe` (3840×2160, 30 fps, audio, length = span) + `ebur128` (≈ −24 … −23 LUFS). Log the numbers here.
5. When all 11 are done: join (pattern `Stories/10 …/media/videos/join-full.sh`; full audio in ~10-min chunks; 2 s fade at
   the end), whole-film stills check on the final file, then thumbnails + Package.md (`ai-content: yes`) + Shorts on request.

### 5 · Images (user: "use all the archive and Google Flow images")
**User, 2026-11-13: "lets use what we have or we can generate some video as well from flow if needed".** No more downloads —
build with the 41 archive + 10 Flow images on disk. Where a beat really needs it, short Flow VIDEO clips are allowed for
this story (exception to the channel's 2026-10-24 "no AI video" rule): write the prompts into prompts.txt ("Video:" lines,
16:9, 8 s, generic people only), tell the user, and build the part with the still in place so the clip can drop in later
(framed like the stills, captioned "Illustration · AI video"). Package then keeps ai-content: yes.
Hard-link each into `public/scam/archival/` or `public/scam/flow/` before use (`ln -f`).
- Used: archival exeter-plaza, fbi-hq-2024, paris-expo-1925-night, lustig-1931, eiffel-1925-night, lustig-1935,
  lustig-counterfeit-10, alcatraz-1934, ftc-building, cia-hq-aerial, ssn-card-modern (11/41) · Flow s01 shoebox, s02 suite,
  s03 phone (3/10).
- Planned: Part 5 — Flow s04 bank counter (teller), fbi-hq-dusk (FBI warning), s05 laptop warning + phishing-bank (Ch 4);
  Part 6 — s06 gift cards, secret-service-counterfeit-tools / western-union-1920 if a beat fits; Part 7 — s07 bedside chat,
  s08 trading app (+ Elkhart photos if the user downloads them); Part 8 — bitcoin ATM if downloaded, ftc-apex-1937;
  Part 9 — s09 compound, bamban + manila scam farms, un-geneva / -council (OHCHR figure), hk-skyline-night, s10 deepfake call,
  video-conference, deepfake-ted2019, audio-deepfake-detection; Parts 10–11 — rotary-phone, switchboard-1922 / -woman (call
  back on a number you know), fbi-hq-dusk. Lustig/Paris extras (rain, rue Richer, bookshop, expo overview / invalides,
  vienna-1925, eiffel-1888 / lightning-1902, alcatraz ship / map, lustig mugshot / full / death cert) → Shorts, thumbnails or
  community cards if they don't fit the film.
- Missing (rate-limited): links in `media/archival-links.md`. The user offered to download the critical ones (Elkhart,
  KK Park, Shwe Kokko, bitcoin ATM, IC3 seal) — check `media/images/archival/` for new files, then run
  `python -I -X utf8 scripts/fetch-archival.py "<story folder>"` to record their credits.

## (older) ▶ RESUME HERE — STATUS 2026-11-12 (late night): VO DONE, HOOK SAMPLE 720p WAITING FOR THE USER
- VO: `media/audio/voiceover.wav` 30.10 min, 4,878 words, narrator 161 wpm overall (seg0 158, seg1 166, seg2 165, seg3 176,
  seg4 151, seg5 155, seg6 159, seg7 160, seg8 182 — seg3 + seg8 run fast; voices stay at 1×, so only a script trim would
  slow them). Dropout check clean on all 17 parts. seg6 dropped sentence-final words 3× → two lines rephrased (facts
  unchanged): "…one video call that cost a company about twenty-five million dollars of its own money." and "The truth only
  came out later, when the employee checked with the company's head office about it." One zero-length "a" (688.4 s, "have a
  name") is inside continuous speech (−21 dB), not a dropout. Hard links: `public/audio/scam-voice.wav`,
  `src/Scam/lib/voiceover.json` (→ story `voiceover.json`).
- Code: helpers copied from src/NoSleep into `src/Scam/lib/` (view, transitions, ui, bits, host, places) + `src/Scam/sfx.ts`
  (`rotate11`). Hook = `src/Scam/hook.tsx` (0 → "…for a living.", 14.08 s; one continuous scene in Ethan's flat: sofa +
  buzzing phone + "$50,000?" → wall TV switches on (Flow s01-shoebox, hard-linked `public/scam/flow/`) → ScreenThrough into
  the photo, "5 HOURS" → handwritten question → pull back out, TV shows Cowles' case card, Trump points). Sample entry
  `src/Scam/sample.tsx` (SC-Hook). tsc + eslint clean.
- Hook sample v2 (user: "transitions little fast", "texts are shaking", "at least 30 s"): glide 1.75 s / dive 1.6 s / pull-out
  1.4 s; Svg textRendering=geometricPrecision + well-damped pops (no wobble); runs to "…something stranger." (36.5 s): TV
  shows FBI HQ photo (fbi-hq-2024, CC BY 2.0 ajay_suresh, framed on the TV, Trump beside it) + bar to $20.9 B + RECORD, then
  globe + $442 B (GASA 2025 estimate), then back to Ethan: thought cloud CARELESS PEOPLE ONLY, crossed out. File
  `media/videos/hook-720p.mp4` 1280×720, 30 fps, 36.52 s, −24.7 LUFS, SFX under the voice. Waiting for the user.
- Archival: 41 of 92 downloaded (Wikimedia rate-limited; user: "41 is good"). Remaining links in `media/archival-links.md`.
- Archival (user, 2026-11-12: "get at least 50–100 media"; copyrighted news photos OK per user, kept short + credited):
  `scripts/fetch-archival.py` now lists ~90 Commons items (Lustig, Paris 1925, Alcatraz, agencies, gift cards, crypto ATMs,
  Elkhart KS, scam compounds Myanmar/Cambodia/Philippines, Hong Kong, deepfake) + 7 videos → `media/videos/archival/`.
  Credits from each file page → `media/archival-credits.json`.

## (older) STATUS 2026-11-12 (later): SCRIPT OK'D, LOOK SHEET READY, FLOW PROMPTS WRITTEN
- User: "story look good" (script approved). User gave `refImg/Brain.png` → new Pink Brain in that style:
  `src/Scam/lib/PinkBrain.tsx` (cauliflower lobes, dark-magenta folds, white sticker rim via feMorphology filter, big oval
  eyes, moods neutral/happy/worried/scared/wince/shock/smug/panic, glasses, lab coat, sweat; `pinkHandAt()` for props).
- Look sheet in `media/images/preview/`: `brain-sheet.png`, `cast-sheet.png`, `close-up.png`, `set-1…9.png`
  (code `src/Scam/castSheet.tsx` comps SC-Cast / SC-Close / SC-Sets, `src/Scam/brainSheet.tsx`; cast `src/Scam/lib/cast.tsx`,
  sets `src/Scam/lib/sets.tsx`). Ethan new look: sky-blue shirt, curly black hair, oval face, sand trousers.
- `prompts.txt`: 15 Flow scenes, all 16:9 — 1–10 film stills (shoe box, 1925 hotel suite, ringing phone, bank counter,
  red-warning laptop, gift cards, 2 AM chat, trading app, compound, deepfake call), 11–15 long-form thumbnails following the
  bible's thumbnail research (photoreal face / phone screen, warm skin vs cyan glow on near-black, left 40 % empty for a
  2–3 word label). Shorts covers (9:16) later.
- 2026-11-12: user fixes → seated pose (chair/table at Toon seat + elbow height), beard follows the head shape (core
  `beardPath`); **look sheet OK'd** ("its good"). Flow extension loaded: `node tools/flow-load.mjs "<story>" --to
  media/images/flow` (15 scenes, 16:9) → downloads land in `media/images/flow/`. After the batch: check + Gemini-mark clean,
  delete originals, `node tools/flow-load.mjs --reset`, rename prompts.txt → prompts-film-thumbs-done.txt.
- 2026-11-12: **Flow images DONE + cleaned** → `media/images/flow/` (s01-shoebox … s10-deepfake-call, thumb1-shock-man,
  thumb2-shoebox-handover, thumb3-incoming-call, thumb4-deepfake-woman, thumb5-banker; 2752×1536 JPG). The helper server
  didn't move them; moved by hand from Downloads (folder removed). Gemini mark removed with `tools/gemini-dewm.py --flow`
  (new preset: 48 px star, 89 px margin, alpha 0.34 + interior/ring matching for JPEG; corner crops of all 15 checked),
  watermarked originals deleted, extension reset + `story_data.js` restored, `prompts.txt` → `prompts-film-thumbs-done.txt`.
  Note: thumb2 (hand-over) shows a taped box, no cash visible; s06 gift-card counter keeps a faint trace of the mark at 2×.
- 2026-11-12: user: "andrew-hd always" (saved in memory + root CLAUDE.md: never ask the narrator voice again). Skits =
  Story 10 cast (Ethan Brian HD, Brain Davis HD +8%). VO building: `python -X utf8 scripts/build-vo.py` (log
  `media/audio-build.log`) → `media/audio/voiceover.wav` + `voiceover.json` + `voiceover.srt`.
- Archive photos (`scripts/fetch-archival.py` → `media/images/archival/`, credits `media/archival-credits.json`):
  lustig-1931 (US DOJ ID photo, PD; use the front-facing left half for PersonIntro), eiffel-1925-night (Rijksmuseum CC0,
  1925 postcard), alcatraz-1934 (NARA aerial, PD).
- 2026-11-12 night: seg1 lost words 3× ("…the alarm.", "…the back window.") → both lines rephrased in script-beats.md, scripts
  regenerated, `build-vo.py --redo seg1` running (background). At hand-off seg0–seg4 done, seg5 re-recording; seg6–8 + skits
  1–8 still to come. **On resume: check `media/audio-build.log`**. If `media/audio/voiceover.wav` is missing, just re-run
  `python -X utf8 scripts/build-vo.py` from the story folder (it re-uses finished parts). If a part fails 3×, rephrase the
  named line in script-beats.md → `python -I -X utf8 scripts/gen-scripts.py .` → `build-vo.py --redo segN`.
- NEXT: check VO (wpm 140–160, dropouts, words around joins) → hard-link into public/ → `src/Scam/` voice.ts + words.ts →
  hook sample 720p for the user. Then build-vo.py → hook sample (720p) → parts.

## (older) STATUS 2026-11-12: STORY REVIEW DONE
- `review.md` written (bible 58 → v1 88.6; hook 40 → 86 STRONG). Master `script-beats.md` → `scripts/gen-scripts.py` →
  `voiceover script.txt` (4,422 words, 232 lines), `skits.txt` (8 skits, 469 words), `Story Script.txt`. Estimate ≈ 33.4 min.
- Decided: FBI figures updated to the 2025 IC3 report; Ethan + Pink Brain names kept from the bible (new Ethan look).
- **Waiting for**: the user's OK on the full script + voice choice (narrator; skit voices for Ethan / Pink Brain).
- Then: `scripts/build-vo.py` (copy Story 10's, dropout check, 140–160 wpm) → look sheet (Ethan, Pink Brain, Lustig, Poisson,
  Cowles, Hanes, Arup employee, scammers, teller, host; sets: Trump's office + PLAYBOOK, Ethan's flat, 1925 Paris hotel, bank
  branch, compound) → user OK → hook sample.

## (older) ⏸ STOPPED 2026-11-11 (user: usage limit, "stop")
Done so far: read the bible, voice file, yt-script rules; fact check by web search (results below). **Nothing written yet**:
no hooks scored, no `review.md`, no `script-beats.md`, no voiceover.

Next steps, in order:
1. Hooks: bible hook + 5 new ones → `python -I -X utf8 tools/yt-skills/yt-script/hookscore.py hooks.txt`; target 80–90, natural.
2. Finish the open fact checks (list below), then write `script-beats.md` (one beat per line + ON SCREEN notes; fix the facts
   below; plain spoken words; fix the stray "八" in Ch 2 and the "eventhough" / "extraordinary.Because" typos).
3. `review.md` (before/after score table, hooks, fact fixes, sources) → generate the VO scripts.
4. **Show the full VO script and wait for the user's OK**, and ask which voice (Andrew HD usual) → then the normal pipeline
   (VO → look sheet OK → hook sample → parts → …).

## Fact check so far (web search 2026-11-11; secondary sources unless noted)
**Confirmed**
- FBI IC3 2024 report: 859,532 complaints, $16.6 B (+33 %), investment fraud $6.57 B, BEC $2.77 B (21,442 complaints), tech
  support $1.46 B. **A newer 2025 report exists (April 2026): 1,008,597 complaints, $20.877 B, investment $8.6 B, crypto
  $11.4 B, AI-related ≈ $893 M** → decide: update the script to the 2025 figures (more current) or say "in 2024".
- GASA Global State of Scams 2025: 46,000 adults, 42 markets, 57 % met a scam, 23 % lost money, $442 B (an estimate).
- Phantom Hacker: IC3 PSA dated 29 Sept 2023 (three phases: tech support → financial institution → government); FBI San
  Francisco advisory ≈ 3 Oct 2023; Robert Tripp quote "The criminals are using the victims' own attentiveness against them"
  (from news reprints). Almost half the victims were over 60 (66 % of losses).
- Arup: Jan 2024, Hong Kong, 15 transfers, HK$200 M (≈ US$25 M), five accounts, deepfake CFO + colleagues on a video call,
  found out on contacting head office. Rob Greig (WEF interview): "technology-enhanced social engineering", no systems
  compromised. Reports differ on the employee's gender → say "the employee".
- Shan Hanes: 11 wires May–July 2023, $47.1 M, 293 months (Aug 19 2024), also took from a local church, an investment club
  and his daughter's college savings; bank closed 28 July 2023; FBI recovered ≈ $8 M (reports say $8.3 M, from a Tether
  account), court ordered it shared among shareholders.
- Griffin & Mei (UT Austin): at least $75.3 B moved to exchanges, Jan 2020–Feb 2024; addresses from **more than 4,000
  victims** (bible says "4,200+ addresses" → reword).
- Stajano & Wilson 2011 CACM 54(3): seven principles, scams recreated for the BBC show *The Real Hustle* (Wilson is the
  show's presenter/writer, not "a researcher").
- Whitty 2013 BJC 53(4): 20 interviewees, grooming before any money request, near-win, re-victimisation.
- Modic & Lea 2013: four factors (authority, social influence, self-control, need for consistency); 14 scenarios (study 1),
  9 scenarios / last three years (study 2); most participants had found a scam plausible at some level.
- McAfee 2023: three seconds of audio gave an 85 % voice match in one test (McAfee's own benchmark) → attribute to McAfee.
- UNODC Oct 2024 report: 600 % rise in deepfake mentions on monitored Telegram channels, Feb–June 2024 (one outlet says July).
- Lustig (Wikipedia only; Smithsonian 403): 1925, newspaper article, forger, "Deputy Director-General, Ministry of Posts and
  Telegraphs", expensive hotel, André Poisson (insecure, wanted into the top business circle), posed as an underpaid corrupt
  official → bribe, ≈ 70,000 francs, fled to Austria, Poisson too ashamed to report, arrested 10 May 1935, escaped 1 Sept
  1935, recaptured in Pittsburgh, 20 years, Alcatraz, died 11 March 1947.
- Cowles (Deseret + ABC7, The Cut blocked): 31 Oct 2023; Amazon ("$8,000 of MacBooks and iPads") → FTC ("badge number") →
  CIA; knew her address, last four SSN digits, "knew about my son"; warrants in Maryland and Texas; car near the Mexican
  border "with blood and drugs in the trunk"; "don't tell anyone"; $50,000 cash in a shoe box through the back window of a
  car outside her home.

**Wrong in the bible → fix**
- Cowles "forty-eight hours" → **about five hours on the phone, one day**. "Nine bank accounts, four credit cards" →
  **22 bank accounts, nine vehicles, four properties**. "Laptops" → MacBooks and iPads. "Passenger window of an SUV" → back
  window of a car. Not confirmed: hundred-dollar bills, taped box, white Mercedes SUV, son's age (2), "watching her house",
  "phone and home bugged", spoofed caller ID → cut or re-check against The Cut.
- 200,000 trafficked = **UN Human Rights Office (OHCHR), Aug 2023**: at least 120,000 in Myanmar + ≈ 100,000 in Cambodia
  "may be held", not UNODC 2025.
- 600 % deepfake figure = UNODC's **October 2024** report (not "Inflection Point 2025").
- Whitty: "seven-stage" not confirmed (her 2015 paper names five stages) → say "stages"; "rewires dopamine and oxytocin
  circuits" is not from the paper → cut.
- Modic & Lea "74 % / 30 % / 33 %" → **not found** in any source; a related 2011 figure is 12.8 % responded, < 1 % lost →
  cut the percentages unless the full paper confirms them. n = 284 vs 250 differs between sources.
- Lea 2009 "heaviest losses to engineers, doctors, executives" and "illusion of invulnerability" → not found; the report
  says no decision-error trait separated victims from non-victims, and victims often hid it → reword.
- Lustig: second sale **failed** (police were told, he fled to the US); escape with a rope (not bedsheets); not in the
  source: May, six dealers, Hôtel de Crillon, 7,000 tons, tower tour, the wife, suitcase, train to Vienna, agent Rubano.
- "Age 30–49 lose the most to pig butchering" → 2023 only: 30–49 filed the **most complaints**; over-60s lose the most money
  (2024: $2.84 B) → reword.
- Overclaims to cut: "seventy years of research prove the smarter you are…", "Loewenstein proved maternal fear…", "every
  person on the call was a hologram", "one hundred percent", "ninety-nine percent of every scam", "most profitable crime in
  history". The end card calls Story 07 a "forty-one-minute documentary" (it is 37:01).

**Still to check**
Griffin & Mei 84 % Tether figure; Hanes asking a neighbour for $12 M; 3-second silence = predictive dialer; gift-card resale
"70–80 cents"; Tether freeze function + Operation HAECHI; "most victims never report" (find the FTC/AARP figure); Loewenstein
1996 wording; fear-then-relief (Dolinski & Nawrat 1998, not cited in the bible); IC3 2025 tech-support figure; Cowles details
against The Cut / NPR; Lustig details against Smithsonian.
