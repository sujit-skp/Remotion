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
