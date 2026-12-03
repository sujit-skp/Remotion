# The Baby Elephant Who Saved a Seat for Mouse

Ada the baby elephant saves a tiny stool beside her enormous chair so her baker friend Mouse can enjoy the lantern parade, only to discover that Toad's coat button, Owl's cushion, and Giraffe in the front row completely block Mouse's view. When Ada lies down to see the world from Mouse's height and stretches her yellow ribbon along the front so small creatures can sit ahead of tall ones, everyone gets a clear view of the grand blue paper elephant lantern carried by twelve tiny mice.

## ▶ STATUS 2026-12-03 14:40 — the 2.5D film REPLACES the pop-up film (user). Deliverables:
- Film: media/videos/SeatForMouse-4K.mp4 (the 2.5D film, renamed; QC media/videos/qc/qcfilm.*). Pop-up film, its mix, its QC
  and its film stills deleted. `join-3d.sh` now writes this file name.
- Thumbnails: media/images/thumbnails/SeatForMouse-Thumb-A.png ("SEAT SAVED!") + -B.png ("BEST VIEW!"), 4K, branded;
  rendered from `src/Seat3D/thumbs.tsx` (comps Seat3D-ThumbA/B, `npx remotion still … --scale=2`, then brand-thumbs.py).
  The earlier user-supplied jungle-style art kept as -C-art.png / -D-art.png.
- Package.md updated: 2.5D note, new chapter times (0:37 1:06 1:55 2:22 2:56 3:44 4:25), thumbnails table, A/B test;
  all 4 titles re-linted with both thumbnail texts (98). Not committed.

## (earlier) STATUS 2026-12-03 14:10 — 2.5D FILM DELIVERED for review: media/videos/SeatForMouse-3D-4K.mp4 (5:12, 9356 frames)
Film QC PASS (3840x2160, -14.6 LUFS, peak -1.7 dBTP, no black/frozen, music+SFX 19.3 dB under the voice); joins at 1:58 and
3:47 checked frame by frame (no jump). Render speed ~8 frames/s at 4K (part 1 7m17s, part 2 6m53s, part 3 5m14s of frames;
~10 min per part with NVENC + QC). The 3 part files + per-part QC were deleted after the join (user: remove duplicates) —
a fix now = re-render that part (`render-3d-part.sh N`, ~10 min) + the other parts again, or re-render all three (~30 min),
then `join-3d.sh`. Pop-up film (media/videos/SeatForMouse-4K.mp4) kept; its parts deleted too. Not committed.
OPEN: user's review of the 2.5D film; whether the 2.5D film replaces the pop-up one; Package.md + thumbnails for the 2.5D film.

## 2026-12-03 afternoon — 2.5D parts 2 + 3 built by Claude (user: "no need to use Gemini … it will make mistakes")
User OK'd part 1 ("part1 is good, now render part2 and 3, don't make mistakes").
- Part 2 = 118 → 227.2 s (lines 26–48): `src/Seat3D/film2.tsx` (Parade Street then crane up → sky crossfade → The Corner at
  Dusk), `sets2.tsx` (Corner set: round tower, curved road, glowing lamps, lantern bunting), `cast2.tsx` (Hedgehog,
  Ducklings, teacup Frog, combo + star lanterns, Ada's teacup, paper bag, Join-in hand; part 3: elephant lantern, cinnamon
  star, petal, note), new optional poses in `cast.tsx` (Ada lie/carry/holdRibbon/laugh, Mouse tilt/daisy/offer/carry,
  Toad stand/arms/bun, Owl cushion back, Giraffe bend + ribbon in mouth, Bearer scratch/stretch). 4K: 
  `media/videos/3d/SeatForMouse-3D-Part2-4K.mp4` QC PASS (3276 frames, -14.6 LUFS, 19.9 dB under the voice).
- Part 3 = 227.2 → 311.855 s (lines 49–65): `src/Seat3D/film3.tsx` (elephant + 12 bearers on the corner path, POVs from
  Ada's and Mouse's height, bell + "ding!", stars, bun, petal, moral, goodbye hops, subscribe card, crane up, 2 s fade to
  black over picture + watermark). Comp `Seat3D-Part3` (2540 frames): `P3_LAST=2539 bash render-3d-part.sh 3`.
