# 04 India — plan and log

## ▶ RESUME HERE (updated 08:12, 2026-11-20)
- **All 21 chapters written** (`src/stories/india/shots/ch00–ch20.ts`) and dense-stills-checked (2–3.5 s); ready.txt = 1–18.
- **Renders:** Part 1 ✅ (QC passed). Parts 2–4: `tools/part_loop.sh … 2 3 4` (log `media/videos/loop-p2-4.log`).
  Then `Stories/04_India/render-rest.sh` (running in background, log `media/videos/render-rest.log`) waits for that
  batch, rests 5 min, renders parts 5..18 with `--no-join` + QC + 5-min rests, then `Stories/04_India/join.sh`
  (audio in 10-min chunks) → `media/videos/India-4K.mp4`. `touch media/videos/STOP` stops it cleanly between parts.
- If the chain died: see its log; resume a missing part with
  `node ../tools/render-parts.mjs IN-Film Stories/04_India/media/videos/India-4K.mp4 --4k --only N --no-join`, QC with
  `bash tools/qc_part.sh <preview> <sheet>`, then `bash Stories/04_India/join.sh`; whole-film QC after the join.
- Per-part checks by eye: `qcN.jpg` + mix (`mixcheck.py` in the session scratchpad: residual = mix − g·voice, 400 ms RMS).
- Archive retry 3 (`archive-list3.tsv`, `fetch3.log`) may bring portraits (Babur, Akbar, Aurangzeb, Dara, Shivaji, Nadir Shah,
  Zafar, Bose, Jinnah, Gandhi SA, Koh-i-Noor…). Swapping one in = edit that chapter + re-render only that part (before the join).
- **09:00:** archive retry 3 brought only 3 (rest still rate-limited): Babur portrait → ch11 b233 w4 (Part 9), Zafar → ch15 b334
  (Part 12), Ambedkar 1922 → ch17 b385 (Part 14); Babur chain card → FATHER'S/MOTHER'S SIDE vs card (the old 2nd arrow
  pointed Babur→Genghis). Stills checked; credits added to Package.md. Parts 9/12/14 not rendered yet, so no re-render.
