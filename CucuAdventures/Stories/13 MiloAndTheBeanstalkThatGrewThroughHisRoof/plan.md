# Story 13 — Milo and the Beanstalk That Grew Through His Roof (paper pop-up film)

Made the Story 12 way (`CucuAdventures/START-NEXT-STORY.txt`). Template: `Stories/12 TheElephantWhoWouldntBudge/` + `popup/budge/`.

## RESUME HERE — NEXT SESSION (2026-11-24 fix round; NOT rendered — the user renders tomorrow)
The delivered 4K (`media/videos/MiloBeanstalk-4K.mp4`, 2026-11-23) is now OUTDATED. User review found glitches; fixed in code, not rendered:
- **Z-fighting** (flickering streaks): the two socks shared z .111 → blue sock .1125; the three sparrows shared one z everywhere → each bird its own layer (+.0025 × i), ground spots spaced; Milo/Leo shared .205 → Milo .214; crumb vs bed front; a tuft/flower and a bellflower/flower pair at equal z; a sparrow flying through the cottage's depth. **New QA check:** `window.QA` now flags `Z-FIGHT a / b` for every moving card + prop + pop-up pair at the same depth that overlap on screen (Story 10 v2 only checked static pop-ups).
- **Smooth transitions like Story 10 v2:** `applyGlides()` (after `autoFrame`) turns a cut into a ~1.1 s camera glide when the next shot looks at another part of the set or zooms > 1.8× (never while a character is speaking; QA skips crop/subtitle checks only during glides). 23 glides + the opening and morning ones. The morning is now a **page turn** (`TM`, holds.json `"72": 3.6`) instead of a sky swap on a cut.
- Littlest sparrow stands on Leo's nose between his eyes (was on his forehead/mouth); teacup label = a water-drop tag (the tiny "Water a little" text read as a smudge); memory-cloud teacup bigger.
- Film is now **313.04 s** (was 309.44). QA 0 (with the new Z-FIGHT check). Stills every 1.5 s re-checked.

- Rain cloud now drifts away after the roof settles (it used to hang until the morning page turn). QA after this edit: 0 issues.
- **OPEN (user, 2026-11-24, must fix BEFORE any render): "Story 10 v2 scenes are always shown in the full screen; in this one you show tables or the room in the corners."** The tall beanstalk shots (WIDE, TOPSH, the shots at 56, 120–125, 186–196, 207–214 s, the morning/end wides) pull back until the desk and the room show past the page edges. Story 10 v2 never does that (its sets are low and wide; no special code). Fix: add `keepOnPage()` after `autoFrame()`/`applyGlides()` in `popup/milo/main.js`: for every shot key that isn't the book opening/closing or the page turn (`OVER`, the `shotK` open/close keys, `TM`), project the frame's 4 corners onto the back page (z 0) and the ground (y PG) and move the camera in (scale toward the target) and/or shift the target until no corner falls outside the page (|x| ≤ BW/2 − margin, back page height ≤ BD + PG, ground z ≤ BD). Then reframe: the full-stalk WIDE becomes 2 shots (bottom half with the cottage, top half with the roof) or a framing of the middle; check that nobody gets cropped (autoFrame + QA 0), and add a QA check `ROOM VISIBLE` (any frame pixel outside the page in a held shot). Then stills every 1.5 s again.

**To finish (in order):** see the "Next-session steps" list at the end of this file (do the OPEN item above first).

## Film
- Code: `popup/milo/` (main.js set + choreography + camera + signs + sound events, art.js rigged cast + props, hud.js speakers MILO/LEO); cast sheet page `popup/milo-cast/` (`?res=1.0001` = poses sheet).
- Voiceover 4:06 (79 lines), film 5:09 (309.44 s, 142 wpm overall; `--gap .8,1.5 --tail 4.4`, holds in `popup/milo/holds.json`). Music: `kidsmusic.py --seconds 320 --bpm 100 --key 5 --seed 13`.
- Parts: 0–103, 103–206, 206–309.439 s (3090 + 3090 + 3103 = 9283 frames). Output `media/videos/MiloBeanstalk-4K.mp4`.
- Room background turned half a turn (`backgroundRotation` +π, intensity .3) so the HDR window no longer glares behind the book in wide shots (user, 2026-11-23: "we don't need glowing flash light"); the book's lighting (environment) is unchanged.

