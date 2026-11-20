# 03 Israel — plan and status

**Channel:** Quill & Kingdom History — read `QuillAndKingdom/CLAUDE.md` and `docs/VIDEO-RULES.md` first.
**Working title:** The Entire History of Israel in 47 Minutes (VO 47:24) (thread: why has this small strip of land been fought over for so long?)
**Process:** the same as 01 Russia / 02 France (script → OK → VO → beats/shots → preview/look OK → build per chapter
→ dense stills → render parts (4K part loop, 5 min GPU rest) → join → QC → Package.md in the Bazinga-style format).

## STATUS 2026-11-20 08:30 — FILM COMPLETE
- `media/videos/Israel-4K.mp4` 3840×2160, 47:28 (2848.0 s, 85,440 frames), −16.2 LUFS, peak −3.7 dBFS, no black frames;
  whole-film QC in `media/videos/qc-film.txt/.jpg`. Parts 16 + 18 re-rendered (label fix) and re-joined 08:06.
- Previews deleted; `parts/` keeps the 19 part MP4s. Left: thumbnails Th1–Th4 with the user, commit when asked.

## STATUS 2026-11-20 06:20 (overnight run)
- All 19 parts rendered in 4K and QC'd (numbers + contact sheet by eye + music/SFX vs voice, 27.7–30 dB under).
- Parts 16 + 18 had a cut-off settlements label (fixed in ch15/ch16); `fixup-16-18.sh` re-renders both after the first
  join and re-joins (log `media/videos/fixup.log`). Final film: `media/videos/Israel-4K.mp4`.
- Package.md + 4 community cards done; thumbnails with the user on 2026-11-21. Details: NEXT-SESSION.md.

## RESUME HERE (2026-11-19, session 1)
- ✅ Research: `research.md` (recent events checked 2026-11-19; topic-angle note vs the HistorySuitcase reference).
- ✅ Script written + story-review: `Story Script.txt` (7,452 words ≈ 47:46, 19 chapters), `review.md` (82 → 85),
  hook 89 STRONG (`hooks.txt`), `wry.txt`, `chapters.txt` (estimated timings).
- ✅ `voiceover script.txt` (529 tagged beats, via `tools/vo_format.py . --wry wry.txt`).
- ✅ Script OK'd by the user (2026-11-19: "ok go ahead with voiceover and music").
- ✅ Music: `QuillAndKingdom/tools/israelmusic.py` → `media/audio/bgm/{ancient,levant,dark,hope}.wav` (−24 LUFS seamless
  loops; seams checked; ney breath lowered after a spectrogram check). Chapter moods for `src/stories/israel/film.tsx`:
  ancient = ch 0, 1, 2, 4, 6 · dark = ch 3, 5, 8, 13, 14, 17 · levant = ch 7, 9, 10, 11, 12, 15, 16 · hope = ch 18
  (and under the Sadat / Oslo beats if the beds are switched per beat).
- ✅ Voiceover (2026-11-19): `media/audio/voiceover.wav` 47:24 (2,844 s), 157 wpm, all 7,452 tokens matched (ratio 1.0);
  7 zero-length runs (15 words) repaired in `voiceover.json` (raw kept) and proven heard (`vo_spot_check.mjs` on
  `vo-zero-check.json`: all spots ok). Longest pause 1.0 s. Per-style pace matches France's. Raw −23.1 LUFS → film voice
  `voiceover-16lufs.wav` (−16.2 LUFS, peak −1.5) hard-linked to `public/stories/03_Israel/voiceover.wav`; beds hard-linked
  to `public/stories/03_Israel/bgm/`. `beats.json` (529 beats) / `words.json` / real `chapters.txt` built.
  Title minutes: **47** (film ≈ 47:28 with the tail).
- ✅ Maps (2026-11-19): new tool `QuillAndKingdom/tools/crop_s2.py` (EOX Sentinel-2 cloudless 2017, CC BY 4.0 — sharp
  enough for a 3°-wide country): `public/maps/il-land` (z10), `il-valley` (Megiddo/Jezreel, z12), `il-overview` (z7),
  `il-west` (z6); `il-mideast` from Blue Marble (`crop_map.py`; EOX 2017 has no land data south of 25.3°N). Credits in research.md.
- ✅ Kit: People.tsx — 19 new headwear (nemes, conical, headband, feathers, assyrian, polos, persian, greek, diadem, kippah,
  turban, mamluk, ottoman, fez, keffiyeh, kova, peaked, brodie, idf) + `hatColor`; 10 garments (kilt, mantle, fringed,
  tallit, aba, thobe, tatreez, khaki, fatigues, suit). sets.tsx — 11 sets (tel, jerusalem, temple, hills, desert, coast,
  babylon, dunes, camp, assembly, city), helpers (Olive, Cypress, Palm, Willow, StoneHouse, Tent), prop `lectern`.
  Depiction rules: the Prophet Muhammad is never drawn; Jesus only via archival art; no figure for God.
