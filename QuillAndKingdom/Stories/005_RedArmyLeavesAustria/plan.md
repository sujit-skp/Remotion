# 005 The Red Army leaves Austria - plan and status

RESUME HERE: **FILM FINISHED 1 Jan 2027, 19:53.** `media/videos/4 Austrians Flew to Moscow in 1955. The Red Army Went Home.mp4`: 1080p, 40:24, whole-film QC PASS, 63 archive photos. Package.md, 3 thumbnails and 4 community cards done. Parts, voice and Flow originals deleted (user OK). The yellow water stays (user). Open: upload.
The user also downloads photos by browser into `C:/Users/Sujit Prasad/Downloads/DevKathaHQ` (copy them from there, never move): they get their key names in `media/images/archive`.
**Never render a part before its archive photos are in it (user, 1 Jan 2027).** If a part's photos are missing: find them first, and tell the user if none exist.
**User is out (1 Jan, 16:56): "do not wait for me, render as many as you can with archives".** A failed QC or a fault in a finished part: note it under "FIX BEFORE THE JOIN" (part, m:ss, what, picture) and go on with the next part. Do not re-render finished parts without the user.

## KNOWN FAULT (left by the user's choice)
- Part 11, 1:38-1:46 (film 26:38-26:46): the water in the two raised glasses is yellow (`holdR="glass"` is a beer glass). Picture: `media/images/preview/fault-26m45s-yellow-water.jpg`. Fix = `holdNode` with a blue `Glass` as in `community.tsx`, render Part 11 again (6 min), join again (24 min).

## Next steps, in order
1. Photos (network only, may run during a render): `python -I -X utf8 tools/commons_fetch_fast.py Stories/005_RedArmyLeavesAustria/archive-list.tsv Stories/005_RedArmyLeavesAustria/media/images/archive` (background). It keeps files already there. **Only ONE Commons script at a time**: two at once got a 10-minute block. Commons asked for a wait until about 16:55. Then hard-link: `ln -f <archive files> public/stories/005_RedArmyLeavesAustria/img/`, and LOOK at every new photo before using it.
2. Part 1 photos, in `shots/c1.tsx` and `c2.tsx` (same pattern as `d(38, ... <Photo .../>)`): Schärf (`scharf1961.jpg`) at b8, with the drawn scene with his son starting at b9; the Enns bridge (`ennsbridge.jpg`, caption "THE BRIDGE OVER THE ENNS, TODAY") at b17; the memorial (`memorial.jpg`) at b24, keep the 17,000 figure on it; Soviet soldiers near Vienna (`kitchen1945.jpg`) at b25. Then stills, `render-part.sh 1`, QC, 2 min GPU rest.
3. Part 2 (150-300 s, b31-b63) is written (`c2.tsx`, `c3.tsx`) but its stills are NOT checked yet. Use `declposter.png` at b42. Stills -> fix -> join check -> render -> write c4 meanwhile.
4. Parts 3-17: write one part ahead, never more. Each part: stills, fix, join check, render, QC, 2 min GPU rest. Every part gets photos (list below).
5. `join.sh` -> film QC -> rename to `4 Austrians Flew to Moscow in 1955. The Red Army Went Home.mp4` -> fill `@CREDITS@` in `Package.md` from `media/images/archive/credits.tsv` -> 4 community cards (pattern `kaliningrad/community.tsx`) -> ask before deleting parts, voice and Flow originals. Commit only when the user asks (nothing of 1 Jan is committed yet).

## Parts
| Part | Time | State |
|---|---|---|
| 1 | 0:00-2:30 | **QC PASS 16:59** with photos (Schärf, river Enns, memorial, field kitchen, Vienna 1945) |
| 2 | 2:30-5:00 | **QC PASS 17:07**, photos: Heldenplatz, declaration poster, Figl, Mauthausen |
| 3 | 5:00-7:30 | **QC PASS 17:16**, photos: battalion1945, raab1961, fitts1951, idcard, idcard1945 |
| 4 | 7:30-10:00 | **QC PASS 17:26**, photos: vie1226, vie1389, vie1182, usis1955, pump |
| 5 | 10:00-12:30 | **QC PASS 17:35**, photos: care1946, linz, baden |
| 6 | 12:30-15:00 | **QC PASS 17:44**, photos: peach2, berlinwall, care1946 |
| 7 | 15:00-17:30 | **QC PASS 17:54**, photos: renner, renner1919, olah1964, gulagcamp, vladimir, lubyanka1961 |
| 8 | 17:30-20:00 | **QC PASS 18:03**, photos: donskoye, stalingeorgia, raab1961, figl1958, berlin1954 |
| 9 | 20:00-22:30 | **QC PASS 18:12**, photos: molotov, figlplane1952, khrushchev1955 |
| 10 | 22:30-25:00 | **QC PASS 18:22**, photos: spinnerin, spinnerin2, il14b, raab1961, figl1952, scharf1961, kreisky1963 |
| 11 | 25:00-27:30 | **QC PASS 18:31**, photos: bulganin, molotovpinay, oilfield |
| 12 | 27:30-30:00 | **QC PASS 18:41**, photos: ministers1955, belvedere2, vranitzky, stvhofburg |
| 13 | 30:00-32:30 | **QC PASS 18:50**, photos: stvhofburg, signatures, wrneustadtb |
| 14 | 32:30-35:00 | **QC PASS 19:04**, photos: stationplaque, cl2983, adenauer1955 |
| 15 | 35:00-37:30 | **QC PASS 19:14**, photos: memorial, porkkala, bp1956bridge, nagy, tank1956, the four men, figlgrave, kreisky1963 |
| 16 | 37:30-40:00 | **QC PASS 19:23**, photos: gasstation, wotruba, wotruba2, wotruba3, ottplatz, donskoye |
| 17 | 40:00-40:24 | **QC PASS 19:27**, photo: ennsbridge |

