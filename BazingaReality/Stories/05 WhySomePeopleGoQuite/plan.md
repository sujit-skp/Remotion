# Why Some People Go Quiet When They're Hurt — Story 05 plan (Bazinga Reality)

Pipeline: BazingaReality/CLAUDE.md "The story pipeline" (Story 04 process). Code will live in `src/GoQuiet/` (comp prefix `GQ-`).

## Status
- **2026-10-16 · Step 1 story review DONE**: `review.md` (spec 70 → v1 87; hook 41 WEAK → 84 STRONG), master `script-beats.md`,
  `voiceover script.txt`, `Story Script.txt` (2,189 words ≈ 13 min). User's spec untouched.
- **2026-10-16 · Step 2 voiceover DONE**: Andrew HD (user's choice), `voiceover.wav` 822 s raw → pauses capped
  (`scripts/cap-pauses.py … --cap 0.33 --first-cap 0.2 --first-secs 60`) → **779 s (12:59)**, 2,186 words. Originals in `voiceover-original.*`.
  Hard-linked to `public/audio/go-quiet-voice.wav` and `src/GoQuiet/lib/voiceover.json`.
  (Redo: `node tools/tts.mjs --file "BazingaReality/Stories/05 WhySomePeopleGoQuite/voiceover script.txt" --voice en-US-Andrew:DragonHDLatestNeural --wav --out "BazingaReality/Stories/05 WhySomePeopleGoQuite/voiceover"` from repo root, then cap pauses + re-link.)
- **2026-10-16 · Step 3 look sheet rendered, WAITING FOR THE USER'S OK**: `media/images/preview/cast-sheet.png`, `media/images/preview/ethan-poses.png`,
  `preview/set-01…14-*.png`, `media/images/preview/sets-overview.png`. Code: `src/GoQuiet/lib/cast.tsx`, `lib/places.tsx`, `castSheet.tsx` (comps GQ-Cast, GQ-Ethan, GQ-Sets).
- **2026-10-16 · look-sheet round 2** (user feedback): Story 05 now has its own `src/GoQuiet/lib/Toon.tsx` + `MindBrain.tsx`
  (copies of Story 04's, which stay unchanged): real hands with 4 fingers + thumb (`Hand`, also on Brain, Young Ethan, babies),
  proper seated pose (thighs forward, knees bent, hands on the lap; dress lap), visible neck, chin-only beard (no "hijab" look).
  Young Ethan holds a small drawing up in one hand (no "envelope" shirt). Seat heights: bed duvet 762, love-lab cushions 765, film-lab seats 782.
  Re-rendered all preview files. WAITING FOR THE USER'S OK.
- **2026-10-16 · look APPROVED** (after the thumb was made smaller).
- **2026-10-16 · Step 4 hook sample DONE**: `src/GoQuiet/part1/hook.tsx` (0:00–23.95 s, HOOK_END = at("What's happening")),
  entry `src/GoQuiet/sample.tsx` (comp GQ-Hook), render `renders/hook-720p.mp4` (24.0 s). WAITING FOR THE USER'S REVIEW.
  Helpers: `lib/words.ts`, `voice.ts` (audio/go-quiet-voice.wav), `sfx.ts` (rotate05).
- **2026-10-16 · hook v2** (user's notes): window hidden while the chat card is up and during the split; dots turn red and
  backspace one by one (1.05 bump); Ethan deadpan until "What does it cost?"; gauge needle sweeps into a red zone, BPM 72 → 87 → 100+;
  red (#EF4444) connector; stronger frost, cyan-edged snowflakes, Ethan shivers on "went cold"; card says "SIDE A", staggered
  (pop 0:15, "the one waiting" 0:17, Maya's halo pulses on "silence", INJURY slams in 0:21); no Maya floor glow; no rotating
  arrows — push-in 1.0 → 1.22 on Ethan with viewfinder brackets (camera ends at [1.22, 790, 640]: Part 1 body must start there).
  Re-rendered `renders/hook-720p.mp4`. WAITING FOR THE USER'S REVIEW.
- Parts plan (cut in pauses, ~2–2.5 min each): P1 0–~140 s (hook → roadmap end), P2 → end of love lab/flooding (~215 s),
  P3 → speechless terror (~320 s), P4 → poker face + third gear (~465 s), P5 → childhood + backfire (~605 s), P6 → fixes 1–2 (~735 s), P7 → fix 3 + outro (end).
  Exact cut times to be set from the word JSON when each part is built.
- **2026-10-16 · hook approved; BUILD in progress** (7 parts, comps GQ-Part1…7 in src/Root.tsx via `src/GoQuiet/compositions.tsx`):
  P1 0–96.6 · P2 96.6–203.3 · P3 203.3–303.7 · P4 303.7–441.9 · P5 441.9–577.8 · P6 577.8–699.2 · P7 699.2–end (+3 s).
  Shared drawings: `src/GoQuiet/lib/props.tsx`. Render each: `node ../tools/render-parts.mjs GQ-PartN "Stories/05 WhySomePeopleGoQuite/renders/Go Quiet - PartN-4K.mp4" --4k --force` (from BazingaReality/).
  - **Camera bug fixed (2026-10-16 evening)**: Cam04 used to wrap only the characters (sets stayed still), so zooms/pans
    slid people off their furniture. Now every scene is `<Cam04><Set>…</Set></Cam04>` (like the hook). The first 4K renders of
    P1–P3 were made before the fix → re-rendering.
  - Parts 1–5 built + stills-checked. 4K queue running: `bash "Stories/05 WhySomePeopleGoQuite/renders/render-queue.sh" 1 2 3 4 5`
    (log `renders/render-queue-log.txt`; each part's log `renders/partN-render-log.txt`). If interrupted, re-run the queue for the missing parts.
  - **STOPPED HERE (2026-10-16, user at 98% usage).** Part 6 is BUILT and registered (`src/GoQuiet/part6/body.tsx`, comp GQ-Part6),
    typecheck + lint clean, check stills rendered to `%TEMP%/gq/p6/sheet0-5.png` but NOT yet reviewed.
    **Resume:** (1) Parts 1–5 4K renders DONE and verified 21:56 (3840×2160 + audio; 96.6 / 106.7 / 100.4 / 138.2 / 135.9 s);
    re-run `render-queue.sh` for any missing part. (2) Review Part 6 stills (re-render them if %TEMP% was cleared:
    `npx remotion bundle --out-dir=<tmp>` then `OFFSET=577.805 SCALE=0.5 node scripts/stills.cjs <tmp> GQ-Part6 <out> 580 585 …`),
    fix crops/overlaps, then `render-queue.sh 6`. (3) Build Part 7 (699.2 → last word 779.02 + 3 s): fix 3 side-by-side
    (eye-contact card, kitchen-table interrogation lamp, park walk + car ride), back to 3:34 (Ethan sends the message, Maya smiles),
    outro + end card (logo, Part 1 tile, SUBSCRIBE), last 2 s fade to black. (4) GQ-Full + join-full.sh (copy Story 04's),
    dense stills sweep, then the package (thumbnails, Package.md, community cards).
  - Part 6 (577.8–699.2: fix 1 twenty-minute break, fix 2 name it to tame it): built (see above). Then Part 7 (fix 3 + outro, ends 3 s after the last word),
    then join-full.sh (full audio once, concat parts, 2 s fade to black) → dense stills sweep → package.
  - User: stop at 98% usage (2026-10-16).
- **2026-10-17 · resumed (limit back):** P6 reviewed + fixed, 4K render done/running; P7 BUILT (`part7/body.tsx`, FILM_END = last word + 3 s,
  2 s fade to black in picture) + stills-checked; `GQ-Full` registered. `renders/finish.sh` (background) waits for P6, renders P7, then
  `renders/join-full.sh` → `media/videos/Why Some People Go Quiet - FULL-4K.mp4` (status lines in `render-queue-log.txt`, `join-log.txt`).
  Next: verify the full film (ffprobe, joins, black end) + dense stills sweep; package (thumbnails, Package.md, community cards).
- **2026-10-17 · package DONE:** `Package.md` (4 titles via title.py, rec. "Why You Can't Talk When Hurt: 1996 Scans" 100/100;
  description 3,944 chars, 7 timestamps, citations, CTA last line; tags 363; pinned comment; community caption + poll; 20 comments + 20 replies),
  thumbnails 8K PNG `thumbnails/Thumb1–4-*.png` (src `src/GoQuiet/thumbs.tsx`, comps GQ-Thumb1–4), community cards 2160²
  `community-post/GQ-Post1–4.png` (src `community.tsx`). All 7 parts rendered 4K; join running (`renders/join-log.txt`).
  Next: verify FULL (ffprobe 3840×2160, ~13:02, black last frame), full-film stills sweep. Shorts only when the user asks.
- **2026-10-17 · FILM DONE:** `media/videos/Why Some People Go Quiet - FULL-4K.mp4` — 3840×2160, 30 fps, 13:02 (782.0 s), 387 MB;
  joins checked at all 6 part boundaries, last frame black, audio silent at the end. Ready to upload with `Package.md`,
  `thumbnails/`, `community-post/`. Not done: a frame-every-3-s sweep of the joined film (each part was stills-checked
  before its render); 3 Shorts (only when the user asks; pattern src/WhyIgnoring/shorts/). Code not committed yet.
- **2026-10-17 · 3 SHORTS** (user's direction: `Shorts - Why Some People Go Quiet.md`): hooks re-scored and rewritten
  (spec 37–46 WEAK → 73 / 68 / 69), facts fixed (1996 = trauma survivors, Broca's "went quiet", not "dark"). Andrew HD VOs, pauses 0.15 s
  (41.9 / 46.7 / 43.1 s). Code `src/GoQuiet/shorts/` (kit.tsx: captions y 1280 + yellow active word, safe zone x 80–920 / y 220–1420,
  TOP/BOTTOM splits; Short1–3.tsx; entry.tsx; thumbs + thumbs-entry.tsx). Render: `bash "Stories/05 WhySomePeopleGoQuite/shorts/make-shorts.sh"`
  (from BazingaReality/) → `shorts/<short>/<Name>-4K.mp4`; 8K vertical thumbs `*-V-8K.png`; Package.md SHORT 1–3 (titles 98/100/94, IG captions 1,940–2,039).
  User will watch everything together and give feedback.
- **2026-10-17 · Shorts v2** (user feedback: characters too small, cut heads, empty space, a line at the top): characters ~1.5× bigger,
  TopMaya/BottomEthan split helpers (head below the split line), set outline removed (SetView stroke none), captions at y 1440 / 880 in splits.
  Re-rendered all 3 (4K). **Long film:** user reviewed it ("seems good"); dense sweep (every 3 s) found only the park tree behind Maya
  (12:30–12:48) → trio moved along the path; Part 7 re-rendered, film re-joined 23:43 (3840×2160, 13:02).
  Waiting for the user's feedback on the Shorts.
- Old next-step note: Step 4 hook sample (0:00–~0:12 + "the other side" to ~0:20), 720p.
- Music: none (user, 2026-10-16).

## Decisions
- Sequel to Story 04: the spec asks to reuse **Ethan** (lead, blue shirt) and **Maya** (coral dress), so the Story 04 Toon rigs are reused (sequel exception to "fresh lead per story"). New: Young Ethan, Biscuit, name-tagged scientists. New sets for every scene (bedroom, living room, 1980s love lab, 1996 PET room, mind control room, film lab, dusk forest, nursery/childhood kitchen, hallway, bathroom, UCLA lab, park path, car).
- Pauses: spec says 0.20 s in the first 60 s, 0.30–0.35 s after (overrides Story 04's 0.42 s).
- Runtime: v1 ≈ 13 min (spec targeted ~11; extra = cited research added in review, inside the 10–15 min rule).
- Close: one spoken subscribe ask + Part 1 pointer.
- Music: spec asks for a quiet ambient bed at −26 dB; channel default is none — asked the user.
