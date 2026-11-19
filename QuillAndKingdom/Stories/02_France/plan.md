# 02 France — plan and status

**Channel:** Quill & Kingdom History — read `QuillAndKingdom/CLAUDE.md` and `docs/VIDEO-RULES.md` first.
**Working title:** The Entire History of France in 43 Minutes (thread: why the French keep tearing down their rulers)
**Process:** the same as `Stories/01_Russia/plan.md` (script → OK → VO → beats/shots → preview/look OK → build per chapter
→ dense stills → render parts → join → QC → Package.md in the Bazinga-style format, CLAUDE.md 2026-11-19).

## 4K RENDER LOOP (user, 2026-11-19 ~11:20: Part 1 720p approved → "render part1 in 4k" and go part by part)
- Render: `node ../tools/render-parts.mjs FR-Film "Stories/02_France/media/videos/France-4K.mp4" --4k --only N`
  (log media/videos/render4k-pN.log; part file parts/France-4K-NN.mp4; preview France-PartN-4K.mp4).
- Loop: part N finishes → QC (`bash tools/qc_part.sh <preview> <sheet>`: 3840×2160, 150 s, ≈ −16.6 LUFS, no black/freeze except
  host cards) → start part N+1 → write + stills-check part N+2 (Parts 2–6 already prepared; preparing starts at Part 7).
