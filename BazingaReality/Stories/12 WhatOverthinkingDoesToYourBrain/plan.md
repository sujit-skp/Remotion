# Story 12: What Overthinking Does to Your Brain (plan + status)

## ✅ DELIVERED 2026-11-25 00:40 — film final, QC PASS (nothing left to render)
- Film: `media/videos/What Overthinking Does to Your Brain - FULL-4K.mp4` — 3840×2160, 30 fps, 35375/35375 frames,
  19:39.17, −23.8 LUFS, peak −4.8 dBTP, no black/freeze outside the 2.5 s end, music+SFX 21.2 dB under the voice,
  A/V both start at 0, last frame black (Y 16), all 7 joins checked (join 7|8 frame-exact by per-frame MD5). QC report
  `renders/qc-film.txt` + `.jpg`.
- Package (from 2026-11-20, unchanged): Package.md (file name matches; 7 chapter stamps all fall on scene changes ≤ 19:39),
  5 thumbnails `media/images/thumbnails/thumb1–5-8K.png` (7680×4320), 4 community cards (2160²). No Shorts (paused).
- Cleaned (rule: parts go once the film is final): parts/, review/ (720p tests), full-audio.wav, per-part logs + QC.
  To fix anything later: re-render the affected OT-PartN, re-render the audio (`renders/full-audio.sh`), re-join
  (`renders/join-full.sh`, TS method). Not committed (commit only when the user asks).

