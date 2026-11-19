# 02 France — message for the next session (written 2026-11-19 13:50, before a laptop restart)

> **UPDATE 2026-11-19 ~19:00: FILM COMPLETE.** All 18 parts rendered; `media/videos/France-4K.mp4` joined + QC passed
> (3840×2160, 43:34, −16.7 LUFS, peak −3.7). Thumbnails France-Th1–4 + Thumb-5–7 done. Nothing left to render; only the
> open items below (politics lines check, commit when asked). The steps further down are history.

Say **"continue France"** and pick up here. Read `QuillAndKingdom/CLAUDE.md`, then this file, then `plan.md` → "Status".
Run every command from `QuillAndKingdom/`.

## Where we are
- **Film:** "The Entire History of France in 43 Minutes" (thread: why do the French keep tearing down the people who rule them?).
  Voiceover 43:30, own music, **all 18 parts written and stills-checked** (462 shots, `src/stories/france/shots/ch00–ch17.ts`;
  archive share 13.3%, rule ≥ 12%).
- **4K renders:** Parts **1–7 done, QC passed** (`media/videos/parts/France-4K-01…07.mp4`, previews `France-Part1…7-4K.mp4`,
  QC files `qcN.txt` / `qcN.jpg`). Part 8 was stopped at its start for the restart; its partial files are deleted.
- **Package:** `Package.md` done (5 title + thumbnail pairs, description 4,740 chars, tags, pinned comment, 20 comments + 20
  replies, community post). Thumbnails `media/images/thumbnails/France-Thumb-1…4.png` (8K) and community cards
  `media/images/community-post/card1–4.png` (2160²) done and checked.

## Do next: render Parts 8–18 (user rules: one part at a time, QC, then 5 min GPU cool-down)
1. Batches of at most 3 parts (background jobs stop after 2 h):
   `bash tools/part_loop.sh FR-Film Stories/02_France/media/videos/France-4K.mp4 Stories/02_France/media/videos 8 9 10`
   then `11 12 13`, `14 15 16`, `17 18`. Leave 5 minutes between batches too (GPU rest).
   The script renders each part, checks size/duration/loudness/peak, and stops on a failure. Look at every `qcN.jpg`.
2. To stop cleanly between parts: `touch Stories/02_France/media/videos/STOP`.
   **Never kill the loop's `sleep`** — that skips the cool-down and starts the next part immediately (happened today).
   If a part dies mid-render: delete `parts/France-4K-NN.mp4`, `parts/France-4K-frames-NN`, `parts/France-4K-NN-audio.wav`
   and re-run that part.
3. Part 18 makes render-parts join the whole film → `media/videos/France-4K.mp4` (no per-part preview for 18).
   Then: `bash tools/qc_part.sh Stories/02_France/media/videos/France-4K.mp4 $TEMP/qc-film.jpg` (expect 3840×2160, ~43:34,
   about −16.7 LUFS, peak < −1 dBTP), check the title's "43 Minutes" against the real length, and report to the user.
4. Keep `plan.md` → "Status" current; post a short update about every 15 minutes.

## Open items for the user
- ❗ Re-check the "as we record this" politics lines (budget fight, tax plans voted down, election spring 2027) before publishing — true on 5 Nov 2026.
- Delacroix's *Liberty Leading the People* (bare-breasted allegory) appears at 27:58 — classic art, not in thumbnails/cards.
- Nothing is committed yet (the user commits when asked).

## Changed this session (for reference)
- Kit: hat `periwig` (courtier wig, no crown); set `palace` (Versailles; `night` = cold castle); regions in `src/stories/france/kit.ts`:
  newFrance (world map, lon+360), vendee, empire1811, alsaceLorraine, siegeRing.
- `tools/commons_fetch.py`: 1280/960 px thumbnail fallback + short back-off. Commons throttles (429) small originals; large
  originals via `/thumb/…/1920px-` work. Find large copies with a search that lists sizes (see plan.md).
- New tools: `tools/part_loop.sh` (4K part loop with QC gate, cool-down, STOP file).
- Images fixed: Marie Antoinette (à la Rose), Tennis Court Oath (Carnavalet, CC0), de Gaulle (OWI portrait), plus honest captions
  (Flanders trench, Dien Bien Phu map, Fontainebleau hat). Credits in `media/images/archive/credits.tsv`.
