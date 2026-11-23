# Story 12 — The Elephant Who Wouldn't Budge · paper pop-up book · plan & status

Built the Story 11 way (`Stories/11 …/plan.md`): the paper pop-up engine (`popup/engine`), one film folder (`popup/budge/`), timing from the voiceover, 4K parts on the GPU, mix with `popup/engine/mix.py`. Deliverables: **long-form film + thumbnails + Package.md — no Shorts, no Pinterest pins** (Cucu long-form only since 2026-11-21). The user's story text (`TheElephantWhoWouldntBudge.txt`) is untouched; `Story Script.txt` is the recording script (see `review.md`: 75 → 89, hook 26 → 83).

Unattended run (user away, 2026-11-22): the user asked for everything to be prepared and for Story 12 to render once Story 11's render had freed the GPU, so the look-sheet / script approval stops were skipped this time. Cast sheet for review: `media/images/preview/cast/t_000.00.jpg`.

## ▶ RESUME HERE — NEXT SESSION (status 2026-11-22 21:30)
**2026-11-23 16:58 — go.sh did NOT finish.** Part 1 died at frame ~750/3120 at 22:01 on 2026-11-22 (Chrome was closed from outside, together with other apps; the laptop slept at 22:10). go.sh printed GO-DONE anyway (fixed: it now prints GO-FAILED). Re-rendering by hand, one part at a time: `sh render-all.sh <n>` (log `render-p<n>.log`), 5 min rest, next part; then `sh finish.sh` and `bash qc-part.sh film`. Check which parts exist in `media/videos/parts/` (ffprobe each: a crashed part has no moov atom) and continue from the first missing one.

**✅ DELIVERED 2026-11-23 20:18 — `media/videos/ElephantWouldntBudge-4K.mp4`** (3840×2160, 30 fps, 9364/9364 frames, 5:12, 2.35 GB). Film QC PASS: −14.7 LUFS, true peak −1.6 dBTP, no black/frozen picture, music+SFX 20.1 dB under the voice. 4K render times (WebCodecs `wcvideo`): Part 1 1021 s, Part 2 1040 s, Part 3 1301 s (~58 min for the film). Part 3 alone reads −15.7 LUFS (quiet ending) — expected, the film is the loudness gate. 720p previews deleted after the 4K passed. Not committed (user asks first). Open idea: test the WebCodecs path for Quill/Remotion after this.

**19:20 2026-11-23 — FINAL 4K RUNNING** (`render-all.sh` → `finish.sh` → `qc-part.sh film`, log `render-4k.log`, times in `render-times.txt`). Before it: QA 0 issues; stills every 1.5 s checked; 720p previews of all 3 parts (`preview.sh`, WebCodecs `wcvideo`, ~2–2.5 min each) checked at 1 fps + 0.1 s strips across every cut. Fixes today (all in `popup/budge/`): memory-cloud "bump" row, umbrella shot camera (LN 61), umbrella toss/return now behind Nella, LN 73 headroom, LN 77/79 wider, bubbles avoid the logo/signs and prefer the speaker's side, shorter bubble tails, signs' left spot at x 230, sound words end at cuts, boat cloud ends before its cut, end-of-book puff off the title, blocking foreground cards hidden at the cut. Part 3 QC shows −15.7 LUFS (quiet ending, speech −16.2 dBFS); the whole mix is −14.7 LUFS, so the film QC is the loudness gate. If the run died: ffprobe each part (no moov = crashed), re-run `sh render-all.sh <n>` for the missing ones, then `sh finish.sh && bash qc-part.sh film`.

**18:10 — ALL THREE PARTS TO BE RE-RENDERED (none of the current files are final).** Fixed since the 17:35 note: (1) spread-2 umbrella shot (`shot(LN(61)…)` in main.js, higher camera e .4) — the arch was across Nella's face 202.6–206.4 s and the lifted umbrella was cut at the top; (2) speech bubbles kept clear of the watermark (hud.js `bubbles`: top-left candidates get a copy at x 230 and one at y 140, in the original's place in the order); (3) a bubble no longer pops again in a shot that starts after its line is over. Part 3's render was stopped 1 min in. Order: QA 0 issues → dense stills every 1.5 s looked at → render 1, 2, 3 back to back → finish.sh → film QC.