- **✅ FILM DONE (fixed) 16:26 — `media/videos/India-4K.mp4`**: 3840×2160, 30 fps, 43:13 (2593 s), −16.5 LUFS, true peak −3.8 dB, LRA 3.7; 1-frame/min sheet `qc-film.jpg` clean; "freeze" flags = intended card/map holds (same as part QC). Mix at 48 kHz sample-accurate: 25–28 dB under voice everywhere (corr 0.999). The join drops 16 samples (1/3 ms) per audio chunk (−1.33 ms by the end; inaudible, joins checked click-free). `tools/mixcheck.py` now aligns per 30 s block (16 kHz still reads ~20 dB on chunked films; use 48 kHz `hires` check for a final verdict).
- **09:45 unattended QC:** `auto-qc.sh 6` runs beside the chain (no Claude needed): mix check per part 6–18 as each passes, then whole-film QC after FILM DONE (ffprobe, loudness, black/freeze, `qc-film.jpg` 1 frame/min, film mix) → `media/videos/auto-qc.log`. mixcheck now also at `tools/mixcheck.py`. On resume: read auto-qc.log + render-rest.log, eye the qcN.jpg sheets + qc-film.jpg.
- GPU temperature logged every 30 s to `media/videos/gpu-temp.csv` (started 09:36; earlier renders were not logged). Max: `sort -t, -k2 -n gpu-temp.csv | tail -1`.
- **14:22 FILM DONE (first join), then FIX:** qc18 showed the metro set's auto-rickshaws cut off by the frame bottom and crossing figures (b445, b454, b482). sets.tsx: parked at x 150 / 1560, y 830, s 0.62 (stills checked). `rerender-fix.sh` re-renders Parts 16–18, re-joins, runs whole-film QC → `media/videos/render-fix.log` ("FILM DONE (fixed)").
- **Part 16 ✅** 13:31 (qc16.jpg clean — "105" is the 1991 count-up mid-animation; mix 26.9 dB under). Part 17 starts ~13:36.
- **Parts 14–15 ✅** 12:48 / 13:14 (qc14/qc15 clean, Ambedkar photo in; mix 26.7 / 27.6 dB under). Part 16 started 13:19.
- **Part 13 ✅** 12:25 (qc13.jpg clean; mix 27.7 dB under). Part 14 started 12:30.
- **Parts 11–12 ✅** 11:47 / 12:07 (qc11/qc12 clean; mix 26.7 / 26.9 dB under).
- **Part 10 ✅** 11:28 (qc10.jpg clean; mix 27.2 dB under). GPU peak 80 °C (10:45–10:53, Part 9), no throttle flags; 5 of 240 samples ≥ 78 °C.
- **Part 9 ✅** 11:02 (qc9.jpg clean, Babur portrait in; mix 26.3 dB under, loudest 18.0).
- **Parts 7–8 ✅** 10:11 / 10:33 (qc7/qc8 clean, build-ins mid-animation only; mix 27.4 / 27.0 dB under, loudest 17.5). GPU max so far 73 °C, no throttling.
- **Part 6 ✅** 09:51 (qc6.jpg clean; mix 27.3 dB under, loudest 20.4).
- **09:55 archive retry 4:** +Shivaji (BM) → ch13 b293 (Part 11), +Nadir Shah (Persian oil, 1780s–90s) → ch14 b301 (Part 11); stills checked, credits in Package.md. 21 others still rate-limited.
- **Part 5 ✅** 09:29 (qc5.jpg clean; mix 27.6 dB under, loudest 18.0). Kanishka coins card = the standard coin icon ×4 (as in France/Russia).
- **Part 4 ✅** 09:09 (qc4.jpg clean; mix 27.1 dB under, loudest 18.1). Batch 2–4 done; render-rest.sh takes over (5–18 + join).
- **Part 3 ✅** 08:49 (qc3.jpg clean — "0s" is the 1000s count-up starting; mix 26.5 dB under, loudest 18.0).
- **Part 2 eye-QC ✅** (qc2.jpg clean; mix: music+SFX 26.5 dB under voice, loudest 18.8 dB under).
- **Community cards DONE** (`src/stories/india/community.tsx`, IN-Post1–4 → `media/images/community-post/card1–4.png`, 2160², checked).
- **17:20 closed:** hourly heartbeat cron + GPU temp logger stopped (GPU peak 80 °C at 10:53, never throttled). India COMPLETE pending the user's answers (ai-content, Rahul in Th1, Israel package pairs). Not committed.
- **✅ Thumbnails DONE 16:55:** India-Th1–4.png (8K) in media/images/thumbnails/ from the user's portraits + Babur archive; Package.md pairs updated (default Th2). Open: ai-content (AI portraits in thumbs), Rahul not in film.
- **Still to do after the film:** `research.md` (full claim table from research-notes + script), `Package.md` (VIDEO-RULES §6:
  5 titles+thumbs linted, description, tags, pinned comment, 20 comments + 20 replies, community post), thumbnails,
  community cards; tell the user to read the script (`Story Script.txt`) — the script-OK and look-sheet-OK stops were skipped.
- Kashmir: present-day maps hatch the whole former princely state as disputed + Line of Control (`outline-in.json`).

## Steps
1. [x] Research — `research-notes.md` (checked facts + sources); full claim table → `research.md` (TODO before the package).
2. [x] Script `Story Script.txt` (6,738 words, 21 chapters) + `hooks.txt` (best 80 STRONG) + `review.md` (82 → 84). User asleep:
   script-OK stop skipped; **user should read the script** (edits later = re-voice only those chapters).
3. [x] Voiceover (andrew-hd, --wav): `media/audio/voiceover.wav` 43:09 (2589.4 s), 156 wpm, 6,738/6,738 tokens (ratio 1.0);
   16 zero-length runs (26 words) repaired (`voiceover.raw.json` kept); `vo_spot_check.mjs`: all heard (2 STT homophones:
   "and won" → "in one", "called a" → "called it"). Film copy `voiceover-16lufs.wav` (−16.5 LUFS, peak −1.5) hard-linked to
   `public/stories/04_India/voiceover.wav`. `beats.json` (486) / `words.json` / real `chapters.txt`. **Title minutes: 43.**
4. [x] Music `QuillAndKingdom/tools/indiamusic.py` (new sitar + reed voices; ragas Bhupali/Yaman/Kafi/Marwa/Desh) →
   `media/audio/bgm/{ancient,court,raj,dark,hope}.wav` (−24 LUFS loops), hard-linked to `public/stories/04_India/bgm/`.
   Flute breath lowered after a spectrogram check. Chapter moods in `src/stories/india/film.tsx`.
