# Story 09: What Total Isolation Actually Does to Your Brain (plan + status)

## ✅ STORY 09 CLOSED — 2026-10-30 (user: "I think we can close story 9")
Delivered: film media/videos/What Total Isolation Actually Does to Your Brain - FULL-4K.mp4 (40:43, 4K, −24.1 LUFS); 3 Shorts
media/videos/shorts/TI-Short1..3-4K.mp4 (2160×3840, −14.0…−14.3 LUFS, v2 creative style + flying host); 4 long-form thumbnails
media/images/thumbnails/thumb1-4-8K.png; 3 Shorts thumbnails media/images/shorts/short1-3-8K.png; 4 community cards
media/images/community-post/card1-4.png; Package.md (5 title+thumbnail pairs, description, tags, comments, Shorts sections).
Open: Instagram handle @bazingareality unconfirmed; nothing committed yet (commit only when the user asks).

## (history) status 2026-10-30 ~10:00
**DONE this session**
- Shorts stills check (render.mjs N --stills, sheets + full-size crops), fixed + re-checked (tsc/eslint clean):
  S1 hook question line ran into Trump (calendar/WHY?/line moved up) · calendar number blinked after the last page
  (flying-page loop stopped) · Siffre polaroid over the tent tip + NO SUNLIGHT label (smaller, x 690 y 975; tent lowered)
  · page rain fades out above the characters. S2 squirrel half-cut at the right edge (starts off-frame) · empty frame 0
  (slip printing + Trump from frame 0) · QUIT stamp hid the "3" (moved to the counter corner) · sack floated above the
  squirrel (now on its back) · goggles floated above the volunteer's head (now over the eyes), tubes over the hands ·
  Trump missing in the room (added, chips left-aligned) · NOW SHOWING squirrels shrunk to 0.23 by the 1080×1920 viewBox
  (own 660×440 viewBox) · parade text into Trump (goggle view scaled 0.88). S3 Trump absent in the hook + empty white
  ice + unreadable pale line (WHY? navy-outlined on the ice, navy line, Trump added) · climbers cut at both frame edges
  (route 100→960) · brain read as a speech bubble (side view: stem + cerebellum) · patient sat on air (stool).
  Shared EndCard: Trump's hair touched the YouTube box (Trump y 1860, "for the full story" right of him).
  render.mjs --stills with frame numbers no longer wipes the folder.
- 720p review copies: media/videos/shorts/TI-Short1..3-720p.mp4 — ffprobe 720×1280 h264 30 fps + AAC, 38.67 / 39.58 /
  39.94 s; −14.3 / −14.0 / −14.0 LUFS, peak −0.9 / −1.0 / −0.8 dBFS; last frame black (YAVG 0); frame tile looked at.
- Thumbnails/cards: code src/Isolation/thumbs.tsx + community.tsx + thumbs-entry.tsx (the helper's code did not exist;
  written now). Rendered + looked at, fixed (thumb1 label off the face, ring fill hid the shadow, arrow, Short1 label off
  the helmet, card tag contrast, card 2 pill overflow, all-caps lists), re-rendered: thumbnails/thumb1-4-8K.png
  (7680×4320), shorts/short1-3-8K.png (4320×7680), community-post/card1-4.png (2160×2160).
