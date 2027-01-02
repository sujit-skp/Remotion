# 1.1 What Life Was Really Like in Nazi-Occupied Norway (1940–1945) - plan and status

**RESUME HERE (2 Jan 2027, 12:20): FILM FINISHED.** 1080p, 38:06, whole-film QC PASS at 12:10 (`media/videos/qc-film.txt`), named after its title. `Package.md`, 4 community cards, `credits-full.md` and both thumbnails are ready.
**Decided by the user, 2 Jan 2027:** the small faults stay in this film, Part 10 stays without a host, commit it. Parts, single-part QC and the voiceover WAVs are deleted (standing rules): a new render would need a new voiceover.
**Faults left in the film:** 2:43-2:48 Quisling at the radio and 3:19-3:23 King Haakon (border of the scan), 15:01-15:04 (chapter card covers part of a tag). Both kinds are now caught before every render: `../../CLAUDE.md`, "Before every part render" 5.
**Open:** upload Monday 11 January, 3 PM Lisbon (or Friday 8 January?); read "Watch next" from YouTube again that day. `thumbnails/old-without-map/`, the `-clean.png` files and the Flow originals: ask before deleting.
Film = 2286 s = 68,580 frames = **16 parts** (the last one 36 s). Global part loop: render N, prepare N+1 (code only), QC, 2 min GPU rest, next. Never start a part before the one before has passed QC.
Nothing after commit 8ad46d6 is committed for this story. Due: **Monday 11 January 2027, 3 PM Lisbon time**. Title is fixed.

## Parts
| Part | Time | State |
|---|---|---|
| 1 | 0:00-2:30 | **DONE, QC PASS 09:24** (`media/videos/Norway-Part1.mp4`, 6 min for render + QC; picture sheet and key frames looked at) |
| 2 | 2:30-5:00 | **DONE, QC PASS 09:35**. Small fault seen: the king's photo at 3:19-3:23 shows a strip of the scan's black edge on the right (tell the user, never re-render alone) |
| 3-7 | 5:00-17:30 | **DONE, QC PASS, all joins smooth** (10:21). Part 7, 15:01-15:03: the chapter card covers part of the tag "PETTER MOEN, ABOUT FORTY" (tell the user) |
| 8-16 | 17:30-38:06 | **DONE, QC PASS, all joins smooth** (11:43). Part 10 has NO host (arrests and deportation): ask the user if that is fine |

Loop since Part 6: `bash tools/norway_next.sh <N>` in the background = render + QC N, 2 min GPU rest, sheets of N+1. Then look at qc<N>.jpg and `$TEMP/noq/p<N+1>/sheet_*.jpg`, fix, `norway_sheet.sh at <s,...> <N+1>` (first second exactly (N)x150 for the join check), `norway_next.sh <N+1>`, write N+2 after `norway_sheet.sh bundled <N+1>`.
No bottom tags in the first 4 s of a chapter (the chapter card sits there). `Photo` has `crop` and `filter`.

## Commands (from QuillAndKingdom/)
`bash tools/norway_check.sh` (word cues + types) · `bash tools/norway_sheet.sh sheet <part>` / `at 12.5,40 [part]` (stills in `$TEMP/noq`, waits for the GPU rest) · `bash Stories/1.1NaziOccupiedNorway/render-part.sh <N>` ·
`python -X utf8 tools/norway_cues.py --lines <from s> <to s>`. 18 chapters = `chapters.txt`, the 56 small stories = `stories.txt`. Music: `tools/norwaymusic.py` (18 beds). Maps: `no-all`, `no-east`, `no-fjord`, outlines `tools/norway_regions.py`.
Thumbnails redone with a map (user, 2 Jan); the old pair is in `thumbnails/old-without-map/` (delete when the user says so). Photo `lebensborn` is not used (undressed babies), `lebensborn2` is.

## State
1. **Photos:** list and notes in `photo-notes.md`. Commons gives about 11 files, then asks for a 10-minute pause (the tool waits by itself).
2. **Names test line:** `media/audio/names-test.wav` (1:31), for the user to hear. Spellings in `say.json`. Two aliased names side by side break the word timings, so such pairs need ONE whole-name alias ("Gerda Tanberg", "Lise Børsum").
   A name the user wants changed: edit `say.json`, run `vo_parts.py` (voices all parts again), `vo_post.py`, then master again (below).
