# 17.2 Five Real Lab Tests Your Brain Fails Right Now — plan

## Status (2026-12-20)
- Script renamed to `17.2FiveRealLabTestsYourBrainFailsRightNow.md` (was `video_2_5_real_lab_tests_your_brain_fails_right_now.md`);
  content untouched.
- User: "check how story 17.1 is being prepared and start the voice over and define the prompts; do not assign to the
  extension, prepare it in a temp file; once I say assign, assign it and I will start the flow" → same as 17.1: no
  story-review stop, voiceover straight away.
- Voiceover: `scripts/prep-vo.py` → `story script.txt` + `voiceover script.txt` (41 segments, 3,172 spoken words);
  `scripts/build-vo.py` (Andrew HD, PAUSE_CAP 0.45, dropout re-tries, `say.json` aliases "like A" → "like ay") →
  `media/audio/voiceover.wav`, `voiceover.json`, `voiceover.srt`. Log: `media/audio/build-vo.log`.
  NEW vs 17.1: quiz THINK pauses (`# SEG n gap=…`, 18.1 s in all): 3.0 s after "Lock in your answer right now" (Wason) and
  "Take three seconds. Lock in your answer" (bat & ball), 1.6 s after the door-handle/battery question, 1.0 s after the
  word list, 2.5 s after "picture the color of your front door", 1.2 s after each "Yes or no?", 1.0 s after "Check your score".
