# 17.1 How to Actually Reset Your Dopamine in 2027 — plan

## Status (2026-12-20)
- Folder renamed to the standard (`17.1HowToActuallyResetYourDopamineIn2027/`), script renamed to
  `17.1HowToActuallyResetYourDopamineIn2027.md` (was `video_1_how_to_actually_reset_your_dopamine_in_2027.md`); content untouched.
- User: "start with the voice over direct" → no story-review / script stop before the VO (same as Story 17).
- Voiceover: Story 17 pattern. `scripts/prep-vo.py` → `story script.txt` + `voiceover script.txt` (48 segments, 4,166 spoken
  words); `scripts/build-vo.py` (Andrew HD, PAUSE_CAP 0.45, dropout re-tries) → `media/audio/voiceover.wav`,
  `voiceover.json`, `voiceover.srt`. Log: `media/audio/build-vo.log`.
- VO DONE: 27:20 (1639.9 s), 4,166 words, 152 wpm incl. 0.55 s segment gaps; 8 dropouts re-recorded automatically;
  one zero-length word left ("side of the seesaw", 674.5 s — continuous speech there, no silence; listen in Part 5).
  Hard links: public/audio/dopamine-voice.wav, src/Dopamine/lib/voiceover.json.
- User (2026-12-20): "once part1 stills, videos are finished you can prepare it and then render it in 4K I will review
  it, dont forget about neon" → Part 1 rendered in 4K straight away = the look review (no separate look sheet).
- Code: src/Dopamine/ (comps RD-), copied from src/Witness/lib (Story 17). Gemini still paused (user 2026-12-03).
- Part 1 = 0 → 141.33 s (ends "…legendary focus to kick in." / "Four minutes pass."): bedroom 11:45 PM (Flow s1 + clip)
  → dive into the phone (feed) → pull back (Flow s2, itch, silence) → window → city 2027 (Flow s3) → billboard → myth
  room (host; detox calendar; DOPAMINE board) → head on the board → skull with the seesaw + 3 cards → calendar page →
  Jan 2 desk room (Flow s4). Neon laps: scripts/neon-scan.sh 0 141.33 (6 laps).
- Flow: user stopped at scene 17 (Flow stuck) — told to Jump to 18; scene 17 (empty seesaw) not needed (drawn in code).
- NEXT: Part 1 4K render → QC → STOP for the user's review (Story 17 rule).

## Length
- 4,166 words ≈ 25 min at Andrew HD's ~165–170 wpm — over the 10–15 min channel rule (Story 17 ran 28 min and was kept).

## Spoken-only fact fixes (`FACT` in prep-vo.py; the user's .md is unchanged)
- "ninety percent of dopamine detoxes fail by day four" / "ninety percent of 24-hour detoxes are completely useless":
  no source for that figure → "most … fall apart within the first few days" / "do almost nothing".
- Dopamine-free animals: the starving-but-still-liking result combines Palmiter's dopamine-deficient mice and Berridge's
  6-OHDA rats (taste reactivity = rats) → "researchers, Berridge's lab among them, … rats and mice", "the animals".
  The hyper-dopamine "wanting without liking" mice (Peciña, Berridge et al. 2003) stay "mice".
- Cold water: Šrámek et al. 2000, Eur J Appl Physiol 81:436 — 1 h head-out immersion at 14 °C, plasma dopamine +250 %;
  nothing measured "for hours" afterwards → "for an hour … It stayed raised for the whole hour."
- Kept as written (sources): Olds & Milner 1954; Schultz, Dayan & Montague 1997 Science; Ferster & Skinner 1957 schedules;
  Lembke, Dopamine Nation (seesaw, gremlins, self-binding, ~4 weeks). VERIFY before the package: "up to two thousand times
  an hour", "female rats ignored their newborn pups", "crossed electrified grids" (Olds 1956/1958, Sonderegger 1970).