- ✅ LOOK SHEET: `media/images/preview/cast-1.png`, `cast-2.png` (28 figures), `sets-1…3.png` (11 sets with figures for
  scale), `maps.png` (5 base maps). Compositions IL-CastA / IL-CastB / IL-CastClose / IL-Sets (src/stories/israel/preview.tsx).
- ✅ Look OK'd by the user (2026-11-19: "OK, prepare but don't render because something is running currently").
- ✅ PART 1 PREPARED (NOT rendered — user's instruction): `src/stories/israel/{kit.ts, shotkit.ts, film.tsx, preview.tsx,
  shots/ch00.ts (beats 0–29), shots/ch01.ts (beats 30–38)}`; IL-Film / IL-Check in Root.tsx; chapter moods in film.tsx.
  Outlines `public/maps/outline-il.json` (tools/israel_outlines.py: Green Line Israel, Golan hatched, West Bank, Gaza,
  neighbours). `il-land` rebuilt WIDE (30.8–39.6°E, z9, 5760 px): the engine never zooms out past the crop's width, so a
  portrait crop only showed ~1.9° of latitude. Archive Part 1: c00_megiddo (CC BY-SA 2.0), c00_thutmose (CC BY-SA 4.0),
  c00_herzl (PD), c00_apocalypse (Beatus Escorial, PD) — `media/images/archive/credits.tsv`, hard-linked to public/.
  Dense stills: 2 s pass → fixes (host off the Golan, Tabor label, Saladin's horse colour, desert desk removed, AFRICA/ASIA
  labels, Canaan fill, beat-38 shot so the pass route animates at speed) → 4 s pass → wide il-land → 3 s pass: clean.
  `media/videos/ready.txt` = 1.
- ✅ ARCHIVE (2026-11-19, user: "download all the archives, take from pixabay or something"):
  Lists: `archive-list.tsv` (Part 1), `archive-list2.tsv` (ch 1–18, 98 items), `archive-list3.tsv` (retry: throttled +
  reworded), `pixabay-list.tsv` / `pixabay-list2.tsv` (modern photos of places). New tool `QuillAndKingdom/tools/pixabay_fetch.py`
  (key from Remotion/.env PIXABAY_API_KEY, never printed; 1280 px "large" size; 429 back-off; Pixabay Content License).
  `tools/commons_fetch.py` back-off raised to (0, 20, 60) s. All files in `media/images/archive/`, credits in `credits.tsv`.
  Eyeballed: 63 good (50 Commons + 13 Pixabay). Deleted wrong Pixabay hits (dancer "Dead Sea", Delft "Hebron", Budapest
  "Nazareth", Timna "Negev", stained-glass "Bethlehem", Bahá'í "Haifa", unconfirmed "Babylon") + weak c05_caesarea;
  renamed px_mount_tabor → px_jerusalem_panorama, px_jezreel_valley → px_dead_sea. Notes: c05_pilate_stone is a COPY
  (caption must say so); c05_western_wall is a June-1967 photo of the plaza being cleared — use in ch 15, not ch 5
  (ch 5 uses px_western_wall); c15_wall_1967 = Rubinger's paratroopers (PD-Israel on Commons, credit GPO/Rubinger).
  ⏳ Retry round running at hand-off (logs `fetch3.log`, `pixabay2.log`): eyeball every new file, delete wrong ones,
  clean credits.tsv (drop REJECTED/FAILED rows of keys that later succeeded), hard-link good ones into
  `public/stories/03_Israel/` (only c00_* are linked so far).
- ▶ PART 1 4K RENDER STARTED 2026-11-19 on the user's command:
  `node ../tools/render-parts.mjs IL-Film "Stories/03_Israel/media/videos/Israel-4K.mp4" --4k --only 1`
  (log `media/videos/render4k-p1.log`; part file `media/videos/parts/Israel-4K-01.mp4`, preview `Israel-Part1-4K.mp4`).
  After it: QC (`bash tools/qc_part.sh <preview> <sheet>`: 3840×2160, 150 s, ≈ −16.6 LUFS, peak < −1 dBTP, look at the
  sheet), music/SFX level check vs the voice, then 5 min GPU rest before any further GPU work (root rule).
- (done) Part 1 render command (from QuillAndKingdom/; Quill rule: parts straight to 4K):
  `node ../tools/render-parts.mjs IL-Film "Stories/03_Israel/media/videos/Israel-4K.mp4" --4k --only 1`
  then QC (`bash tools/qc_part.sh <preview> <sheet>`). If the user wants a 720p review first: `--720 --only 1`.
- ✅ PART 1 4K DONE + QC PASSED (2026-11-20 00:14): `media/videos/Israel-Part1-4K.mp4` 3840×2160, 30 fps, 150.0 s,
  −16.3 LUFS, peak −4.2 dBTP; music+SFX median 28.2 dB under the voice in speech, loudest cue 20.6 dB under speech level
  (mix = voice gain-matched + residual, 400 ms RMS); freezedetect hits at 76.7 / 112 / 134.6 s are talking-host close-ups /
  a host card (mouth + arm move) — OK; contact sheet `qc1.jpg` clean.
- ▶ USER'S LOOP (2026-11-20): "render part N → QC → if pass start N+1 render → prepare N+2" (5 min GPU rest after each
  render). Prepare each part (shots + dense stills + fixes, `ready.txt`) while the previous part renders.
- ✅ PART 2 PREPARED (ch01 beats 39–69, to 5:28): kit.ts new places (thebes, ashkelon, ashdod, taanach, yokneam, aruna,
  troy, hattusa, ugarit) + regions `philistia`, `highlands`; archive c01_merneptah (+ hi box on line 27), px_karnak,
  px_jezreel (Megiddo ruins) hard-linked to public/. Shared-kit changes (no effect on earlier films' rendered parts):
  `film.tsx` number cards no longer comma-group years (< 10,000 without a comma in the source); `sets.tsx` coast set
  `bare: true` = shore without Acre's town (Sea Peoples). Dense stills 2 s → fixes (road labels inside the clamped
  valley view, ropes to the kings' outer hands, collapse map on il-west, bare coast, gold village pulses) → recheck clean.
- ▶ PART 2 4K RENDER STARTED 2026-11-20 ~00:37 (`tools/part_loop.sh … 2`, log `media/videos/render4k-p2.log`, QC → qc2.txt).
- ✅ PART 3 SHOTS WRITTEN + dense stills fixed (2026-11-20): `shots/ch02.ts` (beats 70–93), kit.ts `kIsrael`/`kJudah`,
  `dan`, `samaria`; c02_kurkh + c02_aleppo_codex hard-linked. Remaining: full-size pose stills, then ready.txt + render
  after Part 2 QC. Session stopped here for an account switch — see NEXT-SESSION.md "UPDATE 2026-11-20".
- ⚠ Archive retry (`commons_fetch.py archive-list3.tsv`) was still running at 00:16 (pid 5748, output buffered so
  fetch3.log is empty): when it ends, fix credits.tsv (c01_merneptah row still says FAILED although the file arrived —
  record its real Commons file + licence before the package).
- NEXT after the OK:
  1. Re-check the ch. 18 "as we record this" lines (review.md → "Re-check"), regenerate `voiceover script.txt` if edited.
  2. Voiceover (andrew-hd, `--wav`, rate 0) → `media/audio/voiceover.wav`; zero-length word check (France: `vo_post.py`,
     `vo-zero-check.json`); −16 LUFS copy hard-linked to `public/stories/03_Israel/voiceover.wav`; `tools/vo_beats.py` →
     `beats.json` / `words.json`; real chapter times into `chapters.txt`; fix the title's minutes.
  3. Own music (never reuse France/Russia beds): `tools/israelmusic.py` on top of `kathamusic.py` — ideas: oud + frame
     drum (ancient), Levantine modal strings (Ottoman / Mandate), a dark drone (wars, text cards), a quiet hopeful bed (ending).
  4. Maps: `public/maps/il-overview` (Levant: Nile delta → Euphrates), `il-near` (Jezreel / Megiddo close-up for the
     battles), `il-world` if needed; regions in `src/stories/israel/kit.ts` (Canaan city-states, Israel/Judah, Assyrian
     and Babylonian empires, Ptolemies/Seleucids, Hasmonean kingdom, Roman Judea, Crusader states, Mandate 1922,
     Peel 1937, UN 1947, Green Line 1949, 1967 lines, Oslo Areas A/B/C, Gaza 2026). Borders are approximate; Golan /
     East Jerusalem / West Bank shown as occupied/disputed on present-day maps (like Crimea in 01 Russia).
  5. Kit: hats/garments (Egyptian nemes, Assyrian, Roman, crusader, Mamluk, Ottoman fez/turban, keffiyeh, kippah,
     British pith helmet/peaked cap, 1948 fighters); sets (Megiddo tel + valley, Jerusalem Old City walls + Dome, desert
     /Masada, Tel Aviv dunes, kibbutz, Acre sea walls); look sheet → **wait for the user's look OK** before building.
  6. Archive list (Commons PD/CC only, framed, never full screen): Merneptah Stele, Tel Dan Stele, Kurkh Monolith,
     Siloam inscription, Lachish reliefs, Cyrus Cylinder, Arch of Titus menorah, Bar Kokhba coin, Madaba Map, Dome of the
     Rock, Hattin miniature, Suleiman's walls, Acre 1799 print, Herzl (Basel), Balfour letter, Allenby at Jaffa Gate,
     Tel Aviv seashell lottery (Soskin), Ben-Gurion 14 May 1948, Sadat–Begin–Carter, Rabin–Arafat 1993 (US gov PD).
     Real photo first for named people (root rule). No graphic war photos; the gravest beats (1099, Holocaust, 1948
     villages, 7 October, Gaza) are TEXT CARDS (VIDEO-RULES §4).
  7. Part 1 (0:00–2:30) → stills check → 4K part loop → package (5 title/thumbnail pairs, community cards, etc.).