- Package.md: Shorts titles shortened to ≤ 60 chars (title.py 98/98/98), notes updated.
- User feedback (S3 2006 scene): arms stuck out while seated -> hands rest on the stool edge (leftArm 16 / rightArm 28, shadow copy too); scene looked dim -> indigo glow swapped for cyan + yellow, brain fill lighter. Only TI-Short3-720p re-rendered (39.94 s, -14.0 LUFS, frame at 27 s looked at).
- User feedback (all Shorts): "theme is dark, I want cheerful" -> kit Night is now a bright sky (light cyan -> cream, indigo glows -> yellow), all dark-scene text navy, cave/cubicle/mountains/goggle view/NOW SHOWING screen light, chips outlined, base layer light. "Drop Thank you so much for watching, end at subscribe on YouTube for the full story" -> thank-you take removed (build_vo.py, 2 s tail), its cues removed (mix.py), EndCard overlay + THANKS removed; VO/music/mix rebuilt: 35.69 / 36.59 / 37.41 s, -14.3 / -14.0 / -14.0 LUFS. All three 720p re-rendered (ffprobe 720x1280 30 fps AAC; frame tiles looked at).
- User 2026-10-30: "script is good, the video is not good for Shorts - use creativity, highly engaging, do real research". Research (yt-shorts skill + web; creator-blog benchmarks, treat as rough): frame 0 decides view vs swipe, on-screen hook text in the first 2 s different from the voice, a visual change every ~2-4 s, picture must work with sound off, coherent visual metaphors, loops lift replays. Short 1 REBUILT as the pilot (s1.tsx v2; old version in the session scratchpad): darker living cave (lamp beam, crystals, drip + pool, bats on Why?, WHAT DAY IS IT? tag from frame 0) -> pull-back reveal: cave pocket ~130 m inside a cut-away mountain, sun rays stop at the rock -> dive to the ringing phone, pulse up the cable, team: It's over -> split screen OUTSIDE (sun/moon whirl, dates race to SEP 14) vs IN HIS HEAD (AUG 18->20) -> pages burst from the brain, counter -1..-25 -> end card. TI-Short1-720p.mp4 re-rendered (35.69 s, -14.3 LUFS). Shorts 2 + 3 still the old look: rebuild the same way after the user's OK on the pilot.
- User 2026-10-30 on the pilot: "this is better" + host bigger, anywhere, flying on a round plate, wand most of the time -> FlyingHost (common.tsx: hover-plate, keys per beat, wand points/upright; EndCard host={false}) wired into Short 1; spots checked in stills (no overlap with Siffre/tent/labels, plate inside the frame). TI-Short1-720p.mp4 re-rendered (35.69 s, -14.3 LUFS). Next: Shorts 2 + 3 rebuilt the same way (creative scenes + FlyingHost).
- User: 18-22 s too busy ("scene shifted completely, make it smoother; rest is fine") -> one slow push to the phone (zoom 1.7), one pull back to the wide mountain for a bigger "It's over." bubble, host holds one spot (560,1100), mountain->split is now a crossfade (new Layer move "fade", mountain kept 14 frames under it). TI-Short1-720p re-rendered (35.69 s, -14.3 LUFS; 18-22 s strip looked at).
- 2026-10-30 12:17-12:33: ALL 3 SHORTS 4K DONE (user: render Short 1 4K after 30 min, remove its 720p, then 2 + 3 the same way in 4K one by one). Shorts 2 + 3 rebuilt in the Short 1 v2 style (s2: easiest-job room with raining $20 + DAY counter + QUIT stamp, blueprint cubicle -> goggles/tubes close-ups -> dive into the goggles, frosted parade of squirrels, brain cinema with INPUT battery; s3: dusk ridge with 36 H stopwatch + count bubbles + ghost 4th climber + footprints nobody made, parchment map with Shackleton photo + drawn route, pop-up book South 1919, clinic: electrode zap on the spot, shadow copying her, reveal + wrong-place outline). FlyingHost in both; crossfades between scenes. Stills sheets + full-size checks, fixes re-checked. Files (ffprobe 2160x3840 30 fps AAC; ebur128): TI-Short1-4K.mp4 35.69 s -14.3 LUFS 195 MB; TI-Short2-4K.mp4 36.59 s -14.0 LUFS 152 MB; TI-Short3-4K.mp4 37.41 s -14.0 LUFS 162 MB; all end black (YAVG 0); frame tiles looked at. All 720p copies deleted. GPU 54-68 C.
**NEXT**
1. User watches the 4K Shorts the 720p Shorts → on OK: `render.mjs N` (4K) ×3, ffprobe/ebur128, delete the 720p copies.
2. Instagram handle @bazingareality — still unconfirmed (IG_HANDLE in src/IsolationShorts/common.tsx).
3. Commit only when the user asks.

## (history) — status 2026-10-30 ~01:45 (user asleep: "do not render, just prepare everything else")
**DONE**
- **Film**: `media/videos/What Total Isolation Actually Does to Your Brain - FULL-4K.mp4` — 40:43, 3840×2160 30 fps,
  AAC 48 kHz, −24.1 LUFS, music ducked (≈20.6 dB under speech / ≈11 dB under in pauses), skits silent, 14 joins + black
  end checked. 15 parts kept in media/videos/parts/ (re-render only what changes). User has NOT listened yet.