**17:35 — Part 1 QC PASS but needs a re-render:** the memory cloud (~43–49 s) showed "bump bump bump" overlapping each other and sitting on the little Nella's head (QA doesn't check inside the cloud picture). Fixed in `art.js` `memoryBridge` (Nella smaller + centred, three words in a spaced row along the top). Still to do: stills at 44/46/48 s once the GPU is free → render Part 3 → re-render Part 1 → finish.sh → film QC. No GPU rests between parts (user 2026-11-23).

**Done:** story review (`review.md`), voiceover, film code (`popup/budge/`), mix, own music, `Package.md`, 4K thumbnails, cast sheet, in-page QA (433 → 1 issue, last one fixed) and a by-eye stills check every 3 s.
**Not done:** the 4K render, the QC of the rendered files, one last QA re-run, the user's review, git commit.

**Running right now:** `go.sh`, started detached via `run-go.sh` at 20:39, logging to `go.log`. Do not start a second copy, and don't edit `go.sh` while it runs (sh reads scripts as it goes). It waits until no Story 11 render/join/QC process (`render.mjs elephant`, `finish.sh`, `qc-part.sh`…) has run for 10 minutes in a row. Then it rebuilds `popup/budge/events.json` + `media/audio/film-mix.wav`, renders the 3 × 4K parts (`render-all.sh`: 0–104, 104–208, 208–312.139 s, 5 min GPU rest between parts, sound + QC after each), joins them (`finish.sh`) and QCs the film (`qc-part.sh film`). At 21:30 Story 11 was still re-rendering (part 3, frame 1950/2893). Expect Story 12 to finish about 1 h 45 min after Story 11's last process ends.

**Next steps, in order:**
1. `cat go.log` and `media/videos/qc/summary.txt`. Check whether `go.sh` is still running: list processes with `powershell Get-CimInstance Win32_Process` and filter on CommandLine for `go.sh` / `render.mjs`. Never run stills/QA while any `render.mjs` is rendering (see the lesson below).
2. When `go.log` shows `GO-DONE`: every line in `summary.txt` must say PASS for parts 1–3 and the film (3840x2160; 3120/3120/3124 frames, film 9364; −14 LUFS ±1.5; true peak < −1 dBTP; no black/frozen picture except the last 7 s; music+SFX ≥ 18 dB under the voice). LOOK at `media/videos/qc/qc1-sheet.jpg`, `qc2-sheet.jpg`, `qc3-sheet.jpg` and the stills in `media/images/preview/final4k/`.
3. Final QA re-run (needed because it was stopped after the last two small edits: the left flower card removed on spread 2, Goat 1.2 cm left at the party). Run it once the GPU is free: `node popup/engine/render.mjs budge qa 0 313` from `CucuAdventures/`; it must report 0 issues apart from moments while someone walks across a cut. If anything is real: fix it in `popup/budge/main.js`, then re-render only the affected part (`sh render-all.sh <n>` → `sh finish.sh` → `bash qc-part.sh film`).
4. If the user wants changes: re-render only the parts they touch. To change a line of the voiceover: edit `Story Script.txt`, run `node ../tools/cast.mjs "Stories/12 …/Story Script.txt"`, then the timeline + mix commands below, then all parts.
5. Leave files in place for the user's review; commit only when the user asks (code + docs only, never media).

**Lesson (2026-11-22):** Story 11 was re-rendered after its film QC had already passed, and my Story 12 QA/stills runs slowed it about 4×. Check the running processes, not the QC summary, before any GPU work. TaskStop stops the shell but not the node child process; killing a PID was blocked, so ask the user to end it in Task Manager if needed.