## Flow (2026-12-20)
- `scripts/gen-prompts.py` → `prompts.txt` (43 stills, 9 Veo clips) + `flow-plan.md` (scene → provisional part → beat).
- Loaded: `node tools/flow-load.mjs "BazingaReality/Stories/17.1HowToActuallyResetYourDopamineIn2027"`; downloads →
  `media/images/inbox` (Flow helper server must run, else they stay in Downloads/DevKathaHQ/<story>/). Reset after the batch.

## Part 1 render (2026-12-20)
- 4K: media/videos/parts/part01-4K.mp4 (2:21, 271 MB), 13 min on the GPU (20:43–20:56). First try failed in 13 s:
  tools/render-parts.mjs passed the --bundle dir unquoted to `remotion compositions` (scratch path has a space) → fixed
  with SERVE.map(q).
- QC PASS: 3840x2160, 4240/4240 frames, -23.4 LUFS, peak -6.7 dBTP, no black/freeze, SFX 42.2 dB under voice
  (5th pct 18.7 dB, no spot under 10 dB). Contact sheet renders/qc-part01.jpg looked at: matches the checked stills.
- Flow extension fix (DevKathaHQ/extension/content.js isVideoCard): aria-label test now whole words /\b(play|video)\b/ —
  "playground" prompts (scenes 17, 19, 20) were skipped as video cards → "Generation timed out". Scene 17 = the clean
  take of two (renamed into Downloads/DevKathaHQ/<story>/); scene 18 has two takes in media/images/inbox (pick one).
- STOP: waiting for the user's review of Part 1 before Part 2.
- User 2026-12-20: Part 1 APPROVED. Finish the story with the part loop (prepare N+1 while N renders; QC N → render N+1 → prepare N+2). Don't prepare all parts at once.
- Part 2: built (act2.tsx, lib/sets2.tsx), stills checked + fixes (lab neon on the frame, scientists apart), join OK; 4K render started 21:22.
- Part 2: RENDERED 14 min, QC PASS (4021/4021, -23.9 LUFS, 3 spots <10 dB with lag 0.31 ms = per-part artefact; re-measure on the film); join 1→2 OK on files. Flow: all 43 scenes done 21:28; helper server stopped.
- Part 3: built (act3.tsx, lib/sets3.tsx), stills + fixes (board question, Berridge tag, hotspots), join 2→3 OK; 4K render started 21:46. Flow 36–43 + clips 35/43 cleaned; extension reset.
- Part 4 code ready (act4.tsx, lib/sets4.tsx; 412.80 → 538.80): bedroom 1:45 + gauges → frame → Schultz lab 1997 (monkey, neuron trace; name tag only, no free photo) → cue light → RPE board (host). Waiting for Part 3 QC.
- Part 3: RENDERED 14 min, QC PASS (4123/4123, -23.8 LUFS, clean); join 2→3 OK. FOUND after render: Olds/Milner hands almost touch in part02 0:58–2:14 + part03 0:00–0:01 → fixed in code (Olds holds a clipboard); ASKED the user whether to re-render P2/P3.
- User: no re-render of P2/P3 for the hands (kept as rendered).
- Part 4: stills + fixes (frame/chip, BELOW BASELINE label, RPE graphs), join 3→4 OK; Olds now folds his arms (code only). 4K render started 22:08.
- Part 5 code ready (act5.tsx, lib/sets5.tsx; 538.80 → 668.99): RPE + phone → Skinner 1957 (real photo, Commons CC BY 3.0, credits in media/images/archival-credits.json) → slot-phone → living room graph → Lembke real photo (CC BY 3.0) + Dopamine Nation. Note: Commons search was 'too busy' earlier; re-checked via Wikipedia page images — Olds, Milner, Berridge, Schultz have no lead photo (name tags stay).
- Part 4: RENDERED 12 min, QC PASS (3780/3780, -24.1 LUFS); join 3→4 OK. Mix spot 2.2 dB at part04 0:40.8 = dingdong (a tone plays) → gain 0.5→0.07 in code; the film's audio is rendered once at the join, so no picture re-render.
- Part 5: stills + fixes (slot neon, chips moved, Flow frame moved off Ethan, BASELINE legend), join 4→5 OK; 4K render started 22:32.