- **Shorts audio** (all 3, scripts approved by the user; Short 2 unchanged, Short 1 + 3 with the user's edits):
  `shorts/sN/script.txt` → `vo.wav` (Andrew HD, rate 0) → `shorts/scripts/build_vo.py` → `media/audio/shorts/sN/vo-timed.wav`
  (38.67 / 39.58 / 39.94 s, incl. the promo's "Thank you so much, for watching." take) → `music.py N` → `music.wav` →
  `mix.py` → `media/audio/shorts/sN/mix.wav` (−14.3 / −14.0 / −14.0 LUFS, −1.0 dBFS; hard link public/isolation-shorts/audio/sN-mix.wav).
- **Shorts picture code** (promo-reel style, user palette cyan #00CFE8 · coral #FF665A · yellow #FFD43B · indigo #5146C8 ·
  off-white #F7F8F2 · navy #172B4D): `BazingaReality/src/IsolationShorts/` — kit.tsx (promo kit + palette + setShort), common.tsx
  (Layer whips, punch-ins, HostIn, BrainIn, Era, Polaroid real photos, EndCard = Follow on Instagram + Subscribe on YouTube +
  thank-you, FadeEnd), s1.tsx "The Lost Month", s2.tsx "The Squirrel Parade", s3.tsx "The Fourth Man", entry.tsx (comps
  TI-Short1..3, own entry). Real photos: Siffre (JYB Devot, CC BY-SA 4.0), Shackleton (Frank Hurley c.1915, PD) in polaroids
  with credits. tsc + eslint clean. **NOT LOOKED AT — no still has been rendered yet.**
- Render script ready: `shorts/scripts/render.mjs N [--stills [frames] | --720]` (GPU angle + NVENC; 4K default).

**NEXT (in this order, when the user is back and the GPU is free)**
1. Shorts stills: `node "Stories/09 WhatTotalIsolationActuallyDoes/shorts/scripts/render.mjs" 1 --stills` (then 2, 3) →
   look at media/images/preview/shorts/sN/sheet.jpg; full-size stills of every new prop (`… 1 --stills <frames>`): Calendar,
   FieldPhone, DateCards, −25 DAYS (s1); pay slip, DAY counter, QUIT stamp, cubicle + lying volunteer + goggles/tubes,
   goggle view + SackSquirrel parade, NOW SHOWING screen (s2); ridge + Parka climbers + ghost 4th, count discs, route map,
   diary page, brain map + shadow person, IT WAS HER (s3); EndCard (all). Fix crops/overlaps (promo rules: text never over
   faces, nothing cut at edges, no empty frames, one glitch only), re-check.
2. 720p review copies: `… render.mjs N --720` → media/videos/shorts/TI-ShortN-720p.mp4 → ffprobe + ebur128 → show the user.
3. After the user's OK: 4K `… render.mjs N` → TI-ShortN-4K.mp4 (2160×3840), verify, delete the 720p copies.
4. Thumbnails + community cards (helper built the code — see "Thumbnails/cards" below for comps + render commands), render
   8K PNGs, look at each.
5. Package.md (helper wrote it — see below), then the user reviews; then commit only when the user asks.
- Open: Instagram handle @bazingareality is still unconfirmed (IG_HANDLE in src/IsolationShorts/common.tsx).
- Disk: delete old `%TEMP%\remotion-webpack-bundle-*` (~2 GB each) after each render session.

## (history) status 2026-10-29 (night)
- part09-4K.mp4 FINISHED: 3840×2160, 30 fps, 165.23 s (= its window), −23.5 LUFS. part08-4K.mp4: 159.83 s, −24.1 LUFS.
  Both low bitrate (~1.4 Mbps, NVENC) only because the drawings are flat; frames look clean.
- 3-s contact sheets of both rendered files found defects → FIXED IN CODE (tsc/eslint clean), NOT re-rendered yet:
  P8 ~0:18–0:25 Stahn name tag under the NEJM card (tag now fades out) · P8 ~1:57 MICE · NOT PEOPLE / TURNS UP chips
  over the SIGHT/SOUND labels (moved to x 560) · P8 skit ~2:18 Brain's hazmat hood hid its face (visor now cut out,
  lib/cast.tsx) · P9 campfire 1:51–2:21 + blood cells 2:36+ Trump's black lines vanish on dark sets → new `rim` prop on
  HostLive (lib/host.tsx, pale outline) used there.
- Hood + rim + Stahn + mice fixes checked in full-size stills: OK.
- **Cross-check of Parts 10–15 (user asked after the P8/9 misses)**: stills every 3 s at HALF size (960 px; the old
  0.33-scale sheets hid small overlaps). ~40 defects found + fixed in code (tsc/eslint clean):
  P10 blood cells over labels/face (cells kept below y 300) · Holt card on "strong ties" + Trump's star (card top-right,
  tag left) · half-of-adults chip on the tag · empty 2015 frame (dot crowd added) · inmate half-cut at the right edge +
  walking through Trump (walks off-frame to 2200, Trump at 540) · Grassian icons under tag/chip (row on the cell wall).
  P11 McGill chip on the EEG label · Grassian tag behind the Mandela card · Trump 30 px from edge (nursery) · alarm
  flash 230 px above the box · HE HAD NO IDEA on the awake card. P12 Follini camera held 12 s with the desk cut (glide
  after 3 s, fx 1600) · hatch man's legs cut at the top (→ "OUT: MAY 22, 1989" chip) · SAME CLOCK TROUBLE unreadable
  (paper label). P13 plate on Trump's head · chips over Walford's tag · calories chip over the gauge · Poynter tag over
  Walford's · black strip at the dome's right edge (wall/floor extended) · crew walked out through Trump (now exit
  left) · Mars sleepers piled up through the wall (smaller, spaced) · 25 H DAYS label (paper). P14 rim in the bedroom +
  night skit · chips over Wright's tag · Dunn tag over the COFFEE sign · café tags under later chips. P15 park black
  strip (park extended) · Seltzer tag over the sign/under chips · 14 px mini-door labels (dropped) · rim in the night
  city · Trump absent ~25 s in the answer (added).
- Re-check DONE: every fixed time re-rendered (75 half-size stills + full-size monkey/sleepers) and looked at; 4 more
  fixed on that pass (Poynter tag into 1993, TEXT/CALL chips over the COFFEE sign, monkey hug arm + tail had no
  fill → black crescents). tsc + eslint clean. SFX cues unchanged.
- **ALL 15 PARTS 4K DONE + checked (2026-10-29/30)**: P8 re-render, P9 re-render, P10–P15 (each ffprobe 3840×2160, 30 fps,
  length = its window, −23.5…−24.4 LUFS, 3 frames looked at). P15 first run failed at the audio step (music wired in before
  the BGM file existed) → re-run reused the picture piece.
- **Music**: `tools/docmusic.py` loops (drone/pulse/cello, −24 LUFS) → `bgm-zones.txt` (34 zones) → `scripts/build-bgm.py`
  → media/audio/bgm/bgm-full.wav (40.74 min, 8 skits muted), hard link public/audio/isolation-bgm.wav; `src/Isolation/music.tsx`
  ducks it: user 2026-10-30 "lower the BGM whenever words are spoken, like the promo" → UNDER 0.10 / PAUSE 0.32 (~10 dB dip).
  TI-Full comp added; `renders/join-full.sh` (15 parts, -c:v copy, full audio once, 2 s audio fade).
  LESSON (user: "remember it"): the single 40-min audio render swapped on 8 GB RAM (26 → 5–9 fps from ~frame 45k, ~1.5 h);
  next time (and for any re-join of this film) render the audio in ~10-min chunks → concat → mux (BazingaReality/CLAUDE.md step 4).
  Disk: 48 old %TEMP% remotion bundles (~100 GB) deleted 2026-10-30 (C: 14 → 86 GB free). JOIN RUNNING
  (renders/join-log.txt; `done:` line = finished). Music changes never need a picture re-render (only audio + join).
- **FULL FILM DONE 2026-10-30 01:21**: `media/videos/What Total Isolation Actually Does to Your Brain - FULL-4K.mp4` —
  ffprobe h264 3840×2160 30 fps + AAC 48 kHz stereo, 2443.07 s, 1.23 GB; ebur128 −24.1 LUFS, LRA 4.5, peak −4.1 dBFS;
  music ≈ 20.6 dB under the voice in speech, ≈ 11 dB under in pauses; bed −120 dB in all 8 skits; frames both sides of all
  14 joins continuous; last frames luma ≤ 20 (black). NOT done: listening by ear (user).
- **Shorts VO + music DONE**: shorts/sN/vo.wav (Andrew HD, no zero-length/dropouts) → scripts/build_vo.py (gaps + the promo's
  thanks take) → media/audio/shorts/sN/vo-timed.wav 38.67 / 39.58 / 39.94 s + src/IsolationShorts/sN-words.json;
  scripts/music.py N → media/audio/shorts/sN/music.wav. NEXT: src/IsolationShorts (kit/scenes/entry from BazingaPromo,
  user palette), mix.py, render.mjs (GPU), stills check, 720p for review.
- **Shorts (user 2026-10-30)**: promo-reel style, palette from the user's image (see shorts/shorts-scripts.md). User edited
  Short 1 + 3 (saved). Waiting: Short 2 (keep / change / drop?) + Instagram handle (@bazingareality?). Then VO → build.
  The dome/city set edits (lib/places.tsx) only touch Parts 12–15 (not rendered yet).

## (previous) status 2026-10-29 (late evening)

**All 15 parts are BUILT in code** (src/Isolation/): hook.tsx · part1/ch1.tsx · part2/ch1b.tsx · part3/ch2.tsx ·
part4/ch2b.tsx · part5/ch3.tsx · part7/ch4.tsx · part9/ch5.tsx · part10/ch6.tsx · part11/ch7a.tsx · part12/ch7b.tsx ·
part13/ch8.tsx (FILM_END = 2443.05, last 2 s fade). compositions.tsx registers TI-Part1 … TI-Part15 (in Root.tsx).
473 SFX cues: variety OK + levels OK (scripts/check-sfx.tsx, scripts/dump-cues.tsx + scripts/sfx-levels.py).

**4K renders (user asked 4K, one by one, check each)** → media/videos/parts/partNN-4K.mp4:
- DONE + checked (ffprobe 3840×2160, LUFS ≈ −24, sample frames): Parts 1, 2, 3, 4, 5, 6, 7, 8 (P8 is only 33 MB — pull a
  few frames to confirm it looks right).
- Part 9: was rendering when the session ended (background loop, log in the old scratchpad). If part09-4K.mp4 is
  missing or short, re-render it.
- Parts 10–15: NOT rendered yet.

**Stills QC status (dense, every 3 s):**
- Parts 1–9: checked and fixed.
- Parts 10–12: checked; fixes APPLIED just now (cell camera fx 1840, label/name-tag overlaps, Laures = woman / Senni =
  man, skit 6 neighbour = woman, Follini Trump crop, 2015 bar hidden until its number, Trump off the plates). Do one
  quick re-check of: 1505, 1540, 1550, 1585, 1615, 1690, 1700, 1740, 1830, 1840, 1860 — then render 10, 11, 12.
- Parts 13–15 (Biosphere 2 inside → Mars-500 → skit 7 → Ch 8 fix → recap → answer → end card): NOT stills-checked yet.
  Do the dense check (every 3 s), fix, then render 13, 14, 15.

**How to render (from BazingaReality/), one part at a time, 4K GPU:**
`node ../tools/render-parts.mjs TI-PartN "Stories/09 WhatTotalIsolationActuallyDoes/media/videos/parts/partNN-4K.mp4" --4k --max 400`
then `ffprobe` (3840×2160) + `ffmpeg -af ebur128` (≈ −24 LUFS) + pull 3 frames to look at.
User: after the running renders, rest the laptop 15 min if it runs hot.

**Dense stills check (from BazingaReality/):** `npx remotion bundle --out-dir=<tmp>/b` then
`SCALE=0.33 OFFSET=<part start> node scripts/stills.cjs <tmp>/b TI-PartN <tmp>/pN t1 t2 …` (times every 3 s; part
starts: P10 1468.95 · P11 1633.61 · P12 1796.12 · P13 1956.10 · P14 2122.74 · P15 2281.38).

**Still to do after all 15 parts:** join the film (or render-parts on a full comp), background music (bgm zones, Story
07/08 way, silent in skits), 8K thumbnails from media/images/flow/thumb-s00N-CLEAN.png (lead = s008 tally cave, label
"NO CLOCK. NO SUN."), Package.md (publisher format: 10 titles → title.py → best 4; description with timestamps +
editing-service block, ai-content: yes because of the Flow stills), community cards, 3 Shorts (cave 25 days · McGill
squirrels · third man) with their Flow thumbs s009–s011. Delete render leftovers (parts/parts/ frame folders) once
each part is verified. Nothing committed yet (commit only when the user asks).

Source: the user's bible `WhatTotalIsolationActuallyDoes.md` (untouched; Gemini-style package — only Ch 1–2 written out,
Ch 3–8 an outline). Same format as Stories 07/08, so their user decisions are the defaults: long-form (user: **40+ min**),
hybrid look (2D + Commons photos + a few Flow stills → `ai-content: yes`), Story 03-style continuous wide sets, Bazi in
every scene, parts of 2.5–3 min, skits voiced with `tools/dialogue.mjs` (no mouth animation), strict quality gate per
part. Code: `src/Isolation/` (comps `TI-…`).