- When all 18 parts exist the last `--only` run joins the film (Russia lesson: it then skips the per-part preview).
- **GPU cool-down (user, 2026-11-19 ~12:10):** after every part finishes → QC → wait 5 min (no GPU work) → then start the next part.
- Status (2026-11-19, after the restart — "continue France"):
  ✅ Parts 1–7 rendered in 4K + QC passed (−16.5…−17.0 LUFS, peak ≤ −3.9; contact sheets looked at): parts/France-4K-01…07.mp4
  (+ previews France-Part1…7-4K.mp4).
  ✅ Parts 8–10 done 14:47 (QC ok, −16.7…−16.9 LUFS, peak ≤ −3.9; sheets looked at).
  ✅ Part 11 done 15:07 (QC ok, −16.7 LUFS, peak −3.7; sheet looked at). ⏸ STOPPED 15:12 on the user's request
     ("once part 11 done please stop and wait for my command") — Parts 1–11 done, 12–18 remain.
  ▶ RESUMED 15:39 on the user's command. ✅ Parts 12–14 done 16:34 (QC ok, −16.6…−16.9 LUFS, peak ≤ −3.7; sheets looked at).
  ✅ Parts 15–17 done 17:30 (QC ok, −16.0…−16.9 LUFS, peak −4.1). Part 17 sheet: "CENTRE" card heading in light gold
     was unreadable on cream → ch17.ts colour now #a86f00; Part 17 re-render queued.
  ✅ Part 17 re-rendered 17:49 (QC ok, −16.9 LUFS, peak −4.1; CENTRE now readable amber). Part 18 rendered + film JOINED 18:42:
     media/videos/France-4K.mp4 (5953 MB, 43:34). part_loop said "RENDER FAILED" only because the joining run makes no
     France-Part18-4K.mp4 preview (Russia lesson) — the join itself succeeded. Part 18 frames checked from the film (ok).
  ✅ FILM DONE + QC (2026-11-19 ~19:00): France-4K.mp4 3840×2160 30 fps h264 + AAC 48 kHz stereo, 2614.0 s = 43:34 (title
     "43 Minutes" ✔), −16.7 LUFS, LRA 3.8, peak −3.7; no black frames; 10 "freeze" holds 4–12 s, all card beats in Parts 1–3
     (e.g. 0:52 THE CAST card, host talking) — not frozen video. Film contact sheet looked at.
     Join leftovers already removed by render-parts; stray 720p parts/France-01.mp4 deleted. Cleanup (user, ~19:15): per-part previews, render logs, qc files, ready.txt, tts.log, unused napoleon_study.png and the Remotion temp bundle deleted (−6.4 GB); parts/ kept for cheap re-renders. ⏭ Waiting for the user (upload/commit).
     NEXT (only on the user's command): bash tools/part_loop.sh … 12 13, then 14 15 16, then 17 18.
  (batch 11 12 13 started 14:52.) If the session died: check which France-PartN-4K.mp4
  + qcN.txt exist, delete any half-done part files (see NEXT-SESSION.md step 2) and resume from the first missing part.
  Thumbnails added 2026-11-19: France-Th1–Th4 (user's sample layout, user's portrait art) + France-Thumb-5 (Thumb-1 with
  the president cut-out); Th1 is now the package default. User is sending another image (likely for Thumb-5).
  ⏭ NEXT: Parts 8–18. Run in batches of ≤ 3 (2 h cap), e.g. from QuillAndKingdom/:
     bash tools/part_loop.sh FR-Film Stories/02_France/media/videos/France-4K.mp4 Stories/02_France/media/videos 8 9 10
  then 11 12 13, 14 15 16, 17 18 (18 joins the film → France-4K.mp4). Look at each qcN.jpg. To stop cleanly between parts:
  `touch Stories/02_France/media/videos/STOP` (never kill the loop's sleep — that starts the next part at once).
  ✅ ALL 18 PARTS WRITTEN + STILLS-CHECKED (ready.txt 2–18; 462 shots; archive share 13.3%).
  ✅ Package.md, 4 thumbnails (8K) and 4 community cards (2160²) DONE and checked.
  After the join: whole-film QC (tools/qc_part.sh on France-4K.mp4), check the title's minutes, then tell the user.
  ❗ Before publishing: re-check the 'as we record this' politics lines (true on 5 Nov 2026). Nothing committed yet.

## RESUME HERE (2026-11-19 ~11:00)
- ✅ Script OK'd by the user (asked for preview → VO → Part 1 at 720p). Closing tease → **03 Israel** (Stories/ order 01–10).
- ✅ Voiceover: `media/audio/voiceover.wav` 43:30, 156 wpm, all 6,778 tokens matched (ratio 1.0); 15 zero-length runs
  (34 words) repaired in `voiceover.json` (raw kept) and proven heard (`vo-zero-check.json`, `vo-spot-1612.json`;
  "J'accuse"/"Vel d'Hiv" are French words the English STT can't spell — present). Film voice = `voiceover-16lufs.wav`
  (−16.7 LUFS, −1.5 dBTP) hard-linked to `public/stories/02_France/voiceover.wav`. `beats.json`/`words.json`/`chapters.txt` built.
- ✅ Own music (user: no reused bgm): `tools/francemusic.py` → `media/audio/bgm/{baroque,musette,dark,hope}.wav` (−24 LUFS loops),
  chapter moods in `src/stories/france/film.tsx`.
- ✅ Maps: `public/maps/fr-overview` (−12..18°E, 38.5..54.5°N), `fr-europe`, `fr-world` (150°E..430° = round to 70°E — use lon+360
  east of 180°), `outline-france` (kit region `france` = Corsica + mainland).
- ✅ Kit: new hats gaul/laurel/roman/wig/bicorne/kepi/phrygian/helmet + garments, `moustache`; sets `paris`, `gaul`; props amphora, roundhouse.
  Look sheet: `media/images/preview/cast.png` (FR-Cast).
- ✅ Archive: first 7 images checked; full list `archive-list2.tsv` (64 more) fetching → check each by eye, update credits/captions.
- ✅ Part 1 (0–2:30) shots `src/stories/france/shots/ch00.ts`, `ch01.ts` (to beat 42); dense stills checked + fixed
  (hexagon, world map, labels, scene placement, quote layering).
- ✅ Part 1 720p: `media/videos/France-Part1-720p.mp4` (1280×720, 30 fps, 150.0 s, −16.8 LUFS, peak −3.9; music+SFX median 26 dB under
  the voice in speech; SFX cues sit in the pauses ~15–20 dB under speech level, same gains as Russia). SENT FOR REVIEW.
- ⏳ Parts 2–6 being prepared (user: "prepare for 2,3,4,5,6"): new sets `medieval`, `cathedral`; props vase/banner/cannon/oak;
  regions romanWest, visigoths/burgundians/franks500, carolingian, west/middle/eastFrancia, normandy, domain987, great fiefs,
  angevin, domain1223, english1429/burgundy1429, calais (kit.ts). Shots: ch01 rest → ch06 start (beats 42–198, to 15:00).
  Each part: write → `COMP=FR-Check bash tools/stills_sheet.sh A B $TEMP/x 2 105` → fix → `echo N >> media/videos/ready.txt`.
  Render each at 720p with `--720 --only N` after the user's Part 1 OK (or when asked).
- ✅ Parts 2 + 3 WRITTEN + STILLS-CHECKED + FIXED (`ch01.ts` to beat 55, `ch02.ts`, `ch03.ts` to beat 114 = 8:32) → `media/videos/ready.txt` has 2, 3.
- ✅ Part 4 WRITTEN + CHECKED: `ch04.ts` (beats 116–143, to 10:45; Templars = white coat → white tabard + red cross in People.tsx). ready.txt: 2, 3, 4.
- ✅ Part 5 WRITTEN + CHECKED: `ch05.ts` (beats 144–174, to 13:15; Joan's death = text card). ready.txt: 2, 3, 4, 5.
- ✅ Part 6 WRITTEN + CHECKED: `ch06.ts` beats 175–196 (to 15:05; St Bartholomew toll = text card). Crécy now uses the archival
  Froissart miniature (`c05_crecy_froissart.jpg`). ready.txt: 2, 3, 4, 5, 6 (all stills-checked; NOT rendered yet).
- To render Parts 2–6 at 720p for review: `node ../tools/render-parts.mjs FR-Film "Stories/02_France/media/videos/France.mp4" --720 --only 2,3,4,5,6`
  (~10–15 min per part on the GPU), then rename the `-PartN-4K.mp4` previews to `-720p`.
- ⏳ NEXT to write: `ch06.ts` from beat 197 (Edict of Nantes 1598, Henry IV's death 1610) → `ch07.ts` (Sun King) for Part 7 (15:00–17:30).
- ✅ Archive fetch done: 40 of 64 extra images OK (eyeballed ch06–ch12 so far). Part 6 now uses archival Francis I (Clouet) + Mona Lisa.
  ❗ `c08_marie_antoinette.jpg` is WRONG (Vigée Le Brun's self-portrait in a straw hat) — replace (e.g. "File:Marie-Antoinette, 1775 - Musée Antoine Lécuyer.jpg"
  or Vigée Le Brun's "Marie Antoinette with a Rose", 1783). 24 failed (big originals) — retry via thumbnails. Part 1 re-rendered with the
  real Eiffel Tower photo (prop `public/props/eiffel-tower.png`, Benh LIEU SONG, CC BY-SA 3.0) → waiting for the user's Part 1 review.
- (done) TODO: swap the b178 Mona Lisa placeholder card for the archival `c06_mona_lisa.jpg` once fetched; archive share so far is low
  (~11 shots in 15 min ≈ 9%; rule 12%) — add archival shots as the retried Commons images arrive.
- (older) NEXT (was): `ch04.ts` (beats 116–143, "The kings collect France": Eleanor/Angevin map `angevin`, Philip Augustus 1204 + Bouvines
  (archive `c04_bouvines_vernet.jpg` ✅ linked), Louvre fortress (set `medieval`), Saint Louis under the oak (prop `oak`),
  Philip IV + Templars 1307, Avignon, Estates-General 1302 (card: three groups — clergy/nobles/everyone else), 1328 → Edward III),
  then `ch05.ts` (beats 144–174: Crécy, Black Death text-ish card, Étienne Marcel/Jacquerie scene in `medieval`, Agincourt,
  1429 map `english1429`/`burgundy1429`, Joan cards/scenes; her death 1431 = TEXT CARD, no jokes; 1453 `calais`, `cannon` prop),
  `ch06.ts` start (beats 175–198: Francis I, Leonardo/Mona Lisa, Calvin, 1572 St Bartholomew = text card for the toll).
  Archive: many Commons originals fail ("gave up after retries" on upload.wikimedia.org) — retry them with the thumbnail URL
  (e.g. add a `--thumb` fallback to tools/commons_fetch.py) and check each by eye; until then use cards/scenes.
- NEXT after the user's Part 1 feedback: write ch01 rest → ch17 one part at a time (dense stills before each render).