3. **Voiceover:** `media/audio/voiceover.wav`, Andrew HD at 1x, **38:02**, mastered to -16.4 LUFS, peak -1.5 (`voiceover.raw.wav` = before mastering). Don't run `vo_parts.py` again without mastering afterwards:
   `ffmpeg -i voiceover.raw.wav -af "volume=7.2dB,alimiter=limit=0.8:attack=4:release=60:level=disabled:latency=1" -c:a pcm_s16le -ar 48000 voiceover.wav`. All 6,874 script words have timings, and the whole file was checked with speech-to-text (`tools/vo_full_check.mjs`, result in `vo-test/full.txt`): no word is missing, the differences are names, numbers, spellings and small sound-alikes. 38:02 is under the 40-minute rule: the user decides (add about 370 words, or accept).
4. **Look sheet:** 63 full-size pages and 7 overview sheets in `media/images/look/`. Every page was checked at full size on 2 Jan and about 40 were fixed (Blücher in the water, propeller planes, blackout blinds, Telavåg on land, fir trees standing in the ground, hands that meet, page 40 no longer shows Knut Rød).
   Again: `node tools/look_pages.mjs src/stories/norway/look-entry.tsx NO-Look <out folder> --scale 1 [page numbers from 0]`.
5. After the OK: parts 1, 2, 3 ... one ahead, QC, 2 minutes of GPU rest (global rules). Copy the set-up of `src/stories/austria/` (kit, maps, film, entry, shots) and `tools/austria_*.{sh,py}`; own music (`tools/norwaymusic.py`).
6. Chapters: 56 stories are too many for the description; group them, keep the small ones on screen as paper-tape labels.
7. Package: "Watch next" = Kaliningrad or Austria (whichever is live), category Education, `ai-content: yes` (painted thumbnails), pinned comment asking for family memories of the war.

## Done on 1 January 2027
- **Script changes (3, all told to the user):** the statue stands with crossed arms, it does not crouch (stories 34 and 56); the tram story is now "There was a story that people told each other" (story 13). All open facts: table in `research.md`.
- `script-tagged.txt` (delivery tags) is the master: edit it, then run `make_scripts.py`.
- **Thumbnails:** `media/images/thumbnails/Norway-T1-They-Banned-This.jpg` (upload) and `Norway-T2-He-Isnt-German.jpg` (YouTube's test), 3840×2160, checked at 320 and 168 px. Code `src/stories/norway/thumbs-entry.tsx`.
  The `-clean.png` files, `cutouts/` and the Flow originals in `media/images/inbox/` are still there: ask the user before deleting.
- **Look sheet code** `src/stories/norway/`: `cast.tsx` (about 75 people), `props.tsx`, `sets.tsx` (Oslo, ordinary life), `sets2.tsx` (sea, arrests, cells, north, peace, today), `figure.tsx` (`F`, `Crawl`), `look.tsx`. Types OK.
  Kit additions in `src/kit/Bean.tsx`: hat `nisselue`, hair `shorn`, beret without a star (`hatStar: "none"`).
  The occupier's flag is red with a white disc and NO symbol (`occ`); no party emblems are drawn.
- New tools: `tools/commons_cats.py`, `tools/name_check.mjs` (how a Norwegian listener hears each name). 2 Jan: `name_check_line.mjs` (names inside a line), `vo_full_check.mjs` (whole voice against the script), `thumb_stills.mjs` (fast thumbnails).
- **Bazinga:** the 2 parked prompts are loaded in Flow (16:9). Only the labels in `prompts.txt` were changed so the loader can read them.

## Flow
The user may already have run the 2 Bazinga pictures: look in `BazingaReality/Stories/19.1InheritingAHoardersHouse/media/images/inbox/` and in `Downloads/DevKathaHQ/19.1InheritingAHoardersHouse/`.
The helper must run while Flow works: `node DevKathaHQ/tools/log_server.js` (background). When both pictures are in: `node tools/flow-load.mjs --reset`. Nothing else for Bazinga (parked).

## Rules that are easy to forget
Host in every part, not in every scene. Nothing about the murders or the camps is a joke. No photo of Ruth Maier. The women in the thumbnails are invented. Never say the statue has Ruth's face.
No scores of any kind. Bazinga is parked. Posting: Kaliningrad Sat 2 Jan, Austria Sun 3, Baltic Mon 4, Boxer Tue 5, Ottoman Wed 6, Iran Thu 7, all 3 PM Lisbon. Commit only when the user asks.

## Decisions by the user (1 Jan 2027)
One direction per channel; daily posting; one title and two thumbnails; "Watch next" link in every description; research first, no scores; posted media goes to `D:\Youtube`; Norway script version 3 approved.