User, 2026-10-29: "start the prep and do all things except render. I will review the characters and scenes and make sure
its 40+ minutes video". → Prep done end to end; **nothing rendered except look-sheet stills; nothing built past the
look sheet** (the look-sheet OK is the one approval stop).

## Status
- **2026-10-29 · Story review DONE**: bible 57.6 → v1 **88.5**; hook 36 WEAK → **85 STRONG**. `review.md` (scores,
  hooks, every fact fix, sources), master `script-beats.md` (hook + turn + 8 chapters + 8 skits, every line with an ON
  SCREEN note) → `scripts/gen-scripts.py` → `voiceover script.txt`, `skits.txt`, `Story Script.txt`.
  5,673 narrator words + 393 skit words. Spine: **seven doors** (Clock, Reality, Map, Edges, Defences, Radar, Peace) +
  three fixes (Morning light · Small talk · A real voice).
- **2026-10-29 · Fact-check DONE (2 research passes)**: every bible claim and every added fact checked against sources;
  fixes applied (review.md → "Fact fixes" + "Second fact-check"). Nothing left marked "verify".
- **2026-10-29 · Look sheet RENDERED (stills only) → WAITING for the user's OK.** `media/images/preview/`:
  `cast-sheet.png`, `ethan-sheet.png` (outfits + hands/neck close-up), `set-01 … set-26` (every set whole + zone views
  at full size). Code: `src/Isolation/lib/cast.tsx`, `places.tsx` (+ copies of Story 08's view/transitions/ui/bits/clip/
  host/words), `src/Isolation/castSheet.tsx` (comps TI-Cast, TI-Ethan, TI-Sets; commands in its header). tsc + eslint
  clean. Fixed after the first look: Bazi's star cut at the card top, close-up framing, Follini/Byrd taller than their
  rooms (module + hut raised), Lilly in front of the dial, Tomova's tag cut at the edge, lying volunteer beside the cot.