## Archive photos, planned per part (names = keys in `archive-list.tsv`; more candidates in `archive-found.txt`, scan tool `tools/commons_scan.py`)
| Part | Photos |
|---|---|
| 2 | heldenplatz1938, declposter, figl1952 (Figl is the man with glasses facing us, right of the middle), mauthausen |
| 3 | raab1961, battalion1945, vienna1945, idcard (b90, the real pass in four languages) |
| 4 | care1946 (hunger, b95), pump (oil, b121) |
| 5-6 | still to find: Linz, Baden, Marshall Plan; usis1955 |
| 7 | renner (b190), olah1964 (b201) |
| 8 | vladimir (prison); to find: Lubyanka |
| 9 | stalindead, pravda1953; to find: Molotov 1954 |
| 10 | khrubulg |
| 11 | kreisky1963, raab1961, scharf1961 |
| 12 | bulganin |
| 13 | signatures (the real seals), treatypainting, ministers1955; to find: Belvedere |
| 14 | to find: Wiener Neustadt station |
| 15 | memorial, adenauer1955 |
| 16 | porkkala, nagy, hungary1956, tank1956, tank1956b |
| 17 | gasstation, ottplatz, ennsbridge; to find: Wotruba Church |
No free photo of Ottillinger or of the four in the jeep was found (agency pictures): keep them drawn, unless the user supplies some.

## Done
- 3 thumbnails (`media/images/thumbnails/`, T1 recommended; code `src/stories/painted-thumbs.tsx` A1-A3). `Package.md` drafted (only `@CREDITS@` is open).
- `topic.md`, `research.md`, `review.md`, hook 71, script 7,105 words, 17 chapters.
- Voice FINAL: `media/audio/voiceover.wav`, 40:20, -16.6 LUFS, all doubtful words proven. Don't run `vo_parts.py` again: it overwrites the mastered WAV (`voiceover.raw.wav` = before mastering).
- Music: 17 loops (`tools/austriamusic.py`), linked into `public/.../bgm`. Maps `at-aut`, `at-wien`, `us-europe` + `outline-austria-eras.json` (`tools/austria_regions.py`).
- Code `src/stories/austria/`: kit, maps, cast, figure, props, sets, draw (scene engine), film, entry, look, shots c1-c3.

## Learned on 1 Jan
- The shot that crosses a part's end needs at least one shot after it, or its camera runs at the wrong speed (join JUMP). `austria_cues.py --covers` checks it now. b93 keeps `z: [1, 1]` for this reason.
- Tags with the same x/y now replace each other (sc in draw.tsx).
- The Commons search often answers "too busy": that looks like 0 hits. Use short searches with retries.

## Commands (from QuillAndKingdom/)
- `bash tools/austria_check.sh` (word cues + types). `bash tools/austria_sheet.sh sheet <part>` (contact sheets), `... at 12.5,40 [part]` (full size; with a part number also the join check). Output: `C:/Users/Sujit Prasad/AppData/Local/Temp/atq`.
- Render: `bash Stories/005_RedArmyLeavesAustria/render-part.sh <N> && sleep 120` in the background (about 6 min). Lines with times: `python -X utf8 tools/austria_cues.py --lines <from s> <to s>`.

## How the scenes are written
- Same engine as 004: read "How the scenes are written" in `../004_KaliningradWhereDidEveryoneGo/plan.md`. Shot list `shots/index.ts`: import the new chapter and set NEXT_BEAT.
- New sets: Wien (`era` ruin | fifties | now | snow | night, `wheel`, `flags`), Enns (`now`), Niche, Ministry, Court, Oil, Flight, Cabin, Guest, Banquet, Kreml, Belvedere, Marble, Memorial, Wotruba, Chamber, Smoke. Props: Jeep + Riders, Sedan, Gramophone, Glass, Carafe, Derrick, Barrel, Plane, Wagon, Stretcher, Treaty, Pass, Price, Club.
- `Ministry` is the Austrian office (the 003 Office has a Soviet star); `Kreml` is the meeting room (the 003 KremlinRoom shows Finland's map). Riders sit in the jeep only inside `<Riders>`.
- A big head in front of the niche looks like it wears a tall hat: show Margarethe in `Cell`, or small inside the niche (s about 1.05).
- People who are "not there" = the figure at 20-50% opacity, not `ghost` (that is a white blob). Two zone colours on top of each other mix: colour the other zones instead of laying one over `aut`.
- Map names: size 76-84. Two tags with x/y must not overlap (width = letters x size x 0.8). German steel helmets: never set `hatStar`.
- Rape, camps, executions, the murdered Jews: candle cards, no host, no jokes.
