# Story 10 — The Tiny Mouse Who Saved the King of the Jungle · plan & status

## ▶ RESUME HERE — NEXT SESSION (written 2026-11-13, end of session 1)

### Where we are
- Script, voiceover (15:15), music, 9-part plan: DONE. Parts 1–4 are BUILT in `src/Lion/Film.tsx`; Parts 5–9 not built.
- **Characters changed at the end of the session (user: "Leo sleeping standing, Milo looks awful"):**
  - **Milo v3** = drawn fully in code (`src/characters/milo/Milo.tsx`): no tracing, limbs are round-capped strokes that start inside the body, so he never tears. Same props as before (`s, view front|side, flip, expr, t, talk, look, armL, armR, walk, run, headTilt, tuck`), MILO_H 110. The user approved the look ("seems better").
  - **Leo** keeps the traced head/body for standing + side view; NEW `lie` pose (`<Leo lie headUp={0..1} armR={paw slide} />`) = traced head resting low on a drawn lying body. World points: `leoLieAt(LEO_LIE.nose|face|maneTop|pawL|pawR|earL|earR, x, y, s)`. Use `lie` for EVERY sleeping / resting / waking moment (never `sit`).
- **Part 2 re-done with the new characters → `media/videos/Part2-720p.mp4` (1:37, -20.8 LUFS) sent to the user for REVIEW.** Wait for their feedback first.
- Part 1's end (nap) already switched to `lie` in code, but the Part 1 FILE on disk is old.

### Files on disk (status)
| File | Status |
|---|---|
| `media/videos/Part1-4K.mp4` | OLD (traced Milo, sitting Leo) — re-render |
| `media/videos/Part2-4K.mp4` | OLD — superseded by `Part2-720p.mp4` (review copy); render 4K after the user's OK, then delete the old 4K |
| `media/videos/Part2-720p.mp4` | NEW, waiting for the user's review |
| `media/videos/Part3-4K.mp4` | OLD — Part 3 code still uses the SITTING Leo layout (`FACE` points, `sit` in `WakeUp`) → must be rebuilt |
| `media/videos/Sample-720p.mp4` | the early 1-min sample (old characters) — can be deleted |

### To do, in order
1. Read the user's Part 2 review notes and fix them (re-render `LM-Part2` at 720p: `node ../tools/render-parts.mjs LM-Part2 "Stories/10 TheTinyMouseWhoSavedtheKing/media/videos/Part2-720p.mp4" --720 --gpu`).
2. **Part 3 (`WakeUp`)**: switch Leo to `lie` (asleep: `lie expr="sleep"`; after he opens his eyes: `lie headUp={1}`). Replace every `FACE.*` point with `leoLieAt(LEO_LIE.…, PATH[0], TREE[1], 0.8)`: Milo bounces on the mane (`MANE_SPOT`), climbs to `maneTop`, hops over a paw (`pawR`), stands on the `nose`; ears/whisker marks on `earL/earR` + muzzle; sneeze = head jerk via `headTilt`/`headUp`; Milo flies off the nose to `LAND` (move LAND so it is clear in front of the lying paws). Re-frame every close-up camera on the new face position (`face` ≈ world (690, 628)); re-check subtitle top/bottom per shot.
3. **Part 4 (`PromiseScene`)**: Leo lying, `headUp={1}` while talking; "paw down beside Milo" = `armR` paw slide; laugh = shake; back to sleep = `headUp 0` + `expr sleep`. Re-frame cameras.
4. Dense stills check (a frame every ~3 s) for Parts 1–4, fix, then render each (user's choice of resolution: they asked for **720p for review**; finals 4K: `--4k --gpu`). QC each file: ffprobe, loudness, blackdetect, stills from the file, join frames between parts.
5. Build **Part 5** (6:06–8:13): days-pass montage on s2 (sun up/down counter 1-2-3, `Beetle` on its back → rolled over, `Nest` + baby bird + leaf pushed off, berry song again, Leo walks proudly — side view walk), then the trap on **s3 with the net painted out** (`media/images/sets/s3-nonet-draft.png` → vectorise with `tools/trace/trace-scene.py` into `s3-nonet.svg` + hard link `public/lion/sets/`): `LeafPile` with a rope end ("Do you see something hiding?"), SNAP → `HangingNet` lifts Leo up the tree (Leo `sit` inside the net is fine there, or `lie` curled), struggle (shake), "Oh no! I'm trapped!", "Leo isn't hurt". Props already in `src/Lion/friends.tsx` (Beetle, Nest, LeafPile) and `world.tsx` (HangingNet, Rope).
6. Parts 6–9: King needs help (s4-nonet + net), Milo hears the roar + runs (memory cloud, pat-your-knees), tiny hero arrives, the 4-rope rescue (rope counter, nibble/chew, SNAP ×4, net falls), thank-you (nose to nose, ride on the mane), friendship celebration (monkeys, deer, Dash, Pebble; berry song together), sunset moral + subscribe + 2 s fade. Sets: s4-nonet (rescue tree), s1 sunset (re-tint), s2.
7. Then: full-film join, Shorts, thumbnails, pins, Package.md (house rules in `CucuAdventures/CLAUDE.md`).

### Open questions for the user (still unanswered)
- Keep the mouse's name **Milo**? (Story 8's ant is also Milo.)
- Watermark: the brief says none, the channel rule says always (currently ON).
- Bird-chirp `tweet` repeats 3× in Part 1's first 15 s (one file only) — make chirp variants?
- Andrew HD narrator is fast inside lines (~190 wpm) — OK?

