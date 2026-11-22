# Story 10 v2 — The Tiny Mouse Who Saved the King · paper pop-up book · plan & status

## ▶ RESUME HERE — NEXT SESSION (written 2026-11-18 14:40)

### ✅ 2026-11-18 17:55 — FINAL FILM DONE, sent to the user for review
- `media/videos/TinyMouse-v2-4K.mp4`: 3840×2160, 30 fps, 10,940 frames, 364.70 s, AAC; -14.4 LUFS, LRA 3.6, peak -1.3 dBFS; no black gaps; 24 stills in `media/images/preview/final4k/` + `sheet-final4k.jpg` checked.
- Part 3 had lost its last 3 frames (parts-audio.sh used `-shortest`; AAC slice a few ms short) → rendered the 3 frames, appended, re-joined. `-shortest` removed from parts-audio.sh and finish.sh.
- 18:05 music lowered (user: "bgm is very high"): mix.py MUSIC_GAIN .55 → .2, duck .45 → .6 → music -21 dB under the voice in speech, -14 dB between lines (was ≈ -9 / -5). New mix in all 3 parts + film re-joined: 10,940 frames, 364.70 s, -14.6 LUFS, LRA 4.8, peak -1.3, no black gaps.
- 18:15 music lowered again (user: "bgm still loud", SFX good): MUSIC_GAIN .1 → music -27 dB under the voice in speech, -20 dB between lines. All 3 parts + film rebuilt: 10,940 frames, 364.70 s, -14.4 LUFS, LRA 5.0, peak -1.2, no black gaps.
- **18:4x DELIVERABLES DONE (user: "for this v2 we needed video, thumbnails and package" — no Shorts, no pins):**
  - Thumbnails (4K PNG — user: "4k not 8k"; user's art s7/s5/s6 + PopTitle lettering: Luckiest Guy, yellow→orange, black shade behind): `media/images/thumbnails/thumb-1-nibble-4K.png`, `thumb-2-uh-oh-4K.png`, `thumb-3-hold-on-leo-4K.png` — code `src/Lion/Thumbs.tsx` (`LM-Thumb1…3`, entry `src/lionThumbs.ts`; Title/Art exported from `src/Hare/Thumbs.tsx`).
  - `Package.md`: 4 titles (title.py 98 each), description 2,842 chars with chapters from the film timeline, 15 tags (355 chars), keyword map, thumbnails, conversation starters, replies.
  - Still to do only if the user says so: delete `media/videos/TinyMouse-v2-Sample-720p.mp4` + old preview check folders; commit.
- (old) NEXT after the user's OK: delete `TinyMouse-v2-Sample-720p.mp4` + old preview check folders; then Package.md (title.py), 8K thumbnail, 3 pins, Shorts.

### State (updated 2026-11-18 15:50 — Round 4)
- **Round 4 (user review of the 14:35 4K parts): pine "glitch" streaks on the trees + flowers/bushes cut off. FIXED:**
  - Streaks = z-fighting: 3 front pines of spread 3 all at z .05 (and 2 at .045) → every pine now has its own depth (`main.js` pine loops `+ i * .0012` / `+ i * .0003`).
  - Cut-off art = `cut()` in `engine/props.js` sized the card from the nominal size; flower leaves, bush lobes, ferns, the leaf pile and both big trees' canopies were drawn past it (straight cut, no white border). `cut()` now draws with spare room left/right/top and trims to the drawing (anchors kept; bottom stays = ground).
  - Milo's run (242–247 s) left the frame (half-cut at the start, behind the 2 path flowers, off-screen 244–246.5) → 2 still shots (`TE.b + .5` wider at x -.15, cut at `T.run2 + 5.07` to x -.03) and the 2 path flowers moved behind his path (z .128/.133).
  - Count numbers ("1 2 4") lingered faded over the nibble close-up → they end before the cut.
  - QA now also runs `window.PROPQA` (cut-off prop art, same-depth overlapping cards) — `render.mjs lion qa` prints them first. Last run: 0 prop issues; the same 6 known moving/false-alarm items.
  - Mix redone (pop times moved by ms): effects ≤ -10.4 dB vs voice.
- **ALL 3 parts re-rendering in 4K** from 15:47 (`sh render-all.sh > render-all.log`). Then `sh finish.sh` + stills check + send to the user.
- **16:37 STOPPED after Part 2 (user: "I will review, then we re-render part 3").** part1.mp4 + part2.mp4 = new Round-4 code, 3660 frames each, with sound. part3.mp4 is a broken partial (stopped at ~450 frames) — after the user's OK: `node ../../../popup/engine/render.mjs lion video media/videos/parts/part3.mp4 --fps 30 --res 2 --from 244 --to 364.666` (bg, ~25 min), then `sh parts-audio.sh 3`, then `sh finish.sh`. Apply any Part 1/2 feedback first.
- **Parts get sound** (user asked, 15:55: parts used to have audio): `sh parts-audio.sh` (running alongside, waits on render-all.log) muxes each part's slice of the -14 LUFS mix into it in place. `sh parts-audio.sh N` = one part after a re-render. finish.sh still joins only the parts' video. Next time: add `sh parts-audio.sh` after render-all.sh.
- (older note) The FULL corrected film was **rendering in 4K** (started 14:35, `sh render-all.sh` from this folder; ~0.33 s/frame, ~60 min for 10,940 frames). Outputs: `media/videos/parts/part1.mp4` (0–122 s), `part2.mp4` (122–244 s), `part3.mp4` (244–364.666 s). At 14:39 part1 was in progress.
- **If the session ended, the background render probably died.** Check: each finished part = 3660 frames (part3 = 3620). `ffprobe -v error -select_streams v -show_entries stream=nb_frames -of csv=p=0 media/videos/parts/partN.mp4`. Re-render only missing/short parts, e.g. `node ../../../popup/engine/render.mjs lion video media/videos/parts/part2.mp4 --fps 30 --res 2 --from 122 --to 244` (part3: `--from 244 --to 364.666`). Run in the background; each part ~20 min.
- **Audio is DONE** for this cut: `media/audio/film-mix.wav` (voice + music + paper foley; effects ≤ -10.4 dB vs voice in any 400 ms, chimes -19 dB; report `mix-report.txt`). Re-run the mix only if `popup/lion/main.js` timing changes: `cd CucuAdventures && python -X utf8 popup/engine/mix.py popup/lion/events.json "Stories/10 TheTinyMouseWhoSavedtheKing/v2/media/audio/film-voice.wav" "Stories/10 TheTinyMouseWhoSavedtheKing/v2/media/audio/music.mp3" "Stories/10 TheTinyMouseWhoSavedtheKing/v2/media/audio/film-mix.wav" --report` (events.json is rewritten by `render.mjs lion events`, the first line of render-all.sh).
- **Next after all 3 parts exist: `sh finish.sh`** (from this folder) → joins (stream copy, all parts NVENC), loudnorm -14 LUFS AAC, writes `media/videos/TinyMouse-v2-4K.mp4`, prints ffprobe (must be 3840×2160, 30 fps, ~364.7 s), loudness, blackdetect (only the 2 s end fade is expected), and stills to `media/images/preview/final4k/`. LOOK at those stills (contact sheet: `python -X utf8 ../../../popup/engine/sheet.py media/images/preview/final4k media/images/preview/sheet-final4k.jpg 6 320`), then send the film to the user.
- After the user OKs the film: delete `media/videos/parts/` leftovers? NO — keep part MP4s (re-render only what changes). Delete `media/audio/film-mix.m4a` only if re-muxing. Old check folders in `media/images/preview/` (k1, d1, f2…, s1–s3, q3, a1, tg, tr1, g1) can be deleted. The old 720p sample `media/videos/TinyMouse-v2-Sample-720p.mp4` is superseded (delete after the user OKs the 4K film).
- Then (not started): Package.md (10 titles → `tools/yt-skills/yt-package/title.py`, best 4), 8K thumbnail(s), 3 Pinterest pins, Shorts — house rules in `CucuAdventures/CLAUDE.md`. These need Remotion/engine work for this paper style (thumbnail = a 4K/8K still from the engine at a strong frame, e.g. the sneeze or the rescue).

### Facts
- Film length **6:04.7** (364.67 s), every approved word kept (speech 5:27; gaps tightened: 0.2 s lines, 0.45 s sections, join-ins 0.9–1.3 s; holds: +3.6 s book reopen, +1.4 s Ch2 turn, +0.9 s Ch5 turn, 4.2 s end). User asked 5–6 min; told them it is ~5 s over (trim words only if they ask).
- Voices: narrator Andrew HD, Leo Davis −6 %, Milo Jason +10 %, all rate 0. Azure bunched word times on both "Ah... ah... achoo!" lines → real onsets in `popup/lion/holds.json` "words" (lines 0 and 25).
- Code: engine `CucuAdventures/popup/engine/` (MIT, from lemo-opuscar paper-popup); film `CucuAdventures/popup/lion/` (`main.js` choreography/camera/sound events, `art.js` characters + props, `hud.js` overlay, `holds.json`, generated `timeline.json` + `events.json`). Assets (git-ignored): `popup/assets/` (Poly Haven CC0), `popup/fonts/` (OFL). Credits: `popup/lion/CREDITS`. Not committed yet (user commits only when asked).
- Tools: `render.mjs <page> stills <dir> <t…> [--res 2]` · `video <out> --fps 30 --res 2 --from a --to b [--cpu]` (default GPU NVENC via `node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe`; system ffmpeg NVENC needs driver 610+) · `events` · **`qa [from] [to]`** (automatic overlap/crop check every 0.2 s — run before EVERY render) · `engine/timeline.py` (voice → film timeline, `--tight --tail 4.2`) · `engine/mix.py` · `engine/sheet.py` (contact sheets) · `engine/probe.mjs` (evaluate in page).
- Last QA (after all fixes): only moving moments (Leo walking in ~188 s, mid-glide ~241.8 s, 0.4 s net fall ~290 s) + 2 own-bubble false alarms (~188–192, 348–351; bubbles visibly clear of Leo).

### User feedback history (all fixed — do not repeat)
1. Sample: bubble border glitch + upward "spike" tail; deer head into bushes; monkey neck seam.
2. Part 1: book↔scene transitions not smooth; Milo's wave invisible; berry glitches; text glitches after 1:43 (bubble jumping as Milo bounced).
3. Part 2: Milo AND text shaking (shake must be tiny, only the character); Milo behind the subtitle; tree "glitch" (rope shadows + window glare); movements too fast / not smooth; cropped leaves/flowers. User: "stop making mistakes" → check motion + overlaps automatically, not just stills (memory: motion-overlap-qa).

## Round 3 details (2026-11-18)
- User review of the first 4K parts: book↔scene cuts not smooth; Milo's wave invisible; basket berries glitchy; bubble text jumping (after 1:43); Milo + text shaking; Milo under subtitles; tree "glitch" (rope shadows + window glare); cropped flowers; motion too fast. ALL FIXED:
  arms rotated inward behind the head (art.js, also monkeys) → up and out, drawn in front; bubbles/action words/signs pinned per shot and placed away from characters (hud.js); camera glides (no cuts) to and from the book view + page turns 2.6 s; tiny props drawn large then scaled; ropes cast no shadows, less bloom/glare; near plants a shot would crop fold away for that shot; every movement slowed (bounces, waves, chewing, flaps, walks, climb 4 s).
- NEW: automatic QA (`node popup/engine/render.mjs lion qa 0 365`) — every 0.2 s: character under subtitle/bubble/sign/action, text off-screen, in-focus character cropped. Final run: only moving moments (walk-in, 0.4 s net fall, mid-glide) + 2 boxy own-bubble false alarms. Run it before EVERY render.
- Rendering: `sh render-all.sh` (GPU draw + NVENC encode via Remotion's ffmpeg) → `sh finish.sh` (copy-join, loudnorm, QC). Mix redone (effects ≤ -10.4 dB, chimes -19 dB).

## Round 2 notes (2026-11-18, full film)
- User feedback on the sample (bubble border glitch, bubble "spike", deer head into the bushes, monkey neck seam) — FIXED: bubbles pick a free spot (above, else beside, away from other characters) and the tail always points out; deer bow = small nod; monkey head/body overlap. User: "finish the entire story in 4K, don't stop".
- Full film built: `popup/lion/main.js` (6 chapters, 3 spreads, 6 page turns, closing book), timing `--tight` (gaps 0.2 s, sections 0.45 s, join-ins 0.9–1.3 s) → **6:04.7**, every word kept.
- 4K render: `sh render-all.sh` (from this folder) → `media/videos/parts/part1..3.mp4` (0–122, 122–244, 244–364.666 s). Mix done: `media/audio/film-mix.wav` (effects ≤ -10.2 dB vs voice in any 400 ms, chimes -19 dB; report `mix-report.txt`).
- Then: join parts + mux the mix with loudnorm -14 → `media/videos/TinyMouse-v2-4K.mp4`; QC (ffprobe 3840×2160, loudness, blackdetect, stills from the file); delete parts/leftovers.
- Lessons: Azure HD bunches word times on short "Ah... ah... achoo!" lines → measure onsets, put them in holds.json "words"; a page-turn swish needs clip() before ** (NaN); never np.convolve a whole film (use cumsum).

## Earlier status
- 2026-11-18: story review DONE (81 → 91, hook 88 STRONG) → `Story Script.txt`, `review.md`, `cast.json` (copied from v1: Andrew HD, Leo Davis −6 %, Milo Jason +10 %, all rate 0, sad→friendly).
- Script OK'd (see below). Steps 1–2 of "Next" are DONE; step 3 (TREATMENT.md) was skipped for the sample — write it before building Chapters 2–6.
- v1 (`../`) is untouched: its script, voiceover, Parts 1–3 renders and plan stay as they are.

- 2026-11-18: script OK'd by the user ("looks good, make a 1 minute sample in 720p"). Voiceover DONE: `voiceover.json/.srt`, `media/audio/voiceover.wav` **6:18** (narrator 167 wpm inside lines, Leo 149, Milo 151; 0 cut words). Line 0's Azure word times are bunched at its end → measured onsets in `popup/lion/holds.json` "words".
- **1-min sample DONE → `media/videos/TinyMouse-v2-Sample-720p.mp4`** (1280×720 30 fps h264+aac, 63.6 s, -14.2 LUFS, TP -1.4, no black gaps; stills from the file in `media/images/preview/final/`, sheet `sheet-final.jpg`). Covers: cold open (Milo bouncing on Leo's mane → ACHOO, hook while Milo floats), book shuts + reopens, Chapter 1 to "almost nobody". **Waiting for the user's review.**
- Over length: the full VO is 6:18 + ~15 s of book/page holds ≈ 6:35. To land 5:45–6:00, trim ~60–70 narrator words (ask the user first, or after the sample review).

## How it is built (engine + commands, from `CucuAdventures/`)
- `popup/engine/` — paper-popup engine copied from lemo-opuscar (MIT): `book.js` (cover title/cloth now parameters), `paper.js`, `cutmesh.js`, `post.js`, `props.js` (demo props, demo characters removed), `render.mjs` (system Chrome + GPU ANGLE, serves the repo root so pages import `/node_modules/three`), `timeline.py` (voiceover → film timeline with holds + film voice WAV), `mix.py` (voice + music + paper foley + library SFX, auto-levelled to the house SFX rules, 2 s end fade), `sheet.py` (contact sheets), `fetch_fonts.mjs`.
- `popup/lion/` — this film: `art.js` (Leo stand/lie, Milo, monkey, deer, bird, giant tree, palm, Zzz, cover icon), `main.js` (spread, choreography, camera shots, sound events), `hud.js` (subtitles, bubbles, signs, action words, watermark, fade), `holds.json`, `timeline.json` (generated), `events.json` (generated).
- Assets (git-ignored, `popup/assets/`): Poly Haven HDRI + walnut + lamp + tea set (CC0); fonts in `popup/fonts/`.
- Commands: timeline `cd v2 && python -X utf8 ../../../popup/engine/timeline.py voiceover.json media/audio/voiceover.wav ../../../popup/lion/holds.json ../../../popup/lion/timeline.json media/audio/<voice>.wav [--until <line>]` · stills `node popup/engine/render.mjs lion stills <dir> <t…>` · events `node popup/engine/render.mjs lion events` · picture `node popup/engine/render.mjs lion video <out.mp4> --fps 30 --scale 0.6667` (~3.5 min per minute of film on the RTX 3050) · mix `python -X utf8 popup/engine/mix.py popup/lion/events.json <voice.wav> media/audio/music.mp3 <mix.wav> --report` · mux with ffmpeg loudnorm -14.
- Music: `media/audio/music.mp3` = kidsmusic 100 bpm key 2 seed 21 (70 s for the sample; regenerate at film length).
- Rules learned: Milo must never stand on Leo's face in front view (covers the eyes) — perch him on the mane; subtitle chunks back-to-back switch without a crossfade (no ghosting); many pop-ups at once are thinned to one pop sound per 70 ms.

## Next, in order
1. Voiceover: `node ../../../../tools/cast.mjs "Story Script.txt"` from this folder → `media/audio/voiceover.wav`, `voiceover.json/.srt`; check 0 cut words (`tools/vo-verify.mjs`), wpm per voice, total 5–6 min.
2. Engine: the style is the lemo-opuscar Paper Pop-up Book (`C:\Users\Sujit Prasad\Documents\lemo-opuscar\styles\paper-popup`), a three.js r170 + Canvas2D engine rendered frame by frame in headless Chrome — not Remotion SVG. The user asked for this style explicitly, which overrides CucuAdventures' "no new Three.js scenes" rule for this film. Copy the engine (book/paper/cutmesh/post/lib/render) into `CucuAdventures/popup/` (never build inside `styles/`), write this film's own `story.js`, `sets.js`, `art.js` (Leo + Milo as cut-paper cards, own spreads), `hud.js` (subtitles, chapter signs, action words, Cucu watermark top-left), `main.js` (camera keys per shot, timed from `voiceover.json`).
   Assets to fetch (CC0, Poly Haven): HDRI `lythwood_lounge_2k.hdr` (missing locally; walnut, desk lamp, tea set are in `lemo-opuscar/core/assets/polyhaven/`). Fonts: Fredoka + Lilita One (OFL, Google Fonts). three: the demo pins r170 (root has 0.186) → install r170 inside `popup/` only.
3. `TREATMENT.md` (library rule): shot list, cue map, sound table — before opening the demo code for techniques.
4. Look sheet → **wait for the user's OK**: Leo + Milo model sheet (poses, expressions) as paper cut-outs, one style frame per spread (Leo's Jungle, Milo's Berry Path, Deep Jungle, Leo's Jungle at sunset).
5. Build chapters, dense stills check (every ~3 s), render, mix (VO + kidsmusic toy instruments + synthesised paper foley + library SFX, SFX ≥10 dB / chimes ≥18 dB under the voice), loudness, ffprobe, fade-out.
6. Package (titles via `title.py`), thumbnails, pins, Shorts — after the film is approved.

## Spreads (each its own palette, STYLE.md §3)
1. **Leo's Jungle** — green meadow under sky blue, the giant tree, sun on a stick, sky = three flip slats (day / night / sunset). Chapters 1, 2 (end), 3, 4 (start), 6.
2. **Milo's Berry Path** — warm yellow + berry red: old-tree roots with a hinged leaf door, berry bushes, grey rock. Chapters 2, 5 (start).
3. **The Deep Jungle** — deep greens + a turquoise stream, tall ferns, the big tree with a long branch, the leaf pile; the net hangs on four strings. Chapters 4, 5.

## Open questions (carried from v1, still unanswered)
- Keep the mouse's name **Milo**? (Story 8's ant is also Milo.) Kept.
- Resolution / fps: the WebGL engine is heavy; default here 1920×1080 at 30 fps (channel standard; the style suggests 60).
