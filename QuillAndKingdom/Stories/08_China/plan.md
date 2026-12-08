# 08 China — plan and log

"The Civilization That Refused to Die: China's 4,000-Year Cycle" — Quill & Kingdom film 08. User (2026-12-07):
"start china in this style" (= the 00 Drain the North Sea 3D satellite-terrain look) · "start with voice over and so
on, do not modify the script" · "we need archives as well, as much as you can get and use them all" · PART LOOP:
"do not prepare all the parts at once … since part1 is rendering prepare part2; once part1 finishes do QC, if it
passes start part2 render and start preparing part3 … go like this".

## ✅ CLOSED 2026-12-08 — user: "film is fine". Parts, per-part QC copies, logs and QC reports deleted (only
## media/videos/China-4K.mp4 kept); code committed 88f7831. Package title: "The 4,000-Year Loop That Explains China".

## (older) FILM DELIVERED 2026-12-08 18:15

- `media/videos/China-4K.mp4` (47:13, 3840×2160, 84990/84990 frames, 9.6 GB) — film QC PASS (−16.7 LUFS, peak
  −3.8 dBTP, black/freeze 0). The film mixcheck says 21.7 dB / 15 "spots" but that is a measuring artefact: the joined
  audio sits 32 samples (0.67 ms) off the voice track, so the voice subtraction leaks; checked at 24:04 the film audio
  equals Part 10's (corr 0.99998, difference −59.6 dB). Real mix = the per-part figures (26–27 dB, 0 spots). All 18
  part seams checked frame-by-frame: clean.
- Community cards `media/images/community-post/card1–4.png` rendered + checked; Package.md updated.
- WAITING: user watches the film. Then, only on their OK: delete `media/videos/parts/`, `China-PartN-4K.mp4`,
  `qcN.*`, `render4k-p*.log`, `chain.log` (keep China-4K.mp4 + qc-film.*). Re-renders only if the user asks
  (changan oval list below, short shots). Commit only when asked (code + docs + Package.md, no media).
- Optional fix for later films: join.sh's chunked WAV join drifts ~32 samples — harmless, but the film mixcheck
  then under-reports; trust the part QCs or align before measuring.

