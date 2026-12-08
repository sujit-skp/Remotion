# Story 15 — The Little Bat Who Moved the Giant Pumpkin (paper pop-up film)

Template: Story 14 (`Stories/14 TheMousePrincessAndTheKeyTooSmallToSee/` + `popup/dot/`).

## STATUS (2026-11-27): PART 1 720p APPROVED — CONTINUE TO PARTS 2 & 3 NEXT
- Revised Part 1 (`0–100 s`) approved (`media/videos/preview/part1-720p.mp4`):
  - `node popup/engine/render.mjs pock qa 0 105`: **0 issues** (`QA: no problems found`).
  - `sh preview.sh 1`: **QC PASS** (`1280×720, 3000/3000 frames, 100.000000s, −14.3 LUFS, peak −1.8 dBTP, black/freeze outside the end: 0, music+SFX 21.8 dB under voice`).
  - Muted inspection verified on `prev1-sheet.jpg` + MP4 extracts: blocked doorway opening hook (`HOOK_SH`), separated exterior cast & moved harvest cart (`CART_POS = [.128, 0, .202]`), zero-gap Bear push + braced feet (`drawBear`), separate Goat push + `"jingle!"` SFX/graphic (`drawGoat`), unobstructed Hedgehog prickles line, Bear one-finger press (`FINGER_SH`), and inside close-up reveal (`CLUE_CU`) with bright orange speck landing on Pock's nose and held reaction before returning to `WIDE`.
- Film code in `popup/pock/` (`main.js`, `art.js`, `hud.js`, `holds.json`); audio mix `MUSIC_GAIN=.06 SFX_UNDER=6` (37 SFX events, music −31.5 dB during speech, −24.4 dB between lines; loudest effect −18.0 dB).

## Approved Visual & Staging Pattern (Apply Same Rules to Parts 2 & 3)
1. **Zero-gap physical contact & clear effort silhouettes:** Character limbs/hooves/props must press flush (`0 gap`) against targets (vine around stem/horn/Hedgehog, pumpkin rolling into cart), with braced feet kept cleanly in front of ground props (`z` depth separation `>= 0.008`, no `Z-FIGHT`).
2. **Separated cast & props:** Keep Bear, Goat, Hedgehog, Pock, babies, and harvest cart + red scarf clearly separated in wide/medium shots with zero accidental foreground prop occlusion.
3. **Purposeful direct cuts & readable close-ups:** Cut cleanly into tight reaction/action shots (`cut = true`, excluding off-subject background actors/props from `items(t)` inside that shot's time window so `keepOnPage` never zooms out or pushes characters onto the border), and hold clue/gag beats long enough to read cleanly muted at 720p (e.g., leaf sliding down track, Goat horn-bell gag `"ding!"`, vine loop around stem + Hedgehog wind-up, pumpkin turn `"burp!"` & roll into cart, 3 baby bats' first flight over moonlit sky).
4. **Strict pipeline:** Verify `qa 100 302` = **0** issues before rendering Parts 2 & 3 (`sh preview.sh 2`, `sh preview.sh 3`), inspect all QC contact sheets + muted motion strips, fix any issues found, then run `run-final.sh` (4K final master + concat), `Package.md`, and 4K branded thumbnails.

## Time log (2026-11-26 – 2026-11-27)
| Step | From → to | Minutes |
|---|---|---|
| Analyze Stories 10–14 + CLAUDE.md + START-NEXT-STORY.txt | 22:45 → 22:47 | 2 |
| Story review + hook scoring + Story Script.txt + cast.json | 22:47 → 22:50 | 3 |
| Rigged cast & set art (`popup/pock/art.js`) + look sheets (`popup/pock-cast/`) | 22:50 → 22:54 | 4 |
| Voiceover (`cast.mjs`, 68 lines) + `timeline.py` (301.13 s) + `kidsmusic.py` | 23:02 → 23:08 | 6 |
| Film code (`popup/pock/main.js`, `hud.js`) + QA fixes (0 issues 0–105 s) | 23:08 → 23:25 | 17 |
| 1.5 s stills sheet + cover fix + audio mix + scripts + 720p Part 1 + QC + 1 fps/strips | 23:25 → 23:32 | 7 |
| Part 1 6-point revision (`HOOK_SH`, exterior separation, Bear/Goat push contact, `FINGER_SH`, `CLUE_CU`, 0 QA `0–105 s`, re-mix & 720p QC PASS + muted strips) | 23:45 → 00:31 | 46 |
