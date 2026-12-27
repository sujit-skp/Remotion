# 13 Boxer Rebellion — plan and log

Quill & Kingdom film 13. Brief: `topic.md`. Script: the user's `BoxerRebellion.md` (analysis + script, Part 2).
Process: copied from 12 Cixi (Bean figures, draw shots, host in every part, part loop, GPU 4K, qc-video.sh).
Code: `src/stories/boxer/` (BX-Film, BX-Check, BX-CastA/B/Close). Music: `tools/boxermusic.py` (9 beds).

## ▶ RESUME HERE (keep this block current)
**DONE 2026-12-27 23:04 — DELIVERED. Nothing left to do; everything below is history.**
Film: media/videos/Boxer Rebellion 1900 - The Siege That Built a University.mp4 (4K, 42:22, QC PASS, qc-film.txt). Package.md complete.
User: "ignore all these fixes" → known small faults stay in the film (US flag without blue corner in Parts 1/6/7/8/10/12, picture jumps at
7:30 and 30:00, sky strip at 23:41–23:48); fixed in code only. Prevention: LayoutGuard + join-check (QuillAndKingdom/CLAUDE.md → "Before every part render").
Parts, per-part QC, logs and the voiceover deleted; re-rendering would need a new voiceover.

**STATUS 2026-12-27 (newest; the 2026-12-11 text below is history, its loop commands still apply).** User: "let the
current task finish and drop a text for new session". Parts 1–14 rendered, QC PASS. Part 15 4K render was RUNNING at handoff:
check `media/videos/qc15.txt` (must say PASS) and look at `qc15.jpg`. Parts 16–17 not rendered; no final film yet.
1. Check no render is running (`media/videos/render.lock` gone, no render.mjs/ffmpeg/chrome-headless process).
2. Part 16: fixes CODED, tsc + check_shots green, but NOT yet seen in stills. Sheet `2248 2402`, look at: perPerson (ingots
   at the hands, not on heads; villagers' own coat colours), WHO GOT WHAT card (new 5+ bar layout in src/kit/film.tsx, only this
   card uses it), overClaim (scale stands on the floor, cream labels under the pans), JAMES'S MEMO quote card (credit line removed
   because it was cut off). Already seen OK: vault, terms, maps, photos, Liang Cheng and James desks. Then render-part.sh 16.
3. Part 17: two captions moved up in code (qinghuaYuan y=160, labs y=240), NO stills seen yet. Sheet `2398 2544`; check those
   captions against the gate roof, then the rest. Then render-part.sh 17.
4. `bash Stories/13_BoxerRebellion/join.sh` (written 2026-12-27, syntax-checked only, never run): joins 17 parts, audio in chunks,
   whole-film QC → qc-film.txt/.jpg. Then rename the film "Boxer Rebellion 1900 - The Siege That Built a University.mp4" and fill
   the film-check line in Package.md (line ~232).
5. Tell the user: the drawn US flag had no blue corner in rendered Parts 1, 6, 7, 8, 10, 12 where a US flag is drawn (code fixed
   2026-12-27, right from Part 13 on). List part · m:ss with a labelled picture. The user decides on re-renders.
6. Parts, per-part copies and voiceover are deleted only after the film passes QC and is delivered (CLAUDE.md rules).

User 2026-12-11: "start this story — directly start with VO, make character and scene preview, then prepare for part1
and render it in 4k, follow previous stories … have the host and we need to have as many archivals as we can get, and
use all of them."
STATUS 2026-12-11 23:10 — PAUSED by the user ("once 12th finishes, stop the rendering … we will continue on 16th Dec").
ALL 17 PARTS CODED (shots/p1–p17.tsx, all in shots/index.ts). Parts 1–11 ✅ 4K QC PASS, sheets checked
(media/videos/Boxer-PartN-4K.mp4 + qcN.txt/.jpg). Part 12 ✅ QC PASS 23:20 (−16.7 LUFS, −3.9 dBTP, 0 black/freeze, 26.8 dB; qc12.jpg checked — card caption, flags, marching allies all fine). No render running after that.
RESUME (2026-12-16), from QuillAndKingdom/:
1. Check no render.mjs/ffmpeg/chrome render process is running.
2. Parts 1–12 are done — start at Part 13.
3. Part 13 (1798–1952 s): fixes ALREADY CODED (7 captions/figures moved off feet — nie, nieFalls, southGate, furnace
   captions up; dongbian/sheerWall/climb figures raised ~50 px). Still do its stills sheet + look, then render.