## (old, superseded by the RESUME HERE at the end) Session-1 resume note (2026-12-20)
User rules for this story: part loop (prepare N+1 while N renders; QC N → render N+1 → prepare N+2), never prepare all
parts at once; Part 1 APPROVED; no re-render of P2/P3 for the scientists' hands. Gemini paused → Claude builds.
Run everything from BazingaReality/. Code: src/Dopamine/ (comps RD-), compositions.tsx registers act1–act5.
- DONE (4K, QC PASS, joins checked on files): part01–part04 in media/videos/parts/ (0 → 538.80 s).
- PART 5 (538.80 → 668.99): code DONE (act5.tsx, lib/sets5.tsx). Its first render was STOPPED on purpose: the sofa
  cushion covered Ethan's legs (user: "check his legs, they are under sofa"). FIXED in lib/sets5.tsx (cushion now in
  LivingBack behind him; SofaFront = arms only). Legs fix CHECKED full-size (600 s, 641 s). Then the phone-on-table moved off the sofa arm (act5,
  x table+12, s 1.0) — TODO: check one full-size still at ~641 s, re-bundle → `npx remotion bundle src/Dopamine/entry.tsx --out-dir=<scratch>/frozen-p5`,
  then `bash Stories/17.1HowToActuallyResetYourDopamineIn2027/renders/part.sh 5 <scratch>/frozen-p5` (run_in_background),
  read renders/qc-part05.txt + qc-part05.jpg, check the 4→5 join on the files (part04 last frame vs part05 first).
- PART 6 (669.0 → ~789.9, ends "…your baseline returns to normal." / next "But what happens if you do not wait it out?"):
  lib/sets6.tsx WRITTEN (SEESAW world: SeesawBack, Seesaw(tilt + = PAIN end down), beamAt, Gremlin (original design),
  Drops). act6.tsx NOT written yet. Plan: first scene = crossScene from act5 `Living` (exported) at a0 into the seesaw via
  a circle on Ethan's head (seated, x 520, head y ≈ 483, r 100); beats: PLEASURE/PAIN labels; separate → overlapping
  circles inset; HOMEOSTASIS sign; wobble on "hates being tilted"; hot/sweat + cold/shiver icons; Flow s17 → s18
  (snacks, at "Watch what happens") → s19 clip (at "gremlins"); dopamine Drops on the pleasure seat → tilt −22;
  gear on "springs into action"; 3 gremlins hop onto the PAIN seat → level; workout + meal icons (healthy spike) →
  gremlins hop off; "Here is the catch" → gremlins back, tilt +10 past level; TV "THE END" + dessert, whisper bubble
  "JUST ONE MORE."; "wait it out" → hop off → level. Host at SAW.hostX. Then neon-scan 669.0 → end, stills, fixes,
  join check, render.
- After Part 6: Parts 7–12 (~789.9 → 1639.9), same loop. Remaining Flow per part: s20 (Part 7 tilted seesaw), s21–24
  (deficit / drawer / day-two / cabin), s25–28 (Phase One), s29–33 (Phase Two), s34–38 (Phase Three/Four),
  s39–43 (day 31 + rules + fog). Map: flow-plan.md. All 43 stills + 9 clips are cleaned in public/flow/rd/.
- Fixes in code that only matter for future renders: Olds folds his arms (act2); part04 "dingdong" gain 0.07 (the film
  audio is rendered once at the join, so the part04 mix spot 0:40.8 is fixed there).
- Checks that caught mistakes this session (do them every part): figures side by side (hands touching), held props
  gripped naturally, seated figures ON the seat (not behind a cushion), text/captions vs heads, neon tubes on the right
  prop, Flow caption vs characters, board empty ≥ 3 s, SFX bells ≥ 18 dB under the voice.
- Finish: renders/full-audio.sh + renders/join-full.sh (copy from Stories/17TwoWitnessOneAccident/renders/ and adapt
  TW→RD, Witness→Dopamine, witness-voice→dopamine-voice), film QC (tools/qc-video.sh --lufs -23.5 --end-ok 2.5),
  then package (Package.md, thumbnails, community cards; ai-content: yes; credits: Skinner + Lembke photos CC BY 3.0 —
  media/images/archival-credits.json). VERIFY before the package: "up to 2,000 presses an hour", "female rats ignored
  their pups", "crossed electrified grids".

