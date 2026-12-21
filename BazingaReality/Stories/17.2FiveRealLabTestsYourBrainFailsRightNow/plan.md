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