### PART LOG (shots: ch00 = P1, ch01 = P2, then one file per part: shots/p3.ts, p4.ts …; index.ts lists them)
- P1 ✅ 11:59 QC PASS (approved). P2 ✅ 12:26 QC PASS (−16.7 LUFS, 26.3 dB).
- P3 written (Erlitou, Shang city + chariot, 4 questions, oracle bone carve/heat/crack/read, glyphs → 人日月木,
  Beijing/Guangzhou map, Di Xin feast, the king's men take the grain, Zhou march to Muye); stills + edge scan clean
  (b76 camera moved east) → rendering ~12:55.
- P3 ✅ 12:48 QC PASS (−16.5 LUFS, 27.0 dB). P4 stills checked (b97 + P5 b123 moved to cn-asia: cn-north showed
  its edge at dist 2000+; canal drawn sunk) → rendering ~12:55.
- P5–P8 WRITTEN (p5 Confucius/Legalism/Qin conquest, p6 Qin Shi Huang standardisation/wall/books/mercury, p7
  death/tomb/terracotta/Liu Bang, p8 Han fusion/silk/Zhang Qian/Rome); each still needs its stills + edge scan.
- RULE learned: cn-north terrain shots at dist ≥ ~1500 show the map edge — use cn-asia for wide views.
- P4 ✅ 13:04 QC PASS. P5 stills checked (Lu → cn-asia, Qin camera steeper) → rendering. Edge scan 750–1650 clean
  after b147/b170 → cn-asia. WRITTEN, not yet stills-checked: p6–p15 (to 37:30). Kit additions since: sets `tomb`
  `silkroad` `rome` `changan`; props `standards` `rampart` `slips` `mercury` `qinboat` `silk` `camel` `silktree`
  `pulpvat` `paperrack` `curtain` `boom` `fireworks` `trebuchet` `caste` `mats` `treasureship` `shipcompare`
  `gunboat`; hat `qing`; 2D world map shots (`kind: "map", map: "wo"`) for Zheng He / Europe / opium routes.
- 13:24 P5 ✅ QC PASS (video OK; its audio step failed because the code changed mid-render → audio re-rendered by hand
  + muxed + QC). LESSON: render-parts re-bundles for the AUDIO at the end of a part → keep the code valid at all times
  during a render and never touch shots inside the rendering part. Validator after every shot edit:
  `npx tsx <scratchpad>/plancheck.ts` (loads PLAN; prints "plan OK" + shots < 2 s).
- ALL PARTS WRITTEN (p3…p19, 469 shots); terrain edge scan clean 0–2835 s. Rendered short shots kept (P5 b104 archives
  1.4 s / 1.9 s — tell the user, don't re-render). P6 rendering ~13:30; then per part: stills → fixes → render → QC.
- P6 ✅ 13:40, P7 ✅ 13:57, P8 ✅ 14:12 (rendered with 4 workers as the user asked: 12 min, ~8.8 fps, min free RAM
  1.1 GB). A/B on the same 600 4K frames: 3 workers 102 s, 4 workers 106 s → GPU-bound, KEEP 3 (`W=4` env option
  added to render-part.sh). P9 rendering ~14:25. Package.md written (research, 5 titles linted, description 4,849 /
  facebook 1,413); community cards coded (src/stories/china/community.tsx, CN-Post1–4) — render them after the join
  (`npx remotion still src/index.ts CN-Post<n> media/images/community-post/card<n>.png --scale=2 --frame=15 --gl=angle`).
- P9–P17 ✅ (all QC PASS, 12–13 min each, −16.2…−16.9 LUFS, 26.7–27.4 dB under voice). Fixes on the way: P14 Great
  Wall label + 1644 rebels/banner moved; P15 factory scene got workers + cart + mill owner; P16 fleeing Qing soldiers
  in the forts shot, Japan-invasion camera re-aimed (map edge), `changan` gate arch redrawn (was a floating dark oval);
  P17 CIVIL WAR label moved off the route.
- ⚠ The old `changan` oval is IN RENDERED parts (tell the user, don't re-render): P9 2:06–2:11 · P10 0:05–0:18 +
  2:29–2:32 · P11 0:05–0:12, 0:29–0:31, 0:49–0:54 · P12 0:02–0:08 · P14 1:54–1:59 (part-relative m:ss).
- P18 ✅ 17:00 — Chrome ran OUT OF MEMORY at frame 4448/4500 (8 GB laptop, user's browser open; blurred 3D map under
  the card at 44:58). Recovered by hand: kept the 4448 frames, rendered 80948–80999 with `--concurrency=1`, NVENC
  encode, audio WAV + mux, QC PASS; seam frames checked smooth. render-parts.mjs deletes the frames folder on a
  re-run, so do this by hand next time instead of re-rendering the whole part.
- P19 fixes: last shot (new channel) moved up to y 860 with heaps + two villagers (was a thin strip cut by the
  frame); script shot `bare`. Rendering ~17:10 with `W=2` (memory).
- P19 ✅ 17:19 QC PASS (W=2: 15 min, 3990/3990, −17.2 LUFS, 26.1 dB). Power stayed on → join.sh started ~17:22.
- After P19: `bash Stories/08_China/join.sh` (audio in 10-min chunks, MPEG-TS join, whole-film QC) → delete parts/
  and per-part QC files only after the user OKs the film.
- New kit art today: hats `mian` `guan` `bronzehelm`, roles `hanfu` `armourcn`; sets `loess` `levee` `shangcity`
  `shanghall` (bare = no brazier) `scroll`; props `dam` `trench` `homedoor` `millet` `ding` `chariot` `oracle` `glyphs`
  `heavenlight` `granary` `cycle` `arrows`, cart c "sacks"; anims `dig` `aim`; SceneSpec `rain` `flood` `zoom`.

### 2026-12-08 (day) — the 3 notes DONE, Part 1 v3 rendering for the user's review
- b0 ends at b1's opening view + date pill kept on b1 (0:04); b1-w11/b2 share the same six farmers (`HUT_FIGS`),
  pan 0, b2 continues the push (`zoom: [1.06, 1.12]`, new SceneSpec option, default [1, 1.06] so 01–07 unchanged);
  b8/b9 same two farmers, b9 pulls back to the roof (`zoom: [1.06, 1]`), table `c: "empty"`, new prop `rollin`
  (roll slides into the pole's open end, pulsing gold ring + arrow); `kit.xfade: 0.5` ON (every cut dissolves).
- CN-Check now also grabs the middle of every dissolve. Checked: tsc clean, terrain edges clean 0–155 s, every frame
  of 3.8–4.6 / 11.1–11.9 / 42.3–43.1 s, b9 full-size, whole Part 1 sheet.
- Render `bash Stories/08_China/render-part.sh 1` started → China-Part1-4K.mp4 (v3) → user reviews. Part 2 still ON HOLD.
- Part 2 restyled in code while Part 1 rendered (NOT rendered): new sets `loess` (Yellow River bank, mud-brick
  houses, `bare` = none) and `levee` (cross-section: silt-raised river above the villages), props `dam` (c "broken"),
  `trench`, `homedoor`, `millet`, anim `dig` (spade), SceneSpec `rain` + `flood: [y0, y1]`. Shots `ch01.ts`: b28
  villages → terrain at w14; b31 millet harvest; b32/b33 levee (rain + flood) → b34 terrain flood; b41 dam → w12
  dam bursts; b45 Yu + diggers → terrain drain at w21; b47 Yu walks past his door; b49 card 3×; b50 crowd → b51 Xia.
  Yu = gold headband + royal-blue tunic + label. NEXT: stills 150–300 s (CN-Check) + full-size of every new scene →
  fix → terrain_edges 150 305 → wait for the user's Part 1 OK → render Part 2.

### Where things stood (before the day session)
- **Part 1 v2** rendered 23:48–00:03 (14 min), QC PASS (−17.1 LUFS, 26.1 dB, 4500/4500, black/freeze 0) →
  `media/videos/China-Part1-4K.mp4`. User reviewed it: **"everything else is good"** except the 3 points below.
  Part 1 v2 already has (user feedback 2026-12-08, all done): cards on the BLURRED previous scene/map/archive with a
  parchment panel (`kit.cardBg: "blur"`, engine `CardView`); smaller host (`kit.host = {map 0.5, card 0.55, close
  0.68}`); 2D drawn scenes back (new set `mudhut` + props `lamp`, `farmtable` in `src/kit/sets.tsx`; 1978 farmers
  F78/F78B/F78C in `shots/ch00.ts`); archive in the first 30 s (`c01_commune.jpg` at 0:17); map edges fixed.
- **Part 2 is ON HOLD** — do not render until the user OKs Part 1 v3. Its shots (`shots/ch01.ts` b26–b55) still use
  the OLD style (no 2D scenes, few archives) → after Part 1 v3 is OK'd, restyle Part 2 like Part 1 (scenes for Yu,
  his father's dams, the flood; blurred cards; archives), then stills → edge scan → render.

### TODO tomorrow — the user's 3 Part 1 notes (then re-render Part 1 for review)
1. **Glitch at 0:03–0:05** = hard cut at 4.0 s from b0 (map `cn-asia`, ends lon 112 lat 33.5 dist 3000 pitch 78)
   to b1 (map `cn-north`, starts lon 114.9 lat 33.6 dist 950 pitch 72): camera jumps, colours change, the date pill
   disappears. FIX: in `shots/ch00.ts` set b0's last cam key = b1's first (`{ at: 1, lon: 114.9, lat: 33.6, dist:
   950, pitch: 72 }`) so the two maps dissolve at the same view; add `date: "NOVEMBER 1978"` to b1; turn on the
   dissolve (item 4).
2. **0:09–0:11 not smooth** = cut at 11.2 s from the b1-w11 hut scene (6 farmers) to the b2 hut scene (2 big
   farmers at other places → people pop). FIX: b2 keeps the SAME 6 figures at the same x/s as the b1 scene (only the
   farmer at x 600 gets `anim: "write"`, tape → "ONE SCRAP OF PAPER", optional `focus`), plus the dissolve.
3. **0:40–0:42 not smooth + "show in which bamboo they put the document, at least point it"** = b8 (thumbprints,
   farmers at x 610/1320) → b9 (hiding, farmers at x 560/1380). FIX: same two farmers at the same x in b8 and b9
   (b9: left one raises both arms, `rightArm/leftArm 140`); add a new prop in `src/kit/sets.tsx`, e.g. `"rollin"`:
   a rolled paper (cream, one red dot) sliding into the bamboo pole's OPEN LEFT END (pole = `mudhut` set, x 360–1600,
   y 160–186, centre y 173; clip the roll at x > 360 so it vanishes inside), a pulsing gold ring around the pole end
   (~380, 173) and a gold arrow pointing at it; use it in b9 (`props: [...HUT_PROPS, { k: "rollin", x: 360, y: 173 }]`).
4. **Dissolves:** engine support is ALREADY ADDED (`src/kit/film.tsx` ShotTrack: `kit.xfade` seconds, renders the
   outgoing shot under the incoming one; 01–07 unaffected) but NOT switched on: add `xfade: 0.5,` to `kit` in
   `src/stories/china/kit.ts`. Check a terrain→terrain dissolve (two 3D canvases at once) renders fine in stills.
5. Then: `npx tsc --noEmit -p .` → `npx tsx tools/terrain_edges.ts china 0 155` (must print "clean") → full-frame-rate
   look at 3–6 s, 8–13 s, 38–46 s (e.g. `COMP=CN-Check bash tools/stills_sheet.sh 3 6 <dir> 0.25 20`) + the whole
   Part 1 sheet every 3 s → render: `bash Stories/08_China/render-part.sh 1` (≈14 min) → look at `qc1.jpg` + the
   three stretches in the MP4 at full frame rate (ffmpeg `-hwaccel cuda`) → hand to the user for review. WAIT.

### Rules from this session (user, 2026-12-07/08)
- Part loop: render N → prepare N+1 → QC N → start N+1 … but the user now reviews Part 1 first ("dont render part2").
- Never re-render a finished part on my own; show part · m:ss · picture and wait (done for v1).
- Run the terrain edge scan before every render; look at transitions at full frame rate, not only 3 s stills.
- Package (later): research + unique titles/description per film (memory `unique-package-text`, Quill CLAUDE.md).
- Speed idea offered, not decided: pre-built bundle (`render-parts.mjs --bundle`) saves ~2–4 min/part (public/ is
  3.2 GB and is copied twice per part); more Chrome workers needs the user's OK (light-load rule = 3).

## (older) STATUS 2026-12-08 ~00:10 — WAITING FOR THE USER'S PART 1 REVIEW ("dont render part2", "let me review part1")
- Part 1 rendered 23:03–23:21, QC PASS (−17.1 LUFS, 25.9 dB, 4500/4500). Found after: map edge/sky at 0:04.2–0:06.7,
  0:54.1–0:55.0, 2:00.2–2:04.8 (b1, b10, b23) — cameras FIXED in code, NOT re-rendered (user decides).
- New check `npx tsx tools/terrain_edges.ts china <from> <to>`: every terrain shot every 0.1 s, rays through the
  screen corners; must print "terrain edges: clean" before any render. Clean for 0–320 s.
- Part 2 shots ready + stills checked (3 labels moved off lines; 4:02–4:13 uses a caption tape). Do NOT render until
  the user says so.

## (older) RESUME HERE (2026-12-07 ~23:45)
- Look sheet OK'd by the user ("ok go ahead, render part 1"). Music done (`tools/chinamusic.py`, 8 beds, −24 LUFS,
  no clipping, seamless; hard-linked in `public/stories/08_China/bgm/`).
- Part 1 (0:00–2:30): dense stills checked (2 fixes: river label, close-up background) → 4K render started ~23:35
  with `bash Stories/08_China/render-part.sh 1` (3 workers, below-normal priority) → `media/videos/China-Part1-4K.mp4`,
  `qc1.txt/jpg`, `chain.log`. If it was interrupted: check processes, remove a stale `media/videos/render.lock`, rerun.
- Part 2 (2:30–5:00): shots written in `shots/ch01.ts` b29–b55 (flood on cn-north via `sea`, Yu's channels draining
  it, archives Hukou Falls / Yu painting / Erlitou jue). NEXT: when Part 1 is done → QC Part 1 (look at qc1.jpg) →
  stills 150–312 s for Part 2 (`COMP=CN-Check bash tools/stills_sheet.sh 150 312 <dir> 3 75`) → fix → render Part 2 →
  write Part 3 (b56…, 5:00–7:30: Shang, oracle bones, script).
- Archives: 96 fetched; 7 wrong matches deleted (king_wu, black_death, marco_polo, yamen, chiang, marco_polo_bridge,
  1938 flood); retry running (`archive-retry.tsv` → `media/images/fetch-retry.log`). Hard-link each used image into
  `public/stories/08_China/` (`ln -f`). Use every good one (user).
- Archive fetch was running (`media/images/fetch.log`): when done, eyeball every image, retry the misses with simpler
  queries (`archive-retry.tsv`), hard-link the used ones into `public/stories/08_China/` (`ln -f`), credits.tsv.
- Music: write `tools/chinamusic.py` (own beds, −24 LUFS; moods pact/ancient/empire/golden/tang/steppe/war/rebirth,
  see `src/stories/china/film.tsx` MOODS) → `media/audio/bgm/*.wav`, hard links in `public/stories/08_China/bgm/`.
- Part 1 = 0:00–2:30 = shots ch00 (`src/stories/china/shots/ch00.ts`, b0–b25) — written, stills checked once.
  Part 2 (2:30–5:00, ch01 b26…: Yellow River flood = raise `sea` on cn-north, Yu the Great) is next to write.

## Done (2026-12-07)
1. Script: the user's `china.md` (Part 3) → `Story Script.txt` by `prep_script.py` — spoken words only, NOT edited
   (6,672 words, 8 chapters); the [VISUAL]/[SFX]/[MUSIC] notes → `visuals.md` (use them per chapter). No story-review
   rewrite (user: do not modify the script).
2. Voiceover andrew-hd `--wav` (22:27–22:40): `media/audio/voiceover.wav` **47:09** (2829.2 s, 144 wpm) — over the
   40–45 min channel target because the script is kept as written. Chinese names spoken through aliases (`say.json`,
   new `--say` option in tools/tts.mjs; subtitles keep the real spelling). Every word checked: 6,878/6,878 tokens
   (dash-normalised); 6 zero-length runs repaired + heard (vo_spot_check). Film copy `voiceover-16lufs.wav` (−16.7
   LUFS, peak −1.5) hard-linked to `public/stories/08_China/voiceover.wav`. `beats.json`/`words.json`: 400 beats
   (tools/vo_beats.py now splits tokens after em dashes). Chapters: `chapters.txt`.
3. Maps: EOX Sentinel-2 2017 now returns blank land tiles for China and 2016 is striped/cloudy → NASA Blue Marble NG
   (`crop_s2.py --gibs`, public domain): `cn-asia` (70–140°E, 15–55°N), `cn-north` (104–122°E, 29–42°N). Heights
   `crop_dem.py … --width 3072 --dem-coast` (new flag: coastline from the heights, because muddy Bohai/Yellow Sea water
   reads as land in the photo).
4. Engine: new shot kind `terrain` (`src/kit3d/TerrainView.tsx`, wired in `src/kit/film.tsx`): satellite on real
   relief, camera keys, labels/cities/pins/pulses/rivers/routes/regions, moving water level (`sea`, floods land in
   silty yellow water). 01–07 unchanged.
5. Thumbnails (user's art): `media/images/Thumbnails/China-Th1…Th6.png`, upscaled 1672×941 → 3840×2160.

## Render
Like 07 Japan: compositions `CN-Film` / `CN-Check`; part N = 150(N−1)…150N s; 19 parts (2829 s + 3.5 s tail).