- **2026-10-29 · Archive photos**: 8 Commons files downloaded + looked at (`media/images/archival/`, licences from each
  file page via the Commons API in `media/archival-credits.json`, `scripts/fetch-archival.py`). Siffre (2009 portrait,
  356 px) and Lilly (487 px) are small → show framed only. No free photo: Hebb, Follini, Harlow, the 1962 cave.
- **2026-10-29 · Flow batch 1 WRITTEN, not run**: `prompts.txt` (4 stills: hook ice-cave camp, 1950s cubicle, Follini-
  style module, 2 AM bedroom). The user runs Flow (16:9).
- **2026-10-29 · Thumbnail prompts added**: prompts.txt now has 11 scenes (1-4 film stills 16:9, 5-8 long-form thumbs 16:9, 9-11 Shorts thumbs 9:16: cave phone call, McGill box, third man on the ice). Reorder + look sheet approved by the user.
- **2026-10-29 · Flow batch 1 DONE** (10 of 11 usable): Gemini mark removed (originals deleted after cleaning, user) -> media/images/flow/*-CLEAN.png. Scene 8 (eye thumb) came out 9:16 -> dropped (eye idea), replaced by the story file's concept #1 chalk-tally cave (prompts.txt, 16:9, loaded); done batch prompts deleted (user). flow1-s003: tiny rainbow logo on the old computer -> blur/cover it when building. The helper server was not running (files were in Downloads/DevKathaHQ).
- **2026-10-29 · Tally-cave thumb DONE**: flow/thumb-s008-CLEAN.png (watermark removed, corner checked). All Flow images complete (4 film + 4 long-form thumbs: s008 tally lead, s006 McGill, s007 shadow, s005 caver backup + 3 Shorts thumbs s009-s011); extension reset. Thumb label: "NO CLOCK. NO SUN." (not "DAY 63").
- **2026-10-29 · REORDER (user OK)**: Ch1 = Siffre 1962 only (+ Kleitman, HeadRoom, memory, skit 1); Ch2 McGill; Ch3 third man + Byrd (was 4); Ch4 Antarctica (was 3); Ch7 = long missions: Siffre Texas 1972, Laures/Senni, Follini, then Biosphere 2 + Mars-500. Turn door order, recaps, final summary and skit 3/4 swapped to match; new bridge lines use no new facts. Pre-reorder script kept only in the session scratchpad. VO rebuilt with --redo seg0-4,6,8 (seg5, seg7 + all skits reused); old takes replaced, not kept (user). New VO: 40.69 min (2441.6 s), 6,433 words, 157 wpm, -24.1 LUFS, -1.2 dBFS peak, 0 zero-length words (one "a" given 60 ms), max pause 0.83 s, dropout check clean; 3 lines reworded for Azure dropouts (Byrd "…when you have plenty of them", Texas "…on the days just before", fix "…call them for a couple of minutes"). Beats: 25 days lost 3:57, McGill 5:46, squirrels 8:08, we were four 13:07, shadow person 14:17, Antarctica 17:18, Ch5 21:36, Ch6 26:15, Ch7 29:35, Biosphere 32:16, Ch8 35:19. Parts table below = NEW order.
- **2026-10-29 · HOOK SAMPLE DONE**: src/Isolation/hook.tsx (3 scenes: Flow ice-cave still → world map + HeadDive into the HeadRoom alarm → seven doors → zoom through door 1 into the Cave surface), sample.tsx (TI-Hook). Stills checked (25 frames; fixed HeadRoom edge strip, Trump over MEMORY label, door layout). SFX: variety OK (scripts/check-sfx.tsx), levels OK (scripts/dump-cues.tsx + scripts/sfx-levels.py; tunnel-wind gain 0.04). media/videos/hook-720p.mp4: 1280×720, 66.1 s, -24.4 LUFS, -4.4 dBFS peak. v2 (user notes): real Natural Earth map with a camera pan (src/Isolation/lib/worldLand.ts), zoom OUT of the HeadRoom through door 1 instead of a cut. Waiting for the user to watch v2; next = Part 1 (Ch1 from "On July sixteenth").
- **2026-10-29 · PARTS 1–3 BUILT (not rendered yet)**: src/Isolation/part1/ch1.tsx (cave + Kleitman), part2/ch1b.tsx (HeadRoom clock, Sept 14 call, memory belt, skit 1, Ch1 close), part3/ch2.tsx (McGill → 487.75), compositions.tsx (TI-Part1..3, in Root.tsx). 142 SFX cues: variety OK, levels OK. Dense stills (every 3 s) checked and fixed (Siffre scale 1.05, Richardson = man, round eye shutters, labels off edges/badges, Trump spacing). Paused for the user (needed the GPU for another session); NEXT: quick re-check of the Part 3 fixes, then render TI-Part1 → 2 → 3 at 720p one by one into media/videos/parts/.
- **2026-10-29 · QC + PARTS 4–6 BUILT**: QC of 1–3 (text audit vs sources, 3 facts web-checked → review.md, CPU stills, full-size prop checks; fixed handset-in-hand, Heron crop, Ethan entering off-screen, 2 labels softened). 720p of 1–3 rendered OK, then user asked for **4K** (render-parts --4k, one by one) → parts/part0N-4K.mp4. Parts 4–6 built: part4/ch2b.tsx (goggle parade, sense desk, Bonnet, skit 2, Lilly tank, Cage, Mercury, back to McGill, doors, South Georgia map — island hand-drawn, not in 110m data), part5/ch3.tsx (ridge + fourth figure, Slocum, Geneva shadow, body map, Blanke robot, Byrd hut to MAY 31; Part 7 continues the hut). 230 cues: variety + levels OK. Dense stills (every 3 s) checked and fixed. NEXT: 4K renders of 4 → 5 → 6 after 1–3 finish; check each (ffprobe, loudness, sample frames); delete the 720p part files once 4K is verified.

- **2026-10-29 · User feedback on the look sheet (round 1), applied**: host is now called **"Trump"** (cast card, CLAUDE.md,
  memory); **varied funny hair** — 5 new optional styles in core Toon (spiky, curly, bald, quiff, afro; old styles
  unchanged): Ethan quiff, Follini afro, Hebb bald, McGill assistant curly, grey scientist + Lilly spiky, crews/crowds
  mixed; **the Brain's miner helmet enlarged** to cover its whole top. Sheets + all 26 set views re-rendered.

- **2026-10-29 · Round 2 (user: quiff/afro/hood "these look ugly")**: replaced with **swoop** (side-swept fringe + strand
  lines), **messy** (tousled tufts), **curlybob** (women, curls to the ears), **bangs** (women, straight fringe); fur hood →
  **knitted beanie with pom-pom**. Quiff/afro removed from core Toon. Now: Ethan swoop + beard, Follini curly bob, Hebb
  bald, assistant curly, grey scientist/Lilly spiky, Byrd coral beanie, crews mixed. New `hair-options.png` (every style
  side by side); cast/Ethan sheets + 26 set views re-rendered. WAITING for the user's OK.

- **2026-10-29 · Round 3 (user: "remove the beard … change the face shape a little bit char to char")**: no beards anywhere;
  new optional `headShape` in core Toon (round default = old pixels; oval, wide, square): Ethan oval, Siffre square,
  Follini oval, Hebb wide, assistant square, grey scientist oval, crews/crowds mixed; hair is scaled to the head width
  (user: "check hair" — the swoop overhung the narrower oval face). Sheets + 26 set views re-rendered.

- **2026-10-29 · Voiceover DONE + gate passed**: `media/audio/voiceover.wav` (hard-linked to `public/audio/isolation-voice.wav`;
  `voiceover.json` hard-linked to `src/Isolation/lib/voiceover.json`; `src/Isolation/voice.ts`), `voiceover.srt`.
  **40.15 min (2,408.8 s)**, 6,344 words, narrator **157 wpm at natural speed** (Andrew HD, rate 0), skits Brian HD /
  Davis HD +8 %. **-24.3 LUFS, peak -1.8 dBFS**. Dropout scan clean on every part (`scripts/build-vo.py`, 3 tries each);
  **0 zero-length words**: two skit lines lost words while still passing the scan (5 words / 3 words squeezed into 0.06 s /
  0.15 s) → reworded + re-voiced ("I'm sounding the alarm." · "Then what do you need?"); the remaining "a" (61.6 s) and
  "if" (1547.8 s) are spoken inside continuous speech, given 60 ms timing slots. Lines reworded only to stop dropouts:
  "By her own count, it was still only March" · "their classes, and about the summer ahead" · "the Antarctic winter
  left them on their own". Max pause 0.83 s. Parts in `media/audio/vo-parts/` for `--redo segN|skitN`.

## PARTS (15, cut in sentence pauses ≥ 0.45 s, never inside a skit; fine-tune each cut when building)
| Part | Window (voice s) | Starts with |
|---|---|---|
| 1 | 0.00 – 160.05 (2.67 min) | "You could lose twenty-five days in" |
| 2 | 160.05 – 324.85 (2.75 min) | "Kleitman never really did. His body" |
| 3 | 324.85 – 487.75 (2.72 min) | "It becomes something your brain has" |
| 4 | 487.75 – 650.57 (2.71 min) | "One student saw a procession of" |
| 5 | 650.57 – 814.19 (2.73 min) | "Around 1951, the composer John Cage" |
| 6 | 814.19 – 980.33 (2.77 min) | "Off the Azores, sick and lying" |
| 7 | 980.33 – 1143.89 (2.73 min) | "And he still had months of" |
| 8 | 1143.89 – 1303.72 (2.66 min) | "A protein that helps brain cells" |
| 9 | 1303.72 – 1468.95 (2.75 min) | "On the mountain, it blurred the" |
| 10 | 1468.95 – 1633.61 (2.74 min) | "In the lonely group, two hundred" |
| 11 | 1633.61 – 1796.12 (2.71 min) | "Sudden waves of anger they couldn't" |
| 12 | 1796.12 – 1956.10 (2.67 min) | "His memory frayed. He later said" |
| 13 | 1956.10 – 2122.74 (2.78 min) | "The plan was to stay inside" |
| 14 | 2122.74 – 2281.38 (2.64 min) | "Most of us will never live" |
| 15 | 2281.38 – 2441.95 (2.68 min) | "To your brain, it isn't. Each" |

## Decisions (defaults, change on request)
- **Narrator**: Andrew HD (`en-US-Andrew:DragonHDLatestNeural`), natural speed (rate 0) — the channel's narrator, whose
  voice Bazi lip-syncs; skits Ethan = Brian HD, Brain = Davis HD +8 % (Story 07/08 cast). Easy to redo per segment.
- **Lead**: Ethan, new look (forest-green shirt, auburn hair + short beard). He plays only "you" and anonymous
  volunteers; real people are their own figures with name tags (or real photo first).
- **Sets** (own setup): Cave (tall 2400×2160: surface → shaft → glacier camp), Bunker (Follini), HeadRoom (eye windows,
  master clock, memory belt, sense desk with GAIN, body map, alarm), McGill (corridor → observation → cubicle), Lab50
  (Lilly's tank + soundproof chamber), Station (Neumayer III outside + mess), Hut (Byrd, aurora), Ridge (South Georgia
  1916), ScannerRoom, Prison, Nursery (Harlow, gentle), Dome (Biosphere 2 outside + two tables), City (bedroom → street
  → café → park), SkitSet.
- **Music**: Story 07/08 way (ducked bed, silent in skits) — not generated yet.
- **Harlow**: drawn gently (no cages, no distress close-ups, no death).

## Next (after the user's OK on the look)
1. Hook (0:00–~1:20) on exact word times → 720p sample for the user.
2. Parts of 2.5–3 min (table below, cut in pauses), each: build → gate (tsc/eslint, check-sfx, stills every 2 s, full-size
   checks of new props) → render on the user's word.
3. BGM zones + music, thumbnails (Flow), Package.md, community cards, 3 Shorts.
