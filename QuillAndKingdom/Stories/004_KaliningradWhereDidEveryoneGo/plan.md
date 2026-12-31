# 004 Kaliningrad - plan and status

RESUME HERE: **FILM FINISHED 31 Dec 2026, 21:36.** `media/videos/Kaliningrad Was German for 700 Years. Where Did Everyone Go.mp4`: 1080p, 40:09, whole-film QC PASS. Package.md, 3 thumbnails and 4 community cards done. News lines re-checked 31 Dec.
CLOSED 31 Dec 2026: the user chose to leave the grinning old man (Parts 3 and 4) as it is. Parts, voiceover and Flow originals deleted, code committed. A re-render would need a new voiceover. Open: upload (re-check the news lines at 39:10 if it is much later).

## Done
- Thumbnails: 3 finals in `media/images/thumbnails/` (T1 AllGone is the recommended one), cutouts in `cutouts/`. Code `thumbs.tsx`.
- `research.md` (every claim -> source), script 7,081 words (`script-tagged.txt` is the source; `make_scripts.py` makes the other two), hook 74, `review.md`.
- Voiceover FINAL: `media/audio/voiceover.wav`, 40:04, -16.9 LUFS, peak -1.8. FILM = 2409 s = 72,270 frames = 17 parts (the last one is 9 s). Don't run `vo_parts.py` again: it overwrites the mastered WAV.
- Music: 17 loops (`tools/kaliningradmusic.py`), linked into `public/.../bgm`.
- Maps `kg-balt`, `kg-prus`, `kg-lag`, `kg-city` + `outline-kaliningrad-eras.json` (`tools/kaliningrad_regions.py`, `tools/smooth_sea.py`).
- Code `src/stories/kaliningrad/`: kit, maps, cast, figure, props, sets, draw (scene engine), film, entry, look. Look sheet checked, looks good.
- Shots: c1-c17 complete (491 beats), all checked with stills before their render.

## Parts (update after each one)
| Part | Time | State |
|---|---|---|
| 1 | 0:00-2:30 | **QC PASS** 31 Dec 18:40 (6 min) |
| 2 | 2:30-5:00 | **QC PASS** 31 Dec 18:49 |
| 3 | 5:00-7:30 | **QC PASS** 31 Dec 19:00 |
| 4 | 7:30-10:00 | **QC PASS** 31 Dec 19:11 |
| 5 | 10:00-12:30 | **QC PASS** 31 Dec 19:21 |
| 6 | 12:30-15:00 | **QC PASS** 31 Dec 19:31 |
| 7 | 15:00-17:30 | **QC PASS** 31 Dec 19:40 |
| 8 | 17:30-20:00 | **QC PASS** 31 Dec 19:50 |
| 9 | 20:00-22:30 | **QC PASS** 31 Dec 19:59 |
| 10 | 22:30-25:00 | **QC PASS** 31 Dec 20:09 |
| 11 | 25:00-27:30 | **QC PASS** 31 Dec 20:18 |
| 12 | 27:30-30:00 | **QC PASS** 31 Dec 20:28 |
| 13 | 30:00-32:30 | **QC PASS** 31 Dec 20:37 |
| 14 | 32:30-35:00 | **QC PASS** 31 Dec 20:47 |
| 15 | 35:00-37:30 | **QC PASS** 31 Dec 20:57 |
| 16 | 37:30-40:00 | **QC PASS** 31 Dec 21:06 |
| 17 | 40:00-40:09 | **QC PASS** 31 Dec 21:09 |


## Known faults in finished parts (show the user at the end, table + picture; never re-render without their OK)
- Parts 1-4: the old man's and the professor's full white beard reads as a wide grin. It hurts in the sad scenes: Part 3 2:12-2:18, Part 4 0:12-0:20, 1:33-1:40, 1:44-1:52. Harmless in Part 1 0:01 + 1:58, Part 2 0:28 + 1:41, Part 3 0:02-0:08. Fixed in the cast from Part 5 on.