### Rules learned this session (follow them)
- Traced characters that rotate tear at the joins — draw movable characters in code (`tools/trace/README.md` "Lessons").
- Never show a sleeping lion standing/sitting — use `lie`.
- Subtitles/pills never on a face: per-shot top/bottom choice; pills at top centre clear of characters.
- SFX: measure every new cue (≥10 dB under the voice, chimes ≥18); check the file exists (`pop-v4` doesn't).
- Stills check every ~3 s before any render; full-size check for new poses.

### Older notes (history)
**LATEST (user, 22:15): "so many mistakes — Leo sleeping standing, Milo looks awful; change Milo to one you can draw and move flawlessly".** Done, waiting for the user's look OK (`media/images/preview/T-NewLook.png`): Milo v3 fully drawn in code (`src/characters/milo/Milo.tsx`, same props/size), Leo `lie` pose (traced head on a drawn lying body; `headUp`, `armR` slides the paw; `LEO_LIE` + `leoLieAt` for world points). After OK: switch every sleeping/resting Leo in Parts 1–4 to `lie` (Part 3/4 face points from `leoLieAt`, not `FACE`), re-check stills, re-render Parts 1–4.
**Done:** reference audit + asset inventory (below) · story review 60 → 88 (hook 73 STRONG) → `Story Script.txt`, `review.md` · `cast.json` drafted.
**User feedback 2026-11-13 on Part 2 (Milo's waving hand, broken outline, body tearing when walking, hand/body separating) — FIXED in the rig** (see `tools/trace/README.md` "Lessons"): drawn front arms + torso edge for Milo, side arms merged into the body, legs lift only, overlap bands, fur-colour fills; Leo's side legs lift only too. **STOPPED by the user after Part 3 (2026-11-13 22:06).** Parts 1–3 re-rendered in 4K with the fixed rig + QC passed (P1 1:51.7 -20.3 LUFS; P2 1:37.2 -20.8; P3 1:05.6 -20.1, no black frames). **Part 4 built + stills checked, NOT rendered.** Resume: `node ../tools/render-parts.mjs LM-Part4 "Stories/10 TheTinyMouseWhoSavedtheKing/media/videos/Part4-4K.mp4" --4k --gpu`, then build Part 5. Part 5 next (s3 net painted out → `$S/s3-nonet.png` draft; Beetle, Nest, LeafPile props in friends.tsx).
**Film parts (9; `src/Lion/Film.tsx` `PART_ENDS`, `LM-Part1…`; render `node ../tools/render-parts.mjs LM-PartN "Stories/10 TheTinyMouseWhoSavedtheKing/media/videos/PartN-4K.mp4" --4k --gpu`):**
- **Part 1 4K DONE + QC passed** (2026-11-13): `media/videos/Part1-4K.mp4` 3840×2160 h264+aac 1:51.7, 201 MB, -20.3 LUFS, LRA 5.6, peak -5.6, no black frames, stills from the file clean. Cold open → swirl → s1 glade (butterflies, Leo walks in, roar, monkeys + deer greet him, thought clouds, yawn-along, nap, Milo peeks). Known: the bird chirp `tweet` plays 3× in the first 15 s (only one file in the library) — re-render Part 1 if the user wants chirp variants.
- **Part 2 4K DONE + QC passed**: `media/videos/Part2-4K.mp4` 3840×2160 1:37.2, 122 MB, -20.8 LUFS, LRA 5.5, peak -5.8, no black frames, stills clean; Part 1 → 2 join identical.
- **Part 3**: 4K render started (user: render 2 → QC → render 3, meanwhile prepare 4).
- **Part 4 BUILT, stills + SFX checked, NOT rendered** (`PromiseScene`): paw down beside Milo, Leo/Milo close-ups, laugh (shake + HA HA!), "Should Leo let him go?", "Run along!", Milo jumps, thanks, runs into the grass tuft (`STAR`), `PromiseStar` twinkles, Leo chuckles and sleeps.
- Part 2 notes: zoom-through → s2 berry path (Milo's root-arch home + leaf door `MouseHole`, song card `SongCard`, 5 berries → `LeafBasket` with numbers, butterfly chase, HOP over a `Rock`) → zoom-through → s1: Milo trips on Leo, WHOOSH into the mane (`MANE_SPOT`), close-up "What is it?", reveal.
- **Part 3 BUILT, stills + SFX checked, NOT rendered**: s1 glade only, cuts between close/medium/wide (`WakeUp`): Milo bounces on the mane, climbs, hops Leo's paw, runs onto the nose; ears/whiskers motion marks; "What will happen?"; ah… ah… ACHOO (Leo head back then forward), Milo floats/tumbles to `LAND`, Leo opens eyes, "Who disturbed my nap?", Milo/Leo close-ups to "I didn't know you were sleeping!". Leo face points measured on a gridded frame (`FACE`). Close-ups put subtitles on top (`leoCloseIntervals`).
- New this session: shared SFX `sneeze-synth(1,2)` (synth.py `sneeze`), `src/Lion/friends.tsx` (Monkey, Deer, MouseHole, LeafBasket, OneBerry).
**Voiceover DONE (2026-11-13):** script expanded to 2,326 words / 261 lines (user: "more than 15 minutes"; multi-sentence narration split one sentence per line) → `media/audio/voiceover.wav` **15:15**, `voiceover.json/.srt`; -20.1 LUFS, peak -2.7. Voices: narrator Andrew HD (no styles), Leo Davis -6%, Milo Jason +10%, all rate 0. 0 zero-length words (cast.mjs now repairs Azure HD's zero-length/late last-word timings — the words ARE spoken, checked with new `tools/vo-verify.mjs` speech-to-text). Pace: narrator 190 wpm inside lines, 152 overall with gaps (Andrew HD is fast; flagged to user). Music `media/audio/music.mp3` (kidsmusic 108 bpm key 7 seed 10, 18 min). Hard links `public/lion/voiceover.wav`, `music.mp3`.
**1-min sample DONE:** `media/videos/Sample-720p.mp4` 1280×720 h264+aac 57.96 s, -20.9 LUFS, peak -5.9, no black frames. Code `src/Lion/Sample.tsx` (`LM-Sample`, `src/Lion/Root.tsx`, studio `src/lion.ts`): cold open s5 close-up (Milo on sleeping Leo's nose → ACHOO, freeze) → white swirl → s1 wide (birds, butterflies, "Spot the blue butterfly!") → Leo walks in → medium → "Roar like Leo!" (shake, birds off, ROAR!) → wide "Wow". Subtitles burned in (≤6-word chunks; top during the close-up). SFX measured ≥10 dB / chimes ≥18 dB under the voice. Not yet in the refs/SFX library: a sneeze sound (sample uses whoosh+boing), butterfly flutter.
**Look sheet v2 — TRACED from the user's refs (2026-11-13, replaces v1):** the user added `media/images/charRef/` (char1 = Leo front+side, char2 = Milo front+side, s1–s7 scene refs) and asked for characters exactly like the refs. Their drawings were cut into parts and vectorised (`tools/trace/README.md`): `src/characters/traced/*.json`, rig + face overlays `src/characters/rig.tsx`, `exprs.ts`, `leo/Leo.tsx` (LEO_H 700, front/side, sit, walk, arms, 25 expressions), `milo/Milo.tsx` (MILO_H 110, front/side, walk/run, tuck). Scenes s1–s4 watermark-cleaned (`charRef/clean/`) and vectorised to `media/images/sets/s1…s4.svg` (+ `s4-nonet.svg`, the empty net painted out so our animated net can hang there) → hard links `public/lion/sets/`. Previews: `media/images/preview/T-Match` (ref vs ours), `T-Leo`, `T-Milo`, `T-Motion`, `T-Scale`, `TS1…TS5`. Code: `src/Lion/traceSheet.tsx`, `src/Lion/tracedScenes.tsx`; `src/Lion/world.tsx` keeps the kit (butterfly, net, rope…). v1 hand-drawn Leo/Milo + their previews deleted. Known limits: no lying-down pose in the refs (s1 nap uses a sitting pose); side-view legs swing as whole pieces.
**Look sheet v1 (superseded):** `media/images/preview/` — `LeoPoses`, `LeoFaces`, `MiloPoses`, `MiloFaces`, `Scale`, `Scene1…5`, `overview.png`. Code: `src/characters/Leo.tsx` (Leo + `LeoHead`, 18 expressions, poses stand/walk/sit/lie/stretch, `leoHeadAt`/`leoNoseAt`/`leoPawTop`, `LionPopDefs` rim), `src/characters/MiloMouse.tsx` (`MiloMouse`, 16 expressions, run/walk/tuck/sit/beg/chew/basket/headOnly), `src/Lion/world.tsx` (jungle kit: Sky, Sun, Cloud, Hills, Sunbeams, Bush, BerryBush, Flower(s), GrassTuft, Fern, BigLeaf, Tree, GiantTree, Rock, Log, Mushroom, StonePath, Butterfly, Bird, FallingLeaves, Rope, HangingNet, Ground), `src/Lion/scenes.tsx`, `src/Lion/castSheet.tsx` (`npx remotion still src/Lion/castSheet.tsx LM-<id> <out.png> --frame=15`). Scale: Leo standing ≈ 705 px, Milo 110 px at s = 1.
**Waiting for the user:** look-sheet OK (or changes), OK on the full script, the mouse's name (Story 8's ant is also Milo), and watermark yes/no (the brief says none; the channel rule says always).
**Next:** voiceover (`node ../../../tools/cast.mjs "Story Script.txt"` from the story folder → `media/audio/voiceover.wav`, `voiceover.json/.srt`; check 0 cut words, wpm per voice ~140–160) → look sheet (Leo + Milo poses/expressions, scale sheet, every set) → **wait for look OK** → opening test (first ~45 s) → parts → full film.

## Asset inventory (RefMaterials/)
| File | What it is | Use |
|---|---|---|
| `Story Script.md` | The user's production package: Part 1 script (13 scenes), Parts 2–7 design lock, environments, animation, audio, render spec | Source of truth (kept untouched) |
| `The Lion and Mouse Storyboard Package-1.png` (1672×941) | Sheet: title art; main characters (lion, mouse, **rabbit, deer, tortoise**); 4 lion + 4 mouse expressions; 6 backgrounds (sunny jungle, rock cave, meadow + mountains, waterfall river, big tree, blue cave); 5 key moments (nap, mistake, net help, friendship on a rock, sunset silhouettes); extra assets (trees, rocks, bushes, log, flowers, signpost); palette green/blue/yellow/brown/orange | **Primary design lock** for Leo, Milo, palette, key moments |
| `The Lion and Mouse Storyboard Collection-2.png` (1672×941) | Sheet: lion full body + 4 heads (laugh, angry, roar, sleep); mouse full body + 3 poses; 8 scenes (nap, mouse at paw, roar, net in forest, mouse chewing rope, nose-to-nose, sunset on rock, mouse hugging lion's cheek); trees/bush/rock/log/vines | **Primary design lock** (same designs as sheet 1, consistent) + shot ideas |
| `ref-1.jpg` (2048×1308) | Painted scene: lion asleep against a tree on a rock, mouse on rocks at right, sunbeams through a yellow-green forest | Composition of the nap shot + sunbeam lighting (lion design differs: white muzzle → not used) |
| `ref-2.jpg` (1200×686) | Jungle background: two twisted trees framing a stone-slab path into misty hills | Flower pathway / deep path layout |
| `ref-3.jpg` (2048×1308) | Painted scene: lion roaring inside a knotted rope net pegged to the ground | Net construction (knots, diamond mesh) — design differs, composition only |
| `ref-4.jpg` (768×512) | Flat scene: grey mouse chewing a net round a worried lion; "© 2025 Vidyom" | Chewing pose + worried face idea only (grey mouse ≠ our brown Milo; copyrighted, never traced) |

The four JPGs had long hash names; renamed `ref-1…4.jpg` (content untouched).

## Character spec (locked from the storyboard sheets)
**LEO_LION** — rounded golden-orange body (#F59B32 / lighter #FFC83D muzzle and belly), huge layered dark russet-brown mane (#854B2B + a darker shade), big amber eyes with black pupils and white shine, thick brows, small round ears with lighter insides, brown triangular nose, big round paws with toe lines, tail with a dark-brown tuft. Thin self-coloured outlines + white rim. Expressions: sleep, happy, surprised, angry-but-kid-safe, laughing, confused, worried, scared, hopeful, grateful, emotional smile, happy end. Poses: stand, walk, sit, sleep (lying, chin on paws), stretch, sneeze, roar, look up, struggling in net, head lowered, walk beside Milo.
**MILO_MOUSE** — small warm-brown body (#A8673A-ish brown, #854B2B outline shade), cream belly + muzzle (#FFF0CE), very large round ears with pink inner (#FF8B79 family), big dark eyes with shine, tiny pink nose, whiskers, thin curved pink-brown tail, tiny 4-finger hands and feet. Expressions: excited, happy, curious, surprised, nervous, scared, determined, tired, concentrating, proud, laughing, emotional smile. Poses: stand, walk, run, jump, look up, tumble, beg, chew rope, hold rope, wave, celebrate, sit.
**Scale rule:** Milo's full height ≈ the height of one of Leo's front paws (≈ 1/7 of Leo standing). Fixed constants in code (`LEO_H`, `MILO_H`) used by every scene; a scale sheet goes on the look sheet.
**Background friends (no lines):** Dash the hare and Pebble the turtle reused from `src/characters/` (the refs show a rabbit and a tortoise); new simple deer, monkeys, birds, butterflies, beetle.

## Places (wide sets; the camera travels between them, cuts inside a place)
1. **Lion's Tree glade** (main jungle + sleeping tree, ~5000 px): hills, sunbeams, giant tree with wide trunk and canopy, flowers, butterflies — Scenes 1–2, 4–5, 14 (sunset version).
2. **Flower path → berry bushes** (~5000 px): stone-slab path (ref-2), rocks, flowers, berry bushes with red/blue berries, the rock Milo hops over — Scenes 3, 6 (montage), 9. Joins the glade at its left edge (Milo chases the butterfly into the glade).
3. **Deep jungle path → trap clearing / rescue tree** (~5000 px): darker but cheerful greens, the leaf-covered net under a big tree; the net hangs from the branch — Scenes 7–8, 10–12.
4. **Sunset**: the glade re-lit orange/pink with silhouettes — Scenes 13 end + 14.
Camera: still shots + cuts to whoever speaks; push-in only for the sneeze build-up and the last rope; travel between places with the characters walking/running; gentle shake on roars.

## Audio
Voices (`cast.json`, all rate 0): narrator **Andrew HD** (house rule), Leo **en-US-DavisNeural −6 %** (warm, deep, styles), Milo **en-US-JasonNeural +10 %** (bright, styles); `sad`/`gentle` → friendly. Music: `tools/kidsmusic.py` (cheerful); quieter + a soft tense bed for the trap (Scenes 7–8), brighter for the rescue/ending. SFX from the shared library (`public/sfx/norm/`): birds, flutter, snore, sneeze (check; synth if missing), footsteps, roar, rope snap, chewing/nibble, net fall, cheer, pops/whooshes. Subtitles: short burned-in segments from `voiceover.json` word timings, bottom centre, kept off faces.

## Code layout (to build, follows Story 9)
`src/Lion/` — `cast.tsx` (Leo, Milo → moved to `src/characters/` so later stories reuse them), `sets.tsx`, `props.tsx` (net, rope, basket, berries), `castSheet.tsx`, `Film.tsx` (`LionFilm`/`LionFilmW`, `PART_ENDS`), `Root.tsx` (`LM-Film`, `LM-Part1…N`), `timing.ts`, `Subtitles.tsx`; `src/lion.ts` studio entry; audio hard links in `public/lion/`.