## Details
- QA history: 433 → 189 → 252 → 46 → 13 → 4 → 1 → 1 over 9 rounds. An automatic framer in `main.js` (`autoFrame`, runs at load) eases a shot's camera out or in until no character is half in frame (the same test as `window.QA`), so a new voiceover re-frames itself. Spread 3's line-up is two groups with a gap (Nella, the ants, Goat | Duck, the girl, Tortoise) so each shot holds whole characters.
- Voiceover: `voiceover.json/.srt`, `media/audio/voiceover.wav` (4:13, 89 lines; Andrew HD narrator, Nella = Ana, Goat = Tony, Duck = Guy, smallest ant = Sara, lookout = Jane; all rate 0; no sad style). Last-word timings of lines 45 and 67 are squeezed by Azure, the audio itself is complete (cast.mjs trims by loudness).
- Film timeline: `popup/budge/timeline.json` + `media/audio/film-voice.wav` = **5:12** (312.14 s), `--gap .55,1.3 --tail 4.4` + holds in `popup/budge/holds.json` (book shut/reopen, join-in pauses, page turns, the birthday tune + echo). 141 wpm overall.
- Picture: `popup/budge/main.js` (sets, 3D bridge with the loose third plank, choreography, camera, signs, sound events), `art.js` (cast + props drawn in code), `hud.js` (subtitles, bubbles, signs, watermark, end fade).
- Mix: `media/audio/film-mix.wav` — music −27.7 dB under the voice in speech, −20.9 dB between lines; loudest single effect −12 dB, all effects together −10.5 dB (`mix-report.txt`). Own music bed: `kidsmusic.py --seconds 316 --bpm 104 --key 7 --seed 12` (G major, matches the birthday tune).
- Render: `go.sh` (see RESUME HERE) → `render-all.sh` (3 parts: 0–104, 104–208, 208–312.139 s; 5 min rest between parts; sound + QC per part) → `finish.sh` (join, stills) → `qc-part.sh film`. Output `media/videos/ElephantWouldntBudge-4K.mp4` (9364 frames).
- QC: `bash qc-part.sh <1|2|3|film>` (shared `tools/qc-video.sh`) → `media/videos/qc/` + `summary.txt`.
- Package: `Package.md` (4 titles 80–98 with title.py, chapters, tags, keyword map, thumbnails, conversation starters). Thumbnails: the user's art at 4K, `media/images/thumbnails/ThumbnailA-4K.png` (I HEARD THAT!) and `ThumbnailB-4K.png` (CREAK, CREAK!).

## Cast (drawn in code, `popup/budge/art.js`; the ChatGPT PNGs in `Character/V2/` are not used)
- **Nella** — grey elephant, pink ears, tuft + coral bow, lashes (thumbnails + the user's ref); poses: walk, sit, one-heel lift, ears burning, ear to the rail, trunk presets (up, hold, sniff, curl, toot…), wading, holds a cake slice.
- **Goat** — cream, golden curled horns, beard; holds the cake (the strawberry slides), long wooden spoon (tap), wrist-watch, empty plate.
- **Duck** — teal, yellow rain hat with a brim (the strawberry lands on it), red umbrella open/closed/tapping, rows.
- **Six ants + one pea** (team card) · the **smallest ant** (pink bow, talks, finds the nail) · the **lookout** (green scarf, under the rail).
- **The birthday girl** (the goat drawer with a dress and crown) · **the carpenter** (beaver, apron, hammer, toolbox) · **Tortoise** from Story 11 (reused).

## Spreads (spread 1 follows the user's ref `Scenes/01-Opening.png`)
1. **The bridge** — bunting between two big trees, meadow, plank bridge with rope rail over a stream; the third plank (by the near bank) is the loose one. Chapters 1–6.
2. **The river** — the great green umbrella over the boat, the crossing (Duck rows, Nella wades and pushes), the party lawn (table, cake, balloons, bunting), the bridge far upstream with the carpenter's ribbon. Chapters 7–8 (first half).
3. **The bridge at sunset** — spread 1's pop-ups, the mended plank, the carpenter, everyone crossing; the echo game and the birthday tune. Chapters 8 (end)–9, then the book closes on its cover with the subscribe button.

## Commands (from `CucuAdventures/`)
- stills `node popup/engine/render.mjs budge stills <dir> <t…>` · QA `… budge qa 0 313` · events `… budge events`
- timeline `python -X utf8 popup/engine/timeline.py "Stories/12 …/voiceover.json" "Stories/12 …/media/audio/voiceover.wav" popup/budge/holds.json popup/budge/timeline.json "Stories/12 …/media/audio/film-voice.wav" --gap .55,1.3 --tail 4.4`
- mix `python -X utf8 popup/engine/mix.py popup/budge/events.json "Stories/12 …/media/audio/film-voice.wav" "Stories/12 …/media/audio/music.mp3" "Stories/12 …/media/audio/film-mix.wav" --report`
- cast sheet `node popup/engine/render.mjs budge-cast stills <dir> 0` (`?sheet=poses` for Nella's poses)
