# Story 11 — The Little Elephant Who Followed Mum's Footprints · paper pop-up book · plan & status

Built the Story 10 v2 way (`Stories/10 TheTinyMouseWhoSavedtheKing/v2/plan.md`): the paper pop-up engine (`popup/engine`), one film folder (`popup/elephant/`), timing from the voiceover, 4K parts on the GPU, mix with `popup/engine/mix.py`. Deliverables (user, 2026-11-22): **long-form film + package only — no Shorts, no Pinterest pins.** The story script is the user's and stays unchanged.

## ✅ DELIVERED 2026-11-22 21:43 — media/videos/LittleElephant-4K.mp4 (4:50, 3840x2160, 8713 frames, -14.9 LUFS, peak -1.8 dBTP) + Package.md + 4K thumbnails. QC PASS on parts 1–3 and the film; contact sheets checked. Not committed.

## ▶ STATUS (2026-11-22)
- Voiceover: `voiceover.json/.srt`, `media/audio/voiceover.wav` (4:01, 95 lines, 0 cut words). Line 49's Azure take had 9 squeezed words → re-synthesised (cache entry replaced).
- Film timeline: `popup/elephant/timeline.json` + `media/audio/film-voice.wav` = **4:50** (290.43 s): `timeline.py … --gap .55,1.3 --tail 4.4` + holds in `popup/elephant/holds.json` (book shut/reopen after the hook, join-in pauses after the kids' questions, page turns).
  Pace: Andrew HD reads this script's short plain sentences fast (4.5 syllables/s inside lines vs 3.65 in Story 10; re-synthesising Story 10 lines proved Azure itself is unchanged). Script and 1× speed were kept, so the film opens the gaps instead → 153 wpm overall.
- Picture: `popup/elephant/main.js` (sets, choreography, camera, signs, sound events), `art.js` (cast + props drawn in code), `hud.js` (subtitles, bubbles, signs, action words, watermark, end fade).
- QA (`node popup/engine/render.mjs elephant qa 0 291`): 0 prop cuts / z-fights; remaining items are moments while someone walks across a cut (99.6, 148.6, 181.4) and the camera glide into a page turn (253.8). Dense stills every 3 s checked.
- Mix: `media/audio/film-mix.wav` — music −27.2 dB under the voice in speech, −20.6 dB between lines; loudest single effect −11.0 dB, all effects together −10.2 dB (400 ms), chimes −19 dB (`mix-report.txt`).
- 2026-11-22 12:20 user review of Part 1: the leaf Pip holds was cut by the edge of his paper card → Pip, Mum and the cook cards got spare room (right/top; same on-page size and anchor), and QA now also flags **CARD CROP** (a character drawing touching its card edge, every 0.2 s). Last QA: 0 card crops, 0 prop cuts. All 3 parts re-rendering.
- 2026-11-22 evening QC round (Quill-style contact sheets): cover title ran under the round picture (fixed: book.js `tx` option, smaller lines; slam puffs moved to the book edges) → Part 1 re-rendered (QC PASS). Fallen fork sank half into the ground and was cut by the frame; Mum's trunk peeked into Tortoise's shot; carried things trailed the trunk tip by one frame (pipTip now updates matrices first); duck/ducklings re-spaced; count = one wide shot with the empty nest; labels tightened → Parts 2 + 3 re-rendering, then QC 1–3, join, film QC. QA: only 3 single-frame moments (walk-through cuts / page-turn glide).
- Render: `sh render-all.sh` (3 parts: 0–97, 97–194, 194–290.434 s; 5 min GPU rest between parts; `parts-audio.sh` adds sound to each part) → `sh finish.sh` (join, loudnorm −14 LUFS, ffprobe, loudness, blackdetect, stills to `media/images/preview/final4k/`) → `media/videos/LittleElephant-4K.mp4`.
- QC (the QuillAndKingdom way, user 2026-11-22): `bash qc-part.sh <1|2|3|film>` → `media/videos/qc/qcN.txt` + `qcN-sheet.jpg` (a frame every 3 s) + one PASS/FAIL line in `qc/summary.txt`. Gates: 3840x2160, every expected frame (2910/2910/2843, film 8713), AAC, −14 LUFS ±1.5, true peak < −1 dBTP, no black ≥ 0.5 s / frozen ≥ 4 s except the closing card + fade, music+SFX ≥ 18 dB under the voice (QuillAndKingdom/tools/mixcheck.py on the rendered file). `qc-watch.sh` runs it per part during `render-all.sh`, then `finish.sh` + the film QC.
- Package: `Package.md` (4 titles linted 98–100 with title.py, description with chapters from the timeline, 15 tags, keyword map, thumbnails, conversation starters, replies). Thumbnails: the user’s art scaled to 4K, `media/images/thumbnails/ThumbnailA-4K.png` (BIG FOOT!) and `ThumbnailB-4K.png` (HOLD IT, MUM!).

## Cast (drawn in code, `popup/elephant/art.js`; look sheet: `media/images/preview/cast-sheet.png`)
The ChatGPT character PNGs in `Character/V2/` were replaced (user, 2026-11-22: "I don't like them much, improve them"); they are no longer used.
- **Pip** — light-blue baby elephant, red polka-dot bandana (as on thumbnail A), three toenails on each foot; poses: walk, trunk presets (down, up/trumpet, hold, sniff, push, curl, toe, lift), ears spread ("curtains"), holds the leaf rubbing.
- **Mum** — bigger lavender elephant with a pink hibiscus (as on thumbnail B), eyelashes; trunk slide; a duckling can peek from under her ear (`peek`).
- **Tortoise** — side view, orange hex shell, green skin; walk, rub with a soft twig, wade, sleep.
- **The cook** — a jolly pink hippo in an apron, neckerchief and chef's hat (front view).
- **Mother Duck** + **three ducklings** (each different: tuft / rosy cheek / smallest with a curl).

## Spreads (sets follow the user's refs `Scenes/01-Opening.png`, `02-Reveal.png`)
1. **The footprint meadow** — giant prints with three toenail crescents, Mum's trail to the fork, round pot rings to the cook's kitchen (row of upside-down pots, pot on the fire), drag marks + prints to the right, reeds, leafy trees, hibiscus. Chapters 1–3 (start).
2. **The puddle and the mint crossing** — mud in front, a wide puddle holding an upside-down sky, dry stones beyond, the stream, a straight and a combed-over mint patch, the clay strip with three crescents. Chapter 3.
3. **The riverbank** — tree, grass bank, turquoise river; Mum faces away from the river with the branch along her back and the nest over the water; the forked stick past her rump. Chapters 4–5.
4. **Home at sunset** — spread 1's pop-ups with a sunset sky and Pip's little prints. Chapter 6, then the book closes on its cover with the subscribe button.

## Commands (from `CucuAdventures/`)
- stills `node popup/engine/render.mjs elephant stills <dir> <t…>` · QA `… elephant qa 0 291` · events `… elephant events`
- timeline `python -X utf8 popup/engine/timeline.py "Stories/11 …/voiceover.json" "Stories/11 …/media/audio/voiceover.wav" popup/elephant/holds.json popup/elephant/timeline.json "Stories/11 …/media/audio/film-voice.wav" --gap .55,1.3 --tail 4.4`
- mix `python -X utf8 popup/engine/mix.py popup/elephant/events.json "Stories/11 …/media/audio/film-voice.wav" "Stories/11 …/media/audio/music.mp3" "Stories/11 …/media/audio/film-mix.wav" --report`
- music `python -X utf8 ../tools/kidsmusic.py --seconds 292 --bpm 96 --key 5 --seed 11 --out "Stories/11 …/media/audio/music.mp3"`
- cast sheet `node popup/engine/render.mjs elephant-cast stills <dir> 0` (page `popup/elephant-cast/`, `?sheet=poses` for Pip's poses)