## Notes
- Cast: Milo (mouse) and Leo (lion) already exist in `popup/lion/art.js` (`drawMilo`, `drawLeo`), three sparrows from `drawBird` (Character/V2 PNGs are reference only).
- User, 2026-11-23: draw better, clear characters with body parts that move easily (rigged puppets: separate head, ears, arms/hands, legs, tail, wings, beak). Show a poses sheet with the cast sheet → WAIT for the look OK.
- Set ref: `Scenes/01-Opening.png` (stone cottage with red shingle roof, beanstalk bursting through, green meadow, river, rolling hills, castle on the clouds — paper-craft texture).
- Join-in signs (not spoken): Trace the stem up! · Guess who took a bite? · Climb with your fingers! · Find all 3 sparrows! · Hands level… tip! · Tug-test each knot! · Lower hand over hand! · Send the basket up!

## Time log (2026-11-23, from file timestamps; the user asked for one)
| Step | From → to | Minutes |
|---|---|---|
| Story review + edited script (hooks scored, review.md) | ~20:55 → 21:06 | ~11 |
| Waiting for the script OK | 21:06 → 21:14 | ~8 |
| Voiceover (cast.mjs, 79 lines) + word-timing / wpm checks | 21:14 → 21:19 | 5 |
| Film timeline (holds, gaps) + own music bed | 21:19 → 21:20 | 1 |
| Reading the engine + rigged characters (art.js) + cast & poses sheets | 21:20 → 21:25 | 5 |
| Film code (main.js: set, choreography, camera, signs, sound events) + first stills | 21:25 → 21:31 | 6 |
| In-page QA rounds (72 → 0 issues) + fixes | 21:31 → 21:45 | 14 |
| Stills every 1.5 s (207) looked at + fixes + QA 0 again | 21:45 → 21:56 | 11 |
| Thumbnails scaled to 4K | 21:53 | 1 |
| Render scripts copied + checked (sh -n) | 21:56 | 1 |
| 720p part 1 (56 s render) + QC; mix fix (music 2 dB lower) + re-render → PASS | 21:57 → 22:02 | 5 |
| Part 1: 1 frame/s + 0.1 s cut strips looked at | 22:02 → 22:05 | 3 |
| QA re-run 0 + 720p parts 2, 3 + their frame/cut checks | 22:02 → 22:08 | 6 |
| Fixes from the 720p checks (washing-line headroom, window glare off, basket sign before its cut) + QA 0 | 22:08 → 22:11 | 3 |
| 720p parts 1–3 round 2 (56–89 s each) → all PASS; Package.md written meanwhile | 22:11 → 22:16 | 5 |
| Thumbnails branded (11, 12, 13), duplicates + reference folders removed — during the 4K render | 22:20 → 22:33 | (parallel) |
| 4K final: part 1 380 s, part 2 531 s, part 3 806 s, sound + QC per part | 22:17 → 22:48 | 31 |
| Join + film QC (PASS) | 22:48 → 22:51 | 3 |
| 4K sheets + final stills looked at, 720p copies deleted | 22:51 → 22:53 | 2 |
| **Total from start (~20:55)** | | **~118 (≈ 1 h 58 min)** |
| of which after the script OK (21:14) | | ~99 |

## Next-session steps (2026-11-24, after the fix round)
1. If not yet done: `node popup/engine/render.mjs milo events` then `MUSIC_GAIN=.08 python -X utf8 popup/engine/mix.py popup/milo/events.json "<story>/media/audio/film-voice.wav" "<story>/media/audio/music.mp3" "<story>/media/audio/film-mix.wav" --report > "<story>/mix-report.txt"` (from CucuAdventures/), and check the render scripts' part times match `popup/milo/timeline.json` duration (see the scripts' FROM/TO/FR lines).
2. List running render.mjs/ffmpeg processes (none may run). Fix the OPEN "room in the corners" item (keepOnPage). Page-load check + `node popup/engine/render.mjs milo qa 0 314` → must be 0. Stills every 1.5 s looked at: no desk/room visible in any held shot.
3. 720p: `sh preview.sh 1`, `2`, `3` (from this folder) → QC PASS each; look at 1 frame/s + 0.1 s strips across cuts, glides and the page turn (≈ 276–279 s).
4. 4K once: `sh run-final.sh > run-final.log 2>&1` (~30 min) → film QC PASS → look at `media/videos/qc/qcfilm-sheet.jpg` + `media/images/preview/final4k/` → delete `media/videos/preview/` and the preview check folders.
5. Update Package.md chapter times from `popup/milo/timeline.json` (the morning chapter moved ~3.6 s later only for times after 4:36; chapters 1–9 start before it, so only check ch. 9 stays 04:28) and the duration 5:09 → 5:13.