## Session 2 (2026-12-20, from 22:35)
- Part 5: full-size still at 641 s checked (Ethan ON the seat, legs in front of the cushion; phone on the side table;
  Flow frame + caption clear of his head). Bundle scratchpad/frozen-p5; 4K render started 22:40.
- Part 6 code written (act6.tsx, registered in compositions.tsx; ACT6_END 789.90): Living → circle dive into Ethan's
  head (520, 465, r 100) → seesaw world. tsc + eslint clean, check-sfx OK (281 cues). sets6 neon changed: the stand
  outline (gold) + Flow frame (cyan); no sign/pivot tubes (NeonGroup draws every tube always, the sign appears late).
  Seat labels clamped to y ≤ 935 (caption pills at 1005). TODO after Part 5 QC: neon-scan 669.0 790.0, stills, fixes, join 5→6.
- renders/full-audio.sh + join-full.sh written (part count from the bundle, default 12; chunks of 3 parts).
- Part 5: RENDERED 11 min (22:40–22:51), QC PASS (3906/3906, -23.9 LUFS, SFX 43.3 dB median under voice, no spot <10 dB);
  bells measured one by one 22.9–29.7 dB under the voice; join 4→5 OK on the files; empty board at "Stanford" 2.1 s (<3 s).
- Part 6: neon-scan done (laps 670.8 saw-frame, 717.3 saw-stand, 762.3 saw-frame). Stills every 2.5 s + full-size checks;
  fixes: big tip −22 → −18 (low end crossed PLEASURE), host x 170 → 100 (star on beam end/label), gremlin beam spots
  325/458/530 (handle post showed under a gremlin), hop arc 150 → 100 (brushed the Flow caption), whisper bubble from
  "that quiet whisper" (was 1.4 s on screen). Last edit (bubble timing) is in code but NOT yet still-checked.
- FACTS: "2,000 presses an hour" + "electrified grids" supported by reviews citing Olds 1958 (PMC4081730). "Female rats
  ignored their own newborn pups" (part02 1:45, film 246.6 s): NO source found → asked the user whether to cut + re-render P2.
- 23:2x USER: "dont render anything" → stopped my bundle/still job; NOTHING renders until the user says so.
  NEXT when allowed: bundle, one still at 783 (bubble), 5→6 join still, then `renders/part.sh 6 <bundle>`.

## RESUME HERE — NEXT SESSION (written 2026-12-20 ~23:30, end of session 2)
Read BazingaReality/CLAUDE.md first. Run everything from BazingaReality/. Claude builds (Gemini paused). GPU only, one
render at a time, check `Get-Process chrome-headless-shell,ffmpeg` before any stills/render.
**The user said "dont render anything" at the end of session 2 → ask/confirm before the first render or still.**

DONE (4K, QC PASS, joins checked on the files): media/videos/parts/part01–part05-4K.mp4 (0 → 669.0 s).

PART 6 (669.0 → 789.9; act6.tsx + lib/sets6.tsx; registered in compositions.tsx) — READY except one check:
 1. Bundle: `npx remotion bundle src/Dopamine/entry.tsx --out-dir=<scratch>/b6`
 2. Still at 783 s (RD-Full, OFFSET=0): the "JUST ONE MORE." bubble (now pops on "that quiet whisper") — tail on the
    middle gremlin, clear of the Flow caption.
 3. Join 5→6: part05-4K.mp4 last frame vs a still at 669.0 (Living room, same frame) — the dive starts at 669.62.
 4. Render: `bash Stories/17.1HowToActuallyResetYourDopamineIn2027/renders/part.sh 6 <scratch>/b6` (run_in_background),
    then read renders/qc-part06.txt + qc-part06.jpg; measure bells with scratch bells.py pattern (mix − voice, 400 ms,
    ≥ 18 dB under): Part 6 bells = sparkle-twinkle at "homeostasis" + "Everything resets", ding at "returns to normal".
 Neon laps for Part 6 are already in lib/neon-shots.json (re-run neon-scan only if shot timing changes).