No user draft: the user asked (2026-11-20) to "follow the same path" as Quill & Kingdom — real research, write the script,
score it, create the preview and prepare ALL parts, **but don't render**. Code: `src/Overthink/` (comps `OT-`).
Process: research.md → script-beats.md (master) → story-review (review.md, hooks.txt) → voiceover → look sheet
(media/images/preview/) → build chapter by chapter + stills checks → package → (render: NOT YET, user's instruction).

## ▶ NEW SESSION — paste this prompt (run Claude Code from `Remotion/BazingaReality/`)
```
Continue Bazinga Reality Story 12 "What Overthinking Does to Your Brain".
Read BazingaReality/CLAUDE.md, then Stories/12 WhatOverthinkingDoesToYourBrain/plan.md (start at "RESUME HERE").
Status: Part 1 is rendered in 4K (with the neon props I approved, voice + SFX + music bed). Parts 2–8 are coded
and have the same neon, but are not rendered yet.
Do: stills check of Parts 2–8 with the neon (the lap moments + crops), the motion QA on a low-res proxy, then the
4K part loop OT-Part2 → OT-Part8 (QC each part, 2.5-min GPU rest between parts), then join all 8 parts with the
full-audio.wav and a 2 s fade → "What Overthinking Does to Your Brain - FULL-4K.mp4", final QC.
Long-form only (Shorts are paused). Commit only when I ask.
```
(The project folder was renamed `BazingaReality/` → `BazingaReality/` on 2026-11-21; older notes below still say BazingaReality —
same files. Run every command from `BazingaReality/`.)

## Open items (in order) — updated 2026-11-21 end of session 3
1. ✅ User decisions (inserts kept, music bed added, look OK) · ✅ SFX loudness vs voice (PASS) · ✅ neon props (user OK)
   · ✅ Part 1 4K.
2. **Stills check Parts 2–8 with the neon** (picture changed since the 2026-11-20 dense check: neon tubes on every set +
   34 laps). Full-size stills at each lap's middle (list in `src/Overthink/lib/neon-shots.json` "laps") and a sheet every
   ~3 s per part: neon never over faces/labels, nothing cropped, the lap fully on screen.
3. **Motion QA** (proxy + `scripts/motion-qa.py`, command in session 2 notes below).
4. **4K part loop Parts 2–8** + join + final QC (commands in RESUME HERE).
5. Package: already written (Package.md, thumbnails, community cards); after the join only fill in/verify the final file
   name + length. **No Shorts** (paused for Bazinga Reality since 2026-11-21). Commit only when the user asks.
6. Optional polish: at 4K the fading tail of the moving light shows faint steps up close → raise `N` 24 → 48 (and the
   per-layer opacity 0.09 → 0.046) in `NeonLine` (`lib/neon.tsx`); that changes Part 1 too (re-render it).

## File map
- Story folder: `script-beats.md` (master) → `scripts/gen-scripts.py` → `voiceover script.txt`, `skits.txt`,
  `Story Script.txt`; `research.md`, `review.md`, `hooks.txt`, `beats.tsv`, `voiceover.json/.srt`, `Package.md`,
  `prompts.txt` (the 20 Flow prompts, all made), `archive-list.tsv`.
- Scripts: `scripts/build-vo.py` (`--redo segN skitN`), `scripts/vo-check.py` (VO gate + beats.tsv),
  `scripts/check-sfx.tsx` (`npx tsx …` from BazingaReality/), `scripts/tile.py` (contact sheets).
- Media: `media/audio/voiceover.wav` (+ `vo-parts/`), `media/images/{preview,archive,flow,thumbnails,community-post}/`.
- Code `src/Overthink/`: `hook.tsx`, `ch1.tsx`…`ch8.tsx` (one file per chapter; header comment lists every scene),
  `inserts.tsx` (Flow place cards), `compositions.tsx` (PART_ENDS, SFX filler), `sfx.ts`, `voice.ts`, `entry.tsx`
  (OT- comps only, for fast stills), `preview.tsx` (look sheet), `thumbs.tsx` + `thumbs-entry.tsx`;
  `lib/` = cast (Noah, Loop, Dana, Guard, WhiteBear, HeartGuy, NoahLying), sets (Flat, Headroom, MindLab, LabBays,
  DanaOffice, ParkRoad, Glow, SeatChair), kit (ClockBanner, NightStrip, BigNum, Tally, Bars, Cycle, VsPanels, Sticky,
  Src ≥ 30 px, BrainSide, ToolCard, PhoneBig, WordPill), scene (mkScene, Inset, skit speaker bounce), LoopBrain, plus
  copies of Story 10's bits/host/places/transitions/ui/view/words.
- Public (hard links): `public/audio/overthink-voice.wav`, `public/overthink/` (dostoevsky.jpg, loma_prieta.jpg),
  `public/overthink/flow/` (f09–f20, thumb8), `public/overthink/thumbs/`.
- Stills: `npx remotion bundle src/Overthink/entry.tsx --out-dir=<tmp>` →
  `SCALE=0.5 OFFSET=0 node scripts/stills.cjs <tmp> OT-Full <dir> t1 t2 …` →
  `python -X utf8 "Stories/12 WhatOverthinkingDoesToYourBrain/scripts/tile.py" <dir>`.

## ▶ SESSION 4 — 2026-11-24 (stills → motion QA → 4K Parts 2–8 → join)
- 22:00 start. Machine idle (no render/ffmpeg processes), 147 GB free. full-audio.wav (11-21 21:55) still valid: the only
  later change in the audio path is `ExtremeWealth/lib/sfx.tsx` ede8a36 = new SfxName types for Cucu (no level/rotation change).
- `renders/join-full.sh` written (concat part01…08 `-c:v copy` + full-audio.wav, 2 s audio fade).
- 22:01–22:08 stills: 343 (every 3 s, 151.5–1178.5, 0.5 scale) + 31 lap middles (960 px). Findings → fixes (picture only):
  · 208–215 / 1171–1178 Trump's upright star touched the neon bedroom window → host points (staff out) in both scenes.
  · 592–614 Wilson & Schooler pill ON the bay-0 shade (lap 590.8) → x BAY(0)−520; 625–635 "3 WEEKS LATER" touching the
    bay-1 shade → y 185; 670–690 Iyengar pill over the bay-3 shade (lap 666.6) → x BAY(3)+420.
  · 574–582 3:10 AM banner over the kitchen pendant (lap 574.8) → ClockBanner `side="right"` (new optional prop).
  · Tool cards were all at (960,120): 1/2 covered the pendant (lap 890.3), 4 the bay shade (lap 992.7), 6 the screen top
    (lap 1037.3) → per-card spots (1–2 top-right, 4 top-left, 6 inside the blank screen; 3 and 5 unchanged).
  · 307–326 "?" on the UNFINISHED neon plate → x cabinet+235; Wells pill across the desk lamp → x desk−200, y 500.
  · 748–760 Susan's name tag on the gilt frame's purple neon → x +60.
  · ~741–745 Loop's feet below the frame in the WHY push-in (zoom 1.3) → zoom 1.15, focus y 520 (not neon; missed 11-20).
  · Checked OK: every other lap fully on screen, no neon over faces; banners only looked cut in the sheets (tile label).
  tsc (old WealthBuilder/TrickBrain3 errors only) + eslint clean. Shot timings unchanged → neon-shots.json still valid.
- 22:09–22:27 proxy (640×360, 35375 frames) → motion-qa.py: 16 flags. FLASH ×9 = the designed iris/MatchFill wipes
  (206.3, 466.7, 552.2, 573.6, 729.3, 744.0, 886.0, 1080.3); JITTER 192–202 = skit speaker bounce on a still camera; 854.3
  = EyeOut dive; **1111.6 = real snap** (worry-log board swapped to the 91.4 % count in one frame) → 0.3 s crossfade.
  Host point↔upright pose switches snap film-wide (same as approved Part 1) — left as is.
- Round-2 fixes after the re-check stills: the moved Wells pill sat on the books → above WORKING ON IT (desk+120, y 150);
  kitchen tree: "it's bad" was on Noah's hair (old) → (4200, 370), "it's late" → (4140, 250), first THEN I SAY y 185
  (connector clear of the pendant), 3:10 banner leaves at everyA−0.6 (no overlap with the THEN I SAY pills); tool card 6
  was wider than the screen → w 700 on the empty wall lower right (1480, 680). All re-checked in stills: clean.
- Part 1 untouched by every fix (all changes are at t > 150.4 s; kit defaults unchanged).
- 22:36 qc-video.sh tested on part01-4K: PASS (−23.5 LUFS, peak −4.9 dBTP, music+SFX 25.9 dB under the voice).
- 22:37 **4K loop started**: `renders/part-loop.sh 2 8` (render → qc-video.sh → 2.5-min rest; user 22:52: "2.5 minute rest not 5"); status in
  `renders/part-loop.status`, QC reports/sheets `renders/qc-partNN.{txt,jpg}`. Frames: P2 4697 · P3 4797 · P4 4473 ·
  P5 4525 · P6 4946 · P7 4458 · P8 2967 (sum with P1 4512 = 35375). If interrupted: re-run with the first missing part.
  · Part 2: rendered 22:37–22:47 (10 min) · QC PASS 4697/4697, −24.2 LUFS, peak −5.9 dBTP, music+SFX 27.4 dB under · join 1|2 identical frames · sheet OK.
  · 22:52 loop stopped during the Part 2 rest and restarted at Part 3 with the 2.5-min rest (`part-loop.sh 3 8`).
    ⚠ TaskStop killed only the wrapper shell: the old `part-loop.sh 2 8` kept going (its sleep was killed → it started Part 3 too)
    = two Part 3 renders for ~1 min. Both trees killed (`taskkill /PID <loop bash> /T /F`), scratch empty, clean restart 22:53:41.
    To stop the loop: taskkill /T on the `part-loop.sh` bash PID, then check no render-parts/node is left.
  · Part 3: rendered 22:54–23:04 (10 min) · QC PASS 4797/4797, −23.7 LUFS, peak −4.8 dBTP; music+SFX 19.6 dB under (part
    audio only, voice lag −0.31 ms / corr 0.993 inflates the residual; the join uses full-audio.wav) · join 2|3 identical · sheet OK.
  · Part 4: rendered 23:08–23:19 (11 min) · QC PASS 4473/4473, −23.5 LUFS, peak −6.4 dBTP, 19.3 dB (same −0.31 ms lag) ·
    join 3|4 sits inside the iris wipe (circle shrinks r175→r128 = wipe speed); Noah blinks on 14005 — same frame in the
    continuous proxy, so not a join error · sheet OK.
  · qc-video.sh sheets show only the first 108 s (6×6 at 3 s) → extra tail sheets `renders/qc-partNN-tail.jpg` (−ss 108):
    Parts 2–4 tails checked, clean (banner right, tree off Noah's head, Wilson pill clear).
  · Part 5: rendered 23:23–23:34 (10 min) · QC PASS 4525/4525, −23.5 LUFS, peak −6.2 dBTP, 19.7 dB (−0.31 ms lag) · join 4|5
    identical · sheet + tail OK (WHY push-in keeps Loop in frame, Susan's tag clear of the frame neon).
  · Part 6: rendered 23:38–23:51 (12 min) · QC PASS 4946/4946, −24.2 LUFS, peak −4.9 dBTP, 26.4 dB · join 5|6 identical
    (Trump's lip-sync only) · sheet + tail OK (tool card 1 top-right, clear of the pendant).
  · Part 7: rendered 23:55–00:04 (9 min) · QC PASS 4458/4458, −23.8 LUFS, peak −5.8 dBTP, 19.7 dB (−0.31 ms lag) · join 6|7
    identical (lip-sync only) · sheet + tail OK (cards 2 top-right, 4 top-left, 6 lower-right wall; none on neon).
  · Part 8: rendered 00:08–00:15 (6 min) · QC PASS 2967/2967, −23.8 LUFS, peak −6.1 dBTP, 18.9 dB (part audio) · join 7|8
    identical · sheet (whole part) OK, picture fades at the end. **Loop done 00:15:44 — all 8 parts PASS.**
  · 00:16 join started (`renders/join-full.sh` → join-full.log).
  · 00:25 film QC **FAIL: 35371/35375 frames** — the mp4 concat demuxer (`-f concat … -c copy`) dropped 4 frames at part
    edges and re-packed the timeline (video 1179.033 s vs audio 1179.157 s → picture up to 4 frames ahead of the sound by
    the end). Fix: join through MPEG-TS (`-bsf:v h264_mp4toannexb -f mpegts` per part, `concat:` protocol, `-c copy`) →
    35375 frames, regular 1/30 s steps. `join-full.sh` rewritten to the TS method.
  · 00:34 film QC **PASS** (numbers in DELIVERED above). Chunk seams 466.867 / 931.667 s: max sample step 0.0010 / 0.0014
    vs 0.05–0.07 in speech nearby → no click; the mixcheck "loudest residual at 930 s" is the voice-alignment shift at that
    chunk edge (−0.69..0 ms), not a sound. 00:40 cleanup done.

## ▶ RESUME HERE — STATUS 2026-11-21 (session 3)
- ✅ tsc (only the old TrickBrain3 error) + eslint src/Overthink clean after the FadeOut edit.
- ✅ full-audio.wav re-rendered (1179.17 s, after the bell trims). mix-check: music in speech 28.2 dB under the voice (median),
  pauses 20.8 under; seams clean. 5 bells still flagged by mix-check (398.6, 419.8, 663.1, 1005.6, 1162.9 s), BUT measured
  alone (file × gain × FILE_LEVEL) they sit 23–31 dB under the voice: the flags are the music residual in those windows,
  not the bells. SFX gate PASS; no more trims.
- Part 1 720p review render (`media/videos/review/part01-720p.mp4`): user "everything is good" + asked for Story 11 v2 neon.
- ✅ NEON (user, 2026-11-21: "neon glow on any one prop in each scene like story 11 v2 … don't make the video dark … glow
  running on the corner"): `src/Overthink/lib/neon.tsx` (port of ScamV2 neonFx, bolder for bright walls: tube × 1.45, wider
  halo, coloured glow under the star; star runs one lap per `pass` s then rests 3 s, film clock via NeonClock in mkScene).
  One hero prop per room in `lib/sets.tsx`: Flat living window (pink), bedside clock (orange), kitchen pendant (pink) ·
  Head Room projector screen (cyan), wheel ring (orange), UNFINISHED plate (pink) · Mind Lab board (cyan), gilt frame
  (purple), scanner ring (blue) · Lab Bays ceiling shades (cyan/pink/green/purple) · Dana's corridor door (purple), office
  window (cyan) · Road: one building edge (pink; the park stays natural) · Flow insert cards: cyan frame, one star lap per card.
  tsc/eslint clean; full-size stills at 10.5 s + 86 s checked. Part 1 720p re-rendered for the user's review.
- ✅ NEON round 2 (user, after the 720p: "a round at the start I don't want … glowing thing same as the line … move slowly
  … one round of moving is enough and wait for the next scene to animate different props"): the moving light is a brighter
  stretch of the tube itself (same width, square ends, 24 stacked layers = seamless fade), ~280 px/s on screen (6–13 s a lap),
  ONE lap per scene, never the same prop as the lap before. Laps are chosen film-wide by `scripts/neon-scan.sh` (two 0.1-scale
  scans: shot on-screen windows, then per-scene options) → `src/Overthink/lib/neon-shots.json`; 34 laps over the film.
  Bedroom window got a neon (cyan) so the bedroom isn't only the tiny clock. Insert cards: steady neon frame, no lap.
  **Re-run neon-scan.sh after any change to which shot plays when** (a shot missing from the JSON just glows steadily).
- ✅ User: neon "looks fine now". **Part 1 4K** (GPU path) → `media/videos/parts/part01-4K.mp4`: 3840×2160 h264 30 fps,
  150.40 s, AAC 48 kHz stereo, −23.5 LUFS; audio = the checked full mix (difference −44.9 dB); voice −24.2 dB in speech,
  music+SFX 27.4 dB under it; music audible in all 27 pause windows (−50 dB median, never silent; residual ↔ bed r 0.58).
  Frames every 10 s + a full-res crop of the window lap checked.
- ⚠ After the rename, check once that `npx remotion` still runs from `BazingaReality/` (root `package.json` workspaces
  still list "BazingaReality"; `BazingaReality/node_modules` exists, so it should).

### ▶ NEXT (from BazingaReality/), in order
1. Stills, Parts 2–8 with the neon: `npx remotion bundle src/Overthink/entry.tsx --out-dir=<tmp>/bundle` →
   `SCALE=0.5 OFFSET=0 node scripts/stills.cjs <tmp>/bundle OT-Full <dir> <times>` → `py -3.11 -X utf8
   "Stories/12 WhatOverthinkingDoesToYourBrain/scripts/tile.py" <dir>`; full-size (SCALE=1) at the lap middles.
2. Proxy + motion QA (session 2 step 3 below). Fix → stills → if any shot timing changed: `bash "Stories/12
   WhatOverthinkingDoesToYourBrain/scripts/neon-scan.sh"` (rewrites neon-shots.json; if Part 1's laps change, re-render Part 1).
3. 4K loop, one part at a time:
   `node ../tools/render-parts.mjs OT-PartN "Stories/12 WhatOverthinkingDoesToYourBrain/media/videos/parts/partNN-4K.mp4" --4k --max 200 --force`
   (N = 2…8, NN = 02…08; `--max 200` keeps Parts 3/6 (> 150 s) as one piece). After each: ffprobe (3840×2160, 30 fps,
   audio, length = the PARTS table), ebur128 (≈ −23.5 LUFS), contact sheet every 10 s + both sides of the join with the
   previous part, log here → 2.5-min GPU rest → next part.
4. Join: write `renders/join-full.sh` from `Stories/10 WhatHappensToYourBrainWithoutSleep/renders/join-full.sh`
   (concat part01…08-4K `-c:v copy` + `media/audio/full-audio.wav` (still valid: the neon is picture only) as AAC 320k,
   2 s audio fade at the end; the picture already fades in OT-Part8) → `media/videos/What Overthinking Does to Your Brain
   - FULL-4K.mp4` (19:39.2 = FILM_END). Final QC: ffprobe, ebur128, a frame every 3 s + both sides of the 7 joins, black last frame.
5. Update BazingaReality/CLAUDE.md "Story status" (12 → done), the memory note, delete `media/videos/review/` (720p tests)
   once the final is verified. Commit only when asked.

## STATUS 2026-11-20 (session 2): STOPPED BY USER (meeting) — nothing in 4K yet
User answers: (1) KEEP the 13 Flow inserts (ai-content: yes stays) · (2) ADD a music bed · (3) look sheet OK, render.
Done this session:
- Music: new `tools/nightmusic.py` (moods night / spin / lab / dawn, seed 12) → `media/audio/bgm/*.wav`; `bgm-zones.txt` (13 zones)
  → `scripts/build-bgm.py` → `media/audio/bgm/bgm-full.wav` = `public/audio/overthink-bgm.wav`; `src/Overthink/music.tsx`
  (UNDER 0.045 / PAUSE 0.1) wired into every OT- part. Measured in the first audio render: music 28.4 dB under the voice in speech.
- SFX: `scripts/sfx-levels.py` (now counts FILE_LEVEL) + `scripts/mix-check.py` (rendered mix, voice subtracted per 2 s block);
  per-file trims `STORY12_LEVEL` in `src/Overthink/sfx.ts` (14 static + 5 bells from the mix). Static check: all 416 OK.
- OT-Part8 / OT-Full now fade the picture over the last 2 s (FadeOut in compositions.tsx); the join fades the audio.
- `scripts/motion-qa.py` (BazingaReality/scripts): CUT / FLASH / JITTER / FREEZE flags + 0.2 s strips from a low-res proxy.
- Seams of the chunked audio: clean (chunks sit 16 samples apart = 0.33 ms, inaudible).
NOT done / next, in order (from BazingaReality/):
1. Check that `npx tsc --noEmit` / `npx eslint src/Overthink` are clean after the FadeOut edit (run was interrupted).
2. `bash "Stories/12 …/renders/full-audio.sh"` (the existing full-audio.wav is OUTDATED: before the 5 bell trims), then
   `npx tsx "Stories/12 …/scripts/dump-cues.tsx" > cues.json` + `py -3.11 -X utf8 "Stories/12 …/scripts/mix-check.py" cues.json`
   → expect 0 too loud (if the 466–469 s / 928–930 s seam flags reappear, they are alignment artefacts at the chunk edges).
3. Proxy: `npx remotion render src/Overthink/entry.tsx OT-Full <scratch>/ot-proxy.mp4 --scale=0.3333 --muted --image-format=jpeg
   --jpeg-quality=70 --crf=26 --gl=angle` → `py -3.11 -X utf8 scripts/motion-qa.py <proxy> <outdir> --at 68.3 150.4 192.3 206.3
   248.3 307.0 349.6 364.6 451.6 466.9 558.3 573.6 616.0 716 720.2 729.3 766.8 875.5 886.0 931.7 1064.7 1080.3 1165 1167`
   (chapter changes, skits, part joins, bell montage, knotting tree, Loop off the wheel) → look at every strip, fix, re-check.
4. 4K part loop (below), then join: concat parts `-c:v copy` + the full-audio.wav from step 2 + 2 s audio fade.

## STATUS 2026-11-20 (session 1): EVERYTHING PREPARED, NOTHING RENDERED
Next step when the user says go: the 4K part loop (memory quill-4k-part-loop / gpu-cooldown-between-parts), from BazingaReality/:
`node ../tools/render-parts.mjs OT-Part1 "Stories/12 WhatOverthinkingDoesToYourBrain/media/videos/parts/part01-4K.mp4" --4k`
→ QC (ffprobe 3840×2160 30 fps + loudness ≈ −23/−24 LUFS + frames every 3 s + both sides of the join) → 5 min GPU rest →
OT-Part2 … OT-Part8 → join (pattern `Stories/10 …/renders/join-full.sh`: full audio from OT-Full in ~10-min chunks, concat
parts `-c:v copy`, 2 s fade at the end) → `media/videos/What Overthinking Does to Your Brain - FULL-4K.mp4` (the name
Package.md expects). Still open before/at render: **SFX loudness vs voice** (needs the audio render: bells/chimes ≥ 18 dB
under the voice, other cues ≥ 10 dB — `Stories/10 …/scripts/sfx-levels.py` pattern) and the 0.2 s motion/overlap QA.

## Decisions (made without stopping, per the no-approval-stops rule)
- Length 19:37 + 2.5 s tail (2,859 narrator words + 7 skits): between the channel's 10–15 min rule and the 30–40 min films
  of Stories 09–11; more minutes would have needed unverified material.
- Spine: one night, hour by hour (10:47 PM text "Can we talk tomorrow?" → 9:00 AM meeting: she offers him the pitch).
- Cast: NOAH (new lead: cobalt shirt, curly dark hair, no beard), LOOP (his lavender brain, hamster wheel), DANA (boss),
  the GUARD (ironic monitor), the white bear, the heart in a tie; named scientists as figures with name tags; host Trump.
- Sets (own): Noah's flat (living · bedroom · kitchen; evening/night/dawn), the Head Room (projector, wheel, eye windows,
  UNFINISHED cabinet, worry desk), Trump's Mind Lab (board, gilt frame, scanner), four Lab Bays, Dana's office, park/road.
- Voices: narrator Andrew HD; skits NOAH = Adam HD, BRAIN = Tyler HD +6 %. No music bed (channel rule) — ask the user.
- Archive: Dostoevsky (Perov 1872, PD) + Loma Prieta 1989 (USGS, CC0) → `media/images/archive/credits.tsv`. No free
  photos of Raichle / Wegner / Nolen-Hoeksema → name tags.
- Flow (user: "put all possible prompts at once", 20 made 2026-11-20): cleaned with `tools/gemini-dewm.py --flow` →
  `media/images/flow/` (thumb1–8 + f09–f20). Film: 13 "place" inserts (`src/Overthink/inserts.tsx`, ~3 s framed cards,
  "Illustration · AI image") → package `ai-content: yes`. Originals still in `Downloads/DevKathaHQ/12 …` (user may delete
  them); extension reset + `story_data.js` restored.

## Done
- ✅ research.md (24 studies, web-checked 2026-11-20; "left out on purpose" list) · ✅ script-beats.md → gen-scripts.py
- ✅ review.md: 75 → 88.7; hook 87 STRONG ("You could lose a night to four words from your boss…")
- ✅ Voiceover 19:37 (1176.68 s), narrator 157 wpm, −23.8 LUFS, peak −1.8 dBFS; `scripts/vo-check.py` → VO GATE PASS
  (0 zero-length words; Adam HD dropped NOAH's line-final words → line rephrased + re-recorded; clip tails silent; one
  1.21 s pause inside skit 3 kept). Hard links `public/audio/overthink-voice.wav`, `src/Overthink/lib/voiceover.json`.
- ✅ Look sheet `media/images/preview/` (Cast, Close, set-0…9; fixes: bleed, glows, seat/table heights, beard, heart legs).
- ✅ All 8 chapters coded (hook.tsx, ch1–ch8.tsx + inserts.tsx); OT_COMPS registered in `src/Root.tsx` (OT-Part1…8, OT-Full).
  tsc + eslint clean. Parts (compositions.tsx PART_ENDS, cut in pauses):
  | Part | Window (s) | Content |
  |---|---|---|
  | 1 | 0 – 150.4 | hook, turn, Ch 1 DMN + Killingsworth |
  | 2 | 150.4 – 307.0 | Wilson 2014, skit 1, Ch 2 bear / guard / Masicampo |
  | 3 | 307.0 – 466.9 | Wells, Borkovec, skit 2, Ch 3 body, skit 3 |
  | 4 | 466.9 – 616.0 | Ch 4 sleep, skit 4, Ch 5 jam |
  | 5 | 616.0 – 766.8 | posters, choking, maximizers, Lyubomirsky, skit 5, Ch 6 start |
  | 6 | 766.8 – 931.7 | Loma Prieta, brooding/reflection, DMN–sgPFC, skit 6, tool 1 |
  | 7 | 931.7 – 1080.3 | tools 2–6, skit 7 |
  | 8 | 1080.3 – 1179.2 | the meeting, 91.4 %, recap, close |
- ✅ Stills: whole film every 2.5–3 s (0.5 scale), every finding fixed, then a 40-still re-check of the fixed moments
  (incl. inserts, chairs, caps, sleeping Loop): clean. Tool: `scripts/tile.py`.
- ✅ SFX: 416 cues (one per 2.8 s; incl. a sentence/clause-start filler of pop-small/click), `scripts/check-sfx.tsx` →
  variety OK, heavy cues spaced ≥ 30 s. New SFX family: `public/sfx/deskbell, deskbell1, deskbell2` (synth.py ding,
  matched to ding; SfxName updated; hard-linked into category/06-everyday-objects).
- ✅ Package.md (5 title+thumbnail pairs, description 4,044 chars, 7 timestamps, research, credits, tags 321 chars,
  pinned comment, 20 comments + 20 replies, community post + poll, notes) · ✅ thumbnails `media/images/thumbnails/
  thumb1–5-8K.png` (7680×4320) · ✅ community cards `media/images/community-post/card1–4.png` (2160²).
- NOT done (user's instruction): any video render. Shorts not made (not asked). Not committed (commit when asked).
