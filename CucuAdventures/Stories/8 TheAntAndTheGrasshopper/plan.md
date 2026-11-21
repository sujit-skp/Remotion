# Story 8 — The Ant and the Grasshopper: 100 Golden Berries

## STATUS: COMPLETE (2026-11-10, late) — film, Shorts, thumbnails, covers, pins, Package.md all delivered; not committed
- **Film:** `media/videos/AntAndGrasshopper-Film-4K.mp4` — the 8 part files joined losslessly (video copy, audio re-encoded AAC 192k), 3840×2160, 14:52.3, −19.9 LUFS, LRA 4.9, no clicks at the 7 joins, audio/video lengths within 30 ms; every part QC'd from its own file (probe, loudness, tiled stills, join frames); the last 2 s fade to black (picture, watermark, voice, music, SFX).
- **Shorts:** `media/videos/shorts/Short1-SuperBoing-4K.mp4` (22.1 s), `Short2-SleepyOwl-4K.mp4` (26.7 s), `Short3-Share-4K.mp4` (31.0 s) — 2160×3840, −14 LUFS; covers `media/images/thumbnails/Short-N-…-cover-8K.png` (4320×7680).
- **Thumbnails:** 4 × 8K (the user's art, watermark removed) + titles in `Package.md`. **Pins:** `media/images/pinterest/pin1–3.png` (1000×1500).
- **Package.md:** publisher format; 4 titles (title.py 98), description ~3,070 chars with 10 chapters, 15 tags, 3 Short sections (IG captions 1,916–1,922 chars), extras. Note: `ai-content: no` — the film is drawn in code; the 4 film thumbnails are the user's Gemini art (cartoon, not realistic), flagged to the user.
- Re-render anything: `node ../tools/render-parts.mjs AN-PartN "Stories/8 TheAntAndTheGrasshopper/media/videos/PartN-4K.mp4" --4k --gpu`, then re-join (concat demuxer, `-c:v copy -c:a aac -b:a 192k`); Shorts `bash shorts/make-shorts.sh [n]`; stills `npx remotion still src/ants.ts AN-Thumb1|AN-Cover1|AN-Pin1 …`.

## (history) RESUME HERE (end of session 2026-11-10)
**Status:** script, voiceover, characters, sets and **Part 1 are approved** by the user. Part 1 delivered in 720p (`media/videos/Part1-720p.mp4`) and rendered in **4K** (`media/videos/Part1-4K.mp4`, user asked for 4K on 2026-11-10 — see "Render" below; check the file exists and probes 3840×2160 before relying on it).
**Part 1 4K verified** (3840×2160, h264 + aac, 2:13.6, 211 MB, −19.8 LUFS, peak −5.7 dB). **Step 0 DONE** (2026-11-10): voiceover regenerated with the two Sunny & Pebble chants and re-linked; lines 0–32 kept their times (later lines move −0.01 s), 0 cut words, still 14:50.
**Part 2 BUILT** (2026-11-10) from the prepared plan: meadow widened to 4800, Sunny's entrance/stage/hops, berries 91–95, chant pills, Milo silent in the chant; dense stills checked (fixed: Sunny springing up in front of Milo → launch delayed until Milo has passed and moved to x 2330; Milo close-up and COUNT shot reframed so the whole wagon is in); SFX all measured OK (ding variants need their own volumes: ding 0.2, ding-synth 0.12, ding-synth1 0.1, ding-synth2 0.11, dingdong 0.12). The user asked for Part 2 straight in **4K** (no 720p review): `media/videos/Part2-4K.mp4` (comp `AN-Part2`) — check that it exists and probes 3840×2160 with sound; if not, re-run `node ../tools/render-parts.mjs AN-Part2 "Stories/8 TheAntAndTheGrasshopper/media/videos/Part2-4K.mp4" --4k --gpu`.
**Working mode (user, 2026-11-10):** build and render the parts **one by one**, each straight to 4K, and run a **quality check after each render finishes** (ffprobe 3840×2160 + audio, loudness, and stills pulled from the rendered file across the part: crops, overlaps, faces, props in hands, text clear of characters). Keep this plan updated after every step.
**Part 2 4K QC (first render):** pills overlapped the counter in the wide song shot and Sunny's antenna tips were < 60 px from the top → fixed (pills y 250/345/450, `SUNNY_CU` fy 495, `STAGE_ALL` fx 2980 so Milo's checklist stays in). Re-rendering `Part2-4K.mp4` with `--force`; QC it again when it finishes (probe, loudness, stills from the file, and the Part 1 → 2 join frame).
**Part 3 CODED** (2026-11-10, not yet stills-checked or rendered): side-view brook `BrookSide` + `ForegroundBush` (look stills `media/images/preview/set-08-brook-side.png`, `set-09-plant-wipe.png` — show the user), Ollie asleep (`BrookAsleep`: breathing, Zzz, "HONK-mimimi!" word, notes to his ear tufts), Milo walks onto the log and pushes (lean + slip), Pebble's twig, Sunny hops onto the log, pills One/Two/Three/La la hee hee. New Ollie props: `eyes`, `talk`, `tuft`, `wingUp`, `flap`, `breathe`. New SFX `ollie-snore` (90 s, synth snore). Positions: Pebble 4870 · Sunny bank 5180 / log 6110 · wagon 5470 · Milo bank 5770 / push 6300 · Ollie 6650 (s 1.15). Shots: `BRIDGE`, `PUSH`, `PEB_BANK`, `SUNNY_LOG` (extents in Film.tsx). `PART3_END = lineAt(45) − 0.06`, comp `AN-Part3`.
**Part 2 re-render QC PASSED** (3840×2160, 2:14.9, −19.6 LUFS, pills clear, Part 1 → 2 join frame matches).
**Part 3 stills-checked + fixed** (camera was clamped to the meadow width → now `BROOK2.W`; bridge shots lowered so feet/log show; meadow↔brook seam: brook sky starts at 4840 and its hills start at 4836 at the meadow's end heights, no left-edge outlines; Milo's push spot 6230; Pebble's twig points outward; SFX cues can have a length (4th value) — the snore plays 85 s at 0.25, fade-out at its end). Rendering `Part3-4K.mp4` (comp `AN-Part3`) → QC when done (probe, loudness, stills from the file, Part 2 → 3 join).
**Part 4 CODED** (not yet stills-checked/rendered): Ollie wakes (eyes one by one, beak talks), lifts his right wing, two berries roll onto the log and fly high into the wagon on "Ninety-six! Ninety-seven!" (counter 96, 97), Ollie flaps away; the crossing (`T_CROSS`, everyone at 110 px/s: Milo pulls the wagon by the pole, Pebble 150 px behind the wagon, Sunny hops 450 px ahead; the camera travels with Milo at z 1.15); chant pills (Milo silent); "Milo's foot gave a tiny little tap" → `MILO_TAP` + `Milo tap` prop. Shots `OLLIE_CU`, `COUNT2`, `MILO_TAP`; comp `AN-Part4`, `PART4_END = sectionCut(5)`.
**Part 3 4K v1 QC (2026-11-10): FAILED on framing** (probe 3840×2160 + audio, 1:26.3, −20.9 LUFS and the Part 2 → 3 join were fine). Found in stills from the file: Milo's hands touched the left edge of `BRIDGE` (his arms reach ~140 px either side, wider than the noted extents); the wagon handle and Sunny (on the bank) poked into `BRIDGE`; a sliver of Milo's arm showed in `SUNNY_LOG`; the 4420 meadow tree's trunk read as a stray post at the top of `PEB_BANK`; a "z" rose under the counter pill; the "HONK-mimimi!" word was cut at the right edge.
**Fixed:** Pebble's bank spot 4700, Sunny's 5020, wagon 5430, Milo 5730 · `BRIDGE` [1.132, 6127, 603] (the parked wagon fully in, Pebble + Sunny-on-the-bank out) · `SUNNY_LOG` fx 6485 · `PEB_BANK` [2.2, 4384, 760] · `Meadow farTree` hides the 4420 tree while the camera is at the brook (from "look" + 1.05 s to `PART4_END`) · the Zzz rise up and left of Ollie's head and fade by 80 % of the rise · HONK word centred 130 px left of Ollie.
**Part 4 dense stills + fixes:** the berries rest by Ollie's right foot (ox + 180/240, inside the new `BRIDGE`); `MILO_TAP` [1.6, 7739, 712] (Sunny's antennae clear of the counter, the whole wagon in). Entrances at the edges (Milo + wagon walking into `BRIDGE`, Pebble at Part 4's last frames, Ollie flying off past the counter) are moves, not holds. SFX check: all 16 Part 4 cues OK (scratch `sfxcheck.py`; run it with plain `python -X utf8`, not `-I`: numpy is a user package).
**Part 3 v2 + Part 4 4K QC PASSED** (2026-11-10): Part3-4K.mp4 3840×2160 + audio, 1:26.3, −20.9 LUFS; Part4-4K.mp4 3840×2160 + audio, 1:08.9, −19.8 LUFS; stills tiled from both files clean; joins 2 → 3 (still) and 3 → 4 (mid camera move, continuous) OK. **Part 5 BUILT** (2026-11-10): the tree set sits at world x + 8400 (`TX`; camera clamp `WORLD_W` = 10360; frames start at ≥ 8440 because the tree's sky covers the brook's last 80 px); a leaf wipe (`ForegroundBush` at TX + 30) on the travel. After Part 4 Milo walks on at 160 px/s (`miloCrossX`) and stops at `MILO_TREE_X` 9460 (`arrived()` stops all walk cycles); Pebble = Milo − 546 (8914), wagon 9160, Sunny 10060; Bramble s 0.55 on the right fork (9490, 310) with new props `glasses` 0..1 (slides head → nose on "Aha!"), `talk`, `look`. Gags: Sunny's banana lean (tilt −24°, leans toward the tree), Pebble topples over giggling (82°) in the wide shot. Colour game `TreeGame`: rings on blue/golden/red as named, pills "Point and say its colour!" / "Which one?" / "Golden!", gold burst; the leaf slide (bezier ribbon) carries the golden berry into the wagon → 98, the middle-branch berry arcs in → 99 (`T_B3`, counter + wagon count them; `BerryTree goldTaken / midTaken`). Everyone looks up at Bramble while he talks and at the 100th berry (gold ring) on lines 66–68. The sky blends to snowy twilight on line 69 (a second `BerryTree snow` layer faded in), Sunny shivers from then on. Shots: `TREE_WIDE`, `BRAMBLE_CU`, `PEB_TREE`, `MILO_TREE`, `SUNNY_TREE`, `BERRY_CU`, `SLIDE_SHOT`, `TOP_CU` (extents in Film.tsx). Dense stills checked + fixed (Pebble's fall moved before her close-up; Sunny's lean flipped; `SUNNY_TREE` / `PEB_TREE` reframed); SFX 13 cues all OK. Comp `AN-Part5`, `PART5_END = sectionCut(6)`.
**Part 5 4K v1 QC:** file fine (3840×2160 + audio, 2:15.8, −19.3 LUFS, stills clean) but the **Part 4 → 5 join popped Pebble ~30 px** (Part 4 was rendered with her own 110 px/s walk limit; Part 5 snapped her to Milo − 546). Fixed: after `PART4_END` she starts from her Part 4 position and catches up at 200 px/s (join stills match). **Part 5 v2 4K QC PASSED** (3840×2160 + audio, 2:15.8, −19.3 LUFS, 4 → 5 join matches, stills clean). 
**Part 6 BUILT** (2026-11-10): at the tree — `SUNNY_COLD` two-shot (Sunny shivers, breath puffs), Milo, the cheer with a 3-segment jump-power meter (9726–9794, between Milo and Sunny) and pills (Clap / One / Two / Three at 1480,250; "Super boing!" at 300,640 — clear of the jump path), then the jump (`sunny6`: crouch on the count, `T_JUMP` → `T_PEAK` fiddle-hand on the 100th berry (`PEAK6`), float back to 10060, toss into the wagon at `T100` → counter 100, golden burst, cheer). **Shiver Hill is now a side-view slope in the same world** (`SHIVER2` in sets.tsx, x 10360–14800: foot 10700, top 13500 at y 760 (−4.7°, low enough that Sunny's antennae stay under the counter), frost 11350, Sunny's rock 12100 (`rockH`), Cozy Hill door 13900; `ShiverPath`). The walk (`milo6X`, 165 px/s, follow-cam z 1.15 + a leaf wipe over the tree seam until the slip), the slip at the frost + slide back 160 (wagon shakes, feet spin, Milo leans), Sunny hops ahead to his rock (`SUNNY_ROCK`), the climb in beat steps (0.6 s, golden ripples under their feet, follow-cam z 1 never left of 11380, chant pills top-left), Sunny hops past the door to 14540, door flung open + Rosie (`Shiver6`), `TOP_WIDE`, `MILO_SMILE`. Wagon rotates on the slope (`rot` + pole anchor). Comp `AN-Part6`, `PART6_END = sectionCut(8)`. Dense stills checked + fixed (count pill used the first "three" → `wordAt(75, "three", 2)`; meter gate; pill placement; hill top lowered; seam wipe extended); SFX 17 cues all OK.
**Part 6 4K QC PASSED** (3840×2160 + audio, 2:21.7, −19.8 LUFS, 5 → 6 join continuous, stills clean).
**Parts 7 + 8 BUILT** (2026-11-10): scenes are joined by dives (`diveTo`: zoom about a point that drifts to the centre) with a warm flash at each switch: into Cozy Hill's door (`CozyMorning` → `Inside`), out through it (`Inside` → `Outside`, the hilltop), back in (`PART7_END`), and out through the round window (`NightEnd`, the night set). Inside (bakery set, 1920 wide): Rosie by the pantry, Sunny glimpsed through the open door (clipped to the doorway, sneezes, waves, walks away), Pebble + Milo, the "Say: Yes, share!" / "Say it!" pills; Milo runs to the door → outside: Milo comes out to 14080, Sunny turns, the knitted blanket on "Half of these berries", Rosie in the doorway with two steaming mugs (`OUT_WIDE`). Part 8 inside: Sunny in the armchair under the blanket (plays softly), Pebble on a leaf pillow (950), Milo in a new knitted nightcap (1500); `WINDOW_CU`, `SUNNY_IN` [2.0, 640, 720], `MILO_IN8` [1.75, 1371, 688]. Night: breathing glow round the moon + pills, the whispered song (soft pills), windows dim, the subscribe card, then **the last 2 s fade picture + watermark + voice + music + SFX to black** (`endFade`, `EndBlack`; `AntFilmW` now = watermarked film + EndBlack). The berry counter fades out at Part 8. Comps `AN-Part7` (`PART7_END = sectionCut(9)`), `AN-Part8` (to `FILM_SEC`). Stills checked + fixed (nightcap cut at the top, Pebble's feet cut, a mug over her hat); SFX 11 cues OK. Part7-4K rendered; Part8-4K rendering → QC both (probe, loudness, stills, joins 6 → 7, 7 → 8; Part 8's last 2 s black + silent).
**Thumbnails DONE** (2026-11-10): the user's 4 Gemini images (were `RefCharImgaes/th1–4.png`, removed after the move) cleaned of the sparkle watermark by reverse alpha blending (scratch `dewm.py`: alpha from th4's flat background, interior set to one constant 0.488, rim inpainted) → `media/images/thumbnails/art-N-clean.png` (hard links `public/ants/thumbs/art-N.png`) → `src/Ants/Thumbs.tsx` (`AN-Thumb1…4`, kids lettering where nobody stands) → 8K PNGs `thumb-1-let-him-in-8K.png`, `thumb-2-work-or-play-8K.png`, `thumb-3-look-out-8K.png`, `thumb-4-friends-share-8K.png`. Title pairings (title.py 98 each): 1 "Ant and Grasshopper | Should Milo Share 100 Berries? 🐜" · 2 "Ant and Grasshopper for Kids | 1 Song, 100 Berries 🎻" · 3 "The Ant and the Grasshopper | 100 Golden Berries 🐜" · 4 "The Ant and the Grasshopper | Bedtime Story, 100 Berries".
**Shorts BUILT** (`src/Ants/Shorts.tsx`, `AN-Short1…3`; scripts + VO json in `shorts/<short>/`, WAVs in `media/audio/shorts/<short>/`, hard links `public/ants/shortN.wav`; render `bash shorts/make-shorts.sh`): 1 Super boing (hook 73 STRONG, 0:22, the berry tree), 2 The sleepy owl (74, 0:26, the log bridge), 3 Should Milo share? (74, 0:31, the hilltop). Vertical camera over the film's own world, ground at the frame bottom (Short 3: bottom at y 880), sky continued above; close framings only (characters big); stamp words in clear bands; music ducked; watermark. Stills checked + fixed. Still to do for Shorts: render (after Part 8), QC, covers (8K, own design each), Package.md short sections.
**Next step:** QC Part7/Part8 → render the Shorts → QC → join the film (8 parts) → Package.md (titles above, description, Shorts sections, pins) → pins. (dive in through Cozy Hill's door at world x 13900, y 760; Rosie hovers at 14060 / 650; Milo 13560, wagon 13260, Pebble 13085, Sunny 14540). (the super jump + Shiver Hill). Part 6 note: the hook positions are Sunny's pad 8800 (tree-local 400), wagon 9120 (720), Milo 9700 (1300), Pebble 9880 (1480) — in Part 5 they stand at wagon 9160, Milo 9460, Pebble 8914, Sunny 10060, so in Part 6 walk them into place (Sunny hops to his moss pad) before the jump. (Done, kept for the record: QC both (probe, loudness, stills tiled from each file, joins 2 → 3 and 3 → 4), then build Part 5 (the berry tree) per "Parts 5–8" below.
(older note:) Parts 3 + 4 ("Parts 3 + 4 — prepared plan" below): first the side-view brook still for the user's OK, then build. Parts 2 and 3 meet at 268.56 (Milo marching right from 3700, camera `MARCH_TO_BROOK`).
(Older:) build **Part 2** exactly as in "Part 2 — prepared plan" below (section 3 "Sunny's Dandelion Stage", voice 2:14–4:29) inside the same film (`src/Ants/Film.tsx`), starting from Part 1's last frame. Then Parts 3–8 one at a time, each: build → dense stills (a frame every ~3 s) → fix → 720p review → user OK → 4K.
To pick up: `cd CucuAdventures` · Studio for this story only: `npx remotion studio src/ants.ts` · read this file, `Story Script.txt`, and `src/Ants/Film.tsx` (Part 1 is the pattern to copy).

## Part 2 — prepared plan (build exactly this; voice 2:14–4:29, lines 17–34)
**Step 0 — DONE 2026-11-10 (kept for the record):** the two chants that Milo must NOT sing are now `SUNNY & PEBBLE` in `Story Script.txt` (line 74 stump chant, line 104 brook chant — the narrator says "Milo didn't sing" / "his foot gave a tiny tap"; he joins in only on Shiver Hill). Group added to `cast.json` + `timing.ts`. **Regenerate the voiceover** (`node ../tools/cast.mjs "Stories/8 TheAntAndTheGrasshopper/Story Script.txt"`, only those 2 lines re-synthesise; lines before 4:12 keep their times, so Part 1 is unaffected — verify line 0–31 start times are unchanged), then **re-link** `public/ants/voiceover.wav` (cast.mjs writes a new file, the old hard link would keep the old audio), re-check pace / cut words / join-in gaps.
**World:** extend the meadow from 3600 to **4800 px** (the path carries on toward the brook; append to the hill/ground/path shapes beyond 3600 only, so nothing Part 1 showed changes).

**Positions (x-extents at the Part 1 sizes):** Sunny on the stump x 2600 → 2434–2766, top 234, feet 754 · Sunny on the ground → top 470, feet 990 · Milo stops at **3700** → 3585–3815, top 550, feet 990 (keeps marching from Part 1's 2354 at 140 px/s, arrives ≈ 143.2) · wagon at Milo − 300 = **3400** → 3304–3496, pole into Milo's left hand · Pebble walks on from ≈ 850 at 140 px/s and stops at **1750** (1680–1820) ≈ 140.0; later walks to **2150** (2080–2220) for the count.
**Why these numbers:** with Milo, the wagon and Sunny closer together, every close-up of a speaker cuts a neighbour in half. These gaps let each close-up hold its speaker fully and everyone else fully out.

| Voice | Line | Action | Camera [z, fx, fy] → frame x / y |
|---|---|---|---|
| 133.6 | (Part 1 end) | Milo marches on past the stump, Pebble walks in from the left | continue to `MARCH_ON` [1.3, 2200, 640] (arrives ≈ 134.8) |
| 134.1 | 17 NARR "Whoa! Look up in the sky!" | 134.6 Sunny springs up from behind the dandelion at 2850, arcs over the trees (peak feet y ≥ 600 → top ≥ 80), lands on the stump 140.4; spin + bow; dandelions puff seeds | `ENTRANCE` [1.0, 2620, 540] → 1660–3580 (Milo walks out of frame right by ≈ 142.5, Pebble walks in) |
| 140.63 | 18 SUNNY "Boing-a-de-boing!…" | plays + bounces on the stump | `SUNNY_CU` [1.8, 2403, 514] → 1870–2937 / 214–814 (wagon left 2938+ out, Pebble 1820 out) |
| 149.44 | 19 NARR describes Sunny | spin, bow; at "mushrooms wiggled" the mushroom at 3150 + dandelions wiggle | hold `SUNNY_CU`, at "mushrooms" → `STAGE_WIDE` [1.0, 2600, 540] → 1640–3560 (Milo out) |
| 161.87 | 20 PEBBLE "Look at Sunny jump!…" | Pebble's feet tap, she wiggles | `PEB_CU` [2.2, 1750, 760] → 1314–2186 / 515–1005 |
| 167.17 | 21 MILO "No time for dancing…" | Milo turns back, checklist | `MILO_CU` [1.93, 3994, 730] → 3496–4491 / 450–1010 (wagon right 3496 out) |
| 175.30 | 22 SUNNY "Tonight? Oh, Milo…" | plays; at "grasshopper hop" hops down to the ground at 2150 and dances | `SUNNY_CU`, then at "hop" → `STAGE_WIDE` |
| 187.96 | 23 MILO "I can't hop…" | Milo shakes his head, starts to march | `MILO_CU` |
| 195.47 | 24 NARR "Wait a second, Milo!…" | Milo stops and looks back; Sunny hops back up on the stump; the five leaves glow | `COUNT` [1.15, 2620, 570] → 1785–3455 / 100–1040 (Milo out) |
| 204.59 | 25 NARR "Let's count them…" | Pebble walks to 2150 | hold `COUNT` |
| 210.74 | 26 PEBBLE "One!… Five!" | on each word a leaf flips up and its berry floats into the wagon (plop + ding), counter 91 → 95 at the landing | hold `COUNT` (Pebble, Sunny, leaves, wagon all in) |
| 218.50 | 27 NARR "Now you count…" (+2.3 s) | big 1-2-3-4-5 numbers pop over the leaves, "Your turn!" pill | hold `COUNT` |
| 225.93 | 28 NARR "Yay! ninety-five…" | counter flash | hold |
| 232.15 | 29 SUNNY "Here's a song…" | plays; chant lines pop on screen one at a time (screen right, sky) | `SUNNY_CU2` [1.8, 2764, 514] → 2230–3297 (Pebble 2220 out, wagon 3304 out) |
| 240.08 | 30 PEBBLE "Again, Sunny! Again!" | bounces | `PEB_CU2` [2.2, 1991, 760] → 1555–2428 |
| 243.14 | 31 NARR "catchy song… pat your knees" | pat-pat icon | `STAGE_ALL` [1.0, 2900, 540] → 1940–3860 (everyone incl. Milo) |
| 252.04 | 32 SUNNY & PEBBLE chant | they sing + dance, **Milo's mouth stays shut**, he looks at his checklist | hold `STAGE_ALL` |
| 258.25 | 33 NARR "Your turn!" (+2.3 s) | chant words on screen | hold |
| 261.39 | 34 NARR "But Milo didn't sing…marched on" | Milo checks his list, picks up the pole, marches right | `MILO_CU`, then on "marched" the camera travels right with him → Part 2 ends ≈ 268.6 mid-travel (Part 3 starts from that frame and travels on to the brook) |

**Don't repeat Part 1's mistakes — check every one before the 720p render:**
1. Before writing any framing, list everyone's x/y extents and check each held shot: everyone fully in or fully out, ≥ 60 px from the edges (antenna tips at the top, feet at the bottom).
2. Never zoom straight between two far-apart framings when `camAt`'s edge clamp would bend the path across a face. For a dive into a point, use `diveCam`.
3. Raised arms: Sunny reaches/waves with the fiddle arm (`armR`); the bow must never cross his face. Check every new pose in a full-size still.
4. Held things really are in the hand (berries, checklist, the wagon pole), computed with the hand helpers. Nothing loose or floating near a hand.
5. Wings, props and layers: make sure the new part is visible and not hidden behind a body.
6. Nobody stands in front of what the camera looks at (the leaves, the stump).
7. Text and pills never over a character. Chant lines go in empty sky; the counter stays top right.
8. Background stays calm behind the cast; no new busy props.
9. SFX: rotate variants (same file not within ~30 s); measure every cue (chimes ≥ 18 dB, others ≥ 10 dB under the voice).
10. Boundary: Part 2's first frame = Part 1's last frame (same positions and camera); check stills on both sides.
11. Mouths: only the speaker talks; `ALL` = three mouths, `SUNNY & PEBBLE` = two.
12. Dense stills (a frame every ~3 s) plus every camera move and every key action, at full size where a pose or prop is new.

## Parts 3 + 4 — prepared plan (the brook; voice 4:29–7:04, lines 35–54)
**Part 3** = 268.56 → **354.9** (the gap after "La, la, hee hee!" + its 2.3 s join-in, before Ollie's first line) · **Part 4** = 354.9 → `sectionCut(5)` ≈ **423.78**. Add `PART3_END` / `PART4_END` + compositions `AN-Part3`, `AN-Part4` the same way as Part 2 (`from` = previous end, frame-rounded).

**World change needed (show a still to the user before building Part 3):** the approved brook set has the water running *toward* the camera with the log lying across it further back, so crossing would mean walking "into" the picture. With a camera that travels sideways along the path, the brook should be in **side view, same look**: path/bank ground at feet y ≈ 990 on both sides, the brook a dip between them (water + sparkles + stones in the dip), and the mossy log bridging the gap **at the same height** (log top ≈ y 985), so everyone walks across at one ground line. Ollie sits in the middle of the log (feet ≈ 985, s 1.15 → 460 tall, ≈ 540 wide).
- Put the brook right after the meadow in one world: meadow 0–4800, **brook from x 4800**: left bank 4800–6000 (wide enough for wagon + three friends), log ≈ 6000–7300 across water ≈ 6050–7250, right bank 7300–8200 (the path then goes on toward the tree for Part 5).
- **One sky** for meadow + brook (no seam in the sky gradient). Hide the hill seam at x 4800 with a big **foreground bush wipe**: a solid leafy bush in front of everything, crossing the frame while the camera travels. Characters pass behind it, and nothing is ever half-hidden in a held shot.
- Calm: 2 small trees, no reeds (as approved), sparkles on the water only.

**Continuity from Part 2:** Part 2 ends with Milo marching right from 3700 (pulling the wagon, `MARCH_TO_BROOK` camera). Pebble (2150) and Sunny (on the stump) are far behind. They catch up **off-screen during the travel** and walk/hop into frame from the left at the brook. Pebble is slow, so she enters last. The bush wipe gives the time cut.

**New acting needed:** `Ollie` talk (lower beak opens), per-eye open (wakes one eye, then the other), wing lift (`wingR` angle, shows two berries), flying away (both wings flapping, rising). `Milo` push pose (whole body leans ~12° toward Ollie, arms forward, feet slipping wobble) and a **foot tap** (one leg taps). `Pebble` holding a twig "fiddle" (twig in her right hand, checked full-size). `Zzz` bubbles over Ollie, snore SFX (`snore-synth`, quiet). Golden music notes swirl from Sunny's fiddle to Ollie's ear tufts; the tufts twitch.

| Voice | Line | Action | Camera |
|---|---|---|---|
| 268.6 | (Part 2 end) | Milo marches on; the camera travels; foreground bush wipe at x ≈ 4800 | travel with Milo |
| 269.06 | 35 NARR "Shh! Tiptoe…" | tiptoe walk (slow, high knees); Ollie revealed asleep on the log; Zzz + snore; Pebble & Sunny tiptoe in from the left | `BROOK_WIDE` (whole left bank + log + Ollie, everyone fully in) |
| 284.17 | 36 MILO "Oh, crumbs!…" | at "push him out of the way myself" Milo lets go of the pole and walks onto the log to Ollie's left side | Milo focus on the bank, then follow him onto the log |
| 294.39 | 37 MILO "Push! Push!…" | push pose, feet slip; a feather drifts down past his nose (beside it, never over the eyes) | Milo + Ollie two-shot |
| 302.29 | 38 PEBBLE "as big as ten pumpkins" | giggles | Pebble focus (on the bank) |
| 307.83 | 39 MILO "Oh no…" | slumps, walks back to the bank | Milo focus |
| 314.21 | 40 SUNNY "Wait, Milo!…" | hops onto a stone at the water's edge, holds up the **fiddle arm** (`armR`) as "one finger" | Sunny focus |
| 328.38 | 41 MILO "A song?…" | | Milo focus |
| 332.09 | 42 SUNNY "Let's find out!…" | looks at the camera, lifts the fiddle; Pebble copies with her twig | Sunny + Pebble two-shot |
| 340.46 | 43 NARR "pretend fiddle… One, two, three!" | pills "One… two… three!" | `BROOK_WIDE` |
| 351.42 | 44 NARR "La, la, hee hee!" (+2.3 s) | notes swirl to Ollie's ears; the tufts twitch | Ollie (+ notes) → **Part 3 ends** |
| 354.92 | 45 OLLIE "Hoo, hoo, hee hee!…" | **Part 4**: one eye opens, then the other; big smile; beak talks | Ollie focus |
| 362.80 | 46 SUNNY "Good afternoon, Ollie!…" | | Sunny focus |
| 370.31 | 47 OLLIE "Oh, silly me!…" | at "look what I found" he lifts a wing | Ollie focus |
| 379.28 | 48 OLLIE "Two golden honey-berries!…" | two berries roll out of his feathers | Ollie + berries |
| 384.45 | 49 MILO "Two whole berries?…" | | Milo focus |
| 394.54 | 50 NARR "Ninety-six! Ninety-seven!" | the berries fly into the wagon on the words; counter 96, 97 (same code as Part 2); then Ollie flaps up and away to his tree hollow | wide (log + bank + wagon) |
| 400.76 | 51 NARR "The bridge is clear!…" | everyone crosses the log; Milo pulls the wagon over it | the camera travels right across the bridge |
| 406.68 | 52 SUNNY & PEBBLE chant | chant pills in empty sky; **Milo's mouth shut** | travel / wide |
| 412.87 | 53 NARR "Sing it with them!" (+2.3 s) | pill | hold |
| 416.35 | 54 NARR "Milo's foot gave a tiny little tap" | one small foot tap | Milo focus (feet in view) → **Part 4 ends** on the right bank, walking on (Part 5 travels to the berry tree) |

SFX ideas (rotate variants, measure each): `snore-synth` (quiet, under the narrator), `owl-synth` on Ollie's "Hoo hoo", `splash` small for the stone hop, `squeak` / `squeak1` for slipping feet, `whoosh-soft*` for the bush wipe, `fiddle-synth*` for the tickle tune, `ding` family for berries 96/97 (volumes as in Part 2), `whoosh-synth` for Ollie flying off, `tap-run` for the crossing.
Run the 12-point checklist above for both parts.

## Parts 5–8 — prepared plan (voice 7:04–14:50 + 2 s fade)
Part ends (gap before the section): **P5** 423.78 → 559.61 (sec 6) · **P6** 559.61 → 701.34 (sec 8; covers sec 6 + 7) · **P7** 701.34 → 799.19 (sec 9) · **P8** 799.19 → VO end 890.3 + 2 s fade (`FILM_SEC`). Constants `PART5_END…` via `sectionCut(n)`; compositions `AN-Part5…8`.

**One connected world, travelling left → right:** meadow 0–4800 · brook 4800–8200 · **berry tree** from ≈ 8400 (the tree set's local x + 8400; its trunk at ≈ 9360) · **Shiver Hill** from ≈ 10600 (the back way home: the snowy path climbs to a second, snowy view of Cozy Hill at the top) · then **inside Cozy Hill** (the bakery, reached by a dive through the door) · **snowy night** (reached by pulling back out through the round window). Between places: travel with a foreground wipe (bush / snowy pine) over any hill seam; one shared sky per daytime stretch.

### Part 5 (7:04–9:20): the Giant Honey-Berry Tree, lines 55–71
- 423.8 → travel from the brook's right bank to the tree (wipe); 424.3 NARR "Whoa! Look at the Giant Honey-Berry Tree!" → `TREE_WIDE` (whole tree, lanterns glowing); "look who is sitting up there" → push to Bramble on the branch, glasses **up on his head** (`glasses="head"`).
- 437.6 BRAMBLE "Oh, whiskers and walnuts!…pinecones and a green banana?" → Bramble focus; at "green banana" Sunny strikes a banana pose (curves sideways: `rotate` the whole body, arms down), Pebble falls over giggling (rotate 90°, rolls back up).
- 450.0 PEBBLE "Your glasses are on top of your head!" → Pebble focus.
- 455.8 BRAMBLE "Aha!…" → on "Aha" he pats his head and the glasses drop onto his nose (`glasses` animates head → nose, eyes stay visible through clear lenses).
- 464.1 MILO "ninety-seven…three more" → Milo focus (counter 97).
- 471.8 BRAMBLE "Three golden ones…low branch first" → Bramble.
- 483.5 NARR colour game "blue / golden / red" → `BERRY_CU` on the low branch (three berries big, each highlighted as named); 499.8 "Which one?" + 2.3 s join-in pill; 502.8 "Yes! The golden berry…".
- 506.9 BRAMBLE "Coming down the leaf slide" → golden berry zips down a curly leaf slide into the wagon → **98**; second golden berry from the middle branch down the pulley basket → **99** (on Pebble's "Ninety-eight! Ninety-nine!", line 65).
- 517.5 MILO "where is berry number one hundred?" → everyone looks up; 522.0 NARR "Look up, all the way to the top!" → tilt up to the 100th berry on the thin twig (`TREE.top`).
- 531.8 BRAMBLE "That twig would snap…".
- 535.9 NARR "look at the sky… first snowflakes" → **the sky turns from autumn day to snowy twilight on the same set** (needs `BerryTree snow` as a 0..1 blend: sky colours interpolate, canopy snow caps fade in, snow particles fade in; no cut).
- 545.3 MILO "The snow is coming…" · 552.5 SUNNY "…Jumping!" → Sunny steps forward, knees shiver.
- Positions must end where the **hook** showed them (Part 6's jump replays the cold open): wagon with 9 berries at tree-local x 720, Milo 1300, Pebble 1480, Sunny's moss pad at 400.

### Part 6 (9:20–11:41): the super jump + Shiver Hill, lines 72–88
- 560.1 NARR "But oh, look at Sunny… stiff and cold… tummy rumble" → Sunny close-up shivering (small x jitter), white breath puffs, snowflakes on his antennae.
- 573.3 MILO "you're shivering!…" · 580.4 SUNNY "Friends help friends… power up my springy legs!" → Sunny crouches on the moss pad; jump-power meter 1-2-3 beside him (in empty sky, not over anyone).
- 591.5 NARR "Clap your hands… super boing! One! Two! Three!" → pills per count; 605.8 "Super boing!" + 2.3 s join-in.
- ≈ 608 **the jump = exactly the cold open** (reuse `sunnyHook` timing shape: launch, arc, fiddle-arm reach, berry in hand), then he floats back down beside the wagon; counter **100** with golden sparkles; 609.2 PEBBLE "One hundred!"; 613.8 MILO "We did it!… up Shiver Hill".
- 624.8 → travel right from the tree to Shiver Hill (snowy pine wipe). 625.3 NARR "Up the snowy path…" → Milo pulls, Pebble pushes, up the slope (`shiverY`); frost patch → feet spin, the wagon starts sliding backward (637.4 NARR "Uh oh!…").
- 645.6 MILO "We're slipping!…" · 654.0 SUNNY "pull together, on the beat!" → Sunny on the flat rock with his fiddle.
- 663.9 NARR "It's working!…" → on each beat a golden ripple runs under their feet; 673.6 **ALL chant** (Milo sings now — his first time) + 684.4 ALL again + 690.7 "Now you!" join-in; the wagon rolls up step by step.
- 693.8 NARR "They made it!… Milo was smiling" → Rosie flings Cozy Hill's door open; Milo close-up, big smile.

### Part 7 (11:41–13:19): inside Cozy Hill — should Milo share?, lines 89–99
- 701.3 → **dive in through the open door** (`diveCam` pattern) into the bakery. ROSIE "Oh, wonderful!…" (jar 100/100 on the shelf).
- 712.0 SUNNY "Ah… ah… achoo!" — Sunny is outside, seen through the bakery's open door (snowy night beyond it), waves and turns away; 713.6 NARR "Wait. Where is Sunny going?…".
- 729.2 / 736.0 PEBBLE (sad acting, voice friendly) · 741.9 NARR "Should Milo share?… Say, yes, share!" + 760.0 "Say it!" join-in pill.
- 763.1 MILO "Sunny! Wait!" → the camera follows Milo **out through the door** (travel) to the snowy hilltop: Milo and Pebble wrap a big knitted blanket round Sunny (blanket = a drawn prop over Sunny's shoulders, below his face).
- 768.1 SUNNY / 774.9 MILO (the moral, said kindly) → two-shot; 790.5 ROSIE in the doorway with two steaming cocoa mugs (in her hands — check full size) "Come inside, Sunny dear!".

### Part 8 (13:19–14:52): cosy night + goodnight, lines 100–107
- 799.2 → back inside (dive through the door), cosy scene: Sunny in the armchair with cocoa + blanket, Pebble on a leaf pillow, Milo in a nightcap (new small prop); slow lullaby fiddle; snow past the round window.
- 816.4 SUNNY / 819.4 MILO whispered thank-yous (soft close-ups); 828.2 NARR "who was right?… Both of them!" + the moral once.
- 843.6 NARR breathing → **pull back out through the round window** (reverse dive) to `NightHill`; 858.2 "Breathe with me." + 2.3 s; 861.3 whispered chant (pills soft); windows dim (`dim`).
- 872.4 NARR goodnight + "ask your grown-up to subscribe" → on-screen "Subscribe to Cucu Adventures" card (bottom centre, clear of everything), then **2 s fade to black of picture, watermark, voice, music and SFX together** (Pumpkin `EndBlack` + `endFade` pattern).

### After the film
Full-film join: `node ../tools/render-parts.mjs AN-Film … --4k --gpu --vo …` (or join the per-part 4K files losslessly if the parts' frame ranges match exactly) · ffprobe + loudness on the joined film · Package.md, thumbnails, pins, Shorts (see "Still to do").

## Files
| What | Where |
|---|---|
| User's blueprint (untouched) | `TheAntAndTheGrasshopper.md` |
| Character reference images (user) | `RefCharImgaes/1–6.png` (hard-linked to `public/ants/ref/`) |
| Story review (59 → 86, hook 75 STRONG) | `review.md` |
| Edited script (cast format, 108 lines) | `Story Script.txt` |
| Voices | `cast.json` (all rate 0; narrator Aria) |
| Voiceover | `media/audio/voiceover.wav` (14:50) + `voiceover.json` / `.srt` (hard link `public/ants/voiceover.wav`) |
| Music | `media/audio/music.mp3` (kidsmusic.py, 900 s, bpm 100, key 5, seed 8; hard link `public/ants/music.mp3`) |
| Look sheets (approved) | `media/images/preview/` cast-sheet, cast-vs-refs, set-01…07, sets-overview |
| Part 1 renders | `media/videos/Part1-720p.mp4`, `media/videos/Part1-4K.mp4` |
| Code | `src/Ants/`: `theme.ts` (colours, `ln` outline), `cast.tsx` (6 characters + `Berry`), `sets.tsx` (places + `Wagon`, `BerryLeaves`), `timing.ts` (voiceover lines/words), `Film.tsx` (the film), `castSheet.tsx` (look sheets), `Root.tsx`; entry `src/ants.ts`; also registered in `src/Root.tsx` (needed by render-parts.mjs) |
| Compositions | `AN-Film` (whole film, ~14:52) · `AN-Part1` (0 – 2:13.6) · look sheets `AN-Cast`, `AN-Compare`, `AN-Set1…7` (entry `src/Ants/castSheet.tsx`) |

## Cast (from the user's refs; user 2026-11-10: "use the new characters ref images, they look better")
Milo (ant, 2.png: blue neckerchief, basket backpack) · Sunny (grasshopper, 1.png: yellow scarf, wooden fiddle + bow, **thin see-through wings** added on request) · Pebble (baby turtle in pink beanie, 5.png; replaces the twin ants) · Queen Rosie (bee + honey dipper + small gold crown, 3.png) · Ollie (owl, red bow tie, 6.png; replaces the badger; `sleepy` closes his eyes) · Bramble (squirrel with round glasses, 4.png). Pip/Tilly/Barnaby renamed because Story 7 used them.
Each character is traced in its ref image's own coordinates (`Rig` in cast.tsx: s = 1 is 400 px tall, origin at the feet).
Acting props (`Act`): `t` (blink/idle), `talk` (mouth 0..1 from `talkOf`), `look` [x,y], `armL`/`armR` degrees (+ = raise; defaults are the ref's arms-out pose, scenes use −30 for relaxed arms). Milo `walk` (phase, e.g. `now * 9`); Sunny `play` (bow saws); Rosie's wings flap from `t`.
Sizes used in Part 1: Milo 1.1 (440 px), Pebble 0.72, Rosie 0.7, Sunny 1.3 (hook at the tree: 1.0).
Lessons from the user's Part 1 review: Sunny reaches up with his **fiddle arm** (`armR`), never the bow arm (the bow crossed his face and looked like a closed mouth); Milo pulls the wagon by a **wooden pull bar** into his left hand (`armL −45`, Milo stands 300 px in front of the wagon, `Wagon handle={false}`), not a loose rope.

## Camera (user, 2026-11-10: "the way we made Stories 8, 9, 10")
- **The next place travels from the current one** (no cuts between places): the friends walk the path and the camera travels with them.
- **Whoever is talking gets the focus**: the camera moves (0.5–0.8 s, `mv()` + `holdKeys`) to frame the speaker, then holds (still shot).
- Every framing keeps each character fully in or fully out — work out the x-extents first (comments in Film.tsx list them).
- `camAt` clamps the camera to the world edges, so a straight dive into a point can't be a normal key: use a zoom about the point's screen position (`diveCam` in Film.tsx, used for the dive in through Cozy Hill's door to the pantry jar).

## Places / world
1. **Whispering Meadow** — 3600 px wide (`MEADOW`: Cozy Hill door x 400, Sunny's stump x 2600, ground 900; feet on the path `meadowFeet(x)`), five tall dandelions with heads above the stage, the five berry leaves (`BerryLeaves`, `lift` per leaf) by the stump. Calm on purpose (user: "characters barely visible because the scene is very noisy").
2. **Giggle Brook** — log bridge (`BROOK`), calmed (2 trees, no reeds). Part 3 starts here: the meadow → brook change must be a camera TRAVEL (extend the path / join the worlds) — not built yet.
3. **Giant Honey-Berry Tree** — `TREE` (low branch berries blue·golden·red, middle branch golden, the 100th berry at `TREE.top` = [930, 250]; `topTaken` hides it), `snow` 0/1 for the twilight version.
4. **Shiver Hill** — slope `shiverY(x)`, frost patches, Sunny's flat rock, Cozy Hill at the top.
5. **Inside Cozy Hill** — `BAKERY` (fire, chair, jar shelves, round window with snow, door).
6. **Snowy night** — `NightHill` (ending, `dim` for the windows going dark).

## Parts (≤ 2.5 min, each starts at a scene start; voice times)
| Part | Time | What | Status |
|---|---|---|---|
| 1 | 0:00–2:14 | Hook (snowy tree jump → rewind swirl → path, title) + Good Morning, Cozy Hill (door, Milo/Pebble/Rosie out, dive to the jar 90/100, "Say YES!", wagon, checklist, march) | **DONE, approved, 4K** |
| 2 | 2:14–4:29 | Sunny's dandelion stage: his big jump in, the stump, "grasshopper hop", 5 berries under the leaves (count 91–95), first chant | **DONE, 4K, QC passed** |
| 3 | 4:29–5:55 | Travel to Giggle Brook; Ollie asleep; Milo pushes; tickle tune | **built, 4K render** |
| 4 | 5:55–7:04 | Ollie wakes, 2 berries (97), crossing + chant | coded |
| 5 | 7:04–9:20 | Berry tree: Bramble's glasses, colour game, 98, 99, the top berry, first snow | planned (below) |
| 6 | 9:20–11:41 | Super jump (100) + Shiver Hill slip + chant twice | planned (below) |
| 7 | 11:41–13:19 | Inside Cozy Hill: Sunny walks away, "should Milo share?", blanket, cocoa | planned (below) |
| 8 | 13:19–14:50 | Cosy night + goodnight; out through the window; 2 s fade to black (picture, watermark, voice, music, SFX together) | planned (below) |

**Part 1 → Part 2 boundary:** Part 1 ends at `PART1_END = sectionCut(3)` (≈ 133.6 s) mid-march: Milo at x ≈ 2390 pulling the wagon (pole), Pebble walking behind at ≈ 850 (off-frame), Rosie gone home, camera travelling right towards `MARCH_ON` [1.3, 2200, 640] (it arrives ~1.2 s after the cut). Part 2's first frame must continue exactly that motion. Section 3 opens with "Whoa! Look up in the sky!" (Sunny springs from behind a dandelion over the treetops).
Counter (top right, `Counter`) shows 90/100 from "ten more"; Part 2 must count it up 91 → 95 as berries drop into the wagon.

## Sound
- Voice + music (ducked under every line) + SFX cues `[t, name, vol]` from `public/sfx/norm/` (level-matched library).
- **Check every cue before a render** (rule: bells/chimes ≥ 18 dB and other SFX ≥ 10 dB under the voice, 400 ms RMS). Part 1 needed lower boings/sparkles/shimmer/ding; final values are in Film.tsx `SFX`. The check script used this session was a scratch file; to redo it, decode the voice WAV and each cue's `public/sfx/norm/<name>.mp3` × vol and compare loudest 400 ms RMS against the voice's median speech RMS (−20.9 dB).
- New shared sounds made this session (`tools/synth.py boing` / `fiddle`, 3 variants each, in `BazingaReality/public/sfx` + SfxName + linked + normalised): `boing-synth(1,2)`, `fiddle-synth(1,2)`. Rotate variants; the same file never within ~30 s.

## Render
- Review renders: 720p (`npx remotion render src/ants.ts AN-Part1 <out> --scale=0.6667 --crf=20 --gl=angle`).
- **4K (user asked on 2026-11-10 for Part 1):** `node ../tools/render-parts.mjs AN-Part1 "Stories/8 TheAntAndTheGrasshopper/media/videos/Part1-4K.mp4" --4k --gpu`. For the whole film later: `node ../tools/render-parts.mjs AN-Film "Stories/8 TheAntAndTheGrasshopper/media/videos/<name>-4K.mp4" --4k --gpu --vo "Stories/8 TheAntAndTheGrasshopper/voiceover.json"` (parts kept in `media/videos/parts/`, `--only n` re-renders one). Ask the user whether finals are 4K or 720p (CLAUDE.md says 720p for Cucu since 2026-10-27; the user asked for 4K this time).
- Audio-only fix: render `--codec=wav` and remux onto the existing video (`-c:v copy`), then delete the WAV.
- After every deliverable: ffprobe (size, duration, audio) + loudness (Part 1: −19.8 LUFS, peak −5.7 dB).

## Still to do after the film
Fade-out ending · Package.md (publisher format, made for kids; 10 titles → title.py → best 4; Instagram captions 1,900–2,100 chars) · thumbnails (8K PNG) · 3 Pinterest pins (1000×1500, `PinFrame.tsx`) · Shorts (yt-shorts rules, new spoken hooks ≥ 72, 4K vertical, caption-slots.mjs) · no community posts (kids channel) · not committed yet (commit only when the user asks).
