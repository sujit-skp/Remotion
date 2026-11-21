# The Goose with the Golden Eggs — plan + status

**Film:** `src/GoldenGoose/` · Studio composition `Golden-Goose-Part1` (scenes 1–3, 0:00–2:52), with the Cucu watermark.
**Studio (this story only):** `npx remotion studio src/goose.ts`.
**Look (round 2 feedback):** its own "Golden Valley" world (not the Red Hen meadow), thin self-coloured outlines on everything (like `Little-Red-Hen-SelfOutline`), new front-facing boots, Goldie's neck as one smooth shape with a full golden collar.
**Voiceover:** 16:53, 201 lines (`tools/cast.mjs`; Goldie's honks are library SFX played by cast.mjs). **Music:** `music.mp3` (kidsmusic.py, 17 min).
Media hard-linked into `public/goose/`. All new sounds are in the shared library `BazingaReality/public/sfx` (honk, honk-sad/-ask/-scared, rooster, cluck, bleat, clink, creak, tractor, rain).

## Cast
Jack (straw hat, ginger hair, mustard shirt, teal patched overalls, holey boots → new boots later) · Goldie (white goose, golden ribbon) ·
background chickens, rooster, two goats. Still to design: Goldsmith, Henry, Emma, Noah, Lily.

## Status: COMPLETE (2026-10-03 22:36)
- Film: `renders/Golden-Goose-4K.mp4` (3840×2160, 16:53, AAC audio, 1.3 GB). Shorts: `renders/shorts/` (5 × 4K 2160×3840, 46–54 s). Thumbnails: `thumbnails/` (5 designs, one cover per Short; 8K PNG only, H and V). Package: `Package.md`.
- To fix a scene later: edit it, then re-render only its part with render-parts `--only N` (parts are kept in `renders/parts/`).

## History (2026-10-03, full workflow approved by the user after Part 1)
- Done: Part 1 (scenes 1–3); shared kit for the rest — Henry, Goldsmith, Emma, Noah, Lily (`Person` in cast.tsx), sitting/lying poses,
  sets (shop, kitchen, bedroom in `interiors.tsx`; Henry's apple tree + bench, pond, hilltop, swing, tractor, new barn in `world.tsx`),
  preview composition `Golden-Goose-Kit`. Brief for scene builders: `src/GoldenGoose/SCENE-BRIEF.md`.
- Scenes 4–14: built (agents, then integrated); tsc + eslint clean; one stills pass over every scene looked right.
- Film render started (4K, 9 parts in `renders/parts/`, log `renders-log.txt`). If interrupted, re-run the same render-parts command: finished parts are kept.
- After the film: `bash "Stories/2 The Goose With The Golden Eggs/render-extras.sh"` (from CucuAdventures/) renders the 5 shorts + thumbnails.
- Shorts: `Shorts.tsx` (5 × 9:16, `Golden-Goose-Short-*`), thumbnails `Thumbnails.tsx` (3 × H/V), `Package.md` — done, rendering after the film.
- Compositions (Studio entry `src/goose.ts`): `Golden-Goose` (full), `Golden-Goose-Part1…6`, shorts, thumbs, kit.
- Next: integrate + stills check all scenes → render `Golden-Goose` 4K with `node ../tools/render-parts.mjs Golden-Goose "Stories/2 The Goose With The Golden Eggs/renders/Golden-Goose-4K.mp4" --4k --vo "Stories/2 The Goose With The Golden Eggs/voiceover.json"`
  → render the 5 shorts (4K) + thumbnails (8K PNG only).

## Parts (review one at a time in the Studio, no render until approved)
| Part | Scenes | Status |
|---|---|---|
| 1 | 1 Hook · 2 Jack's Little Farm · 3 Something Shiny | round 2 changes done, in Studio — waiting for feedback |
| 2 | 4 Goldsmith · 5 Thank You, Goldie · 6 Again and Again | todo |
| 3 | 7 A Very Special Goose · 8 More, More, More | todo |
| 4 | 9 Under the Apple Tree · 10 The Night in the Barn | todo |
| 5 | 11 Empty Nests · 12 Henry's Lesson | todo |
| 6 | 13 A Grateful Heart · 14 The Greatest Treasure | todo |
| — | 5 Shorts (9:16), thumbnails, YouTube package | todo, after the film |

## Next
Apply Part 1 feedback, then build Part 2 (goldsmith's shop set, goldsmith character, porch at night, egg-counting montage, farm upgrades + tractor).
