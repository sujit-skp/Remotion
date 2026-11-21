# Why Your Brain Freezes When Someone Compliments You — Story 06 plan (Bazinga Reality)

Pipeline: BazingaReality/CLAUDE.md "The story pipeline" (Story 04 process). Code lives in `src/BrainFreeze/` (comp prefix `BF-`).
The user's package (`WhyYourBrainFreezes.md`) stays untouched; master script is `script-beats.md`.

## Status
- **2026-10-17 · Step 1 story review DONE**: `review.md` (spec 65 → v1 88; hook 37 WEAK → 86 STRONG). `script-beats.md`,
  `voiceover script.txt`, `Story Script.txt` (1,992 words). Fact fixes: Waterloo authors/finding, Baylor fMRI (wrong paper) removed,
  400 ms / 1.5–2 s numbers removed, Brummelman "anxiety" → challenge avoidance; added Swann 1987/1992 marriage, Keltner & Buswell 1997,
  Dijk 2009, Mueller & Dweck 1998, Zhao & Epley 2021. Closing points to Story 05 instead of a doorway-effect video that doesn't exist yet
  (the doorway effect is a good candidate for a future story).
- **2026-10-17 · Step 2 voiceover DONE**: Andrew HD (`en-US-Andrew:DragonHDLatestNeural`, the channel narrator of 04–05; the user said the
  spec has every detail, so no voice question). Raw 736.1 s → `scripts/cap-pauses.py … --cap 0.33 --first-cap 0.2 --first-secs 60` →
  **700.4 s (11:40)**, 1,970 words. Original kept: `media/audio/voiceover-original.wav` + `voiceover-original.json/.srt`
  (the user asked about the two files; told them why, offered to delete the original).
  Hard links: `public/audio/brain-freeze-voice.wav`, `src/BrainFreeze/lib/voiceover.json`.
  (Redo from repo root: `node tools/tts.mjs --file "BazingaReality/Stories/06 WhyBrainFreezes/voiceover script.txt" --voice en-US-Andrew:DragonHDLatestNeural --wav --out "BazingaReality/Stories/06 WhyBrainFreezes/voiceover"`, then cap pauses + re-link.)
- **2026-10-17 · Step 3 look sheet rendered, WAITING FOR THE USER'S OK**: `media/images/preview/cast-sheet.png`, `poses.png`,
  `set-01…12-*.png`, `sets-overview.png`. Code: `src/BrainFreeze/lib/cast.tsx`, `lib/places.tsx`, `castSheet.tsx` (comps BF-Cast, BF-Poses, BF-Sets).
  - New shared folder `src/core/` (REUSABILITY-PLAN step 1 started): `Toon.tsx` + `MindBrain.tsx` copied unchanged from Story 05
    (only import paths differ), `palette.ts`, `index.ts`. Toon got two optional props for this story: `blush` (0–1) and `sweat` (0–3);
    off by default, so nothing else changes. Older stories still use their own copies (untouched).
