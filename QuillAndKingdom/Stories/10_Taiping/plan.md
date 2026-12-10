# 10 Taiping — plan and log

Quill & Kingdom film 10. Brief: `topic.md`. Script: the user's `Taiping.md` (blueprint + script).

## ✅ STATUS 2026-12-10 15:50 — FILM DELIVERED
media/videos/Taiping-4K.mp4 (51:29, 3840×2160, 92670/92670 frames, −16.6 LUFS, peak −3.9 dBTP, 0 black/freeze) — film QC PASS.
(Film-level mixcheck said 21.3 dB / 15 spots: an alignment artefact on the 51-min file — null test of film vs Part 5 at 10:50–11:10
after a 16-sample alignment = −43 dB residual, i.e. identical mix; every part measured 26–27 dB, 0 spots.) All 20 joins checked
both sides. Thumbnails Th1–4 4K PNG, community cards 1–4, Package.md re-checked against the film.
Left for the user: OK the film → then delete media/videos/parts/, Taiping-PartN-4K.mp4, qcN.*, render4k-pN.log, chain.log
(keep the film + qc-film.*); decide ai-content for Th1/Th2; commit code/docs when asked.

## (older) RESUME HERE — NEXT SESSION (written 2026-12-10 ~10:45; user moved to a new session)
State: **Parts 1–7 rendered in 4K + QC PASS** (media/videos/Taiping-Part1..7-4K.mp4 + parts/Taiping-4K-01..07.mp4).
**All 21 parts are CODED** (src/stories/taiping/shots/p1–p21.tsx, all in shots/index.ts, `npx tsc --noEmit` clean).
- Part 8 stills were rendering when the session ended (job left running): look at the sheets in the scratchpad if they
  exist, else re-run `COMP=TP-Check bash tools/stills_sheet.sh 1048 1202 <scratch>/tp8 3 90` (from QuillAndKingdom/).
- Loop for each part N = 8 … 21 (time range (N-1)*150 … N*150 s): check no render/ffmpeg is running → stills sheet
  (start-2 … end+2, step 3, 80–90 frames; the frame cap can stop early — re-run the tail with a bigger step) → read every
  tile → fix overlaps (tags on heads, figures crowding/overlapping, props in fire, text over faces) → re-still the changed
  shots → `bash Stories/10_Taiping/render-part.sh N` (background, ~12–15 min) → read qcN.txt / qcN.jpg → log the time in
  this file → 2.5-min GPU rest → next part.
