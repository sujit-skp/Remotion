# 14 Ottoman Empire — plan and log

Quill & Kingdom film 14. Research + engagement analysis + fact sheet: `OttomanEmpire.md`. Script: `Story Script.txt`
(Claude-written from research, 18 chapters, 6,977 words). Process copied from 13 Boxer (Bean figures, draw shots, host in
every part, part loop, GPU 4K, qc-video.sh). Code: `src/stories/ottoman/` (OT-Film, OT-Check, OT-CastA/B/C/Close).
Music: `tools/ottomanmusic.py` (10 beds). Period borders: `tools/ottoman_regions.py` → `src/stories/ottoman/regions.json`.

## ▶ RESUME HERE (keep this block current)
User 2026-12-22: "work on this story, same as others … do real research and write the scripts 45-50 minutes … do not use
youtube skill … as much archives as we can and use them all … from the start till 2027". Part loop, ONE part ahead
("do not prepare for all the parts at once this will eat the session limit").
STATUS 2026-12-23 05:25 — ✅ FILM DONE. "media/videos/Ottoman Empire - 600 Years, 36 Sultans, One Building.mp4"
(10.6 GB, 4K, 46:25) — whole-film QC PASS (qc-film.txt/.jpg). Package.md complete (film check filled). Thumbnails
media/images/thumbnails/Ottoman-Th1–4.png (4K) + community-post/card1–4.png (2160²) rendered and checked.
WAITING on the user: (1) 3 fetched archive images not in the film (nicopolis_mini P3, mehmed_rose P5, edirne_selimiye
Sinan chapter) — re-render those parts? (2) b389 "Enver and Talat signed" — re-voice + re-render Part 14? Parts
(parts/Ottoman-4K-NN.mp4) and per-part QC copies (Ottoman-PartN-4K.mp4) KEPT until the user answers (≈19 GB); delete
them + render4k-p*.log + qcN.* once the film is final. Not committed (user commits on request).
Loop per part N (from QuillAndKingdom/): check no render running → `COMP=OT-Check bash tools/stills_sheet.sh <(N-1)*150-2>
<N*150+2> <scratch>/otN 3 90` → look at every sheet → fix → full-size stills of fixes (`npx remotion still src/index.ts
OT-Film out.jpg --frame=<sec*30> --scale=0.5 --gl=angle`) → `npx tsc --noEmit` + `python -X utf8
Stories/14_OttomanEmpire/check_shots.py` (MUST pass) → `bash Stories/14_OttomanEmpire/render-part.sh N`
(run_in_background) → look at qcN.jpg → log here. The first shot of part N+1 must exist before part N renders (it sets
the last shot's length). 19 parts (2785 s).

## User decisions
- Length 45–50 min (user, overrides the channel's 40–45 rule for this film): 6,977 words → VO 46:21.
- No story-review / hookscore (user: "do not use youtube skill"); hook built by hand to VIDEO-RULES §5.
- Look sheet made (media/images/look/OT-Cast*.png) and the build continued, as in 12–13 (Bean style already approved).

## Steps
1. [x] Research: yt-dlp metadata/comments/transcripts of 4 competitor videos + search of 40; web checks of 2020–2026
   facts (OttomanEmpire.md).
2. [x] Script (Story Script.txt, 6,977 words), wry.txt, say.json (52 names), voiceover script.txt (vo_format.py).
3. [x] VO andrew-hd `--wav --say say.json` → 46:21 (2781.0 s, 151 wpm); vo_post: ratio 0.9999, 12 zero-length runs
   repaired, all heard (vo_spot_check); two leaked "<sub" timing tokens ("Sokollu Mehmed", "Koprulu Mehmed": tts.mjs
   unAlias bug when two say-keys are adjacent — audio is fine) merged into the previous word → 6,977/6,977 tokens.
   Film copy −16.7 LUFS, −3.0 dBTP → public/stories/14_OttomanEmpire/voiceover.wav (hard link).
   Chapters: 0:00 · 1:34 · 4:04 · 6:12 · 8:18 · 10:36 · 13:10 · 15:13 · 17:56 · 20:38 · 23:22 · 25:25 · 28:26 · 31:16 ·
   34:09 · 37:22 · 40:02 · 42:55.
4. [x] Music: 10 beds (dome steppe mehter court grim sea tulip reform war legacy, −24 LUFS) → media/audio/bgm, linked.
5. [x] Maps: ot-med (−6…64°E, 10…52°N, GIBS + AWS heights) and ot-straits (25…32°E, 38.8…42.4°N). Straits camera
   dist ≤ ~300 (520 showed the map edge).
6. [x] Look: Bean hats added (sultan, bork, fez, kalpak, kalim, keffiyeh, kabalak, byzcrown); cast ~100 looks.
7. [ ] Archive (Commons PD/CC, credits in media/images/archive/credits.tsv) — every picture checked by eye and used.
8. [ ] Parts 1…19 (part loop), join, film QC, package, thumbs, community cards.

## Time log (from file times / clock)
| Step | From → to | Min |
|---|---|---|
| Research (competitors + facts) | 22:43 → 22:47 (+ web checks during writing) | ~10 |
| Script writing + expansion to 6,977 words | 22:47 → 22:50 | ~10 |
| VO (Azure, 22 chunks) | 22:50 → 23:03 | 13 |
| Music, maps, Bean hats, cast sheets (parallel with VO) | 22:51 → 22:58 | — |
| VO post (timings, spot checks, −16 LUFS) | 23:03 → 23:07 | 4 |
| Part 1 shots + stills + fixes | 23:07 → ~23:15 | ~8 |
| Part 1 4K render + QC | ~23:15 → | |

## Log
- 2026-12-22 22:43 start. Competitor research, script, VO, music, maps, cast, Part 1 built and checked (sheet: map edge on
  the straits shot → camera closer; Osman's lordship + labels timed by absolute word times; EUROPE/AFRICA labels moved).
- ~23:15 Part 1 4K render started. Part 2 coded (b21–b52, 26 shots, 1 archive), p3 stub (b54).
- 23:30 Part 1 ✅ QC PASS (3840×2160, 4500/4500, −16.7 LUFS, −5.8 dBTP, 0 black/freeze, 26.2 dB) — 14 min; qc1.jpg checked.
- Part 2 stills: KIT FIX kit3d/TerrainView — a TerrainView reused across shots with different maps (ot-straits → ot-med)
  drew the OLD map's data (small tile in a white void) and did not wait for the new map; now keyed by map with its own
  delayRender (other films change only if re-rendered, and only where they hit the same bug). Also: dream tag off the
  holy man's feet, THE FRONTIER off NICOMEDIA, TAUGHT TURKISH box widened; Osman imagined portrait + Bursa photo added.
- ~23:34 Part 2 4K render started. Part 3 coded (Kosovo, Nicopolis, Timur, Ankara; regions e1402 + timur1400 added).
- 23:48 Part 2 ✅ QC PASS (−16.8 LUFS, −5.9 dBTP, 0 black/freeze, 25.9 dB) — 13 min; qc2.jpg checked.
- Part 3 stills: emblem redrawn as a neutral gold seal (the crescent-and-star is much later than 1403) and its split
  moved to "left behind" (was on the last word, across the part cut). ~23:58 Part 3 4K render started.
- Part 4 coded: sets Cannon, Ship, RoundFort, CityMap (flat Constantinople plan, triple land walls).
- 00:06 Part 3 ✅ QC PASS (−16.7 LUFS, −5.7 dBTP, 0, 25.3 dB). Part 4 fixes: CRUSADERS off the date pill, MEHMED I label
  off EDIRNE, Urban's cannon bigger. 00:21 Part 4 ✅ QC PASS (−16.7, −5.8, 0, 26.2 dB).
- Part 5 fixes: figures on wall tops were floating ~90 px above the wall (y = wall top, not wall top − 90); flag pole
  grounded. ~00:25 Part 5 4K render started. Regions safavid1510, mamluk1500, e1520 added.
- 00:36 Part 5 ✅ (−16.7, −5.8, 0, 26.0 dB). 00:53 Part 6 ✅ (−17.4, −5.8, 0, 25.5 dB; fixes: Safavid labels, Mecca in frame).
- 01:10 Part 7 ✅ (−16.6, −5.7, 0, 26.4 dB). RULE learned: big regions on CLOSE terrain shots (dist < ~1200) draw long
  diagonal streaks (far ring points project from behind the camera) — leave the region out of close shots.
- Part 8 fixes: Malta knights on the wall-walk, host left on the Aceh map. ~01:15 Part 8 4K render started.
- 01:28 Part 8 ✅ (−16.6, −5.9, 0, 26.3 dB). Archive retry brought Kosem, Osman II, Mehmed III (1582 festival miniature),
  Hurrem ("Rossa Solymanni Uxor") and Sokollu (Custos engraving). Part 9's render (3 min in) was STOPPED and restarted with
  the Kosem / Osman II / Mehmed III portraits added (Part 9 was not finished, so no rule broken). Hurrem + Sokollu came
  after Parts 7–8 were final → TODO: use them in a later chapter (e.g. the chapter-18 closing montage of faces), don't
  re-render 7–8 without asking the user.
- Part 10 coded (Vienna 1683: Kara Mustafa, Starhemberg, Sobieski, hussars, croissant legend, Karlowitz; 4 archive).


**FINAL 2026-12-23 (user):** cleaned — parts, per-part QC/logs, voiceover WAVs, vo-parts, full-audio.wav and qa frames deleted. Kept: film, qc-film.*, BGM, Flow media, thumbnails, voiceover.json/SRT, scripts. Any change now needs a new voiceover and a re-render from code.
