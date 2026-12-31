# 003 Why Didn't Stalin Just Take Finland? - plan and status

RESUME HERE (handover, 31 Dec 2026; the user asked for a new session after Part 10)
- **State (31 Dec 2026, 14:46): FILM DONE.** `media/videos/Why Didn't Stalin Just Take Finland.mp4`, 1080p, 41:31, film QC PASS (`qc-film.txt`). All 17 parts PASS, Part 2 re-rendered. Package.md, 4 community cards done.
- **Thumbnails (31 Dec):** 3 finals, `Finland-T1-NotThisOne`, `T2-TooExpensive`, `T3-WhyStop` (JPG, 3840x2160), painted Flow portraits as plain cutouts in `thumbnails/cutouts/`; why this look: `thumbnail-research.md`.
- **CLEANED (31 Dec, user's OK):** parts, voiceover WAV, Flow originals and per-part QC files deleted. Fixing a part now needs a new voiceover.
- **OPEN:** upload.
- Known and accepted by the user: Part 9, 2:08-2:13, map of 22 June 1941 (gap in Germany's east, eastern Poland grey). The corrected version is only in the code.

### The loop (all commands from QuillAndKingdom/)
1. Lines with times: `python -X utf8 tools/finland_cues.py --lines <from s> <to s>`
2. Write the shots in `src/stories/finland/shots/cN.tsx` (one file per chapter, imported in `shots/index.ts`), then move `NEXT_BEAT` to the first beat without a shot. It must start at or after the part's end + 1 s; check with `python -X utf8 tools/finland_cues.py --covers <part>`. A shot that starts before the part's end must be final.
3. Quick checks (4 s): `bash tools/finland_check.sh`
4. Stills with the layout guard (15 s): `QK_ENTRY=src/stories/finland/entry.tsx node tools/check_stills.mjs FI-Check "<out dir>" <from> <to> 4`, look at every sheet; full size: `... "<out dir>" --at 12.5,40`
5. Join check: `python -X utf8 ../tools/join-check.py media/videos/Finland-Part<N-1>.mp4 <still at the part's first second>` (story folder in front of the mp4 path)
6. Render + QC + rest, in the background: `bash Stories/003_WhyStalinDidNotTakeFinland/render-part.sh N && sleep 120` (5-9 min). One GPU job at a time; write the next part meanwhile (code only). Exactly one part ahead.

### Learned while building
- Never use `kind: "archive"` (our linked bundles have no file list, it falls back to a text card): use `Photo` / `Pics` / `Snap` from `draw.tsx`, `host={false}` for sober ones.
- Helpers in `draw.tsx`: Talk (Kremlin table), Bureau (Zhdanov), Pres (president's study), Reading (archive), Cabinet, Shelf, Candle (gravest lines), Crack, Fence, Stamp, Words (quotes), Big, Tag, Chip, Narrator (host). In shot files: `Hand` (cards, c3), `Cake`/`Loaf` (c4), `Fausts` (c12). Map shorthands in `kit.ts`: reg, sreg (close-ups), city, name.
- Map labels: work out the visible range first (half width = map width in degrees / zoom / 2); most guard findings were labels at the edge. Isthmus map: Leningrad (59.94) needs a centre latitude of about 60.3 or less.
- Card `bars` with 3 bars needs a `caption` or it spills; `dots` draws people only.
- Photo captions follow the dates in `media/images/archive/credits.tsv`. Camps, the siege and the dead: no host, no jokes.
- `free` (c2) and `bluff` (c3) keep a still camera on purpose (they match finished parts).
- `../tools/join-check.py` now allows for normal motion before it calls a JUMP (tested on the real 2:30 jump).
- Chapter tag numbers start at 1 with "Twenty Miles"; that is how the engine counts, same as in the earlier films.

### Ideas for Parts 12-17 (threads to keep)
Four things on a scale (Ch 13: map, winter 1940, neighbors, a government that can sign; `Scale` prop) - the bill: Porkkala map `reg("porkkala")`, `ceded44`, Lapland photo - Zhdanov arrives in Helsinki (`Commission` set, `zhdanov44`) - "the music of the future" - three doors, the third one 1948 closed with ballots (`BallotBox`, `Banquet`, `Lecture` sets; photos leino, yya1948, yya_document, leino_protest) - Olympics 1952 (`Stadium`, photos soviet_team1952, nurmi_torch, olympic_flame) - last train (`BorderHalt`, `Wagon`, reparations photos) - Porkkala carriage (`Carriage` open 0->1, porkkala photos) - Kekkonen, Finlandization, Estonians and TV (`Flat`) - Ch 17: price tags again, stone field (`StoneField`, raate_field_of_stones), Kaustinen concert (`Concert`, `violin`), NATO flag (`Nato`), last picture: the empty parade.

Older notes:
- **ACTIVE again since 29 Dec 2026** (user: "create the story, download archives and proceed with voice over").
- Done: research (`research.md`), script (`Story Script.txt`, about 7,200 words, 17 chapters), review + hooks (`review.md`, `hooks.txt`), tagged voice script, voiceover, archive images. State of each and what is left: see "Status" below.
- Next: **look sheet shown to the user on 29 Dec 2026, WAIT for their OK** -> then scenes and part loop. Template: `src/stories/canada/`, 1080p. Maps, music and look sheet are done.
- Title (title.py): "Why Didn't Stalin Just Take Finland?" 94; "Why Stalin Never Took Finland" 90. Don't use "Why the Soviet Union Couldn't Conquer Finland" (small channels have it).
- Thumbnail still open: plain cutouts, map + arrows, few words (the user makes portraits in Gemini from prompts).

## How the script files work
- `script-tagged.txt` is the source: `{quiet}` / `{tense}` / `{wry}` / `{think}` set the delivery from that point on. `Story Script.txt` and `voiceover script.txt` are made from it and hold identical words: change all three together.
- `vo_parts.py` voices three parts at once and keeps a part whose text did not change; `vo_post.py` checks the word timings and writes `chapters.txt`.
- `say.json`: only six aliases. Tested with a Finnish speech recogniser: Azure says most Finnish names correctly from the real spelling (Paasikivi, Kuusinen, Viipuri, Hayha, Porkkala, Kaustinen), so don't respell them.

## Threads
Parade music ordered before the war -> band instruments captured on Raate Road -> the man who ordered it reaches Helsinki in 1944 -> the occupation plan Stalin turned down -> the Soviet team parades in Helsinki in 1952 -> the music is first played in Finland in 2001. Two men: Zhdanov and Paasikivi. Three doors: March 1940, summer 1944, spring 1948.

## Status (29 Dec 2026)
- Script: 7,195 words, 17 chapters, hook 79 (STRONG). Final.
- Voiceover: `media/audio/voiceover.wav`, 41:27, andrew-hd at 1x, mastered to -16.8 LUFS, peak -1.7. All 7,195 words have timings, no overlaps. The whole file was checked with speech-to-text: every word that did not match was a sound-alike, a number or a name.
- Timings: `voiceover.json`, `voiceover.srt`, `chapters.txt`. Running `vo_parts.py` again overwrites the mastered WAV: master it again afterwards.
- Archive images: 125 in `media/images/archive/` (list `archive-list.tsv`, licences `credits.tsv`), all looked at, all PD / CC0 / CC BY / CC BY-SA.
  - Best finds: `kallio_last_evening` (Kallio with Mannerheim at Helsinki station, 19 Dec 1940, the day he died there), `soviet_team1952` (the Soviet team in the stadium), `porkkala_last_train`, `mainila_journalists`, `tanner_terms`, `raate_field_of_stones`, `kuusinen_treaty` (Kuusinen stands far right; Zhdanov is in it too), `yya1948`.
  - Careful: `swedish_volunteer` is often sold as Hayha, it is not him. `helsinki_feb1944_fire` and `helsinki1944_univ` are February 1944, not 1939; `helsinki_shelter` is 30 Nov 1939. `yya1948` was retouched by Soviet officials. `evacuation3` is from Dec 1939, `half_mast1940` is 13 Mar 1940.
  - `motti1` and `raate_road` show dead soldiers: crop to the trucks or leave out. No free photo found yet: Stalin alone, the Baltic occupation in 1940, the 1945 trial.
- Maps: `public/maps/fi-*` (pact, east, nord, gulf, isthmus, waist, raate, karelia) and period borders `outline-finland-eras.json` (`tools/finland_regions.py`, source `border1939.json`). Code: `src/stories/finland/maps.ts`; send every map camera through `clampCam` (no empty strip at the edge) and use `solid()` in close-ups. Mannerheim Line, Raate Road and the Moscow demand line are approximate: say so or keep them schematic.
- Map credits for the description: "Sentinel-2 cloudless - https://s2maps.eu by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2017)" CC BY 4.0; NASA Blue Marble / GIBS; Natural Earth; 1939-44 borders after the map by Pighertle, CC BY 4.0.
- Music: 17 loops in `media/audio/bgm/` (`tools/finlandmusic.py`), one per chapter: parade, map, table, shots, suitcase, forest, snow, hammer, price, leaving, wrong, letter, file, visitor, ballot, stadium, played. -24 LUFS. The parade tune returns in snow, visitor, stadium and played. Our own tune, not Shostakovich's: never caption it as his.
- Look sheet: `media/images/look/` (6 overview sheets + 53 full pages). Code `cast.tsx`, `figure.tsx`, `props.tsx`, `sets.tsx`, `look.tsx`. Flags were compared side by side with Wikimedia Commons references. Hold the Soviet flag with `flag="su"` in `F`, never Bean's `flagSU` (it has no hammer and sickle). Ryti's letter on the prop is a paraphrase: don't present it as a quotation.
- Not started: scenes, thumbnail, Package.md.