4. Parts 14–17: not yet stills-checked. Known pattern to look for (found in 10–13): bottom captions (Tag y≈1035) land on
   the feet of figures standing at y≈1000–1010 (Tag box = y−0.95·size … y+0.6·size). Flagged by a scan, confirm on the
   sheet: p14 welcome, beitangWaits, beitangOpened, disguise, forceBars, plunder; p15 waldersee, auction, observatory,
   punitive; p16 emptyVault, liangCheng, perPerson, jamesMemo; p17 qinghuaYuan, labs. Also look for: things floating in
   mid-air, props hiding faces, labels on roofs/heads, empty openings, flags/figures cut at the frame edge, card text
   spilling out of the 690-px card (kit fixes made this session: num card `still: true` = no count-up for dates; bars
   card compacts rows when 3+ bars + caption).
   Loop per part N: `COMP=BX-Check bash tools/stills_sheet.sh <(N-1)*150-2> <N*150+2> <scratch>/bxN 3 90` (Part 17:
   2398–2544) → look at every sheet → fix → full-size still of each fix (`npx remotion still src/index.ts BX-Film
   out.jpg --frame=<sec*30> --scale=0.5 --gl=angle`) → `npx tsc --noEmit` + `python -X utf8
   Stories/13_BoxerRebellion/check_shots.py` (MUST pass) → `bash Stories/13_BoxerRebellion/render-part.sh N`
   (run_in_background, ~13–15 min incl. QC) → look at qcN.jpg → log here. Code-only prep of N+1 while N renders.
5. Join the 17 parts the way 12 Cixi did (render-parts.mjs join; full audio rendered in ~10-min chunks), whole-film
   tools/qc-video.sh, name the film "Boxer Rebellion 1900 - The Siege That Built a University.mp4", fill the film-check
   line in Package.md, delete parts/ + per-part QC copies once the film passes. Ask the user before re-rendering any
   part that already passed. Commit only when the user asks.
Package.md drafted (titles linted, description 4,464 chars, Facebook 1,337). Thumbnails: user's own art
Thumbnails/Boxer-Th1-SiegeToCampus.jpg + Boxer-Th2-Bulletproof.jpg (paired with titles 1 and 3; user decides the
ai-content flag) + drawn Boxer-Th1–4.png; community cards media/images/community-post/card1–4.png — all rendered.
Rule while a render runs: code edits must keep tsc + check_shots.py green (the audio pass re-bundles at the end).
Archive: 45 Commons PD/CC images in media/images/archive (credits.tsv), ALL used at least once. Six picks failed to
fetch (Commons throttling): fengtai_shed, boxer_amulet, indemnity_bond, officers8, shanxi_martyrs, catholic_church.
Render: `bash Stories/13_BoxerRebellion/render-part.sh N` (from QuillAndKingdom/, run_in_background) → qcN.txt/.jpg.
Stills: `COMP=BX-Check bash tools/stills_sheet.sh <start-2> <end+2> <scratch>/bxN 3 90`.

## User decisions
- No story-review rewrite / no approval stops (user: "directly start with VO"). Only strict-gate fact fixes + trims.
- The script states "~6,280 words" but measured 7,948 spoken words (≈54 min) → rewritten/trimmed to 6,352 (cap ≤ ~6,700).
- Archive photos: as many as Commons has (PD/CC only), every one used at least once in the film.

## Steps
1. [x] `Story Script.txt` (9 chapters, 6,352 words) + `visuals.md` (the script's cues). Fact fixes (strict gate):
   one TAEL (not one ounce) per person; "fifty-five days" = the legation siege, not the whole rebellion; Beitang "shaken
   by" mines (they did explode) and its toll = "hundreds" / "several times" the legation's foreign dead (sources give
   ~300–400); viceroys = "most of China's richest provinces" (not "two-thirds"); Japan not "a tributary"; Juye killers
   "armed men"; German rights not "exclusive"; Fengtai = last days of May; ~400 guards; Seymour "expecting to reach Beijing
   within days" (champagne line cut); Sugiyama "killed" (no gore detail); councils 16–19 June; forged note's demands as
   reported (power back to the emperor, revenues, armies), "most likely forged, many historians believe"; edict paraphrased
   (no invented quotation marks); viceroys' "illegitimate order" (Li Hongzhang's luanming); Legation numbers ≈ 470 civilians
   + ~400 guards + ~3,000 Chinese Christians; Central Park comparison cut; Yongle: "much of what survived" (most volumes were
   already lost before 1900), not "five centuries of literature"; silk-sandbag diary quote → narrator line; Old Betsy: fired by
   gunner's mate Joseph Mitchell (the "pewter candlestick powder" detail cut); Myers' "dead by sunset" quote and "pivot of our
   destiny" cut, ~55 men, no "20 minutes / 20 killed"; Ronglu's restraint "by many accounts"; truce gifts = fruit (watermelons),
   vegetables, flour; Beitang: ages, "ten thousand Boxers", Winchester hunters, powder workshop, smallpox ward, Henry's last
   words and "90-ft crater / Aug 12 / five Italians" cut or hedged; Taiyuan 9 July 1900, "more than forty", Yuxian's promise
   "by most accounts"; missionaries "more than two hundred"; Nie killed 9 July (no "rode into fire"); relief ≈ 20,000 (Gaselee
   = British commander, not overall); 108°F, poisoned wells cut; Russians at the Dongbian Gate (thunderstorm cut); Titus at
   "a sheer wall" (Fox Tower cut); MacDonald's tennis flannels → "By some accounts … cleanest clothes"; Cixi's disguise "by
   later accounts"; observatory: Germans shipped theirs to Potsdam; Hun speech was the Kaiser's (27 July), Waldersee arrived
   after the fighting; Blagoveshchensk = Russian bank; 37,000 TONNES (not short tons); "Executive Order 999" dropped (number
   unverified) → "signed the order"; US claim cut to ~$13.7 M, ~$10.8 M returned; Mei Yiqi = engineer (1909 class, not a
   physicist); Tsinghua garden = confiscated after the war because Prince Duan reportedly met the Boxers there (hedged).
