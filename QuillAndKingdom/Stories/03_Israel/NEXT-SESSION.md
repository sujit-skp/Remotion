# 03 Israel — message for the next session

## ▶▶▶▶ FILM DONE (2026-11-20 08:30) — only thumbnails + commit left
- **`media/videos/Israel-4K.mp4`**: 3840×2160, 30 fps, 2848.0 s (47:28), 85,440 frames, audio = video length, −16.2 LUFS,
  peak −3.7 dBFS, LRA 3.6, no black frames; 10 freeze flags = held host/candle cards (house style). 9.19 GB.
  QC: `media/videos/qc-film.txt` + `qc-film.jpg`; every part QC'd (`qc1…qc19`), music+SFX 27.7–30 dB under the voice.
- Parts 16 + 18 re-rendered at 06:44/07:04 (settlements label moved inside the frame), QC passed, film re-joined 08:06.
- Part previews `Israel-PartN-4K.mp4` deleted after the join was verified; `parts/Israel-4K-01…19.mp4` kept.
- **Next (with the user):** thumbnails Israel-Th1–Th4 (texts in Package.md), then commit when asked. Before upload,
  re-check the date-sensitive ch18 lines (Package.md EXTRAS: Eisenkot/caretaker, "this week tanks into central Gaza").
- Upload slot per CLAUDE.md: Wed 12:30 AM IST or Sat 7:30 PM IST.

## ▶▶▶ NEWEST (2026-11-20 ~01:55) — everything is written; only rendering is left
- ALL shots written + dense-stills-checked: ch00–ch18 (`shots/ch00…ch18.ts`), ready.txt = 1–19.
- Renders: Parts 1–4 done + QC passed (mix 28–30 dB under voice). Part 5 rendering (chain `part_loop.sh … 4 5 6`).
  Then `Stories/03_Israel/render-rest.sh` (running in background, log `media/videos/render-rest.log`) waits for that
  batch, renders 7..19 with `--no-join` + QC + 5-min rests, then runs `Stories/03_Israel/join.sh` (audio in 10-min
  chunks) → `media/videos/Israel-4K.mp4`. Expected finish ≈ 07:30–08:00.
- If the session died: look at render-rest.log; resume with
  `node ../tools/render-parts.mjs IL-Film Stories/03_Israel/media/videos/Israel-4K.mp4 --4k --only N --no-join` for
  each missing part, then `bash Stories/03_Israel/join.sh`. Then whole-film QC (`tools/qc_part.sh` on Israel-4K.mp4),
  delete `media/videos/Israel-PartN-4K.mp4` previews only after the join is verified (part MP4s in parts/ stay).
- Package.md DONE (titles linted, description 4,904 chars, tags, comments, replies, community post + 4 cards rendered).
- TODO with the user (2026-11-21): thumbnails Th1–Th4 (texts in Package.md), commit when asked.
- Shared tool change: `tools/render-parts.mjs --no-join`.

## ▶▶ (2026-11-20 ~01:05, overnight run — user asleep, said "finish the story, don't stop; thumbnails tomorrow")
- Loop: render part N → QC (numbers + `qcN.jpg` by eye + mix check) → next render; prepare parts ahead. 5 min GPU rest.
- Parts 1, 2 rendered + QC passed. Part 3 rendered (QC by part_loop). A background chain renders 4 → 5 → 6
  (`tools/part_loop.sh … 4 5 6`); `touch media/videos/STOP` stops it cleanly between parts. Check which
  `Israel-PartN-4K.mp4` exist + `qcN.txt` to see where it got to.
- Shots written + stills-checked: ch00–ch06 (to 17:50, beat 214) = Parts 1–7 ready (`ready.txt`).
- Next to write: ch07 "Islam arrives" (beat 215+) for Part 8 (1050–1200 s), then onwards. Files `src/stories/israel/shots/chNN.ts`
  + add to `shots/index.ts`; stills: `COMP=IL-Check bash tools/stills_sheet.sh <from> <to> $TEMP/ilN 3 100`.
- Mix check per part: `bash <scratch>/mix.sh N` (voice gain-matched residual, 400 ms RMS; method in plan.md Part 1 notes).
- Lessons this run: the LAST written shot runs to film end (time its layers with `t:`); host close-ups over a dark
  sea look hollow (use a card); titles ≤ 24 chars on vs-cards; check label positions at frame edges.
- Archive retries: Arch of Titus + Velázquez crucifixion failed (server errors) → cards; c05_vespasian (Met cameo, CC0) added.