- After Part 21: `bash Stories/10_Taiping/join.sh` (written; 21 parts, audio in 10-min chunks, film QC at −16.6 LUFS).
- Then GPU stills, already coded and in Root.tsx:
  thumbnails `npx remotion still src/index.ts TP-Th1..4 "Stories/10_Taiping/media/images/Thumbnails/Taiping-Th1..4.png" --scale=4 --image-format=png --gl=angle`
  (Th1/Th2 = the user's thumb-A/B art, hard-linked into public/stories/10_Taiping/; Th3 FAILED ×4; Th4 40,000 LB),
  community cards `TP-Post1..4` → media/images/community-post/card1..4.png with `--scale=2`. Look at each full size.
- Package.md is DRAFTED (titles linted, recommended "Taiping Rebellion: 1 Failed Exam, 20 Million Dead"; description
  3,740 chars; FB 1,390 chars). Re-check after the join; ai-content left "no" (Th1/Th2 are the user's AI-style art — flagged
  in its EXTRAS notes for the user to decide).
- Close-out: delete parts/ + per-part QC copies once the film passes QC and the user OKs it; update memory
  quill-taiping-status; commit only code/docs (no media) when the user asks.
Rules kept in this film: every figure acts; killings told, not shown (plaques, fire, stamps, number cards); Hong's vision
framed "as he later told it"; contested stories labelled (poison vs illness, cannon/ashes "widely told", Gordon's revolver
"reportedly", Ward's jaw "by most accounts").

## (older) RESUME note (written 2026-12-10 ~00:50)
State: VO done (51:25), music done, Bean kit + engine done, **Part 1 rendered + QC PASS + approved by the user**.
Next, in order (part loop — root CLAUDE.md; ONE part ahead only):
1. Write `src/stories/taiping/shots/p2.tsx` = Part 2 (150–300 s: chapter 1 "The examination hall and the fever dream",
   beats 18 →, see `beats.tsv`). Move p1's last shot (b18 `stalls`, the exam cells) into p2 as its first shot — p1 keeps it
   only so the dissolve at 2:30 has frames. Add `p2` to `shots/index.ts`.
2. Dense stills: `COMP=TP-Check bash tools/stills_sheet.sh 148 302 <scratch>/tp2 3 60` — look at every tile; fix; re-check.
3. Render: `bash Stories/10_Taiping/render-part.sh 2` (background; check no render/ffmpeg running first). While it renders,
   write p3 (code only). QC N → start N+1. 2.5-min GPU rest between parts. Parts are 150 s; film = 3089 s → 21 parts.
4. After the last part: `join.sh` (copy from 09_HongKong, audio in ~10-min chunks), film QC (`tools/qc-video.sh`, −16.6 LUFS),
   Package.md (VIDEO-RULES §6, unique researched titles — see topic.md + Taiping.md §2; no "Entire History" template;
   FACEBOOK post ≤ 2,200 chars), 8K thumbs Th1–4 (user art in media/images/Thumbnails/thumb-A/B.jpg), community cards 1–4.
Rules for every scene (user, 2026-12-10): **every figure does an action** (walk, kneel, write, carry, fight, point…), never
just standing/waving. Bean looks: `CAST` in cast.tsx (28 characters, reuse them exactly); sets/helpers in draw.tsx (Stage,
Chip, Tag, Fig, Tunnel, CityWall, Banner, Shophouse, Kegs, Fuse, Tablet, Stamp, Panel, Flames, ExamCells); word cues with
`wf(beat, "word")`. Use the script's own visual notes per chapter in `visuals.md`. Mix of shots like Part 1: ~70% Bean
scenes, cn-asia terrain maps for geography (Guangxi, the march north, Yangtze, Nanjing, Shanghai), host cards/close-ups.
Open question for the user: a Bean-style host? (Part 1 used host v4 in cards; user did not object.)
Speed reference: Part 1 = 12 min render+QC (8.5 fps at 4K); code + stills ≈ 45–55 min per part.

## User decisions (2026-12-09)
- "start this story — you can start with VO, it will come around 50–55 minutes" → the script is voiced as written
  (over the 40–45 min channel cap on purpose, user's call). No story-review rewrite; only strict-gate fact fixes.
- "prepare the character sheet as well" + "draw the character sheet and lets try new characters as in above images" +
  "draw the characters fast and few scenes as well, GPU is free" → NEW figure style for this film: **Bean figures**
  (`src/kit/Bean.tsx`): big round white head, dot eyes, rounded bean body = costume, stick limbs, round white hands,
  black shoes, thick outlines, soft cel shading (reference: the user's vertical cartoon stills).

## Steps
1. [x] `prep_script.py` → `Story Script.txt` (7 chapters, 7,247 words) + `visuals.md`; 25 fact fixes (in the script's
   FIXES list: 200-ft breach, Ye-huo-hua/huo name link instead of the unsourced 'quan', birthday by Chinese calendar,
   queue refused not cut, Feng/Xiao killed in battle, women's exams legend dropped, NE size / Shi's 100k hedged, female
   bodyguards dropped, Hangzhou, Victoria edict, Ward's past + date, EVA range, Chen 9 months, boy king teenage, Zeng's
   report, cannon-ashes "widely told", Porcelain Tower, Sun/Mao). Powder ≈ 20 tons = 40,000 lb (kept).
2. [x] VO andrew-hd `--wav --say say.json` → `media/audio/voiceover.wav` + `voiceover.json/.srt`; then `vo_post.py`
   (copy from 09_HongKong), zero-length check + `vo_spot_check.mjs`, `vo_beats.py`, −16 LUFS film copy.
3. [x] Look test (2026-12-10): `src/stories/taiping/cast.tsx` (CAST: 28 characters) + `scenes.tsx` (4 scenes);
   comps TP-CastA / TP-CastB / TP-CastClose / TP-Scene1–4 → `media/images/look/*.png`. **User OK 2026-12-10** ("Yes I like it"). Rule: every
   character does an action, never just standing/waving → add Bean poses (kneel, sit, walk, bow, dig, write). Host
   question (Bean host?) still open.
4. [x] Music `tools/taipingmusic.py` (7 beds: tunnel exam thistle march purge army ledger, −24 LUFS) → media/audio/bgm, linked in public. Maps: reuse 08 China `cn-asia` terrain. Engine: new shot kind `draw` (src/kit/film.tsx, Bean scenes; 01–09 unchanged); story code `src/stories/taiping/` (kit, film, draw.tsx sets, shots/p1.tsx); comps TP-Film / TP-Check.
5. [x] Part 1 (0:00–2:30) → 4K render → QC PASS → **user approved 2026-12-10 ~00:45 ("nice I like it")**.
6. [ ] Parts 2–21 (part loop, no more review stops unless the user asks), join, film QC, package, thumbs, cards.

## Log
- 2026-12-09 late: script prep + VO started; Bean kit + cast sheets + 4 sample scenes rendered (GPU stills).
- 2026-12-10 00:13 VO done: media/audio/voiceover.wav **51:25** (3084.9 s, 143 wpm); 7,448/7,448 tokens (dash-normalised);
  7 zero-length runs repaired + heard (vo_spot_check). Film copy voiceover-16lufs.wav → public/stories/10_Taiping/voiceover.wav.
  Chapters: 0:00 · 2:30 · 10:53 · 17:37 · 25:55 · 34:42 · 44:19.
- User 2026-12-10: "Yes I like it" (Bean look) + every figure acts; "if part1 vo is ready start building part1 and render it in
  4k I will review it" → Part 1 (0:00–2:30 = cold open, 18 shots in shots/p1.tsx) built, stills checked twice (fixes: tunnel
  overlap/kneel pose, chip/tag widths + frame clamp, comic empty frames, icon card labels, close-up crop, fever-dream icon).
- Bean kit: poses walk/kneel/sit + lean/nod; props keg hammer lantern shovel pole torch.
- Part 1 4K render 00:26:43 → frames done ~00:35:30 (4500 frames in ~8.8 min ≈ **8.5 fps** at 4K, 3 Chrome workers, NVENC),
  encode + join ~00:38, QC done 00:39 → **12 min total**. ✅ QC PASS: 3840x2160, 4500/4500, −16.7 LUFS, peak −4.0 dBTP,
  0 black/freeze, music+SFX 26.0 dB under voice, 0 spots. → media/videos/Taiping-Part1-4K.mp4. User: "nice I like it" (00:45).
- Time log: script prep + VO ~25 min (VO synth ~14 min) · look test ~35 min · Part 1 code + 2 stills rounds ~55 min · render+QC 12 min.
- 2026-12-10 (session 2): Part 2 (2:30–5:00, shots/p2.tsx, 18 shots: exam hall, Hakka, young Hong, 1827 failure) — code + 2
  stills rounds ~40 min; 4K render 08:47 → frames ~08:59 (4500 in ~11 min ≈ **6.8 fps**), QC 09:02 → ✅ PASS (−16.8 LUFS,
  peak −4.2, 0 black/freeze, music+SFX 26.1 dB under voice) — 14 min total. Parts 3–7 coded while it rendered (p3–p7.tsx,
  shared looks in shots/common.tsx, new sets in draw.tsx: Village, Paddies, Schoolroom, ExamGate, Ship, Palace, Idol, Sedan,
  Heart, Demon, Chain, Karst).
- Part 3 (5:00–7:30, p3.tsx, 17 shots: Canton 1836, Liang Fa's booklets, 1837 failure, collapse, the vision) — 1 stills round +
  fixes; 4K 09:08 → QC 09:22 ✅ PASS (−16.9 LUFS, peak −4.1, 0 black/freeze, 26.1 dB under voice) — 14 min (~6.5 fps).
  Meanwhile p8–p12 coded (Horse helper added).
- Part 4 (7:30–10:00) ✅ 4K 09:29 → QC 09:44 PASS (−16.8 LUFS, peak −3.9, 0 black/freeze, 26.3 dB under voice) — 15 min.
  p13–p18 coded during it (now coded through Part 18 = 45:00, beat 339).
- Part 5 (10:00–12:30) ✅ 4K 09:51 → QC 10:05 PASS (−16.5 LUFS, peak −4.2, 0 black/freeze, 26.8 dB under voice) — 14 min.
  All 21 parts now coded (p19–p21 incl. the ending + fade); join.sh written; Package.md drafted (titles linted).
- Part 6 (12:30–15:00) ✅ 4K 10:11 → QC 10:23 PASS (−16.6 LUFS, peak −4.2, 0 black/freeze, 26.2 dB under voice) — 12 min. Thumbs (thumbs.tsx) + community cards (community.tsx) coded, in Root (TP-Th1–4, TP-Post1–4).
- Part 7 (15:00–17:30) ✅ 4K 10:27 → QC 10:39 PASS (−16.6 LUFS, peak −4.0, 0 black/freeze, 26.0 dB under voice) — 12 min.
- 2026-12-10 (session 3): Part 8 (17:30–20:00) — 2 stills rounds (fixes: painted board now falls flat to reveal the sleepers,
  phantom ranks clear of the smoker, last robber exits frame, king tags spaced, Feng/Xiao fade into smoke instead of toppling,
  Jesus = pale Elder figure, kneelers/fleet rebels in frame and on deck, Wuchang flag-bearers clear of ladders) ✅ 4K 10:45 →
  QC 11:00 PASS (−16.5 LUFS, peak −4.0, 0 black/freeze, 26.3 dB under voice) — 14 min. While it rendered: code pass over
  p9–p21 (walk-on-the-spot after arrival fixed in p9/10/12/13/14/15/16/17/18/19/21; Ward's fall in p17 → smoke + men kneel).
- Part 9 (20:00–22:30) — 1 stills round + 2 re-stills (fixes: 4 rows of boats (bottom row was cut), stormers spread + fade
  through the breach, DEMONS stamp above the flames, Tianjing tag off the kneelers, deeds torn at arm's length (were over the
  official's face), stool under the seated woman) ✅ 4K 11:05 → QC 11:17 PASS (−16.4 LUFS, peak −4.0, 0 black/freeze, 26.4 dB) — 11 min.
- Part 10 (22:30–25:00) — 1 stills round + re-still (fixes: family huddle spread, prison walkers clear of the guard, benches
  under the millet eaters and dozing banner men (sitters floated), parade shifted left + spread (last guard was cropped),
  COSTLY DECISION text moved off the two men, chest clear of the official, roofer on the roof slope, tag off his head)
  ✅ 4K 11:23 → QC 11:37 PASS (−16.6 LUFS, peak −4.2, 0 black/freeze, 26.1 dB) — 13 min. New draw.tsx `Seat` helper; seats
  added under unsupported sitters in p11/12/14/15/16/18/19.
- Part 11 (25:00–27:30) — 1 stills round + 3 spot stills (fixes: blade caption clear of the dagger and the 20,000 tag, bowing
  officers spaced, WANSUI/JIUQIANSUI subtitles on cream backing (pillar ran through them), Hong/Yang lowered + spread so the crown
  clears the plaque, 1,000 YEARS SHORT between them) ✅ 4K 11:44 → QC 11:57 PASS (−16.5 LUFS, peak −4.0, 0 black/freeze, 26.4 dB) — 13 min.
- Part 12 (27:30–30:00) — 1 stills round + 2 spot-still rounds (fixes: 萬歲 plaque moved off the 東王 plaque/Father's face, seat for
  Hong writing, name tags spaced, Wei's column spread at the gate, torch-bearers spread, ram drawn in front of its carriers,
  flogging rod = cane in the officer's hand (was floating), veterans clear of the kneeling Wei) ✅ 4K 12:04 → QC 12:17 PASS
  (−16.6 LUFS, peak −4.1, 0 black/freeze, 26.7 dB) — 13 min.
- Part 13 (30:00–32:30) — 1 stills round (fixes: gate soldiers spread both sides, ram in front of carriers, clerk's guard behind
  him, rope-scene tag moved off the wall-top killers, ultimatum text fits its panel) ✅ 4K 12:21 → QC 12:34 PASS (−16.7 LUFS,
  peak −4.2, 0 black/freeze, 26.3 dB) — 12 min; fixes confirmed on the QC sheet.
- Part 14 (32:30–35:00) — 1 stills round + spot stills (fixes: DEAD stamps moved off the kings' faces (same fix pre-applied to
  Chen p18 + boy king p20), campfire veterans spread + upright, crack off the REINVENTS caption, seat for young Zeng)
  ✅ 4K 12:39 → QC 12:52 PASS (−16.5 LUFS, peak −4.2, 0 black/freeze, 26.6 dB) — 12 min.
- Part 15 (35:00–37:30) — 1 stills round + 2 spot rounds (fixes: kneeling soldier clear of the elder, Zeng on the dock beside
  the junk (was floating on the river line), diggers spaced, chain-of-trust tags moved right) ✅ 4K 12:58 → QC 13:10 PASS
  (−16.8 LUFS, peak −4.0, 0 black/freeze, 26.2 dB) — 11 min. Open (for the user): P15 ~2:22–2:30 the 4th digger's spade
  touches Zeng's robe (minor).
- Part 16 (37:30–40:00) — 1 stills round + spot stills (fixes: revival figures light up from the shot start (6 s empty dark
  before), Rengan/Hong spaced, French officer + missionary clear of the telescope, envoy writes down at the desk instead of
  poking Gong, kneeling Zeng clear of Gong) ✅ 4K 13:16 → QC 13:29 PASS (−16.8 LUFS, peak −4.0, 0 black/freeze, 26.0 dB) — 12 min.
- Part 17 (40:00–42:30) — 1 stills round + spot stills (fixes: merchants spread + chest moved, Ward clear of the drill rank,
  Ward's death = gun smoke that clears + two men kneeling apart (no fall shown), Gordon's escort behind him, gunboat no longer
  crosses Gordon's head) ✅ 4K 13:35 → QC 13:48 PASS (−16.3 LUFS, peak −4.0, 0 black/freeze, 26.7 dB) — 12 min.
  Open (for the user): P17 ~0:33–0:35 parchment empty for a moment before the first Ward panel pops in.
- Part 18 (42:30–45:00) — 1 stills round (fix: Zeng Guoquan starts clear of his soldiers at Anqing; Chen's stamp already moved
  off his face) ✅ 4K 13:52 → QC 14:04 PASS (−15.9 LUFS, peak −4.1, 0 black/freeze, 26.9 dB) — 11 min. Also fixed in code for the
  user's call: P17 first Ward panel from the shot start.
- Part 19 (45:00–47:30) — 1 stills round + spot stills (fixes: kneeling Li clear of Hong, boy-king courtiers spaced, Zeng
  Guoquan clear of the charging column) ✅ 4K 14:09 → QC 14:22 PASS (−16.5 LUFS, peak −4.0, 0 black/freeze, 27.2 dB) — 12 min.
- Part 20 (47:30–50:00) — 1 stills round (fix: seat for Li writing his confession; boy king's stamp already off his face)
  ✅ 4K 14:26 → QC 14:39 PASS (−16.7 LUFS, peak −4.0, 0 black/freeze, 27.2 dB) — 12 min.
- Part 21 (50:00–51:29) — 1 stills round + 3 spot stills (fixes: OUT OF THE ASHES timeline (labels/captions collided) → short
  headings + 2–3-line captions, card got an optional timeline `y` (kit/film.tsx, default 560 unchanged); ARMIES/TAXES labels start
  above the throne, not on the emperor's face) ✅ 4K 14:45 → QC 14:53 PASS (−17.0 LUFS, peak −4.3, 0 black/freeze, 27.0 dB) — 7 min.
  ALL 21 PARTS RENDERED + QC PASS. Next: join.sh.
- User 2026-12-10 ~15:00: "no need to rerender 15,17" → P15 digger/robe touch and P17 empty-parchment moment stay as rendered
  (code fixes kept for any future re-render).
- User 2026-12-10 ~15:00: "make the provided thumbnails to 4k" → thumbnails are 4K (3840×2160 PNG), not 8K. Th1/Th2 = the user's
  1920×1080 art upscaled (ffmpeg lanczos + light unsharp, checked full-size crop: no halos); Th3/Th4 render with --scale=2.
