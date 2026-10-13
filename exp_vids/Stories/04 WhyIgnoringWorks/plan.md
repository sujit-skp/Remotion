# Why Ignoring Works — Story 04 plan (Bazinga Reality)

## ⏸ Status (2026-10-13)
- Antigravity's builds were dropped by the user; all AG code, renders and the old voiceover were deleted.
- **Done:** story v4 (`script-beats.md`, hook 94 STRONG, review 94/100, ~11 min) · characters (`src/WhyIgnoring/lib/Toon.tsx`, `cast.tsx`) · 12 sets (`lib/places.tsx`) · look sheets in `preview/` (approved).
- **Voiceover done** (2026-10-13): `voiceover.wav` 10:37 (last word 637.1 s), 1,679 words, 158 wpm, Andrew HD; hard-linked to `public/audio/why-ignoring-voice.wav` and `src/WhyIgnoring/lib/voiceover.json`.
- **Hook built** (2026-10-13): `src/WhyIgnoring/part1/hook.tsx` (0:00–0:17.1), sample entry `src/WhyIgnoring/sample.tsx` (comp WI-Hook), review render `renders/hook-720p.mp4`. **Waiting for the user's review of the hook.** Parts plan: 6 parts (0–117.3, 117.3–242.8, 242.8–361.6, 361.6–468.0, 468.0–568.8, 568.8–640.7 s).
- **Part 1 built** (2026-10-13): `part1/hook.tsx` + `part1/body.tsx` (turn, scan lab, Cyberball, lab monitor, park/frisbee → arcade + 100+ studies), comp `WI-Part1` in `src/Root.tsx` (`src/WhyIgnoring/compositions.tsx`). Own no-bleed camera `Cam04` + thin `Stage04` in `lib/places.tsx`. 4K render → `renders/Why Ignoring Works - Part1-4K.mp4` (log: `renders/part1-render-log.txt`). Next: Part 2 (117.3–242.8 s).
- **Part 2 built** (2026-10-13): `part2/body.tsx` (tests 1–2 in the cabinet + robots/rivals + Brain bell, 2004 text study phone + bars + stopwatch, 2010 painkiller room + NOT ADVICE, question card, savanna tribe/exile/night/alarm-wire/run back, broken arm vs cold shoulder card), comp `WI-Part2`. 4K → `renders/Why Ignoring Works - Part2-4K.mp4`. Known Part 1 nit: ball touches the CYBERBALL marquee ~0:58 (lower the phase-A arc, re-render Part 1). Next: Part 3 (242.8–361.6 s).
- (VO command, for a redo:
  (`node tools/tts.mjs --file "exp_vids/Stories/04 WhyIgnoringWorks/voiceover script.txt" --voice en-US-Andrew:DragonHDLatestNeural --wav --out "exp_vids/Stories/04 WhyIgnoringWorks/voiceover"`, run from the repo root)
  → hard-link `voiceover.wav` to `public/audio/why-ignoring-voice.wav` and `voiceover.json` to `src/WhyIgnoring/lib/voiceover.json`
  (`words.ts` needs it to compile).)

## Decisions
- Lead: **Maya** (adult woman, coral fitted dress, long dark hair, mustard clip, gold studs). Narration in second person.
- Style (2026-10-13 redesign): adult Toon figures (~4 heads, dot eyes + brows, arms from under the sleeve, both arms visible), own MindBrain mascot, thin ~2 px outlines, calm 2–4-prop sets, palette.ts (colour-blind friendlier). SFX: light cues often, heavy (alarm/slam/riser) ≤ 1 per 30–45 s. No hard cuts; characters never mouth-talk.
- No music. No Shorts. No subtitles. Film 10–15 min (v4 ≈ 11 min). 4K final, 8K PNG thumbnails, Package.md, 4 community cards.
- Approval stops: look sheet (done) and before the 4K render.

## Files
| File | What |
|---|---|
| `Story Script - original.txt` | the user's original (never edit) |
| `script-beats.md` | **master** v4 script: spoken lines + ON SCREEN beats |
| `voiceover script.txt` / `Story Script.txt` | generated from the master (tags / plain) |
| `review.md` | scores (v2, v3, v4), hooks tried, fact sources |
| `preview/` | cast sheet, Maya poses, 13 set stills + overview |