## ▶ UPDATE 2026-11-20 (session 2, stopped for an account switch)
- **User's loop:** render part N → QC → if pass, start N+1 render → prepare N+2 (5 min GPU rest after every render).
  The user also wants to **review Part 1** (told them it is ready; wait for their feedback before changing shared things).
- **Part 1:** DONE + QC PASSED — `media/videos/Israel-Part1-4K.mp4` (3840×2160, 150.0 s, −16.3 LUFS, peak −4.2,
  music+SFX 28 dB under voice). Details in plan.md.
- **Part 2:** prepared + checked; 4K render was at frame ~4083/4500 at 00:37 (`tools/part_loop.sh … 2`, log
  `media/videos/render4k-p2.log`). The session ending may have killed it. Check: if `media/videos/Israel-Part2-4K.mp4`
  exists and `qc2.txt` says 3840×2160 / 150 s / ≈ −16.5 LUFS → do the mix check (method in plan.md) + look at `qc2.jpg`.
  If it died: delete `parts/Israel-4K-02*` leftovers and re-run
  `bash tools/part_loop.sh IL-Film Stories/03_Israel/media/videos/Israel-4K.mp4 Stories/03_Israel/media/videos 2`.
- **Part 3 (300–450 s):** shots written (`shots/ch02.ts`, ch01 to beat 69), dense stills done and fixed (titles ≤ 24 chars
  so they don't wrap behind vs-boxes, cabin prop removed from the hill village, kingdom labels moved, b92 fills timed by
  word). LAST STEP NOT DONE: look at full-size stills of the new poses (David & Goliath ~5:44, Solomon/temple ~5:53,
  Ahab on throne ~6:45, scribe ~7:06) — render with `npx remotion still src/index.ts IL-Film <out.png> --frame=<s*30>`.
  Then `echo 3 >> media/videos/ready.txt` and render Part 3 after Part 2 passes QC (+5 min rest).
- **Gotcha:** the LAST written shot runs to the film's end, so its `at:` fractions mean minutes. Time layers on the last
  shot with `t: wt(b, w)`, not `at`.
- **Next to prepare: Part 4 (450–600 s)** = ch02 beat 92 (written) + ch03 "Empires from the north" (beats 94+, Assyria,
  archive c03_* files exist: lachish, sennacherib, taylor_prism, siloam, hezekiah_tunnel, ishtar_gate).
- Archive retry (`commons_fetch.py archive-list3.tsv`, pid 5748) was still running; c01_merneptah credits row still says
  FAILED although the file arrived — record its real Commons file + licence before the package.

# (session 1 note, written 2026-11-19)

Say **"continue Israel"** and pick up here. Read `QuillAndKingdom/CLAUDE.md`, `docs/VIDEO-RULES.md`, then this file,
then `plan.md` (the full log). Run every command from `QuillAndKingdom/`.

## Where we are
- **Film:** "The Entire History of Israel in 47 Minutes". Thread: *why has this small strip of land been fought over
  for so long?* — told through Megiddo / Armageddon (the bridge between empires), Jerusalem's one hill with two names
  (Temple Mount / Noble Sanctuary), and two peoples who call it home. Deliberately a different angle from the
  HistorySuitcase Israel video our rules were measured on.