PART 7+ (789.9 → 1639.9, ~6 parts of ~140 s): starts "But what happens if you do not wait it out?" — open on the same
 seesaw frame (reuse act6 `Saw`; export it; the last pill fades just after 789.9). Flow s20 = the seesaw tipped hard
 toward pain. Then s21–24 (deficit / drawer / day two / cabin), s25–28 Phase One, s29–33 Phase Two, s34–38 Phase
 Three/Four, s39–43 day 31 + rules + fog (map: flow-plan.md). Same loop: prepare N+1 while N renders → QC N → render N+1.

OPEN QUESTION FOR THE USER (asked, not answered): "Female rats ignored their own newborn pups" — part02 at 1:45
 (film 246.6 s) — no source found (Sonderegger 1970 not traceable). Options: cut the sentence from the VO at its
 silences + re-render Part 2 only, or keep. Do NOT re-render on our own. Keep the claim out of the package either way.
 Verified for the package: up to 2,000 presses/hour (>2,000/h over 26 h, Olds 1958a) and crossing an electrified grid
 (Olds 1958b) — source: review PMC4081730 (https://pmc.ncbi.nlm.nih.gov/articles/PMC4081730).

FINISH: set FILM_COMPLETE = true in compositions.tsx when the last act is registered (2 s fade in the last part);
 renders/full-audio.sh <bundle> [12] → renders/join-full.sh [12] (both written + syntax-checked in session 2; part
 count read from the bundle) → film QC `bash ../tools/qc-video.sh … --lufs -23.5 --end-ok 2.5` → package (Package.md,
 8K thumbnails, 4 community cards; ai-content: yes; credits Skinner + Lembke CC BY 3.0 in media/images/archival-credits.json).
 Part 4's "dingdong" (gain 0.07) and Olds' folded arms only matter for the film audio / future renders.

## Session 3 (2026-12-21)
- User OK to render again: Part 6 → Parts 7–12 → full audio, join, film QC, package.
- Rat-pups line (part02 1:45): user says KEEP it in the film. Still unsourced → keep it out of the package text.
- Part 6: still 783 s OK (bubble tail on the middle gremlin, clear of the Flow caption); join 5→6 OK (same frame; a blink starts
  on 669.0). Rendered 4K 10:21→10:35 (13 min), QC PASS (3627/3627, −24.0 LUFS, −7.4 dBTP, SFX 42.7 dB under voice);
  bells 33.1 / 19.3 / 24.6 dB under speech (≥ 18). Sheet looked at: no crops.
- Part 7 (789.9 → 937.76, act7.tsx): seesaw continued (icons, beacon, 12-gremlin pile, D2 receptor panel, slam, book/exam,
  baseline + water, Flow s20–s22) → dive through the Flow frame → desk room Jan 2 (drawer + padlock, mini seesaw in the
  frame with suitcases / NO., Flow s23, day 1–3, feelings, flare + bubble). act6 constants exported (no pixel change).
  Desk7 also carries Part 8's opening (cloud, caves on day 3, phone back, CRAVE/HIT/RELIEF loop).
- Part 7: fixes from stills (receptor panel moved left; PLEASURE label drops when the beam tips past +6° — Seesaw `plDrop`,
  default 0 so Part 6 is unchanged; 50 GREMLINS raised; brighter water; the zoom into the wall picture cropped Ethan →
  replaced by a big card over the wall, drawn above the neon). Neon laps 790.7 saw-stand, 830.2 saw-frame, 899.2
  desk-frame, 918.5 desk-win. Join 6→7 checked (same frame). Rendered 10:45→10:59 (14 min), QC PASS (4436/4436,
  −23.7 LUFS, −5.6 dBTP, SFX 43.0 dB under voice). No bells in Part 7.
- Part 8 (937.76 → 1059.60, act8.tsx + lib/sets8.tsx): desk (Desk7) → phone dive → PLAN wall (Lembke photo, 30-day
  calendar, seesaw board, Flow s24, needs, CUT/KEEP, road map) → DAY 0 dot dive → HALL (willpower/PFC/battery, self-binding).
  Hall also carries Part 9's hallway beats; act9.tsx (bedroom day 2 morning, friction strip) written; act9 registered.
- Part 8: neon laps 938.6 desk-frame, 954.1 plan-cal, 982.5 plan-board, 1036.1 hall-board (pass 2 first failed on a
  font-fetch timeout during a network drop; re-run OK). Fixes from stills: calendar ticks smaller/offset (no longer on
  the day numbers); the right-room board never blank (BEFORE YOU PANIC… → BE REALISTIC · 2027 + the 4 needs on it;
  big ZERO TECH / A BLANK WALL); road-map title fades under the PHASE 1 banner; DAY 0 on the hall board after the dive;
  brick-wall picture before the 3 barrier cards; bigger barrier cards; host x 560; Ethan no longer points (his hand
  covered the board); the hall copy of the PHASE 1 banner removed (touched his hair). Join 7→8 checked (same frame).
  Render started 11:2x.

## RESUME HERE — (written 2026-12-21, session 3)
User OK'd rendering (session 3) and said KEEP the rat-pups line (out of the package). Part loop as before.
- Parts 1–7 4K done + QC PASS. Part 8 rendering (renders/part.sh 8 <bundle>; check renders/part-loop.status, then
  qc-part08.jpg; bells in P8: sparkle-twinkle at "massive relief hit", ding at "baseline to reset", ding at
  "effort-based" — measure with a bells.py like session 3's: mix − voice, 400 ms, ≥ 18 dB under speech).
- Part 9 (1059.60 → 1178.04): code written — hallway beats inside act8 `Hall` (T9A, D9A), act9.tsx (bedroom day 2
  morning via BedroomBack `morning`, friction strip with Flow s29 + dopamine graph). Registered. NOT yet neon-scanned
  or stills-checked: `bash …/scripts/neon-scan.sh 1059.6 1178.04`, bundle, stills every 2.5 s, fix, join 8→9, render.
- Part 10+ (1178.04 → 1639.8): not built. Plan: P10 → ~1325 (restless, cross-addiction, urge surf, wave, cold water
  study), P11 → ~1457 (phase 3–4), P12–13 → end (day 31 trap, 3 rules, ending; FILM_COMPLETE = true on the last act).
  Flow s30–s43 per flow-plan.md. Then full-audio.sh, join-full.sh, film QC, package.
- Part 8 DONE: rendered 11:15→11:25 (10 min), QC PASS (3655/3655, −23.5 LUFS, −6.0 dBTP; "SFX 21 dB under" is the
  0.31 ms voice-lag subtraction residue, same as Part 2 — gaps −85.9 dBFS). Bells (bells.py now searches the lag):
  31.7 / 22.5 / 33.9 dB under speech. Sheet looked at: clean.
- Part 10 (1178.04 → 1324.82, act10.tsx) and Part 11 (→ 1457.20, act11.tsx) code written + registered (tsc clean, SFX OK);
  not yet stills-checked.
- Part 9: fixes from stills (curly quotes rendered as "\u201c" in JSX attributes → real characters; slot machine on the
  board until the culprits; cloud clear of his hair; Flow photos centred/bigger; IGNORED stamp; bright opaque morning
  bedroom (BedroomBack `morning` only); s28 from arrival; strip panels filled from arrival, graph bumps inside the card,
  strip 20 px lower; strip neon; hall shot split → 4 laps). Join 8→9 checked. Render started 11:36.
- ALL ACTS WRITTEN (session 3): act12.tsx (café → desk day 25 → living room day 31, Flow s38–s40), act13.tsx (rule 1
  bedroom 7:05, rules 2–3 park + dog, ending inside the brain with the fog lifting, Flow s41–s43; ACT13_END = last word
  + 2.6 s = 1642.38). FILM_COMPLETE = true (2 s fade on the last part). Parts 10–13 still need neon-scan + stills + fixes.
- Part 9 DONE: rendered 11:36→11:46 (9 min), QC PASS (3553/3553, −23.1 LUFS, −5.3 dBTP, SFX 43.7 dB under); bell 27.7 dB under; sheet clean.
- Part 10: fixes from stills (RESTLESS/ANNOYED pills apart; s30/s31/s33 shown from arrival — frames were empty with
  neon; substitute icons moved left off the gremlin pile; surf: smaller narrower wave, Ethan 0.75, tilt capped, labels in
  the sea band, sun moved, window/walk pills off his head, host after the crest; study: 14 °C · 1 HOUR card before the
  number, cold-water line from "fourteen", chart card widened over the frame neon; surf neon added → 4 laps). Join 9→10
  checked. Render started ~12:2x.
- Part 10 DONE: rendered 11:55→12:06 (11 min), QC PASS (4404/4404, −24.0 LUFS, −5.4 dBTP; SFX 20.7 = lag artefact, bells.py lag 6.7 ms); bells/sea 39.2 / 35.3 / 27.1 dB under; sheet clean.
- Part 11: fixes from stills (study cards cleared at 'ice bath', stamp in the sky; EFFORT→DOPAMINE card top centre, gone before the PHASE 3 banner; banner title shortened; NO REACH tick + CHEAP SPIKES stamp off Ethan/gauge; park walk ends at x 1020 (was in front of the photo board), bulb lifted, DMN card left, DAY 15 chip hides; s34/s36/s37 from arrival; café frames smaller + higher). Join 10→11 checked. Render started ~12:4x.
- Part 11 DONE: rendered 12:15→12:25 (10 min), QC PASS (3971/3971, −24.0 LUFS, −5.4 dBTP; SFX 20.7 = lag artefact); bells 30.8/27.5/30.2/34.4 dB under; sheet clean. Acts 12–13: Flow photos shown from arrival (pre-fix).
- Part 12: fixes from stills (laptop moved off the photo caption, push arrow dropped; HIGH PERFORMERS card lines staged early; both baseline panels from the start; DAY 31 board from arrival; pink brain off the sofa; Ethan's face relaxes; 2027 board line early; day31 shot split → 4 laps). Join 11→12 checked.
- Part 12 DONE: rendered 12:31→12:39 (8 min), QC PASS (3604/3604, −23.6 LUFS, −6.2 dBTP, SFX 43.3 dB under); bells 32.4/27.9/36.3/27.6 dB under; sheet clean.
- Part 13: neon 1578.6 bed-frame, 1593.6 park-board, 1618.6 saw-frame (first scan failed: end 1642.4 > last frame). Fixes: 7:05 card smaller/higher off his hair; park walk 470→1000 (was into the tree / the photo board); lunch card centre; rule-3 card stacked, top-left below the chip. Join 12→13 checked.

## RESUME HERE — NEXT SESSION (written 2026-12-21 ~12:55, end of session 3)
User OK'd rendering (session 3) and decided to KEEP the rat-pups line in the film (stay out of the package).
Run everything from BazingaReality/. GPU only, one render at a time; check `Get-Process chrome-headless-shell,ffmpeg` first.
- DONE: Parts 1–12 in 4K, each QC PASS, joins checked, bells ≥ 18 dB under (media/videos/parts/part01…part12-4K.mp4).
- PART 13 (1577.34 → 1642.38, last part, 2 s fade; act13.tsx): built, neon-scanned, stills-checked and fixed. NEXT:
   1. `npx remotion bundle src/Dopamine/entry.tsx --out-dir=<scratch>/b13` (the session-3 bundle was in a scratch dir)
   2. `bash Stories/17.1HowToActuallyResetYourDopamineIn2027/renders/part.sh 13 <scratch>/b13 1`   (the `1` = last part:
      QC allows the 2 s black end) → read renders/qc-part13.txt/.jpg; bells: `python -X utf8 scripts/bells.py
      <part13.mp4> public/audio/dopamine-voice.wav 1577.34 <cue times>` (cue times: copy scripts/cuetimes.tsx to
      src/Dopamine/_cuetimes.tsx with the import path `./compositions`, run with npx tsx <from> <to> ding,sparkle,heavenly).
      Check the last frame is black.
- THEN FINISH: `bash …/renders/full-audio.sh <bundle> 13` → `bash …/renders/join-full.sh 13` → film QC
  `bash ../tools/qc-video.sh "<FULL-4K.mp4>" public/audio/dopamine-voice.wav 0 <frames> renders/qc-film.txt renders/qc-film.jpg
  --label film --lufs -23.5 --end-ok 2.5` (see qc-video.sh usage) → stills both sides of every join on the final file →
  package (Package.md, 8K thumbnails, 4 community cards; ai-content: yes; credits Skinner + Lembke CC BY 3.0 from
  media/images/archival-credits.json; Šrámek et al. 2000 Eur J Appl Physiol for the cold-water figure; keep the rat-pups
  claim out). After the film passes QC: delete media/videos/parts/ + part QC files (user rule).
- Helper scripts saved in scripts/: bells.py (lag-searching bell meter), tile.py (contact sheets), cuetimes.tsx.

## Session 4 (2026-12-21, from ~12:45)
- Part 13: bundle scratchpad/b13 (tsc: 0 Dopamine errors); RENDERED 5 min (12:51–12:57), QC PASS (1951/1951, -22.9 LUFS,
  peak -5.1 dBTP). mixcheck said median 21.8 dB / one spot 9.9 dB at 0:55.6, but a direct 400 ms scan (mix − voice, lag
  16 samples, gain 0.999) finds no window above -35.6 dBFS (speech -22.9) → a mixcheck quirk on the short last part
  (voice ends 2.5 s before the video). Bells 1603.10 / 1633.74 / 1635.86: 32.1 / 33.7 / 31.6 dB under. Last frame black
  (max luma 0). Join 12→13 checked on the files (same frame, Ethan mid-blink). bells.py now pads the voice to the mix.
- Package prep while it rendered: Package.md drafted (5 pairs linted 94–100, 9 sources checked on Crossref, rat-pups line
  left out); thumbnails FT171-1…5 added to src/FlowThumbs/thumbs.tsx (new optional `flip`); community cards
  src/Dopamine/community.tsx + stills-entry.tsx (RD-Post1–4). NOT rendered yet (GPU one job at a time).
- 13:13 full audio (5 chunks, 78,833,600 samples = exact). Join: 49,268/49,271 frames on the first try — `-shortest`
  cut the last 3 black frames (the AAC track ends a hair early); the TS concat itself kept all 49,271. Removed
  `-shortest` from renders/join-full.sh (the WAV is already exact) and re-muxed: 49,271/49,271.
- FILM QC PASS (13:27): 3840×2160, 30 fps, 1642.37 s, -23.7 LUFS, peak -5.0 dBTP, no black/freeze, SFX median 43.0 dB
  under the voice, 0 spots under 10 dB (so Part 13's 9.9 dB flag was the tool). 34 bell cues measured on the film:
  lowest 20.0 dB under (758.9 s). Both sides of all 12 joins checked on the final file; 3 s sheet renders/qc-film.jpg looked at.
- PACKAGE DONE: Package.md (5 pairs, description 3,922 chars, 7 chapters, 9 sources on Crossref, tags 316, 20 comments
  + replies, community caption + poll); 8K thumbnails flow1–5 (media/images/thumbnails/, 7680×4320); community cards
  post1–4 (2160×2160). Fixes after the first look: thumb 2 labels moved down off the logo; card 2 → sky background
  (PAIN label was red on coral), bigger seesaw, 5 gremlins, navy 2/4.
- CLEANUP: parts/, part logs, qc-partNN, neon-scan frames, full-audio.wav deleted. KEPT until the user confirms the film
  is final: media/audio/voiceover.wav + vo-parts/ (needed for any audio re-render).
- STORY DELIVERED 2026-12-21 ~13:45. Not committed (commit when the user asks).


**FINAL 2026-12-23 (user):** cleaned — parts, per-part QC/logs, voiceover WAVs, vo-parts, full-audio.wav and qa frames deleted. Kept: film, qc-film.*, BGM, Flow media, thumbnails, voiceover.json/SRT, scripts. Any change now needs a new voiceover and a re-render from code.