- **2026-10-17 · look-sheet round 2** (user feedback): boss renamed Priya → **Rachel** (US name); long hair redrawn as two side
  locks drawn BEHIND the neck (the neck always shows, no hijab look; was a solid sheet drawn over the neck); hands redrawn in
  `src/core/Toon.tsx` (palm + 4 separate outlined fingers + angled thumb, used by every Toon, the Brain and Young Ethan).
  Thumb then tucked back behind the palm (user: "make it go back"). New check sheet `preview/closeups.png` (comp BF-Close: hands at 8–11×, every woman's hair). All preview files re-rendered.
  WAITING FOR THE USER'S OK.
- **2026-10-17 · look APPROVED** ("Yes now its better").
- **2026-10-17 · hook changed by the user**: "Why does a compliment make you freeze? Why do you list three of your own mistakes before you
  can even stop yourself? A 1992 Texas lab finally found out... and the cost might surprise you." (hookscore 56 WORKABLE — long; user's choice).
  Voiceover re-recorded (Andrew HD): raw 738.1 s → capped **702.7 s (11:43)**, 1,980 words; originals re-made from the new raw.
- **2026-10-17 · Step 4 hook sample DONE**: `src/BrainFreeze/part1/hook.tsx` (0 → at("His boss blinks") = 38.8 s), entry
  `src/BrainFreeze/sample.tsx` (comp BF-Hook), render `media/videos/hook-720p.mp4` (38.9 s, 1280×720 + audio).
  Helpers: `lib/words.ts`, `lib/props.tsx` (Bubble, Thought, XCard, Tag, Note, EyeView), `voice.ts`, `sfx.ts` (rotate06).
  One heavy cue (siren-synth on "cost"). WAITING FOR THE USER'S REVIEW. Part 1 body starts at "His boss blinks" with the camera at
  [1.0, 960, 540], Ethan at x 990, Rachel at x 1580, the trophy on the floor at (1290, 909).
- **2026-10-17 · hook sample v2** (user: "at 2 sec some sfx is very loud, lower the panic sfx"): `glitch` on "freeze" (file peaks at −6.6 dB)
  now gain 0.12, len 0.7; `siren-synth` on "cost" gain 0.35, len 1.1. Peaks now −13 dB / −16 dB, under the voice (−9 dB).
  Rule for later parts: `glitch` is a loud file — always give it gain ≈ 0.12. Re-rendered `media/videos/hook-720p.mp4`. WAITING FOR THE USER'S OK.
- **2026-10-17 · hook OK → BUILD in progress** (user: "do parts by parts and at the end join them, do not stop"; user away ~5 h;
  a session cron job resumes from this file every 2 h if work stopped). Parts (cut at section starts): P1 0–93.4 · P2 → 227.0 (Swann + meteor)
  · P3 → 332.8 (cake + Waterloo) · P4 → 425.4 (spotlight + blush) · P5 → 533.7 (sandwich + inflated praise) · P6 → 670.6 (cost + fixes)
  · P7 → end + 3 s (payoff, close, fade). Comps BF-Part1…7 via `src/BrainFreeze/compositions.tsx` (BF_COMPS, one map in Root.tsx).
  Render: `bash "Stories/06 WhyBrainFreezes/renders/render-queue.sh" N` (from BazingaReality/) → `media/videos/Brain Freezes - PartN-4K.mp4`.
  - P1 BUILT + stills-checked + **4K DONE** (93.5 s, 3840×2160, audio).
  - P2 4K DONE (133.4 s). P3 4K DONE (105.7 s). P4 BUILT + checked → 4K rendering. P5 BUILT + checked → queued after P4
    (background waiter). Part stills before registering use `src/BrainFreeze/preview.tsx` (point it at the new part).
  - Lesson: anchor every phrase to its part start (`at("…", PARTn_START)`) — "So when Ethan says" repeats.
  - P4 4K DONE (92.7 s). P5 rendering. P6 + P7 BUILT + checked, registered; BF-Full registered.
  - Chain running in background: P6 after P5 → P7 → `renders/join-full.sh` (full audio once, concat, 2 s audio fade)
    → `media/videos/Why Your Brain Freezes - FULL-4K.mp4`. Status lines in `renders/render-queue-log.txt` ("join exit 0" = done).
    If interrupted: re-run `render-queue.sh` for missing parts, then `bash "Stories/06 WhyBrainFreezes/renders/join-full.sh"`.
  - Next: verify FULL (ffprobe 3840×2160, ~11:46, black last frame), dense sweep fixes (if any → re-render that part + re-join),
    then package (thumbnails, Package.md, community cards) and the 3 Shorts from the spec.
- **2026-10-17 · all 7 parts 4K DONE** (P1 93.5 · P2 133.4 · P3 105.7 · P4 92.7 · P5 108.3 · P6 136.9 · P7 ~37 s); dense sweep of
  BF-Full (235 stills, one every 3 s) clean — no crops, no labels on faces. Join started 19:50.
- **2026-10-17 · package DONE**: `Package.md` (4 titles via title.py, recommended #3 "The 1992 Study That Explains Why Compliments Hurt"
  98/100 with Thumb1 — Thumb1 repeats "praise" from title 1; description 3,983 chars, 7 timestamps, citations, CTA last; tags 374;
  pinned comment; community caption + poll; 20 comments + 20 replies). Thumbnails 8K PNG `media/images/thumbnails/Thumb1–4` (src
  `src/BrainFreeze/thumbs.tsx`, entry `thumbs-entry.tsx`), community cards 2160² `media/images/community-post/BF-Post1–4.png`
  (src + entry `community.tsx`). Shorts: the spec has 3 Short scripts — make them when the user asks (pipeline step 9).
- **2026-10-17 19:55 · FILM DONE + VERIFIED**: `media/videos/Why Your Brain Freezes - FULL-4K.mp4` — 3840×2160, 30 fps, AAC 320k,
  705.7 s (11:46), 537 MB; joins checked (frames at all 6 cuts), last frame black, audio fades to −91 dB. Hook sample deleted (superseded).
  Remaining (on request): 3 Shorts from the spec (pipeline step 9); commit (user asks).
- **2026-10-17 · Shorts (user: "Yes make the shorts")**: 3 new scripts from the spec with fact fixes, hooks scored
  (1: 82 STRONG "Why do you argue…"; 2: 81 STRONG "Why do you flinch…"; 3: 75 STRONG "Why does praise from someone you love feel like pressure?"
  — the spec's "anxiety spike" wording was not what Waterloo found). VO Andrew HD, 0.15 s pauses: 38.7 / 39.1 / 43.8 s
  (`shorts/<name>/`, WAVs in `media/audio/shorts/<name>/`, links `public/audio/bf-shortN.wav`, `src/BrainFreeze/shorts/voN.json`).
  Code `src/BrainFreeze/shorts/` (kit, Short1–3, entry, thumbs). Render: `bash "Stories/06 WhyBrainFreezes/shorts/make-shorts.sh"`
  → `media/videos/shorts/*-4K.mp4` (2160×3840). Vertical thumbs 8K `media/images/shorts/*-V-8K.png`. `## SHORT 1–3` in Package.md
  (Instagram captions 2,044 / 1,962 / 1,993 chars).
- Next after the OK: hook sample (0:00 → ~0:12 + the deflection scene start) at 720p → build parts → dense stills → 4K → package → Shorts.

## Decisions (from the style rules, spec items changed)
- Cast: Ethan keeps his Story 04–05 look (the spec names him) + an office lanyard; new characters Rachel (boss), Sam (friend),
  Sarah + Mike (coworkers), Young Ethan, Parent, tribe, Pup; scientists as plain name-tagged figures. The Brain is the pink MindBrain.
- Look: bright own sets (11) instead of the spec's dark slate + neon; no BGM (channel rule); light SFX, heavy cues ≤ 1 per 30–45 s;
  no talking mouths; quoted lines as speech bubbles; study cards (`StudyCard`) instead of glass UI cards.
- Parts plan (cut in pauses, ~1.5–2 min each, exact times from the word JSON at build time): P1 hook → four switches (~1:45),
  P2 switch 1 (→ ~3:45), P3 switch 2 (→ ~5:50), P4 switch 3 + blushing (→ ~7:50), P5 switch 4 + inflated praise (→ ~9:40),
  P6 cost + fix (→ end, ~11:43).