- **Done:** research (`research.md`, recent events checked 2026-11-19), script (`Story Script.txt`, 7,452 words,
  19 chapters, OK'd by the user), review (`review.md`, 82 → 85, hook 89), voiceover (`media/audio/voiceover.wav`,
  47:24, 157 wpm, all words verified; −16 LUFS copy hard-linked to `public/stories/03_Israel/voiceover.wav`),
  `beats.json` / `words.json` / `chapters.txt`, own music (`tools/israelmusic.py` → `media/audio/bgm/{ancient,levant,dark,hope}.wav`),
  maps, kit, look sheet (OK'd by the user), **Part 1 written + dense-stills-checked**.
- **Part 1 (0:00–2:30) 4K render was started** at the end of session 1 (log `media/videos/render4k-p1.log`).
  First check whether it finished: `media/videos/parts/Israel-4K-01.mp4` + `media/videos/Israel-Part1-4K.mp4`.
  If it died half-way: delete `parts/Israel-4K-01*` leftovers (`-01.mp4`, `-frames-01`, `-01-audio.wav`) and re-run
  `node ../tools/render-parts.mjs IL-Film "Stories/03_Israel/media/videos/Israel-4K.mp4" --4k --only 1`.
- **Archive:** 63 images checked and kept (50 Wikimedia Commons, 13 Pixabay) in `media/images/archive/`,
  credits in `credits.tsv`. A retry round (47 items) was running at hand-off — see "Do next" step 2.

## Do next
1. **Part 1 QC** (when the render is done): `bash tools/qc_part.sh Stories/03_Israel/media/videos/Israel-Part1-4K.mp4 $TEMP/qc1.jpg`
   — expect 3840×2160, 30 fps, 150 s, about −16.6 LUFS, peak below −1 dBTP; look at the sheet; measure music + SFX against
   the voice (bgm ~27 dB under speech, SFX ≥ 10 dB under, bells/chimes ≥ 18 dB). Then **5 min GPU rest**. Report to the user
   and wait for their review before rendering more (they paused renders once because another job was running).
2. **Archive retry results** (`media/images/archive/fetch3.log`, `pixabay2.log`): look at every new image by eye
   (searches return wrong pictures — e.g. the first "Revelation" hit was an Annunciation), delete wrong ones, tidy
   `credits.tsv` (drop REJECTED/FAILED rows for keys that later succeeded), hard-link the good ones into
   `public/stories/03_Israel/` (`ln -f`, no copies). For anything still missing, use a host card / scene instead, or try
   another Commons search. Pixabay is only for modern photos of places; archival items come from Commons (free licences only).
3. **Prepare Part 2 onwards**, one part at a time: shots in `src/stories/israel/shots/chNN.ts` (add each file to
   `shots/index.ts`), then `COMP=IL-Check bash tools/stills_sheet.sh <from> <to> $TEMP/x 2 140`, fix, `echo N >> media/videos/ready.txt`.
   ch01 is written to beat 38; Part 2 starts with Thutmose's pass (beat 39 on), the Karnak annals and the Merneptah Stele.
   Keep the archive share ≥ 12 % (VIDEO-RULES §2) and the real-image-first rule for named people.
4. Render later parts only on the user's command: 4K part loop (`tools/part_loop.sh IL-Film … N N+1 N+2`, QC each, 5 min rest).
5. At the end: join, whole-film QC, title minutes check (47), `Package.md` (Bazinga-style, VIDEO-RULES §6), thumbnails,
   community cards. Re-check the "as we record this" lines in ch. 18 (true on 2026-11-19: Eisenkot tasked to form a government,
   Netanyahu caretaker, Gaza truce under strain, Israeli tanks into central Gaza on 18 Nov) before the final render.

## Rules for this film (keep)
- The Prophet Muhammad is never drawn; Jesus appears only through classic archival art; no figure stands for God.
- Each side's memory side by side (1948 = War of Independence and Nakba; 1967 = Six-Day War and Naksa); disputed numbers
  attributed to their source; gravest moments (1099, the Holocaust, 1948 villages, 7 October, Gaza) are text cards, no jokes.
- Present-day maps: the 1949 Green Line; Golan, East Jerusalem and the West Bank hatched/separate (`public/maps/outline-il.json`,
  `tools/israel_outlines.py`).
- **Map gotcha:** the engine never zooms out past a crop's full width, so satellite crops must be wide (16:9-ish). `il-land` was
  rebuilt wide for that reason. Sharp crops for small areas: `tools/crop_s2.py` (EOX Sentinel-2 cloudless, 2016/2017 layers only —
  CC BY 4.0; 2018+ are non-commercial). EOX 2017 has no land data south of 25.3°N (use Blue Marble `il-mideast` there).
- Nothing is committed yet; commit only when the user asks.

## Key files
- Story: `Stories/03_Israel/` — `plan.md`, `research.md`, `review.md`, `Story Script.txt`, `voiceover script.txt`, `chapters.txt`,
  archive lists (`archive-list*.tsv`, `pixabay-list*.tsv`), `media/`.
- Code: `src/stories/israel/{kit.ts, shotkit.ts, film.tsx, preview.tsx, shots/}`; compositions IL-Film, IL-Check, IL-CastA/B,
  IL-CastClose, IL-Sets in `src/Root.tsx`. Kit additions (shared, new cases only): `src/kit/People.tsx` (19 headwear + 10 garments,
  `hatColor`), `src/kit/sets.tsx` (11 Israel sets, scenery helpers, `lectern` prop).
- Tools added this session: `tools/israelmusic.py`, `tools/crop_s2.py`, `tools/israel_outlines.py`, `tools/pixabay_fetch.py`.