## Next steps, in order
1. Part 1: PASS? If not: delete a stale `media/videos/render.lock`, then `bash Stories/004_KaliningradWhereDidEveryoneGo/render-part.sh 1 && sleep 120` (background, about 9 min).
2. Photos: DONE, 58 linked into `public/.../img` (11 not free or missing). `castle1945` is a model/painting, not a photo: do not use it as one.
3. Part loop (one part ahead, never more; QC each; 2 min GPU rest): stills -> fix -> join check -> render N -> write N+1 meanwhile.
4. After Part 17: `join.sh` -> film QC -> rename to `Kaliningrad Was German for 700 Years. Where Did Everyone Go.mp4` -> Package.md -> 4 community cards (pattern `finland/community.tsx`).
5. At the end ask the user before deleting parts, voiceover and the Flow originals (`Downloads/DevKathaHQ/004_KaliningradWhereDidEveryoneGo`). Run `node tools/flow-load.mjs --reset` (repo root) once.

## Commands (from QuillAndKingdom/)
- Stills made easy: `bash tools/kaliningrad_sheet.sh sheet <part>` and `... at 12.5,40 [part]` (full size, tiled; with a part number also the join check). Output in `%TEMP%/kgq`.
- More rooms and props: `rooms.tsx` (Gau, Cinema, Wolf, Baby). On `lag` maps never draw `eprussia` (it covers the lagoon): use `area(LAGOON, …)`, `SPIT`, `POCKET` from kit.ts.
- Lines with times: `python -X utf8 tools/kaliningrad_cues.py --lines <from s> <to s>`
- Checks (cues + types): `bash tools/kaliningrad_check.sh`
- Stills: `QK_ENTRY=src/stories/kaliningrad/entry.tsx node tools/check_stills.mjs KG-Check "<out>" <from> <to> 4` (20 s; look at every sheet_N.jpg); full size: `... "<out>" --at 12.5,40`, tile with `python -P -X utf8 tools/tile_stills.py "<out>" "<sheet.jpg>" 3`.
- Join check before Part N: `python -X utf8 ../tools/join-check.py <Kaliningrad-Part(N-1).mp4> <still at the part's first second>`.

## How the scenes are written (draw.tsx)
- `d(beat, note, {set, figs, tag, chip, big, say, back, front, over, z, f, host}, sfx)` = a drawn scene; `mp(...)` = map (camera is clamped), `card(...)`, `close(...)` = host. `wf(beat, "word", nth)` = time of a word (always write it literally, the cue checker reads it).
- Figure: `["cast key", x, "action", {s, f: -1, v: px per s, t: appears, from: slides in from x, out, act2: ["action", time], pose, holdR, star, ghost}]`. Every character does something. Feet y 1052, s about 1.3-1.5; keep 270 px between heads, `v` small (people walk into each other).
- Tags without x/y replace each other; with a chip they move right. Keep x/y tags apart: width = letters x size x 0.8.
- Sets: OldTown and Street (`mode` day | fire | ruin | snow | now, Street `soviet`), Cellar, Parlor (`empty`, `night`), Lagoon, Port (Steamer as child), Rails (`open`, `go`, `sign`), Ward, Farmyard, Woods, Tomb (`mess`, `words`), Cell, CourtRoom, Soviets (build | done | gone), Potsdam, Market; from Finland: Office (`desk={false}` + own desk), KremlinRoom, Archive, Concert, Siege.
- Props: Doc (`"_"` = the missing line), BridgeMap (`gone={[1,3]}` after the bombs and at the end; see "Bridges at the end"), Cart, Sledge, Boxcar, Steamer, Dog, Bowl, Washer, Bread, Loaf, NameTag, Sign, Cross, Accordion, Violin, Candle (darkest lines, no host, no jokes).
- Map `prus`: whole region fits at zoom 1; labels 58-66. Kaliningrad gold, Germany blue-grey, Soviets red, Poland violet, Lithuania orange.
- **Bridges at the end:** Euler's seven = `BRIDGES` 0-6. Bombs took two (index 1 and 3 on the map); two more were replaced by a road. The FIVE that remain by site: one north-Kneiphof, one south-Kneiphof, Kneiphof-other island, north-other island, south-other island = indices 0, 2, 4, 5, 6. The film says "seven, minus two = five, two more taken down later for a road, today there are five": the road runs on the same two sites, so keep 5 on the map and `path={WALK}` with `end="END"`; it starts on one island and ends on the other.
- LayoutGuard "SPILL: Seven Bridges" at 1:52.5 = the chapter tag sliding in, not a fault. The same may appear at every chapter start.
- Murder, camps, starving: no host, no jokes. Never mix 25,000 (city) and 102,000 (region).
- Known facts left out on purpose: see the end of `research.md`.

## Package
Written: `Package.md` (title 1 recommended, ai-content yes because of the painted portraits). Card code: `community.tsx`.
