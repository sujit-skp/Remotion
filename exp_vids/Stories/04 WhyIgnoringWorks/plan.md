# Why Ignoring Works — Story 04 plan (Bazinga Reality)

## ⏸ Status (2026-10-13)
- Antigravity's builds were dropped by the user; all AG code, renders and the old voiceover were deleted.
- **Done:** story v4 (`script-beats.md`, hook 94 STRONG, review 94/100, ~11 min) · characters (`src/WhyIgnoring/lib/Toon.tsx`, `cast.tsx`) · 12 sets (`lib/places.tsx`) · look sheets in `preview/` (approved).
- **Voiceover done** (2026-10-13): `voiceover.wav` 10:37 (last word 637.1 s), 1,679 words, 158 wpm, Andrew HD; hard-linked to `public/audio/why-ignoring-voice.wav` and `src/WhyIgnoring/lib/voiceover.json`.
- **Hook built** (2026-10-13): `src/WhyIgnoring/part1/hook.tsx` (0:00–0:17.1), sample entry `src/WhyIgnoring/sample.tsx` (comp WI-Hook), review render `renders/hook-720p.mp4`. **Waiting for the user's review of the hook.** Parts plan: 6 parts (0–117.3, 117.3–242.8, 242.8–361.6, 361.6–468.0, 468.0–568.8, 568.8–640.7 s).
- **Part 1 built** (2026-10-13): `part1/hook.tsx` + `part1/body.tsx` (turn, scan lab, Cyberball, lab monitor, park/frisbee → arcade + 100+ studies), comp `WI-Part1` in `src/Root.tsx` (`src/WhyIgnoring/compositions.tsx`). Own no-bleed camera `Cam04` + thin `Stage04` in `lib/places.tsx`. 4K render → `renders/Why Ignoring Works - Part1-4K.mp4` (log: `renders/part1-render-log.txt`). Next: Part 2 (117.3–242.8 s).
- **Part 2 built** (2026-10-13): `part2/body.tsx` (tests 1–2 in the cabinet + robots/rivals + Brain bell, 2004 text study phone + bars + stopwatch, 2010 painkiller room + NOT ADVICE, question card, savanna tribe/exile/night/alarm-wire/run back, broken arm vs cold shoulder card), comp `WI-Part2`. 4K → `renders/Why Ignoring Works - Part2-4K.mp4`. Known Part 1 nit: ball touches the CYBERBALL marquee ~0:58 (lower the phase-A arc, re-render Part 1). Next: Part 3 (242.8–361.6 s).
- **Part 3 built** (2026-10-13): `part3/body.tsx` (Athens ostracism, prison + UN 15 days, three waves w/ desaturate, kitchen argument, void, mind-office Brain detective), comp `WI-Part3`; opens by fading Part 2's last picture. Parts 1–2 re-rendered with readable labels + male hide outfits. Next: Part 4 (361.6–468.0 s).
- **Part 4 built** (2026-10-13): `part4/body.tsx` (4 needs crack, NO CONTROL bouncing words, women: heart-thread/oxytocin/snap/cortisol/LOGIC torn, hallway demand-withdraw + Biscuit + 74 studies + stonewall), comp `WI-Part4`. Next: Part 5 (468.0–568.8 s).
- **Part 5 built** (2026-10-13): `part5/body.tsx` (what switches it off, campfire vs read receipts + typing dots, Seen at midnight bedroom w/ Brain torch, face bubble, blank timestamp, worst story, WAITING; street cure: Priya call card, family card, Biscuit, Sam + cup, 2014 coffee study, TRIBE ✓), comp `WI-Part5`. Gotcha: at("On a screen") must pass 500 (phrase also in Part 1). Next: Part 6 (568.8–694.7 s, end 3 s after last word).
- **Part 6 built** (2026-10-14): `part6/body.tsx` (pause with a promise, split pause vs silent treatment→WEAPON, Maya's calm message + Priya in the window, Seen 3:14 callback, dawn tribe welcome, finale street + logo + SUBSCRIBE, ends 3 s after last word = FILM_END), comps `WI-Part6` and `WI-Full`. Next: join the 6 parts into the full film (concat + full audio), then the YouTube package.
- **FULL FILM DONE** (2026-10-14): `renders/Why Ignoring Works - FULL-4K.mp4` (3840×2160, 30 fps, 10:40, 1.03 GB), joined by `renders/join-full.sh` (full audio rendered once from WI-Full, parts concatenated -c:v copy); last ~2 s fade to full black, audio fades with it. Next: thumbnails from the user's ideas, then Package.md + 4 community cards.
- **Feet fix DONE** (2026-10-14): new side-view shoes in `lib/Toon.tsx` (heel under leg, toe toward facing; men wider stance + 1.3× shoes, trousers end on the shoe) and oval shoes in `lib/MindBrain.tsx`. All six parts re-rendered and re-joined: `renders/Why Ignoring Works - FULL-4K.mp4` (4K, 30 fps, 10:40, 1.04 GB). Next: thumbnails from the user's ideas, then Package.md + community cards.
- **Package DONE** (2026-10-14; no AI disclaimer, ai-content: no, brand CTA last line): `Package.md` (4 titles via title.py, ~3,540-char description w/ timestamps + citations, tags 329 chars, pinned comment, community caption + poll, 20 comments + 20 replies, thumbnail score table), 4 thumbnails 8K PNG in `thumbnails/` (src `src/WhyIgnoring/thumbs.tsx`, comps WI-Thumb1–4), 4 community cards 2160² in `community-post/` (src `community.tsx`, comps WI-Post1–4). Story 04 complete.
- **v5 story fixes** (2026-10-14, NOT rendered yet — user will say when): (1) hook trimmed: "In 2003, UCLA scans found why. But what does that silence cost you?" cut from the VO (hook now "Why do you feel you're dying when 1 text says Seen?" → hookscore 72 STRONG); (6) pauses capped: 0.2 s in the first 60 s, 0.42 s after → VO 10:02, film 10:05 (FILM_END = last word + 3 s). Original VO kept in `vo-original/`. SRT remapped, script files updated, Package timestamps updated. Visual fixes: hook alarm glow bound to Maya's x + walk re-timed; Ethan fades in left of the plant (no overlap); lab: Maya stays standing, screen-through to Cyberball on "a simple game to play"; Cyberball/test/frisbee throws hand-to-hand (arms 90°, ~70 px lower), stranger↔stranger frisbee passes arc over heads; absolute at(…, seconds) lookups replaced by word anchors. **Next:** re-render all six parts (`node ../tools/render-parts.mjs WI-PartN "…PartN-4K.mp4" --4k --force`, N=1..6) then `bash renders/join-full.sh` (from exp_vids/), then a stills check of the full film.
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