- Flow: `scripts/gen-prompts.py` → `prompts-temp.txt` (36 stills, 8 Veo clips) + `flow-plan.md` (scene → time → part).
  NOT loaded into the extension yet (user's call). When the user says "assign": rename/copy to `prompts.txt` and run
  `node tools/flow-load.mjs "BazingaReality/Stories/17.2FiveRealLabTestsYourBrainFailsRightNow"` (downloads →
  `media/images/inbox`); reset after the batch.
- Ethan here is a NEW photoreal look (curly black hair, short beard, teal shirt), not 17.1's hoodie Ethan (fresh lead per story).
- Real scientists (Stroop, Wason, Frederick, Kahneman, Simons, Chabris, Deese, Roediger, McDermott) → Commons photos
  (PersonIntro), never Flow. Test letters/numbers/colour words are drawn in code. The gorilla film is not ours: Flow makes
  a captioned AI re-staging (scenes 20–21).

## Spoken-only fact fixes (`FACT` in prep-vo.py; the user's .md is unchanged)
- "replicated thousands of times" (all five) → "repeated in labs around the world".
- "Most people … score a one or a two" (no source) → "Plenty of people …".
- Wason: ~90 % fail the task overall, but "E and 4" is only the most common wrong answer; "mathematics students and trained
  logicians" not Wason's sample → "bright university students … roughly ninety percent of people get it wrong";
  "just like roughly ninety percent … in Wason's lab" → "just like the most popular answer in Peter Wason's studies";
  "why ninety percent … pick E and 4" → "why so many …"; finale "trained logicians" → "Harvard and MIT students".
- Frederick 2005 (J Econ Perspect 19:25–42) was at MIT Sloan, not Princeton → "MIT researcher"; >50 % at Harvard/MIT/Princeton,
  >80 % "at less selective universities" (Frederick 2005; Kahneman 2011) → "other" → "less selective".
- "a tiny bit of glucose" (ego-depletion/glucose idea failed replication) → "a little mental effort".
- Simons & Chabris 1999 (Perception 28:1059–74): 75-s videos, two teams of three, gorilla turns to face the camera, ~9 s
  on screen → "a short video, just over a minute long, of six people"; "looks straight into the camera" → "turns to face";
  "swore there was no gorilla until rewound" → "many were sure there had been no gorilla, until they watched the tape again".
- Drew, Võ & Wolfe 2013 (Psychol Sci 24:1848–53): 48× a nodule, 20/24 missed (83 %), eye tracking: 12 of those 20 looked
  at its location → "most of the ones who missed it had looked right at it"; "cancer nodule" → "lung nodule".
- Roediger & McDermott 1995 (JEP:LMC 21:803–14): recall 40 % / 55 %, false recognition ~72–84 % kept; "swearing they
  remembered the sound of the researcher's voice" (no source) → "many people said they clearly remembered hearing it".
- Kept (sources): Stroop 1935 J Exp Psychol 18:643; Wason 1966 (E K 4 7); Kahneman System 1/2; Deese 1959; the 15-word
  "sleep" list is the real DRM list. VERIFY before the package: ACC "conflict detector" wording (Botvinick et al. 2001),
  "millions of bits of visual information every second".

## Length
- 3,172 words + 18 s of think pauses ≈ 21 min (the script says "the next twenty minutes") — over the 10–15 min rule,
  kept like 17 and 17.1.

## VO result (2026-12-20)
- VO DONE: 20:20 (1219.7 s), 3,170 words, 156 wpm; 48 kHz mono WAV. Dropouts re-recorded automatically (seg18 ×3,
  seg23 ×2); final dropout check clean. All 11 think gaps present (3.0 s at 5:49 and 9:01, 2.5 s at 15:55, …).
- Two zero-length words inside continuous speech (no silence, same case as 17.1): "going to run" 0:23.75 and
  "fifteen words I am" 15:19.6 — listen in Parts 1 and 7.
- Not hard-linked yet (no src folder for 17.2 yet): when building, link media/audio/voiceover.wav → public/audio/<id>-voice.wav
  and voiceover.json → src/<Story>/lib/voiceover.json.
- Flow plan timed: 36 stills over ~8 parts; part 4 (7:30–10:00) has only 2 stills (scenes 14–15); part "9" is the last 8 s
  and merges into part 8 when the real parts are cut.

## Flow media (2026-12-20, evening) — RESUME HERE (user: "we will start tomorrow"; "dont prepare or render")
- Flow batch done: 36 stills + 7 of 8 Veo clips in Downloads/DevKathaHQ/17.2FiveRealLabTestsYourBrainFailsRightNow/
  (originals stay there until the clean copies are checked in the film). Scene 21 (gorilla) clip failed in Flow → use
  its still (user: "use stills images"; flow.ts falls back automatically). Scene 26 clip is only 4 s (96 frames).
- STILLS CLEANED: `ONLY=stills bash scripts/flow-clean.sh` → media/images/flow/sceneNNN-CLEAN.png (36), hard-linked to
  public/flow/lt/sceneNNN.png. Watermark: NEW `scripts/still_dewm.py` (plain un-blend, alpha 0.30, rim median) —
  tools/gemini-dewm.py's interior matching left DARK stars on scenes 15/17/27 and ghosts on ~6 more; alpha 0.34 dark,
  0.32 dark on dark images, 0.27 light; 0.30 clean on all 36 (zoomed star grids in renders/flow-stars-mid.png).
  Content sheet renders/flow-sheet.jpg looked at: subjects as prompted, Ethan consistent, cards blank.
- CLIPS NOT CLEANED YET (held: 17.1 Part 5 4K render was on the GPU, one GPU job at a time). Tomorrow, GPU free:
  `bash scripts/flow-clean.sh` (does only the 7 clips; stills exist) → media/videos/flow/sceneNNN-CLEAN.mp4 + public
  links; check a zoomed corner of each (Veo star + "Veo" box), then `python -I -X utf8 scripts/flow-ts.py`
  (writes src/LabTests/lib/flow.ts — code folder/prefix LabTests/LT- chosen, not created yet).
- Then reset the extension: `node tools/flow-load.mjs --reset`.
- Duplicates removed 2026-12-20 (user): the 36 original stills in Downloads (clean copies checked), temp alpha tests,
  scratch grids. Kept: the 7 clip originals (not cleaned yet), `media/audio/vo-parts/` (224 MB: per-segment WAVs
  needed to re-voice one segment; `*-original.*` kept per the CLAUDE.md VO rule — delete after delivery).

## NEXT
- 2026-12-20: user "flow is free now, assign it" → prompts-temp.txt renamed to prompts.txt, loaded with
  `tools/flow-load.mjs` (36 scenes, 8 animated; downloads → media/images/inbox). Reset after the batch.
- Then the 17.1 way: code in `src/<Story>/` copied from src/Dopamine/lib, Part 1 → 4K → user review.

## Session 2026-12-21 — RESUME HERE
- User: "start this story" → clip cleaning started (`bash scripts/flow-clean.sh`, log renders/flow-clean.log). Then user:
  "clean the videos... and lets dont use tokens too much for 1hr 20 minutes" → after the clips: flow-ts.py only, then PAUSE.
- Decisions made for the build (not started): Claude builds (Gemini paused). Code `src/LabTests/` (comps LT-), lib copied
  from `src/Dopamine/lib` (not sets*/flow.ts/neon-shots.json); voice hard links public/audio/labtests-voice.wav +
  src/LabTests/lib/voiceover.json. Part 1 = 0 → mid("Blue.", "Even just imagining it") ≈ 156.7 s (Flow s1–s4 + s2 clip);
  render it in 4K = the look review (17.1 rule), then STOP for the user. Drawn Ethan: core Toon, curly black hair, beard,
  teal shirt (#12a39a-ish), sleeves rolled look. Check Commons for a free John Ridley Stroop photo (PersonIntro) before Part 1.
  Scripts to copy from 17.1 and retarget (Dopamine→LabTests, RD-→LT-): neon-scan.sh, grid.sh, tile.py, bells.py, renders/part.sh.
- 2026-12-21: CLIPS CLEANED (7: scenes 2, 11, 17, 26, 30, 32, 36; scene 26 = 96 frames) → media/videos/flow/sceneNNN-CLEAN.mp4,
  hard-linked public/flow/lt/sceneNNN-clip.mp4. Corner check (frame at 3 s): Veo text + star gone; faint inpaint SMUDGES
  left on 17, 26, 30, 32 (~150 px from the right edge, ~180 px from the bottom) → when used, give MaskedClip zoom ≈ 1.3
  or frame them so that corner is cropped, and check a full-size still. src/LabTests/lib/flow.ts written (36 stills, 7 clips).
  Flow extension reset. Clip originals still in Downloads/DevKathaHQ/17.2…/ (delete once the clips are checked in the film).
- PAUSED here (user: low token use for ~1 h 20 min). NEXT: the build steps in the note above, Part 1 first.
- 2026-12-21 (user: "go, build part 1 and render it in 4K"): PART 1 BUILT by Claude — src/LabTests/ (lib copied from
  Dopamine; cast.tsx = new Ethan: teal shirt, curly black hair, beard), act1.tsx + lib/sets1.tsx, compositions LT-Part1/LT-Full
  (ACT1_END = 156.67 s, 4700 frames). Places: LAB (3840 world: brain + lie detector → lab, score board) → door → ROOM
  (Ethan pops in, trophy cloud, Flow s2 clip) → TEST 1 door → ARCHIVE 1935 (Flow s3→s4, J. R. Stroop plain figure — no free
  photo exists on Commons/Wikipedia — journal, frontal-lobe head) → journal → BOARD (colour words, switch, 3-question quiz).
  Neon laps scanned (5). SFX check OK (67 cues). Stills every 3 s + full-size checks; fixed: FlowPic shapes are CENTRE+size,
  cloud beside Ethan's head, title as a bottom pill, Ethan walks to the door so the push never crops his head.
  Scripts retargeted: scripts/neon-scan.sh, scripts/grid.sh, renders/part.sh (LT-, labtests-voice.wav).
  4K render started (renders/part.sh 1 <bundle>, bundle %TEMP%/lt-part1-bundle) → media/videos/parts/part01-4K.mp4 + QC.
  NEXT: QC result → user reviews Part 1 (look review) → then Part 2 (from "Even just imagining it", Board scene continues).
- 2026-12-21 16:02 PART 1 RENDERED (11 min) + QC PASS: media/videos/parts/part01-4K.mp4 (3840x2160, 4700/4700 frames,
  -24.4 LUFS, SFX median 42.1 dB under voice). Found after the render, fixed in CODE ONLY (not re-rendered — user decides):
  part01 1:22.4 the TEST 1 bell (dingdong) only 0.5 dB under the voice → now a pop; part01 2:03.5–2:04.6 Ethan's "red!"
  speech bubble sat on his hair/face → moved above his head. WAITING for the user's Part 1 review.

## Part 1 v2 — user review fixes (2026-12-21, re-rendered 17:38–17:50, QC PASS)
User review of v1 ("omg too many mistakes"): host wink (eye shut for seconds) ×3, Ethan's beard, Stroop's name tag on his
forehead, 1:24–1:26 dive not smooth, colour words all black, "red!" bubble on Ethan's face. Fixed:
- No host wink anywhere (LabTests `HostLive` maps wink → happy); new core `beardStyle="full"` for Ethan; Stroop tag beside
  his head; plain board words in their own colours; bubble above the hair.
- Dives: `PortalZoom` inner glides to the centre while the doorway opens (no snap); `openAt` option; Room world 2400 px so
  the camera centres the TEST 1 door; Ethan stops beside the door; D1 + D2 1.2 s with `openAt 0.6`, no flash.
- Layout QA (tools/layout-qa.mjs, qa/act1) now run on the whole part: also fixed flask 1 crop, cloud at the top edge,
  shoes on the TEST 1 pill, badge over the head drawing in the journal dive, Ethan's hand at the right edge.
- QC: 3840x2160, 4700/4700, -24.4 LUFS, peak -6.5 dBTP, SFX 42.2 dB under voice, 0 spots under 10 dB.
Waiting for the user's review of Part 1 v2 before Part 2 ("Even just imagining it…", board continues).

## Part 2 (2026-12-21, user: "part1 is good, go build part2 render it and dont make mistakes")
- Part 1 v2 APPROVED by the user.
- PART 2 BUILT: src/LabTests/act2.tsx + lib/sets2.tsx, 156.67 → ACT2_END 288.89 s (2:12) = mid("first try", "Listen carefully").
  A BOARD (continues Part 1's last frame: same camera, quiz chip fades) — full-speed word flash, STUTTER jitter, friction
  sparks, Flow s5 on the board, Ethan bubbles "blue – no, red!" / "yellow – wait, green!" (right of the board, ≥60 px from
  the edges, tails above his hair), Flow s6 → dive into the board → B SIGNAL (3840): S1 Flow s7 + AUTOMATICITY, pan to S2
  race diagram (READING highway vs COLOR-NAMING path → MOUTH; BLUE screams first; Flow s8 alarm = ACC; barrier slams; PFC
  pushes RED out: "RED!") → reverse pull into the hall frame → C HALL (3000; score board + trophy LEFT of Ethan so his
  walk never crosses them): STROOP INTERFERENCE EFFECT, 0 / 1, trophy cracks, TEST 2 pill, Ethan beside the door →
  dive (openAt 0.6, no flash) → D LECTURE 1966: Flow s9, 1966 badge, PETER WASON (no free photo: Commons has only his
  grave) tag beside his head, ten students on the chalkboard, nine red.
- FlowPic note: the still always shows (p=1); `at` only times the clip → pop stills in with p={pop(now, t)}.
- Checks before the render: tsc; check-sfx OK (111 cues); neon scan 156.67–288.88 (4 laps); stills every 1.5 s; full-size
  stills of every new piece; all 3 transitions every 2nd frame; join still (Part 1 last ↔ Part 2 first); layout QA
  qa/act2 (only known false alarms left: photo frames as "heads", neon light, words on boards); SFX levels measured on an
  audio-only render (glitch 14.5 dB, boing 17.2 dB under the voice → lowered further; all others ≥ 18 dB).
- 19:01 PART 2 RENDERED (9 min) + QC PASS: part02-4K.mp4 (3967/3967, -23.6 LUFS, 0 spots under 10 dB; median 21 dB is a
  voice-subtraction artefact: gaps -67 dBFS). Frames from the file checked.
- User (again): one part ahead only — render N → prepare N+1 → QC N → start N+1 → prepare N+2.
- PART 3 BUILT (act3.tsx + lib/sets3.tsx; 288.89 → 431.06 = 2:22): lecture push → dive through the chalkboard → TABLE
  (Flow s10, cards E K 4 7 on their words, RULE banner, LOCK IN 3-2-1, Flow s11 clip + "EASY!", Ethan's picks, FAILED,
  Flow s12 gateway) → CLOSE-UP (cards flip: E→3, 4→B→A, 7→A; banner cracks; E and 7). Checks: stills, 2 dive strips,
  layout QA (fixed Ethan's hand at the right edge, countdown pill overlap), join, SFX levels (glass-shatter 7 dB under
  → 0.12; power-down + whoosh lowered). Table neon lap moved to 320.0–329.7 (the scan picked a time before the banner).
  Render started ~19:45 (bundle %TEMP%/lt-part3-bundle).
- PART 4 CODE WRITTEN while Part 3 renders (act4.tsx + lib/sets4.tsx; act3 close-up extended for 431–460; HallBack takes
  door/frameArt): 431.06 → 561.58 (2:10). Close-up confirmation bias → dive through card 7 → FEED (giant phone, Flow s13)
  → pull back into the TEST 3 hall → dive → OFFICE 2005 (Shane Frederick: no free photo — Commons has none; plain figure
  + "MIT RESEARCHER" tag) → dive into the CRT sheet → SHOP (bat & ball tags, 3-2-1, "10 CENTS!", Flow s14 → s15, 50 % / 80 %).
  NEXT (after Part 3 QC): neon scan 431.06–561.58, stills sheet, 4 transition strips, layout QA, join, SFX levels → render.
- 19:31 PART 3 RENDERED + QC PASS (4265/4265, -23.2 LUFS, 0 spots under 10 dB, sheet clean).
- PART 4 checked (neon 4 laps; stills; 4 transition strips; layout QA; fixes: feed neon only on the phone, mini cards
  clear of the host's pointer and the Flow caption, heart off the post text, office sheet raised + smaller calculator,
  sheet dive openAt 0.7; join; SFX levels ≥ 14 dB under) → 4K render started ~19:40 (bundle %TEMP%/lt-part4-bundle).
- PART 5 CODE WRITTEN (act5.tsx + lib/sets5.tsx; act4 shop extended with the slow maths + push; FlowPic `zoom`):
  561.58 → 693.62 (2:12). Kahneman = REAL photo (Commons "Daniel Kahneman (3283955327) (cropped).jpg", CC BY-SA 2.0,
  nrkbeta; media/images/archive/kahneman.jpg → public/archive/lt/), label "(REAL)" + credit line. Flow s17 clip shown
  at zoom 1.3 (smudge). NEXT after Part 4 QC: neon scan 561.58–693.62, stills, transitions, QA, join, levels → render.
- 19:52 PART 4 RENDERED + QC PASS (3915/3915, -23.5 LUFS, 0 spots under 10 dB, sheet clean).
- PART 5 checked (neon: 2 laps moved by hand to when their frames are on screen — the scan does not know when a prop
  appears; maths card no longer blank, Flow s14 no longer comes back behind it; systems room opens on the question +
  host, not an empty set; curtains moved to bg; strips; QA; join; levels ≥ 14.7 dB) → 4K render started ~20:10.
- PART 6 CODE WRITTEN (act6.tsx + lib/sets6.tsx; act5 screening room shows 1999 + Flow s19 after ACT5_END):
  693.62 → 843.62 (2:30). Chabris = REAL photo (Commons "Christopher Chabris, 2012 (cropped).jpg", CC BY-SA 2.5, Agaton
  Strom for PopTech); Simons: no free photo (Commons + Wikipedia checked) → plain figure + tag. On screen "MORE THAN YOUR
  BRAIN CAN PROCESS" instead of "millions of bits" (that line is still marked VERIFY).
- 20:13 PART 5 RENDERED + QC PASS (3962/3962, -23.4 LUFS) with 1 spot 9.4 dB under the voice at part05 0:00.4 (the pop on
  "And ten cents is completely wrong"; rule ≥ 10 dB) → gain 0.6 in CODE ONLY; not re-rendered (user decides).
- PART 6 checked (neon lap moved to the spotlight frame; spot room: camcorder + funnel centred and bigger, camcorder there
  while the dive opens; strips; QA; join; levels ≥ 17.4 dB) → 4K render started ~20:35.
- PART 7 CODE WRITTEN (act7.tsx + lib/sets7.tsx; act6 home extended with the push onto the wall frame): 843.62 → 993.21
  (2:30), ends on "Did you hear the word sleep on that list?" (Part 8 opens on the answer). Deese / Roediger / McDermott:
  no free photos (Commons + Wikipedia checked) → Deese plain figure + tag, R & M name cards. VO note: zero-length word
  "fifteen words I am" ≈ 15:19.6 sits in Part 7 — listen to it in the rendered part.
- 20:34 PART 6 RENDERED + QC PASS (4500/4500, -24.0 LUFS) with 1 spot 9.7 dB under the voice at part06 1:05.2 (the FILLER
  pop on "Even when asked directly") → explicit softer cue in CODE ONLY; fillers from Part 7 on at gain 0.75.
- PART 7 checked (2 blank-board gaps filled: s27 stays on the board until the list, s28 in from "don't write"; "FIVE WORDS
  · YES OR NO? · ANSWER IMMEDIATELY" before word one; veil in the bg layer; strips; QA; join; levels ≥ 17 dB). VO "I"
  zero-length at 919.62 inside "words I am" (continuous speech) → listen at part07 ≈ 1:16. Render started ~20:58.
- Remaining VO 993.21 → 1219.88 = 3:47 → split in TWO parts: Part 8 (→ 1104.18, the reveal + the memory web) and Part 9
  (score, takeaway, finale + 2 s fade; set FILM_COMPLETE = true there).
- PART 8 CODE WRITTEN (act8.tsx + lib/sets8.tsx; act7 DRM extended: word five, back to word 4, FALSE MEMORY stamp,
  strike-out, the list replayed, push onto the board).
- 20:55 PART 7 RENDERED + QC PASS (4487/4487, -23.3 LUFS, 0 spots under 10 dB, sheet clean).
- PART 8 checked (web neon lap moved to when the frame is up; two short blank-board moments filled; board-dive strip; QA;
  join; levels ≥ 17.5 dB) → 4K render started ~21:08.
- PART 9 (LAST) CODE WRITTEN (act9.tsx + lib/sets9.tsx; act8 web extended with a push onto the SLEEP hub — round gateway):
  1104.18 → 1222.28 (VO end 1219.88 + 2.4 s; FILM_COMPLETE = true → the last 2 s fade to black). SCORE (five rows, 0–2 =
  Harvard/MIT/radiologists, Ethan 0 / 5 + Flow s33) → TAKE (five benefit cards, Flow s34 + s35) → FINALE (5¢ ball, 7
  card, "sleep" struck out, Flow s36, wake up System 2). NEXT after Part 8 QC: checks → render Part 9 → join the film.
- 21:14 PART 8 RENDERED + QC PASS (3330/3330, -23.2 LUFS, 0 spots under 10 dB).
- PART 9 checked (2 neon laps moved; finale no longer opens on an empty room; 3 strips; QA; join; levels ≥ 17 dB) →
  4K render started ~21:30 with the "last" flag (fade allowed at the end).
- JOIN: renders/full-audio.sh + renders/join-full.sh (from 17.1, retargeted LT-, 9 parts). The film's audio is rendered
  ONCE from LT-Full, so the code-only level fixes (part05 0:00.4, part06 1:05.2) are in the film's sound without any
  video re-render. Output: media/videos/5 Real Lab Tests Your Brain Fails Right Now - FULL-4K.mp4 → tools/qc-video.sh.
- 21:29 PART 9 RENDERED (8 min). part.sh's QC died with the old session (partial qc-part09.txt, no status line) →
  re-run by hand 21:38: QC PASS (3542/3542, -23.0 LUFS, -5.1 dBTP, 0 spots under 10 dB, sheet looked at: clean).
  Stray empty folder `Prasad/AppData/Local/Temp/p2chk` (a split-path mistake) removed from the story folder.
- ALL 9 PARTS RENDERED + QC PASS (36,668 frames = 1222.27 s; lt-part9-bundle LT-Part1..9 frame counts match).
- JOIN (new session, 2026-12-21 ~21:40): full-audio.sh from %TEMP%/lt-part9-bundle (log renders/full-audio.log) →
  join-full.sh → film QC (`tools/qc-video.sh … 0 36668 renders/qc-film.txt renders/qc-film.jpg --label film --lufs -23.5
  --end-ok 2.5`) → stills both sides of the 8 joins → then package (Package.md, thumbnails, 4 community cards).
  Still open: VERIFY lines (ACC "conflict detector", "millions of bits") before the package; listen at part01 ~0:23.7 and
  part07 ~1:16 (zero-length words in continuous speech).
- 21:48 FULL AUDIO done (58,668,800 samples = 36,668 frames exactly; 3 chunks, 9 min).
- join-full.sh fix: `seq -w 1 9` gives "1" not "01" → `seq -f "%02g"`.
- 21:5x FILM JOINED + QC PASS: media/videos/5 Real Lab Tests Your Brain Fails Right Now - FULL-4K.mp4 — 3840x2160, 30 fps,
  36668/36668 frames, 1222.27 s (20:22), -23.5 LUFS, peak -4.3 dBTP, no black/freeze outside the end fade, SFX median 43.4 dB
  under the voice, 0 spots under 10 dB (the code-only fixes at part05 0:00.4 / part06 1:05.2 are in the film audio).
  Both sides of all 8 joins checked on the final file (scratchpad sheet): identical apart from blinks. Last frame black (luma ≤ 13).
  Film video = -c copy of the 9 checked parts (their 3 s sheets were looked at); renders/qc-film.jpg written, not re-viewed.
- RESUME HERE: package — VERIFY lines first (ACC "conflict detector", "millions of bits"; keep unsourced ones out of the
  text), Package.md (5 title+thumb pairs linted, 5–7 chapters, ai-content: yes, credits: Kahneman + Chabris CC BY-SA in
  media/images/archival-credits.json), 8K thumbnails from the cleaned Flow stills (17.1 pattern: src/FlowThumbs/thumbs.tsx),
  4 community cards (src/LabTests/community.tsx). Parts kept until the user OKs the film; then delete parts/ + part logs/QC.
  Clip originals in Downloads/DevKathaHQ/17.2…/ can go once the user OKs the film.
- PACKAGE DONE (2026-12-21, ~22:40): Package.md (5 title+thumb pairs linted 98–100; description 3,830 chars, 7 chapters
  from the voiceover times, 10 sources checked on Crossref; tags 365; 20 comments + replies; community caption + poll);
  8K thumbnails media/images/thumbnails/flow1-blue-or-red, flow2-see-the-gorilla, flow3-10-cents-wrong, flow4-above-average,
  flow5-heard-sleep (-8K.png, 7680×4320, src/FlowThumbs FT172-1…5; new optional `left` for a one-line top label);
  community cards media/images/community-post/post1–4.png (2160×2160, src/LabTests/community.tsx LT-Post1–4).
  VERIFY lines closed: ACC conflict detector = Botvinick et al. 2001; "millions of bits" = Koch et al. 2006.
  media/images/archival-credits.json written (Kahneman CC BY-SA 2.0, Chabris CC BY-SA 2.5).
  Preview fixes before the finals: gorilla label on one line over the ceiling (was over a player's head); ABOVE AVERAGE
  smaller/higher (touched Ethan's shoulder); thumb 5 swapped s33 closet → s28 bed "HEARD SLEEP?" (text covered his arm);
  card 3 price answers moved off the bat.
- OPEN for the user: watch the film; listen at film ~0:24 and ~15:19 (zero-length VO words); then delete parts/, part logs,
  per-part QC, the clip originals in Downloads, and the VO (after-delivery rule). Not committed.


**FINAL 2026-12-23 (user):** cleaned — parts, per-part QC/logs, voiceover WAVs, vo-parts, full-audio.wav and qa frames deleted. Kept: film, qc-film.*, BGM, Flow media, thumbnails, voiceover.json/SRT, scripts. Any change now needs a new voiceover and a re-render from code.
