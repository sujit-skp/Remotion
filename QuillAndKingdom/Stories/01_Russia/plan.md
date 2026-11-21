# 01 Russia — plan and status

**Channel:** Quill & Kingdom History (@QuillAndKingdom) — read `QuillAndKingdom/CLAUDE.md` first.
**Working title:** Why Russia Is So Big: The Entire History of Russia (film ≈ 44:30)
**Rules:** `QuillAndKingdom/docs/VIDEO-RULES.md` · voice file `tools/yt-skills/voices/quill-and-kingdom.md`
**Render:** 1920×1080 30 fps project; final resolution/scale to confirm with the user before the first part render
(root CLAUDE.md: samples 720p, finals per the user's call).

## ✅ DONE (2026-11-19 05:40) — FILM COMPLETE
- Final film: `media/videos/Russia-4K.mp4` — 3840×2160, 30 fps, 44:29 (2668.99 s), 7.6 GB, H.264 + AAC 320k; −16.5 LUFS integrated,
  true peak −3.7 dBFS, LRA 3.7. All 18 parts QC-passed (ffprobe, ebur128, black/freeze detect, frame sheets); Part 1 re-rendered with the
  Crimea hatch + furs fix (verified in crops); join checked frame-exact at three part boundaries; whole-film frame sheet every 60 s clean.
- `media/videos/parts/` (18 × 4K parts) kept for "re-render only what changed"; per-part previews and logs deleted.
- Package.md ✅ (recommended title "The Entire History of Russia in 44 Minutes"; thumbnail Russia-Thumb-1; ai-content: no).
- Not committed (root rule: commit only when the user asks).
- To change one part later: edit the shots, `node ../tools/render-parts.mjs RU-Film Stories/01_Russia/media/videos/Russia-4K.mp4 --4k --only N`
  — with all parts present it re-renders the whole-film audio and re-joins automatically (~25 min extra).

## (older) RESUME HERE (updated 2026-11-19 ~02:15) — ALL PARTS PREPARED; RENDERS RUNNING UNATTENDED
- Background chain: `tools/render_queue.sh 7 18` (log media/videos/queue.log + render-pN.log) → `tools/finish_film.sh`
  (log media/videos/finish.log: waits for Part 18, re-renders Part 1, then `tools/join_film.sh` → media/videos/Russia-4K.mp4).
- If the machine/session stopped: check queue.log / finish.log; re-run `bash tools/render_queue.sh 1 18` (skips finished parts — note it
  would NOT redo Part 1; run finish_film.sh for that) then `bash tools/finish_film.sh`.
- Left to do after the join: whole-film QC (ffprobe 3840×2160, 44:29, −16.6 LUFS; frame sheet every 60 s), then delete the per-part
  previews `media/videos/Russia-PartN-4K.mp4` (duplicates of parts/; root no-duplicate-media rule) and the render logs.
- Package.md ✅ written (titles linted, description 4,699 chars, 24 tags 494 chars).
- Parts QC so far: 1–17 ✅.
- 04:40 CHANGE OF PLAN: when Part 18's video finished, all 18 part files existed, so render-parts skipped the per-part mux and went
  straight to the whole-film audio + join (with the OLD Part 1). Queue + finish_film loops were stopped (they would have retried Part 18).
  Manual finish: (1) let that join finish → Russia-4K.mp4; (2) extract its audio (rendered from the final code; Part 1's fix is visual only);
  (3) move parts/Russia-4K-18.mp4 aside, `render-parts --only 1` (re-renders Part 1 + its preview only), move 18 back;
  (4) concat parts 01–18 + the saved audio (-c copy) → Russia-4K.mp4; (5) whole-film QC.

## (older) RESUME HERE (2026-11-19 00:41, account switch; updated 01:05 — see the "4K render queue" list for the live state) — READ "4K render queue" BELOW FIRST
Status: Parts 1–3 rendered in 4K + QC passed; Part 4 rendering; Part 5 prepared; Part 6 next to prepare (ch05.ts).
Loop until Part 18: when part N finishes → QC (ffprobe 3840×2160/150 s/AAC, ebur128 ≈ −16.6 LUFS, frame sheet every 10 s)
→ start part N+1 render → write + stills-check the part after (one part ahead only). Each part ~15–17 min on the GPU.
Then: re-render Part 1 (Crimea hatch + furs fix), join all 18 parts (render-parts.mjs without --only joins once all
parts exist; full audio in ~10 min chunks per root rule), whole-film QC, then Package.md (thumbnails done).

## (older) RESUME HERE (2026-11-18, second session)
Script ✅ · preview ✅ · voiceover ✅ · **film engine built** · **Part 1 (0:00–2:30) rendered at 720p for review**
(`media/videos/Russia-Part1-720p.mp4`, re-rendered with host v4 = `src/branding/HostV4.tsx`, scythe + V face, no moustache, hat seated on the head, viseme lip-sync from `words.json` text via `kit/timing.ts` mouthAt — ported from the Bazinga host). **User said: render resolution 720p for review; logo + banner get the new host later.**
- Waiting for the user's Part 1 feedback, then build chapter by chapter from shot `b: 33` (ch01.ts holds one shot so far).
- How the film is built (all in `QuillAndKingdom/src/`):
  - `kit/film.tsx` engine: shot types map / card / close / archive / text / scene, one `RU-Film` composition, hard cuts,
    host lip-sync from `words.json`; `kit/timing.ts` pure timing; `kit/sets.tsx` scene sets + props; `kit/icons.tsx`.
  - `stories/russia/shots/chNN.ts` = the shot list as data (one file per chapter, add to `shots/index.ts`);
    `stories/russia/kit.ts` maps + regions; `film.tsx` audio (voice −16 LUFS, chapter music beds ducked, rotated SFX).
  - `tools/vo_beats.py` → `beats.json`/`words.json`; `tools/shots_md.mjs` → `shots.md` + screen-time mix;
    `tools/outline_group.py` (USSR, Warsaw Pact, land mask…); `RU-Check` composition = dense stills
    (`npx remotion render src/index.ts RU-Check <dir> --sequence --frames=0-N --scale=0.5`).
  - Render a part: `node ../tools/render-parts.mjs RU-Film "Stories/01_Russia/media/videos/Russia.mp4" --720 --only <n>`
    (parts are even 150 s splits; the preview comes out named `-PartN-4K.mp4` → rename to `-720p`).
- Step 1 archive: second Commons pass was re-run (throttled, slow); the user's Downloads folder was cleared — only the
  1939 pact map was kept (`c14_pact_map.png`, credited).

### Step 1 — Archive housekeeping (5 min)
- A second Commons pass may have been cut off when the session ended. Re-run it (it skips files that exist):
  `cd QuillAndKingdom && python -I -X utf8 tools/commons_fetch.py "Stories/01_Russia/archive-list2.tsv" "Stories/01_Russia/media/images/archive"`
  Run it ALONE (Commons throttles; it waits/retries). Then rebuild a contact sheet and eyeball every new image
  (subject right? not a modern replica?). Then update `images-needed.md` (⏳ → ✅ or ❗) and tell the user what's still missing.
- Still open (nice-to-have): `c02_ugra_miniature`, `c05_ostrog`; optional upgrades: real copper beard token,
  Chernobyl reactor-4 photo, an original 1941 Red Square parade photo (we only have the 2014 re-enactment → caption it as such).
- Credits for every image are in `media/images/archive/credits.tsv` (the user's 14 are marked "downloaded by the user").

### Step 2 — Shot list (`shots.md`)
Cut the voiceover (`voiceover.json` word timings, `chapters.txt`) into shots of ~9 s (≈7 s in the first minute,
up to ~10 s in the last third), one picture per beat, matching the VIDEO-RULES §2 mix for the whole film:
scenes 29% · host cards 24% · host close-ups over blur 5% (≈1 every 2 min) · satellite maps 21% + host-on-map 7% ·
flat maps 2% · archival 12% (≈35–40 shots; use the 40 images, re-crops allowed) · text-only 1% (famines/Terror only).
Every shot gets: start/end (s), type, what's on screen, which kit pieces/images, the words it covers.
Map shots need region crops: `tools/crop_map.py <name> lonW lonE latS latN [--width] [--parallel]`
(PYLIB env = Pillow path; Pillow is not installed globally on this machine — the session scratchpad had it at
`scratchpad/pylib`; reinstall with `python -m pip install --target <dir> pillow` if needed).

### Step 3 — Build, chapter by chapter (main session only; no parallel builder agents)
- Code lives in `QuillAndKingdom/src/stories/russia/` (preview.tsx already has the hook close-up, map-today,
  Moscow-1147 set, teaser card, number card, river-route map, archival frame, cast sheet — reuse them as shots).
- Kit: `src/kit/SatMap.tsx` (map + lon/lat overlays + camera; `zoomForLatSpan` helper is in preview.tsx),
  `src/kit/ui.tsx` (Tape, DatePill, Parchment, CardTitle, BigNumber, ArchiveFrame), `src/kit/People.tsx`
  (era figures: shaped garments by role, women always with hair), `src/branding/Host.tsx` (host; `talk` for lip-sync).
- Archival images: hard-link into `public/stories/01_Russia/` (`ln -f`), never copy.
- Motion: nothing fully still — maps drift, scenes pan slowly, archival gets a slow push; host talks while the narrator speaks.
- Audio: voice + a calm music bed ~27 dB under the voice in speech (root `bgm-level` rule) + light SFX
  (paper, quill scratches, map whooshes, pops on number cards) from the shared library (`BazingaReality/public/sfx`).
- Register compositions per part in `src/Root.tsx`; keep parts ≤ 2.5 min for `tools/render-parts.mjs`.

### Step 4 — QA before any render (root STRICT quality gate)
Dense stills (a frame every ~3 s), motion/overlap QA, nothing cropped, no text on characters, held objects in hands,
every new prop/pose checked full-size, SFX below the voice (bells ≥ 18 dB under, others ≥ 10 dB), loudness + ffprobe on the output.

### Step 5 — Render
`tools/render-parts.mjs` (GPU path on this laptop). Ask the user for the resolution first (memory: some stories 720p by
request, otherwise the channel default). Re-render only changed parts after feedback.

### Step 6 — Package
`Package.md` (publisher format, `publisher/PACKAGE-FORMAT.md`): 10 titles → `tools/yt-skills/yt-package/title.py` → best 4;
thumbnails (host + Russia map); description in VIDEO-RULES §6 order (hook paragraph, coverage, fairness line,
comment question, sources from `research.md` + `credits.tsv`, subscribe line, hashtags); chapters from `chapters.txt`;
`ai-content: no` unless an AI image was used.

### 4K render queue (user, 2026-11-19: "one part at a time": render N, prepare N+1, QC N, render N+1 …)
- Output `media/videos/Russia-4K.mp4` via `node ../tools/render-parts.mjs RU-Film "Stories/01_Russia/media/videos/Russia-4K.mp4" --4k --only N`
  (run from QuillAndKingdom/; log `media/videos/render-pN.log`; part files `media/videos/parts/Russia-4K-NN.mp4`,
  preview `Russia-PartN-4K.mp4`). Parts = even 150 s splits (18 parts, 44:29). ~17 min per part on the GPU (Part 1 measured: 23:44 → 00:01).
- QC per part: ffprobe (3840×2160, 30 fps, 150 s, AAC) + ebur128, frame sheet every 10 s from the file;
  before each render a dense stills check: `RU-Check --props='{"from":A,"to":B,"step":2}' --frames=0-104`.
- Part 1 ✅ 4K done + QC passed (−16.6 LUFS, peak −3.9). NOTE: rendered before the Crimea fix (Crimea showed as Russia
  on its 3 "today" maps at overview scale); code now hatches Crimea — re-render Part 1 if the user wants it fixed.
- Part 2 ✅ 4K done + QC passed (−16.6 LUFS, peak −4.2). Stills fixes: Crimea hatch, label clamp, bigger vs text, route tape; render restarted
  after the furs prop was redrawn (old brown mound looked like dung; now pelts on a rack).
- Part 3 ✅ 4K done + QC passed (−16.6 LUFS, peak −4.0; 00:24 → 00:39 = 15 min) (stills checked + fixed (missing c02_mongol_siege image → shot dropped; close-up bg skips host-on-map shots;
  Novgorod text moved; church scene uses a chest) → render after Part 2.
- Part 1 should be RE-RENDERED at the end (Crimea hatch + new furs; code already fixed) — tell the user.
- Part 4 ✅ 4K done + QC passed 2026-11-19 ~01:05 (−16.6 LUFS, peak −4.2; freeze-detect hits are host cards only). QC tool: `bash tools/qc_part.sh <mp4> <sheet.jpg>`.
- Part 5 → 4K RENDER STARTED ~01:05 (log render-p5.log).
- Part 6 (ch05.ts "Soft gold", beats 172–208, whole chapter written) ✅ stills checked + fixed (new `strug` Cossack boat prop instead of the Viking boat,
  `within` region clip in kit/film.tsx → Siberia = Russia east of the Urals, no host over the Far East, Tomsk/Yeniseysk pins apart) → render after Part 5.
- Part 7 (ch05 end + ch06.ts "The Time of Troubles", beats 209–237, whole chapter written) ✅ stills checked + fixed (57-years card, Moscow labels, lighter 1610 fill; famine = text card) → render after Part 6.
- Part 8 (ch06 end + ch07.ts "Peter the Great", beats 238–280, whole chapter written) ✅ stills checked + fixed (Peter ×1.55 tall, new `russia1700`,
  `swedenEmpire`, `ottomanBlack`, `balticGain` regions, Narva figures stay in frame, runaways map without the 1533 blobs) → render after Part 7.
- Part 5 ✅ 4K done + QC passed (−16.7 LUFS, peak −3.7). Part 6 → 4K render started ~01:47 (render-p6.log).
- Part 9 (ch07 end + ch08.ts "Catherine the Great", beats 281–307, whole chapter written) ✅ stills checked + fixed (St Petersburg scene
  without stray props, cart for the forced-labour scene, coup set in St Petersburg not the Kremlin, partition regions) → render after Part 8.
- Part 10 (ch08 end + ch09.ts "Napoleon comes to Moscow", beats 308–338, whole chapter written) ✅ stills checked + fixed (Neman label on land,
  longer invasion arrow, Borodino pin below the dot, Moscow + 120 km labels above) → render after Part 9.
- Part 11 (ch09 end + ch10.ts "Reform, bombs and railways", beats 339–380) ✅ stills checked + fixed → marked ready.
- Part 6 ✅ 4K + QC passed (−16.5 LUFS, peak −4.0). Part 7 rendering via the queue.
- Part 12 (ch10 end + ch11.ts "The fall of the Romanovs", beats 381–407) ✅ stills checked + fixed (close-ups now skip text cards for their
  blurred background — kit/film.tsx; check highlight on the amount; box on Nicholas) → marked ready.
- Part 13 (ch11 end + ch12.ts "Red October", beats 408–424) ✅ stills checked + fixed (sealed-train map recentred; USSR 1922 = 1991 outline
  clipped `within: "ussr1922"`; royal family's murder = text card) → marked ready.
- Part 14 (ch12 end + ch13.ts "Stalin", beats 425–452) ✅ stills checked + fixed (Brest-Litovsk: Congress Poland instead of today's Poland,
  pin on top; Stalin portrait 3.9 s ≤ 5 s user-image rule) → marked ready.
- Part 7 ✅ 4K + QC passed (−16.4 LUFS, peak −4.0). Part 8 rendering via the queue (started ~01:44 queue clock).
- Part 15 (ch13 end + ch14.ts "The Great Patriotic War", beats 453–479) ✅ stills checked + fixed (pin no longer cropped, light Axis arrows,
  gold 1941 border, December map recentred; pact map c14_pact_map NOT used — licence still to confirm) → marked ready.
- Part 16 (ch14 end + ch15.ts "Superpower, then collapse", beats 480–522) ✅ stills checked + fixed (East Germany region added — the Warsaw
  outline lacks it; labels kept off the host) → marked ready.
- Parts 17 + 18 (ch16.ts "The border question", beats 523–560, bookends the hook: same couple, same three neighbours, the 1147
  letter) ✅ stills checked + fixed → marked ready. ALL 18 PARTS PREPARED (2026-11-19 ~02:30); the queue renders 8 → 18 on its own.
- AFTER PART 18: (1) re-render Part 1 (Crimea hatch + furs): `rm parts/Russia-4K-01.mp4` then render `--only 1`;
  (2) join with `bash tools/join_film.sh` (video parts concatenated, audio rendered in 10-min WAV chunks — root rule full-audio-in-chunks);
  (3) whole-film QC (`bash tools/qc_part.sh media/videos/Russia-4K.mp4 …`, frame sheet every 60 s); (4) Package.md.
- RENDER QUEUE (since ~02:15): `bash tools/render_queue.sh 7 18 > media/videos/queue.log` runs in the background and renders part N as soon as
  N is a line in `media/videos/ready.txt` and part N−1 finished. To resume after a crash: check queue.log + the last render-pN.log, then re-run
  the queue (it skips finished parts). Mark a part ready only after its stills check: `echo N >> Stories/01_Russia/media/videos/ready.txt`.
- Helpers: `bash tools/stills_sheet.sh <from> <to> <outdir> [step] [frames]` (dense stills → 4×5 sheets); `bash tools/qc_part.sh <mp4> <sheet>`.
- (old note) Part 4 → 4K RENDER STARTED 00:40 (log media/videos/render-p4.log). If the log stopped before "Part 4 complete with
  audio", delete media/videos/parts/Russia-4K-04.mp4 (if partial) and re-run the render command with --only 4.
  (ch03.ts) ✅ stills checked + fixed (Kremlin set lowered, Moscow 1300s label, 1453 map recentred, wedding church removed, title shortened, ruins in 1382 fire) → render after Part 3.
- Part 5 (ch04.ts, beats 142–171) ✅ written + stills checked + fixed (Muscovy label, red 1570 arrow, bigger 1581 figures, Third Rome crowd) → render after Part 4.
- NEXT to prepare: Part 6 (12:30–15:00) = ch04 is written to beat 171 (12:45); write ch05.ts "Soft gold" from beat 172 (Cossacks cross the Urals … ~beat 196 at 15:00): ostrog photo c05_ostrog*.jpg, sable c05_sable.jpg, Yermak painting c05_yermak_surikov.jpg; Siberia needs the ov map.
- Shot pacing so far ~6.4 s average (rule ~9 s): aim 8–9 s from Part 5 on.

### Thumbnails (2026-11-18) ✅ DONE: media/images/thumbnails/Russia-Thumb-1…6.png (8K PNG, ≤ 43 MB; 5 = armchair + RUSSIA / 862 – TODAY; 6 = the illustrated Putin cut out of the reference Sample_Th.jpg, upscaled ×4, same text — user request)
- Style of the user's reference `media/images/thumbnails/Sample_Th.jpg` (flat map, red torn panel, Putin cut-out).
  Comps `RU-Thumb1–4` in `src/stories/russia/thumbs.tsx`; render `npx remotion still src/index.ts RU-ThumbN <out.png>
  --frame=15 --scale=4 --image-format=png` → 8K PNG in `media/images/thumbnails/`.
- Photos: the user's 4 royalty-free Putin images (`Putin img1–4`); img4 looks AI-made → package `ai-content: yes` if used.
  Cut-outs `media/images/thumbnails/cutouts/putinN.png` (hard-linked into `public/stories/01_Russia/thumbs/`), enhanced
  with `tools/enhance_cutout.py` (Real-ESRGAN ×4 via spandrel, light grade, rembg mask; weights RealESRGAN_x4plus.pth
  were in the session scratchpad — re-download from the Real-ESRGAN GitHub release v0.1.0 if needed). No face-restoration
  models (they change a real person's likeness). img2 regraded less orange.
- Texts: 1 RUSSIA / 862 – TODAY · 2 WHY SO BIG? / HISTORY OF RUSSIA · 3 RUSSIA / IN 44 MINUTES · 4 HOW IT GOT SO BIG / 17,000,000 KM².

## Done so far (2026-11-18)
- **Research/script:** Ziro History's Russia film studied (shape followed, own thread "why so big" and own words);
  `Story Script.txt` 6,924 words, 17 chapters; story-review 74 → 85, hook 83 STRONG (`review.md`, `hooks*.txt`);
  `research.md` lists every figure with sources (checked vs standard).
- **Voiceover:** `voiceover script.txt` (561 tagged beats; `tools/vo_format.py` + `wry.txt`) → andrew-hd, `--wav`:
  `media/audio/voiceover.wav` 44:26 · 156 wpm · 48 kHz mono 16-bit · −23.1 LUFS, −0.5 dBTP, LRA 4.2 (raw, pre-mix).
  All 6,947 script tokens in the timings (difflib ratio 1.0). 38 zero-length Azure timings at line ends: every word
  heard by speech-to-text (`tools/vo_spot_check.mjs`; "tsar"→"Czar", "one"→"1" are fine) and the timings repaired in
  `voiceover.json` (original kept in `voiceover.raw.json`). War-status line re-checked (AP, 24 Oct 2026: still ongoing).
- **Chapters** (`chapters.txt`): 0:00 The wooden town · 1:57 Vikings on the rivers · 5:25 The Mongols ·
  7:46 The tax collector's town · 10:30 Ivan the Terrible · 13:03 Soft gold · 15:54 The Time of Troubles ·
  18:18 Peter the Great · 21:31 Catherine the Great · 23:58 Napoleon comes to Moscow · 26:36 Reform, bombs and railways ·
  29:51 The fall of the Romanovs · 32:16 Red October · 33:46 Stalin · 35:57 The Great Patriotic War ·
  37:54 Superpower, then collapse · 41:12 The border question (end 44:25).
- **Preview** (approved): `media/images/preview/p1…p8` + `preview-sheet.png`. User feedback applied: figures have
  shaped garments (no box bodies) and women have hair.
- **Kit + tools** (`QuillAndKingdom/src/kit/`, `QuillAndKingdom/tools/`): SatMap, ui, People; `crop_map.py`,
  `country_outline.py`, `commons_fetch.py`, `vo_format.py`, `vo_spot_check.mjs`.
- **Maps** (`QuillAndKingdom/public/maps/`): NASA Blue Marble July 2004 21600×10800 (public domain), crops
  `ru-overview` (lon 10–200, lat 28–84, parallel 60) and `ru-rivers` (lon −5–70, lat 34–64, parallel 50),
  outlines `outline-russia`, `outline-netherlands` (Natural Earth, public domain).
- **Archival:** 40 images in `media/images/archive/` (26 from Commons + 14 the user downloaded), all free licences,
  credits in `credits.tsv`; still-needed list in `images-needed.md`.

## Notes
- Blue Marble is 500 m/pixel: fine for country/region shots; for city-level zooms use NASA's 21600×21600 tiles
  (`assets.science.nasa.gov/content/dam/science/esd/eo/images/bmng/bmng-topography-bathymetry/july/world.topo.bathy.200407.3x21600x21600.<A1..D2>.jpg`).
- eoimages.gsfc.nasa.gov does not connect from this machine; assets.science.nasa.gov does.
- Wikimedia Commons throttles (HTTP 429); never run two Commons jobs at once.
- The user's spare downloads (not used) are still in `Downloads/DevKathaHQ/russia` — the user may delete them.
