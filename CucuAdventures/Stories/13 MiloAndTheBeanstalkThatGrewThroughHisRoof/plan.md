# Story 13 — Milo and the Beanstalk That Grew Through His Roof (paper pop-up film)

Made the Story 12 way (`CucuAdventures/START-NEXT-STORY.txt`). Template: `Stories/12 TheElephantWhoWouldntBudge/` + `popup/budge/`.

## STATUS (2026-11-24 13:00): DELIVERED AGAIN — `media/videos/MiloBeanstalk-4K.mp4` (5:13, 313.04 s) rendered with all fixes below + the full-page fix; film QC PASS. Not committed (user asked to wait).
Known small thing left as is: at ~145 s and ~175 s the left end of the subtitle touches the teacup in the bottom-left corner (a prop, not a character).

## (history) RESUME HERE — 2026-11-24 fix round (rendered in session 2, see its log below)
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

## 2026-11-24 session 2 — full-screen page fix (no desk/room) + render (time log, from real clock times)
| Step | From → to | Minutes |
|---|---|---|
| Read rules + plan + camera code; Story 10 v2 vs Story 13 contact sheets (S13 showed room/desk in most tall shots) | 11:31 → 11:36 | 5 |
| `keepOnPage()` + `offPage()` + ROOM VISIBLE QA; first probe (most shots off the page) | 11:36 → 11:39 | 3 |
| Lens search → one 22° lens for held shots; full-stalk WIDE → move shots up/down the stem; ground group −.02 x / −.02 z; teacup / cradle / slide follow moves; subtitle-aware framing | 11:39 → 11:46 | 7 |
| QA run 1 (9 issues: 3 signs + 1 word over characters, 1 mm glide overshoot) | 11:46 → 11:50 | 4 |
| Sign spots pinned, margin 6 mm; sparrow jump at 156.1/158.1 s (gutter↔cradle) → flutter; moves chained to the previous shot's framing; chapter-6 sign after Milo climbs down; render scripts → 313.039 s (3090+3090+3211 = 9391 frames) | 11:50 → 11:57 | 7 |
| Full QA → 0 issues | 11:57 → 12:00 | 3 |
| Events + mix (MUSIC_GAIN=.08) + 720p parts 1–3 (43/60/85 s render, QC PASS each) + joined 720p | 12:00 → 12:05 | 5 |
| 720p 1 frame/s check → found: toast cut (TOPSH), teacup half out (48–53 s), sparrows cut along the top (143–188 s), cradle cut right (236–267 s), camera lagging the lowered cradle | 12:05 → 12:08 | 3 |
| keepOnPage check fixed: "out" = whole card out, key props (toast/cup/cradle/basket) kept fully in; full candidate search; cradle set down at LEOX+.04; cradle move leads by .25 s and holds before the glide up to Milo; chapter-4 sign .6 s shorter; QA 0 | 12:08 → 12:16 | 8 |
| 720p round 2 (all parts, 46/~60/~85 s, QC PASS each) | 12:16 → 12:23 | 7 |
| User OK ("looks good, render it in 4k"); 4K run-final.sh: part 1 371 s, part 2 540 s, part 3 877 s, QC PASS each; round-2 720p 1 frame/s checked during the 4K (clean); Package.md 5:09 → 5:13 (chapter times unchanged) | 12:23 → 12:56 | 33 |
| Join + film QC PASS (3840x2160, 9391/9391 frames, -14.6 LUFS, -1.7 dBTP, music+SFX 19.5 dB under voice); film QC sheet + final4k stills looked at; 720p copies + preview QC files deleted | 12:56 → 13:00 | 4 |
| **Total this session** | 11:31 → 13:00 | **~89** |

What changed (all in `popup/milo/main.js`):
- `keepOnPage()` (after `autoFrame`, before `applyGlides`): every held shot's 4 corners + 4 edge midpoints must land on the back page (z 0) or the ground page (y PG); picks the smallest zoom/slide/tilt (lens 22°, 18° only as a fallback) that keeps everyone who was fully in the shot fully in and above the subtitles. Exempt: book open/close (`shotK`), page-turn `OVER`, and glides out of them (`ROOMOK`).
- `shotM()` move shots replace the old full-stalk WIDE: cold open (cottage → roof), line 4 (up the stem), line 29 (follow the oldest sparrow to the teacup), line 32 (down the stalk), line 52 (cradle → Leo's face), line 56 (cradle lowered to Leo), line 57 (Milo slides to his chair). Move windows count as camera travel (`GLIDEW`) in the QA.
- Ground group moved (Leo x .1→.08, z .205→.185; Milo outside .045→.03, z .194; cradle .192; ground sparrows .205) so full-page frames hold Leo + cradle.
- QA: `ROOM VISIBLE (n mm past the page)`. Debug helpers: `popup/engine/pagefix-report.mjs` (prints each shot's reframing), `popup/engine/page-eval.mjs`.

## Next-session steps (2026-11-24, after the fix round)
1. If not yet done: `node popup/engine/render.mjs milo events` then `MUSIC_GAIN=.08 python -X utf8 popup/engine/mix.py popup/milo/events.json "<story>/media/audio/film-voice.wav" "<story>/media/audio/music.mp3" "<story>/media/audio/film-mix.wav" --report > "<story>/mix-report.txt"` (from CucuAdventures/), and check the render scripts' part times match `popup/milo/timeline.json` duration (see the scripts' FROM/TO/FR lines).
2. List running render.mjs/ffmpeg processes (none may run). Fix the OPEN "room in the corners" item (keepOnPage). Page-load check + `node popup/engine/render.mjs milo qa 0 314` → must be 0. Stills every 1.5 s looked at: no desk/room visible in any held shot.
3. 720p: `sh preview.sh 1`, `2`, `3` (from this folder) → QC PASS each; look at 1 frame/s + 0.1 s strips across cuts, glides and the page turn (≈ 276–279 s).
4. 4K once: `sh run-final.sh > run-final.log 2>&1` (~30 min) → film QC PASS → look at `media/videos/qc/qcfilm-sheet.jpg` + `media/images/preview/final4k/` → delete `media/videos/preview/` and the preview check folders.
5. Update Package.md chapter times from `popup/milo/timeline.json` (the morning chapter moved ~3.6 s later only for times after 4:36; chapters 1–9 start before it, so only check ch. 9 stays 04:28) and the duration 5:09 → 5:13.