2. [x] VO andrew-hd `--wav --say say.json` → media/audio/voiceover.wav; vo_post.py; vo_spot_check; vo_beats; −16 LUFS copy
   → public/stories/13_BoxerRebellion/voiceover.wav. DONE: 42:18 (2537.6 s, 152 wpm), 6444/6444 tokens (ratio 1.0000),
   15 zero-length runs repaired + heard (vo_spot_check: all heard; 'legation' transcribed as 'litigation'); film copy −16.4 LUFS.
   Chapters: 0:00 · 2:12 · 7:09 · 12:23 · 18:55 · 25:14 · 29:19 · 33:59 · 36:56.
3. [x] Look: Bean hats added (turban, campaign, pickel, bachi, veil — opt-in); cast `src/stories/boxer/cast.tsx` (56 looks);
   stills `media/images/look/BX-CastA/B/Close.png`.
4. [x] Music `tools/boxermusic.py` (silver river altar gamble siege beitang march ashes ledger, −24 LUFS) → media/audio/bgm,
   hard-linked into public/stories/13_BoxerRebellion/bgm.
5. [ ] Archive photos (Commons PD/CC; credits in media/images/archive/credits.tsv) — checked by eye, used across the film.
6. [x] Part 1 (0:00–2:30) stills → 4K render → QC PASS (3840×2160, 4500/4500, −16.7 LUFS, peak −3.8 dBTP, 0 black/freeze,
   music+SFX 26.2 dB under voice, 0 spots) — 12 min.
7. [ ] Then parts 2…N (part loop), join, film QC, package, thumbs, cards.

## Log
- 2026-12-11 start. Script measured, fact pass + rewrite/trim to 6,352 words; say.json (65 names); VO started.
- VO 42:18; music 9 beds; Bean hats + cast 56 looks; sets1900.tsx (Tsinghua gate, steamship, ingots, mud houses, altar,
  charms, track/poles/loco, chapel, Beitang cathedral, Tartar Wall, sandbags, legation, Old Betsy, flags, clapper, ledger).