5. [x] Maps: `tools/crop_s2.py --year 2016` (EOX 2016 covers the south; 2017 has nothing below 25.3°N): `in-sub` (z6),
   `in-nw` (z8), `in-ganges` (z8), `in-bay` (z6), `in-kashmir` (z9), `in-khyber` (z10); `in-world` Blue Marble (−12..125°E).
   Outlines `tools/india_outlines.py` → `outline-in.json` (Kashmir hatched as disputed + Line of Control `loc`);
   coastline mask `outline-in-land.json` (all NE country rings lon −5..135, lat −20..58; inline script 2026-11-20).
   Historical regions (approximate) in `src/stories/india/kit.ts`.
6. [x] Kit: People.tsx — hats pagri, mughal, gandhicap, topi, dastar; garments dhoti, sari, jama, kurta, sherwani; `glasses`.
   sets.tsx — khyber, indus, ghats, paddy, mughal, gopuram (bare = Hampi), raj, delhi, metro; props elephant, charkha, ship,
   pillar. Named landmarks (Taj, Qutb Minar, Brihadeeswara…) only as real photos (root rule), never drawn.
   Look sheet: `media/images/preview/CastA–C.png`, `sets/element-00…12.png` (first pass; fixes: pagri tail off the face,
   khyber valley floor, ghats steps/boats, mughal cypresses, metro rickshaws, raj railway raised) — re-render after Part 1.
   Depiction: no figure for any god; Buddha / Gurus / deities only via archival art; the Prophet never drawn.
7. [ ] Archive downloads — `archive-list.tsv` (75 Commons) + `pixabay-list.tsv` (10) running → `media/images/archive/`
   (`fetch.log`, `pixabay.log`, `credits.tsv`); eyeball every file, delete wrong ones, hard-link good ones to
   `public/stories/04_India/img/`.
8. [ ] Shots chapter by chapter (`src/stories/india/shots/chNN.ts` + `shots/index.ts`), dense stills per part,
   `echo N >> media/videos/ready.txt`.
9. [ ] 4K part loop — user's pattern (2026-11-20): while part N renders, prepare N+1; when N finishes → QC → if it passes,
   start N+1's render (after the 5 min GPU rest) and prepare N+2; and so on to the last part. Failed QC → fix + re-render N.
10. [ ] Join, whole-film QC, Package.md, thumbnails, community cards.

## Israel checks (hourly)
- 00:47 — 2/19 parts, no render running.

- 01:41 — 4/19 parts, render running yes

- 02:41 — 7/19 parts, render running yes

- 03:41 — 10/19 parts, render running yes

- 04:41 — 13/19 parts, render running yes

- 05:41 — 17/19 parts, render running no

## Log
- 07:44 ✅ PART 1 4K DONE + QC PASSED: `media/videos/India-Part1-4K.mp4` 3840×2160, 150.0 s, −16.9 LUFS, peak −4.2;
  music+SFX median 26.4 dB under the voice in speech (5th pct 14.6), loudest cue 18.0 dB under speech level, gaps 26.5 dB
  under (mix check: scratchpad `mixcheck.py` — residual = mix − g·voice, 400 ms RMS); freeze 1:32–1:37 = talking host
  close-up (OK); contact sheet `qc1.jpg` clean. Parts 2–4 prepared + dense-stills-checked (ready.txt 1–4).
- Map fix: EOX 2016 shows its tile patchwork over the Ganges plain → `in-ganges` re-cut from NASA Blue Marble NG 500 m via
  GIBS (`crop_s2.py --gibs`, public domain, seamless); `in-kashmir` re-cut from EOX 2017 (north of 25.3°N); new tool
  `tools/sat_flatten.py` (EOX detail + Blue Marble colour) kept for other maps.
- 07:58 Shots written + dense-stills-checked for ch00–ch13 (to 26:28) → parts 1–10 ready. Parts 2–4 rendering as one batch
  (`tools/part_loop.sh … 2 3 4`, log `media/videos/loop-p2-4.log`; 5 min rest between parts). Archive retry 3 running
  (`archive-list3.tsv`, `fetch3.log`) for the rate-limited Commons items (Babur, Akbar, Aurangzeb, Shivaji, Nadir Shah, Koh-i-Noor,
  Zafar, Bose, Jinnah, Gandhi SA, ballot boxes, Chandrayaan…). If a portrait arrives, swap the matching card/figure for the real
  image (real-photo-first rule): Babur ch11 b234, Akbar ch12 b254 (now the Ibadat Khana painting), Aurangzeb/Dara ch13 b280.
  Photo fixes: c08_brihadeeswara-crop.jpg (mat removed), c09_qutb-crop.jpg (tree removed).
