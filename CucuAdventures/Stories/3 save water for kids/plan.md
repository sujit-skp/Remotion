# The Last Drop — plan + status

**Film:** `src/LastDrop/` · Studio entry `npx remotion studio src/lastdrop.ts` · composition `Last-Drop` (with the Cucu watermark).
**Voiceover:** 24:28, 368 lines, 17 sections (`tools/cast.mjs`; cast.json: narrator Jenny, Max Jason, Emma Ana, Wally Tony …;
pitch shifts kept ≤ ±12% so nothing sounds robotic; sad style mapped to friendly; narrator 150 wpm). **Music:** `music.mp3` (kidsmusic.py, 108 bpm).
Media hard-linked into `public/lastdrop/`. New shared SFX (BazingaReality/public/sfx): drip, tap-run, splash, gurgle, squeak, bubbles, spray, pour, clank, scrub, timer, cheer, woof, tweet, splat.
Line index for builders: `lines.txt`.

## Build
1. Kit (parallel builders): cast.tsx (characters), town.tsx (Sunnyville), kingdom.tsx + places.tsx (water kingdom), props.tsx — briefs: `src/LastDrop/KIT-BRIEF.md`.
2. Scenes 1–17 (`src/LastDrop/scenes/`), brief `src/LastDrop/SCENE-BRIEF.md`; stills via `node ld-stills.mjs`.
3. Integrate, stills pass over the whole film, render 4K on the GPU in parts (`render-parts.mjs --gpu`).
4. Shorts (5 × 4K 9:16, own covers, caption slots), thumbnails (8K PNG), community posts, `Package.md`.

## Status
- 2026-10-05: script, voiceover, music, SFX done; kit being built.
- 2026-10-05 16:00: kit done (cast, town, kingdom, places, props — previews `Last-Drop-Kit-*`). Package.md written. Shorts.tsx written
  (5 shorts: No-Water, Meet-Wally, Bath-Monster, Toothbrush-Race, Water-Challenge). Scenes 1–17 being built by 9 builders
  (stopped once at the usage limit, resumed 15:58). If interrupted: any scene file still 14 lines long is an unbuilt placeholder —
  rebuild it from `src/LastDrop/SCENE-BRIEF.md`.
- Next: integrate + full stills pass → `node ../tools/render-parts.mjs Last-Drop "Stories/3 save water for kids/renders/Last-Drop-4K.mp4" --4k --gpu --vo "Stories/3 save water for kids/voiceover.json"` → shorts, thumbnails (8K PNG), community posts.
- 2026-10-05 ~16:30 (usage ~88%): scenes 6, 11, 12 finished and checked. Others have code and are wrapping up (told to skip re-checks).
  Thumbnails (8K PNG) + community posts rendering via `render-all.sh stills`. Main src/Root.tsx now includes `<LastDropRoot />`.
  To resume: check each scene file (14 lines = placeholder → rebuild), `npx tsc --noEmit`, a full stills pass with
  `node ld-stills.mjs <dir> 0.25 <secs…>`, then `bash "Stories/3 save water for kids/render-all.sh" film` (then `shorts`).

## RESUME HERE (paused 2026-10-05 ~16:40 to save the usage limit)
- All 17 scenes written (11,800 lines); `npx tsc --noEmit` + `npx eslint src/LastDrop` clean.
- Stills-checked by their builders: 4, 5, 6, 9, 10, 11, 12, 15. **Not yet checked: 1, 2, 3, 7, 8, 13, 14, 16, 17**
  (builders stopped just before their stills pass). Builder notes to verify: 662, 762, 771 s (scene 9/10 camera tweaks),
  scene 15 fixes unrendered; 9:16 Shorts may crop wide two-sink shots in scene 11 (Short 4) — check in the Shorts pass.
- Done: voiceover 24:28, music, SFX, Package.md, thumbnails 8K PNG (10), community posts 2160² (4).
- Next (run 3–4 agents max at a time, or do it in the main session):
  1. one stills pass over the unchecked scenes: `node ld-stills.mjs <dir> 0.25 <secs…>`; fix what's wrong
  2. `bash "Stories/3 save water for kids/render-all.sh" film` (GPU, 4K parts; re-run with `--only` if the 2 h cap hits)
  3. `bash "Stories/3 save water for kids/render-all.sh" shorts`; ffprobe every file (4K) and play-check.

## Status: COMPLETE (2026-10-05 21:40)
- Film `renders/Last-Drop-4K.mp4`: 3840×2160, 24:28, AAC audio, 7.62 GB (stills-checked; parts 1, 2, 5, 6 re-rendered after fixes).
- Shorts `renders/shorts/` (5 × 2160×3840 with audio, 59–68 s, captions placed clear of characters).
- Thumbnails `thumbnails/` (10 × 8K PNG), community posts `community-post/` (4 × 2160²), Pinterest pins `pinterest-pin/` (3 × 1000×1500), `Package.md`.
- To fix a scene later: edit it, then `bash "Stories/3 save water for kids/render-all.sh" film --only N` (parts listed in renders/parts/).

## NEXT RUN — round-2 fixes (approved by the user 2026-10-05 23:30; start only when the user says "let's start" for this folder)
All code changes are DONE (user's 10 points + readable name tags): brighter hook without "Shhh… listen", Emma in a bathtub,
no wristband on Max, new hands, Mom's glass, Dad's hose from behind the tank, "Shhhhhh" removed from the narration
(voiceover 24:10; scene code keeps the old line numbers via `REMOVED_BEFORE` in timing.ts), flower clear at ~10:45,
like + subscribe ending, small subscribe pop-ups every ~3 min (`SubscribePop.tsx`, not in Shorts). Part 1 approved:
`renders/Part1-review.mp4`.
When the user says "let's start":
1. Quick stills check (~20–30k tokens): the end card (~1440–1450 s: LIKE then SUBSCRIBE), scene 11 "Night night!" word
   (~860 s), scene 6 (~360 s) and scene 9 (~615 s) water-sound words. Fix anything wrong.
2. Update Package.md chapter timestamps from voiceover.json `sections` (all shifted; film is now 24:10).
3. Run detached: `nohup bash "Stories/3 save water for kids/finish-v2.sh" > "Stories/3 save water for kids/finish-v2-log.txt" 2>&1 &`
   (~3 h 45 min GPU: parts 2–14 + join, 5 Shorts, thumbnails/posts/pins). Schedule one check for when it should end.
4. Final: ffprobe the film (3840×2160, ~24:10, audio) + 5 Shorts (2160×3840, audio) + stills sizes; delete Part1-review.mp4
   once the film is verified; report. Budget ~50–70k tokens.

## Status: COMPLETE — round 2 (2026-10-08 20:45)
- Film `renders/Last-Drop-4K.mp4`: 3840×2160, 24:10, audio (all round-2 fixes). Shorts: 5 × 2160×3840 with audio.
- Thumbnails 10 × 8K PNG, community posts 4 × 2160², Pinterest pins 3 × 1000×1500 — all re-rendered with the new hands.
- Package.md chapter times updated for 24:10. Part1-review.mp4 deleted (it is film part 1).