- Part 1 (17 shots, 6 archive/photo shots incl. 4 Commons photos) stills round 1 fixes: march entrance (set was empty 6 s),
  flags off the hats, panels centred, clapper text fit, title box later (on "and how") + higher (off the Boxer's head),
  cloud off the ENGLISH chip. ~17:50 Part 1 4K render started.
- 18:01 Part 1 ✅ QC PASS (−16.7 LUFS, −3.8 dBTP, 0 black/freeze, 26.2 dB) — 12 min. Contact sheet checked. Parts 2–4 coded.
- 20:11 Part 2 ✅ QC PASS (−16.2 LUFS, −3.9 dBTP, 0 black/freeze, 26.5 dB) — 13 min. Fixes before render: 1855 card off JINAN, villagers off the right edge (dike + flood), scramble-map cards spread, NEW COURSE label moved. Parts 5–8 coded.
- 20:27 Part 3 ✅ QC PASS (−16.2 LUFS, −3.7 dBTP, 0 black/freeze, 26.8 dB) — 13 min. Graves shot zoomed + hills, caption moved up. Parts 5–9 coded.
- 20:50 Part 4 ✅ QC PASS (−16.6 LUFS, −3.8 dBTP, 0 black/freeze, 25.7 dB) — 12 min. 14 more Commons photos fetched (archive-picks.tsv); b66 = captured Boxers stereograph; god posters off the host. Parts 10–14 coded.
- 21:09 Part 5 ✅ QC PASS (−16.0 LUFS, −3.8 dBTP, 0 black/freeze, 27.0 dB). Its audio pass first failed: an out-of-order shot inserted into p13 mid-render (fixed; check_shots.py now run before every render). Fixes before render: Yuan photo crop, poles fall away from the Boxer, railway Boxers moved. ALL 17 parts coded; Package.md drafted.
- 21:26 Part 6 ✅ QC PASS (−16.4 LUFS, −3.9 dBTP, 0 black/freeze, 26.7 dB) — 14 min. Thumbs BX-Th1–4 + cards BX-Post1–4 coded (thumbs.tsx, community.tsx).
- ~21:35 Thumbs Boxer-Th1–4.png + community cards 1–4 rendered (text fit checked); user's own art Boxer-Th1-SiegeToCampus.jpg / Boxer-Th2-Bulletproof.jpg found in Thumbnails (21:15) → paired with titles 1 and 3 in Package.md. Part 7 stills: war-edict caption moved off the flag row. Part 7 rendering.
- 21:49 Part 7 ✅ QC PASS (−16.4 LUFS, −3.9 dBTP, 0 black/freeze, 26.5 dB) — 15 min.
- 22:07 Part 8 ✅ QC PASS (−16.5 LUFS, −3.9 dBTP, 0 black/freeze, 26.7 dB) — 14 min. Fixes: viceroy labels bigger, WAR ZONE label off Beijing, people shot zoomed.
- 22:24 Part 9 ✅ QC PASS (−16.6 LUFS, −3.7 dBTP, 0 black/freeze, 26.1 dB) — 15 min; sheet checked. GPU idle. NEXT: Part 10 stills (1348–1502 s).
- ~22:45 Part 10 stills fixes: wall caption off the legation (building moved right, fire lines follow), rain captions off the feet into the sky (and off the date chip), Ronglu caption off his feet, watermelons carried at chest with hands (were hiding faces), FLOUR off a carrier's legs, "17 JULY" no longer counts up from 0 (kit num card `still: true`). Part 10 4K render started. Part 11: grain/defenders/hunger captions moved off the feet (code; sheet next).
- 22:46 Part 10 ✅ QC PASS (−16.0 LUFS, −3.9 dBTP, 0 black/freeze, 27.1 dB) — 14 min; sheet checked.
- ~23:00 Part 11 stills fixes: grain teardrops → real 米 sacks, black bar on Henry's sandbags removed, roof sailor stands on the roof by the fire (was floating), ration bowl on a table (was floating), UNDERGROUND label off the roof peak, 3 captions off the feet. Part 11 4K render started.
- 23:04 Part 11 ✅ QC PASS (−16.8 LUFS, −3.9 dBTP, 0 black/freeze, 26.4 dB) — 13 min; sheet checked. Part 12: heaviest-cost caption moved off the villagers (code).
- ~23:20 Part 12 stills fixes: KILLED IN THE BOXER SUMMER caption spilled below the card → kit bars card now compacts rows when 3+ bars AND a caption (other stories' cards of that shape change only if re-rendered); 8th flag cut at the right edge → flags respaced; empty chapter-7 opening → six allied soldiers march in under the flags; RIVALS caption up under the title. Part 12 4K render started.
- 23:10 user: stop after Part 12, resume 16 Dec. Part 13 caption/figure fixes coded (tsc + check_shots green). RESUME block rewritten.
- 23:20 Part 12 ✅ QC PASS (−16.7 LUFS, −3.9 dBTP, 0 black/freeze, 26.8 dB) — 12 min; sheet checked. STOPPED here (user); GPU idle. Resume 2026-12-16 at Part 13.
- 2026-12-27 RESUMED (user: "resume from Part 13 and finish the final video"). Part 13 stills fixes: Nie shots zoomed, TONGZHOU off the BEIJING label, sun off the caption, headline inside the paper, FALSE stamp off the headline, runners spread, defenders off the gate roof, column labels spread, lower wall so the US flag is not cropped; kit `Flag` us now has its blue canton (Parts 1–12 were rendered with stripes only). Part 13 4K render started. Part 14: carts faced backwards, water-gate bars clipped to the arch, graves off the nun, ORGANIZED PLUNDER caption moved to the shot where it is said; Parts 14–17 captions moved off feet (stills still to check). `join.sh` written (17 parts, audio chunks, film QC).
- 2026-12-27 20:59 Part 13 ✅ QC PASS (−16.6 LUFS, −3.6 dBTP, 25.3 dB), sheet checked. 21:15 Part 14 ✅ QC PASS (−16.3 LUFS, −3.9 dBTP, 26.8 dB), sheet checked. Part 15 stills fixes: desks on the floor with figures behind them, sphere carried on a beam, Protocol list shortened to fit, map camera off the terrain edge, long pin titles shrink (kit3d/TerrainView.tsx), VILLAGES BURNED caption moved to the temple photo; 4K render started. Part 16 fixes coded.