- Sounds (events-3d.json): page turn → whoosh/sparkle/whoosh at 173.5–175.9; book closing → pop 303.45 + whoosh 305.2.
- Join: `bash join-3d.sh` → `media/videos/SeatForMouse-3D-4K.mp4` + whole-film QC (expects 9356 frames).
- Checks done before each 4K: every frame at 1/3 size, sheets every 1–1.5 s looked at, full-size stills of the key beats,
  flicker scan (only cuts spike), part 1 pixel-identical after the part 2/3 code (PSNR inf).
- Lessons (also in memory): 2D puppets in front of each other cover faces — stand the big ones BEHIND the small ones and
  raise the camera; billboard puppets drift at steep camera pitch → place tall props (the elephant) by their own projected
  point; two Stages on screen share SVG ids → sky gradient id per sky; never put a camera inside a building box.

## 2026-12-03 — user's fix list for 2.5D part 1, fixed; part 1 re-rendering in 4K for the user's review
User: (1) the blue window square flickers, (2) the sofa flickers all through the part, (3) the fish lantern and the mice are
not in sync, (4) "the giraffe spot is not appropriate" (4th screenshot did not arrive; read as the back view's centre line
on Giraffe's bottom + the "bottom of Giraffe" shot), "rest looks fine; render in 4K; don't make these mistakes in part 2".
Fixed:
- sets.tsx: narrow shops (< 2.4 m) = door + one upper window (window lay on the door at the same depth); door/window/trim/sign
  each on their own depth; awning stripes alternate thickness; cobbles on 6 heights; armchair rebuilt with no shared face planes.
- kit3d/stage.tsx: sun shadow box ±24 m (was ±50: coarse texels → hatched, crawling shadow edges).
- film.tsx: fish lantern + its 2 bearers = ONE actor (poles from the bearers' paws to the fish belly); bearers' and drummers'
  steps follow the ground (STEP); drumsticks hit on the mix's drum events (DRUM_T); parade 0.9 m/s; shot 19 camera in the road
  (no lamp in front of the fish, Giraffe fully in); shot 4 starts wider (Ada was cut); "bottom of Giraffe" aims at his legs.
- cast.tsx: Giraffe back view without the centre line; short tail to one side. shopSigns: no name under the watermark.
- Checks: tsc clean; stills of every changed shot; flicker check (half-size sequences 330–420, 1840–1930; tblend difference:
  only the 2 shot cuts spike, rest ≤ 3).
**Rules for parts 2–3 (build them this way from the start):** every box layer on its own depth (≥ 2 cm) · carried props drawn
inside the carriers' single actor · walk cycles from distance · SFX-synced actions from the events list · animal back views
without centre lines · camera never right behind a lamp post · full-size stills of every shot's first + last frame (crops,
signs under the logo) · flicker check before 4K.

## ▶▶ HANDOFF — (written 2026-12-03 00:15, superseded by the 2026-12-03 section above)
**Two versions of this story now exist. The user is working on the 2.5D one.**
User's last words (00:12): "I like the animation but there a lot of issues … I will give all the details for the fixes tomorrow."
→ **Do not change or render anything until the user sends the fix list.** Then: fix → stills of the changed shots →
re-render 2.5D part 1 → QC → show. Ask the user whether parts 2–3 should be built in the 2.5D style, and whether the 2.5D film replaces the pop-up one.

### A. 2.5D version (kit3d, the QuillAndKingdom 06 Mongol Empire style) — PART 1 RENDERED, fixes pending
- **Deliverable:** `media/videos/3d/SeatForMouse-3D-Part1-4K.mp4` (1:58, 3540 frames, QC PASS 00:03: −14.8 LUFS, peak −1.6 dBTP,
  music+SFX 18.7 dB under the voice). QC report + sheet: `media/videos/qc/qc3d-1.txt`, `qc3d-1-sheet.jpg`.
  Picture of the 3 spots I found: `media/videos/qc/qc3d-1-issues.jpg`.
- **Issues I found (not fixed, waiting for the user's full list):**
  0:19.5 overhead stool shot cuts Ada's foot at the top-left (shot 4 start cam) · 1:22 a far-pavement lamp post (x 5.6, z 4.75)
  stands in front of the fish-lantern shot (shot 19 cam pos [6.6, 1.55, 5.7]) · 1:13.5 the BAKERY sign sits under the Cucu logo.
- **Code (all in CucuAdventures/):**
  - `src/kit3d/` = copy of `QuillAndKingdom/src/kit3d` (projects never import each other). Stage: three.js set + 2D actors
    projected and drawn ON TOP of the 3D (no 3D occlusion of puppets/sign text; order puppets by placement, not by hiding).
  - `src/Seat3D/cast.tsx` — puppets: Ada (sit/stand, low 0–1 = crouch, trunk down/up/wave/lift, ear flap, tilt), Mouse
    (walk, tiptoe, bag, sit, pant, arms up), Giraffe (back view, lookBack, lean), Toad (back view with the brown button),
    Owl (back view, cushion), Bearer/drummer mice, FishLantern. `pup(node, at, heightMetres, drawingUnits)` = an Actor.
    Sizes (m): Ada 1.5, Giraffe 2.4, Toad/Owl 0.85, Mouse 0.57, bearer 0.45 (cast-sheet ratios).
  - `src/Seat3D/sets.tsx` — Parade Street: friends' side z < 0 (shops at z −6, BAKERY at x −4.2), kerb z 0, road z 0..4.4,
    far shops z 7.6. Armchair `CHAIR` [−1.25, 0, −1.75] (seat 0.52), stool `STOOL` [0.05, 0, −1.6] (top 0.35), Toad/Owl/Giraffe
    at z ≈ −0.7. Shop names are 2D text actors (`shopSigns`).
  - `src/Seat3D/film.tsx` — 30 shots (`SHOTS`, numbered in comments 0–29), timed from `popup/seat/timeline.json` (the pop-up
    film's line times incl. holds, so the same voice track fits). `cast(c, opts, only)` places everyone; `LN(i)` = line i;
    `cue("phrase")` = word time. Title (Luckiest Guy) 6.75–9.45 s, chapter cards `CARDS`, subtitles (Baloo 2, ≤ 7 words).
    Mouse walks to the stool IN FRONT of the armchair (z −1.12) — behind it she was drawn on top of the chair.
  - `src/Seat3D/Root.tsx` + entry `src/seat3d.ts` → comp `Seat3D-Part1` (3540 frames, watermarked).
- **Audio:** same voice `media/audio/film-voice.wav` + `music.mp3`; events `media/audio/events-3d.json` (pop-up events minus the
  book sounds and peek pops, + whoosh/sparkle under the title, card pops, hop/land) → `python -X utf8 popup/engine/mix.py
  "<story>/media/audio/events-3d.json" "<story>/media/audio/film-voice.wav" "<story>/media/audio/music.mp3"
  "<story>/media/audio/film3d-mix.wav"` → hard link `public/seat3d/film3d-mix.wav` (`ln -f`). Re-mix + re-link if events change
  (delete media/audio/film3d-mix.m4a so the render rebuilds it).
- **Check a change:** `npx tsc --noEmit` (CucuAdventures/) → `npx remotion bundle src/seat3d.ts --out-dir=<scratch>/s3b` →
  `npx remotion still <scratch>/s3b Seat3D-Part1 <out.jpg> --frame=<n> --image-format=jpeg --gl=angle` for each changed shot
  (bundle once, then stills; full-size look). Rules: nothing cropped, no text on faces, nothing in the logo corner.
- **Render:** from this folder, after checking no render/ffmpeg is running: `export TMPDIR=<scratchpad>; bash render-3d-part.sh 1`
  (bundle → 4K JPEG frames on the GPU, 3 workers → NVENC → + mix slice → QC). Part 1 took ~10 min (frames 7 min).
  The script's FROM/TO are fixed to part 1 (0–3539); add ranges + a `Seat3D-PartN` composition when parts 2–3 are built.
- **Not built yet:** parts 2–3 (118 s → 311.855 s: lines 26–65 — the wobble, "sit on my head", Ada lies down, through the gap,
  page turn → Spread B: the corner at dusk, the ribbon line, small ones in front, the blue elephant lantern with 12 bearer
  mice, the ending). Pop-up film staging for those beats: `popup/seat/main.js` (state functions + SHOTS) as the story map.

### B. Pop-up paper film (the first version) — DELIVERED, waiting for the user's review
- `media/videos/SeatForMouse-4K.mp4` (5:12, film QC OK; its only "FAIL" was 9356 vs 9355 frames, scripts fixed). Glides
  everywhere, camera plan baked (`popup/seat/shots-baked.json`, res 1). Parts kept in `media/videos/parts/` until the user
  OKs it; then delete parts + per-part qc files + logs. Package.md + 4K thumbnails A/B done. Nothing committed.

## STATUS (2026-12-02 18:55): READY TO RENDER — everything except the renders is done
User (17:49): "do all the things except rendering... because rendering is busy. once it is free we will start the rendering".
Done: review.md (66 → 91, hook 33 → 84) · Story Script.txt (66 lines) · cast.json · voiceover (4:13; film 311.855 s with holds)
· music (kidsmusic 104 bpm, key 7, seed 18) · cast/set art + look sheets (media/images/preview/) · film popup/seat/ (main.js, hud.js,
art.js) · in-page QA 0 · stills every 1.5 s looked at (both spreads) · events + mix (media/audio/film-mix.wav: music -31.5 dB under
speech, -24.3 between lines, loudest effect -18 dB) · Package.md (checked) · 4K thumbnails A/B with the logo
(media/images/thumbnails/SeatForMouse-Thumb-A/B.png) · render/QC scripts (preview.sh, render-all.sh, qc-part.sh, parts-audio.sh,
finish.sh, run-final.sh: parts 0-120 / 120-240 / 240-311.855 s = 3600 / 3600 / 2155 frames, film 9355 frames).
Colour grade added after the user said the frames looked dull (18:45): grade pass in popup/seat/main.js (saturation 1.32,
contrast 1.07), warm vignette tint off, neutral light.

## 2026-12-02 23:45 — 2.5D VERSION (kit3d, the QuillAndKingdom Mongol style), part 1 rendering
User: "check how [QuillAndKingdom/Stories/06_MongolEmpire] was made and … prepare and render part1 in 4k in this style, make sure its
children friendly and use good colours for kids, use the same vo". Built by Claude (no Gemini this session):
- `src/kit3d/` = copy of QuillAndKingdom/src/kit3d (projects never import each other). `src/Seat3D/` cast.tsx (Ada, Mouse,
  Giraffe, Toad, Owl, bearer/drummer mice, fish lantern as flat paper puppets; back views for Mouse's-eye shots), sets.tsx
  (low-poly Parade Street, 3D armchair + stool), film.tsx (30 shots, part 1 = 0–118 s = lines 0–25, subtitles in Baloo 2,
  chapter cards, Luckiest Guy title), Root.tsx; entry `src/seat3d.ts` (comp `Seat3D-Part1`, 3540 frames, Cucu watermark).
- Same voice (media/audio/film-voice.wav = the pop-up film's timeline with holds) + music; new events
  (media/audio/events-3d.json: book sounds → whoosh/sparkle/card pops, no peek pops, hop/land) → media/audio/film3d-mix.wav
  (hard link public/seat3d/).
- Render: `bash render-3d-part.sh 1` → media/videos/3d/SeatForMouse-3D-Part1-4K.mp4 + media/videos/qc/qc3d-1.*.
- Parts 2–3 not built yet (Spread B: the corner at dusk, ribbon line, elephant lantern).

## 2026-12-02 23:09 — 4K FILM DONE, waiting for the user's review: media/videos/SeatForMouse-4K.mp4 (5:12)
User 22:40: "render it in 4k and remove 720p" → 720p copies deleted; parts 1-3 in 4K (238 s / 259 s / 180 s), joined, film QC:
3840x2160, 9356 frames (311.855 s rounds up; the script expected 9355 → the only "FAIL", scripts now expect 2156/9356), -14.5 LUFS,
peak -1.8 dBTP, no black/frozen, music+SFX 20.8 dB under the voice. Frame-diff scan of the whole film: no hard cut.
Camera plan baked (popup/seat/shots-baked.json, res 1, QA 0): the 4K first came out framed differently from the 720p because the
framing solver measured the drawings at the render resolution (720p boxes were empty: fractional scan step). Part 1 4K = the baked
plan except 1:54-1:58 (its own framing, QA 0 at 4K) — not re-rendered.
NEXT: user's OK → delete media/videos/parts, qc per-part files, render logs; commit when asked.

## 2026-12-02 22:08 — 720p part 1 rendered for the user's review (media/videos/preview/part1-720p.mp4, QC PASS)
User: "render part1 I will review it. and make sure the transition from one scene to another is smooth". Done before the render:
every change of framing now glides (applyGlides in popup/seat/main.js: 39 glides, a glide bows inwards at the middle if a straight
one would show the desk; cuts left: 33.0 s only, same framing); the cold open pulls back from the close-up to the book instead of
cutting; pop-ups rise while the page opens (RISE0 = OPEN1 - 1.0); chapter signs leave before a glide starts. Full QA 0; sound
events unchanged (mix still valid). NEXT: wait for the user's review of part 1, then preview 2 + 3, then run-final.sh.

## ▶ NEXT — when the GPU is free (check no render.mjs / ffmpeg / render-parts processes first; one render at a time)
From this folder:
1. `sh preview.sh 1` → 720p part 1 + QC (media/videos/qc/prev1.txt + sheet) → look at the sheet; same for 2 and 3
2. `sh run-final.sh > run-final.log 2>&1` (4K parts 1-3 back to back, sound, QC each, join → media/videos/SeatForMouse-4K.mp4, film QC)
3. Clean-up after the film QC passes: media/videos/parts, preview/, qc per-part files, logs, and the qa/ stills folder.

## Film notes
- Spread A (lines 0-37): Parade Street, late afternoon — shops + Mouse's bakery at the back, parade road, front row Toad/Owl/Giraffe
  at the kerb, Ada's armchair + the tiny stool behind them. Page turn before 38 → Spread B: the Corner at Dusk — ribbon line held by
  Giraffe (left) and Toad (right), small ones walk under to the front right, Ada lies at the front left beside Mouse, the blue paper
  elephant lantern (12 bearer mice, baked rows) comes in along the road at 49 and leaves at 58.
- "What Mouse sees" = round peek views (HUD inserts; the QA flags them only over a face). Line 9 (bakery) = a thought cloud.
- Known, left as is: Spread A is mostly medium-wide (Mouse is small next to Ada's big chair; tighter shots crop Ada/Toad);
  the wheel lantern through the Toad–Owl gap is shown mainly in the peek views.

## Step times

| Step | Start | End | Minutes |
|---|---|---|---|
| Story review + script (Gemini 5m30s; Claude: hook "3 big friends", 6 line fixes) | 17:50 | 17:57 | 7 |
| Voiceover (cast.mjs 66 lines, Mouse lines 14/20/31 + 57/63 re-voiced for pace/clarity, vo-verify all) + timeline + music | 17:57 | 18:08 | 11 |
| Cast + set art + look sheets (Gemini strong 20m21s, parallel) | 17:50 | 18:11 | 21 |
| Package.md (Gemini medium 1m31s; flash models gone, bridge config remapped) + Claude fact-check; 4K thumbs A/B + logo | 18:09 | 18:52 | |
| Staging main.js + hud.js (Claude; Gemini stopped at the user's request 18:13) | 18:13 | 18:25 | 12 |
| QA 80 → 0 (Claude): chapter-sign headroom shots, peek placement, Spread B line-up/depths, lantern path, per-pose body boxes, bubble wrap | 18:25 | 18:38 | 13 |
| Stills every 1.5 s (208) looked at → bakery cloud, lantern reveal resized, Spread B restaged, colour grade (user: "dull"), road lanterns lowered; Spread B stills again (91); QA 0 | 18:38 | 18:52 | 14 |
| Events + mix | 18:50 | 18:51 | 1 |
| 720p parts + 4K + film QC | — | — | waiting for the GPU |
