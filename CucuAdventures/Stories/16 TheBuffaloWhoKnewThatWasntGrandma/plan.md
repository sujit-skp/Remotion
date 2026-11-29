# The Buffalo Who Knew That Wasn't Grandma

Buttercup the little buffalo arrives at Grandma's cottage for tea and immediately spots clues that someone else is behind the door—a wrong name, two pointed ears under Grandma's bonnet, and only one teacup—before following Grandma's running boot prints to the orchard and helping shy Willow Wolf proudly share the wobbly beginning of her first knitted scarf.

## STATUS (2026-11-29 19:37): DELIVERED — media/videos/BuffaloGrandma-4K.mp4 (5:55, 354.9 s, 3840x2160, 10646/10646 frames), film QC PASS (-14.4 LUFS, -1.8 dBTP, music+SFX 20.7 dB under the voice). Package.md (checked; invented thumbnail/plot details corrected) + 4K thumbnails A/B (small transparent logo). Parts, 720p copies, per-part QC, logs and qa/ deleted. Not committed (waiting for the user).
Known, left as is: lines 44-47 (crash/tangle) stay a wide cottage shot (keepOnPage includes Buttercup + Grandma at the window); lines 66/68 are medium-wide so the bubbles fit; thumbnail B shows a human granny + spotted calf (user art).

## OLD STATUS (2026-11-29 17:32)
Made the Gemini way: Gemini writes, Claude briefs + reviews (`node ~/.claude/gemini-bridge/gb.mjs`, tasks tagged S16).
Script + review + cast.json done and checked (90/100, hook 83; speaker renamed WILLOW GRANNY for cast.mjs; porch line fixed).
Script OK'd by the user 17:33. VO/timeline/music done (film 354.86 s; holds popup/buffalo/holds.json: page turns before lines 35 and 43). Look sheets ready (media/images/preview/: cast-sheet, buttercup-poses, willow-poses, set-01-cottage, set-02-orchard) — look OK'd by the user 18:05. User: finish the film; if Gemini runs out, continue with Claude. Split 50/50: Gemini builds, Claude fixes/QA/renders. Staging brief ready (scratchpad s16-brief-3-staging.md; copy kept below if lost).
QA 0 + stills pass done 19:06; 720p rendering since 19:08. Staging (main.js) was on Gemini since 18:05 (task tag 'S16 staging'). Render/QC scripts adapted from Story 14 (parts 0-120-240-354.86 s, 3600+3600+3446 frames, out media/videos/BuffaloGrandma-4K.mp4).
Then: render.mjs buffalo events -> MUSIC_GAIN=.06 SFX_UNDER=6 mix.py -> QA 0 -> stills 1.5 s -> preview.sh 1/2/3 -> run-final.sh.
Old next: cast.mjs voiceover → timeline.py → kidsmusic.py → look-sheet OK → main.js staging (Gemini) → QA/stills → 720p → 4K.

## Step times

| Step | Start | End | Minutes |
|---|---|---|---|
| Story review + script (Gemini 5m43s, 311k Gemini tokens; Claude review + 2 fixes) | 17:24 | 17:32 | 8 |
| Voiceover (cast.mjs 78 lines, 4:46; line 49 re-voiced for broken word timings) + timeline (354.86 s, holds 27 s) + music (100 bpm, key 2, seed 16) | 17:33 | 17:38 | 5 |
| Cast + set art + look sheets (Gemini strong: build 15m, fix r1 24m, fix r2 (cast 1.8x bigger, user note) ~12m; 1.7M Gemini tokens) | 17:27 | 18:02 | |
| Staging main.js (Gemini, build only; first try cancelled at 2 min for a tighter brief, one 33 s permission stop) | 18:05 | 18:17 | 12 |
| QA 67 → 0 (Claude): headroom in framings, Willow hidden at frame edges/behind the shut door, moves on cuts (no walking through walls), orchard re-aimed (keepOnPage misses), kitchen line-up spread + robin visible, smaller signs, bubble rules, VOICE_ONLY line 2 | 18:17 | 18:53 | 36 |
| Stills every 1.5 s looked at (236) → Willow visible peeking at the door, closer kitchen framing KITCH_W, tail shown on line 23, bigger thought clouds → QA 0 again | 18:53 | 19:06 | 13 |
| Events + mix (music -30.9 dB under speech, -23.7 between lines; loudest effect -16 dB) | 19:06 | 19:08 | 2 |
| 720p parts 1–3 (GPU wcvideo, 38/45/46 s) + QC PASS ×3 | 19:08 | 19:11 | 3 |
| 4K parts 1–3 (GPU, 325/368/360 s) + QC PASS ×3 + join + film QC PASS; package (Gemini fast, 1 refused-command restart) + Claude fact-check; thumbnails | 19:11 | 19:35 | 24 |
| Final stills + clean-up | 19:35 | 19:37 | 2 |
| **Total** | 17:24 | 19:37 | **133 (2 h 13 min)** |

Tokens (gb usage, S16): CLAUDE  205 msgs · fresh input 326.3k (cache write 325.9k) · output 173.7k · cache read 64.91M  → fresh total 500.0k, all-in 65.41M / GEMINI  9 tasks · 104m53s · input 2.65M (cache read 61.14M) · output 716.6k (thinking 309.9k) → total 3.37M
Lessons: render part 1 as soon as its stretch is clean (part loop) — whole-film QA first left the GPU idle ~50 min; set framings for the cast size up front; Gemini fix rounds on the fast model only.
