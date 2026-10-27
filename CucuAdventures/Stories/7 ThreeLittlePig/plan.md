# The Three Little Pigs and the Big Sneezy Wolf — plan + status

**Status (end of 2026-10-26):** story review, voiceover, cast and look sheet done. The camera/editing style is being tuned on a 40 s motion sample. The user's last word on sample v5 was "slightly good — we need to fix this tomorrow". **Nothing is built for the full film yet. Do not build parts until the user OKs the sample.** Nothing is committed (commit only when the user asks).

**2026-10-27:** Antigravity built a 5-min first part (agLearning/demo/Demo5m.tsx). The user asked Claude to correct it → **src/Pigs/Part1.tsx** (comp `PG-Part1`), rendered at 720p in 6 pieces by `render-part1.sh` (re-render only changed pieces: `bash "Stories/7 ThreeLittlePig/render-part1.sh" 3 5`) → media/videos/part1/ThreeLittlePigs-Part1-720p.mp4. Same day: Barnaby redesigned to read as a wolf (blue-grey fur, tall pointed ears, long snout, nose at its tip, white cheek ruff, bushy tail; pocket/flour/fringe clutter removed); Bush rectangle fixed; valley `seams: false` option; signpost at 0.85 scale. Then (user: "upgrade the other characters, clearly visible"): every character has a soft white rim (`PopDefs`/`POP` filter in cast.tsx) and darker, thicker outlines (`ol`: 0.48 shade, 3.4 px); Bumble has white wings with blue outlines and a stinger; Scooter is deeper rust with a teal vest; Tilly has a bigger head on a longer neck. Look sheet refreshed in media/images/preview/. **Three parts:** Part 1 = voice 0:00–5:22.7 (ends between "…amazing eagle eyes!" and Bumble's line, no fade), Part 2 = 5:22.7–~10:35 (Antigravity's agLearning/part2 starts at 320 s and must be moved to 322.7 s so nothing repeats), Part 3 = ~10:35–16:21 (not built; the only end fade goes here). **FILM DELIVERED 2026-10-27 23:15** → media/videos/ThreeLittlePigs-Film-4K.mp4 (3840×2160, 30 fps, 16:21.5, -14.1 LUFS, true peak -1.1 dB) = Part 1 + 2 + 3 4K joined. **STORY COMPLETE 2026-10-28 00:00**: 3 Shorts ≤ 30 s in 4K (media/videos/shorts/, src/Pigs/Shorts.tsx, shorts/make-shorts.sh, hooks 79/81/79), 4 thumbnails + 3 Short covers 8K and 3 pins (src/Pigs/Thumbs.tsx, make-images.sh), Package.md. Left: upload (user) and git commit (when asked).

**Evening 2026-10-27, the user approved Part 1 and asked for 4K and to finish every part today.** Part 2 was rebuilt from Antigravity's agLearning/part2 → src/Pigs/Part2.tsx (5:22.7–10:35.3); Part 3 was built new → src/Pigs/Part3.tsx (10:35.3–16:21.5, hill → cottage → door → tea → morning shed → night → bedtime; the film's only fade). Both were checked on a low-res preview (a frame every 3 s) plus full-size stills of every fixed shot. Music for Parts 2/3 = media/audio/music-film.mp3 (music.mp3 looped with 0.5 s crossfades, 1000 s; hard link public/pigs/music-film.mp3). Renders: `RES=4k bash "Stories/7 ThreeLittlePig/render-part.sh" 1|2|3 [pieces]` → media/videos/partN/ThreeLittlePigs-PartN-4K.mp4 (loudnorm -14 LUFS). Then join the three 4K parts into the film (concat, -c copy) + ffprobe/loudness. Package/thumbnails/Shorts/pins still to do.

**Part 1 RENDERED 2026-10-27** → media/videos/part1/ThreeLittlePigs-Part1-720p.mp4 (1280×720, 5:22.7, voice peak −3.1 dB, SFX ≈ −20 dB peaks; 9 contact sheets checked + full-size stills of every re-framed shot). Pieces + audio.wav kept in part1/pieces/ for re-renders. Waiting for the user's review. Next: Part 2 (move Antigravity's start to 322.7 s, check + correct like Part 1).

## Done
- **Story review**: 62 → 88/100, hook 34 → 86 STRONG (review.md). The user's blueprint is untouched in TheThreeLittlePigs.md; the edited script is Story Script.txt (107 lines, 11 sections).
- **Voiceover**: `node ../tools/cast.mjs "Stories/7 ThreeLittlePig/Story Script.txt"` (from CucuAdventures/) → voiceover.json/srt + media/audio/voiceover.wav (hard link at public/pigs/voiceover.wav; re-link after a regenerate). **16:21** long, every voice at **1× speed** (rate 0 in cast.json, user rule), 132–159 wpm, no zero-length words. Narrator Aria · Pip Jason +12% pitch · Puddles Tony +10% · Penny Sara +8% · Barnaby Davis −4% · Bumble Maisie (GB) +10% · Scooter Ana +6% · Tilly Sonia (GB) −2%. Pip's/Puddles' apologies use the `hopeful` style (their `friendly` ran ~210 wpm).
- **Cast** (the user said "characters are good"): src/Pigs/cast.tsx: Pip, Puddles, Penny, Mama Pig (one `Pig` rig), Barnaby, Bumble, Scooter, Tilly, + held props.
- **Look sheet v3** (media/images/preview/): cast-sheet, pigs-poses, barnaby-poses, props, set-01…11, sets-overview (9 places on one sheet).
  `npx remotion still src/Pigs/castSheet.tsx PG-Cast|PG-Pigs|PG-Barnaby|PG-Props|PG-Set1..11 <out.png> --frame=15 --gl=angle`
- **Motion sample v5** (720p, 40 s, voice 6:45–7:25 = straw field → woods): media/videos/sample-straw-to-woods-720p.mp4.
  `npx remotion render src/pigs.ts PG-Sample <out.mp4> --scale=0.6667 --image-format=jpeg --gl=angle` · Studio: `npx remotion studio src/pigs.ts`.

## The rules the user set this session (all in CucuAdventures/CLAUDE.md "Continuous scenes" too)
1. **Characters stand out**: soft, hazy backgrounds (blue/mint far, fresh green near, soft outlines `olBg`), no big pink/orange/lavender behind the cast; characters keep crisp outlines (`ol`).
2. **Characters big**: ~45–55 % of the frame height in wide shots, bigger in their own shots. The houses were scaled up so the pigs still fit their doors.
3. **Distinct places, not one long strip** ("looks like a long beach"): five places, each its own look (valley.tsx). **The place changes every ~2–3 minutes**, not every few seconds.
4. **Camera = film editing** (the user explained it as: "mother and kids in a scene; when the mother speaks show her as a second clip; when a kid speaks or plays show the kid from the same scene as another clip — not by zooming in or out"):
   - a scene = still shots of the same place joined by **cuts**: a wide shot of everyone → cut to the speaking/acting character's own shot → cut back to the wide for the narrator. Cut on the spoken word (`wordAt`).
   - **never pan, track or follow.** A zoom only when the story needs it (e.g. a push-in on a sneeze build-up).
   - everyone else in a character's shot is fully in or fully out (never half cut), ≥ 60 px from the edges.
5. **A change of place** = 0.9 s zoom-through: the old place pushes straight in to its centre and dips to a soft white, the new place comes out of the white settling from a slight zoom. Rejected: a long dive into an empty path ("pathetic"), sideways slides, dissolves (they ghost the characters).
6. Every voice at 1× speed (no rate changes).

## Rejected along the way (don't bring back)
- one 7680-px valley strip with a gliding camera · a camera that follows walking characters through seam trees · animated zoom-in/zoom-out on each speaker ("worse than the previous one") · zooming into an empty path to change place · dissolves between places.

## Open: what to fix next (start here)
The user said sample v5 is only "slightly good" and wants to fix it tomorrow, without saying what is still wrong. **Ask what they didn't like before changing anything**, then fix, re-render the sample at 720p, and check a frame per shot. Candidates to offer if they're unsure:
- the place change still feels like an effect: try a straight cut on a motivated moment (Pip runs out of frame → cut to the woods), or an iris/circle wipe on Pip, or keep the white dip but shorter (0.6 s);
- the shots may feel static: small character acting (Puddles really placing sticks, Scooter spreading jam, Barnaby wiping his nose) instead of only arm swings; a close-up for reactions (Pip's face when the sneeze comes);
- shot sizes: a true close-up (head and shoulders) vs the current medium shots; over-the-shoulder two-shots for conversations;
- no music or SFX in the sample yet (they make cuts feel natural); add them to the sample.

## Place schedule (story order)
| Time | Place | Sections |
|---|---|---|
| 0:00–0:25 | Straw Field (cold open: the first sneeze), then the zoom-through to the start | 1 |
| 0:25–2:50 | Crossroads meadow | 2, 3 (to "look over there, at the edge of the forest") |
| 2:50–3:38 | Pineberry Bakery (Barnaby comes out; he walks out of shot, cut on) | 3 end |
| 3:38–7:08 | Sunny Straw Field | 4, 5 |
| 7:08–10:35 | Whispering Twig Woods | 6, 7 |
| 10:35–14:05 | Red Clay Hill | 8, 9 |
| 14:05–16:21 | Inside the brick house; next morning's bakery shed seen through the window; bedtime by the fire | 10, 11 |
Penny's calls across the valley (sec. 4 and 6) are a cut to Penny on her hill (or a look-cloud), not a camera trip.

## Code (src/Pigs/)
| File | What |
|---|---|
| theme.ts | colours (`G`, `BG`), `ol` (characters), `olBg` (backgrounds), `hazed` |
| cast.tsx | all characters + `HeldItem`, `DandelionFluff`, `Wheelbarrow` |
| props.tsx | straw/stick/brick houses, bakery, shed, hay bale, signpost, feathers, `SneezeGust`, fireplace, armchair, `MemoryCloud` |
| world.tsx | shared scenery (trees, bushes, flowers, pond…), `Cottage` set (3840 × 1080), `Quilt` |
| valley.tsx | the five places (`PLACES`, `AT`, `*_SPOT`, `feetY`), `Valley`, `ValleySky` (sun, clouds, birds), `ScreenFore` (grass in front of the lens), `FallingLeaves` |
| cam.tsx | `camAt` (keys [t, z, fx, fy], clamped), `Shot`, `Para` (parallax), `frameOn` (a character's shot), `holdKeys` (holds + cuts) |
| timing.ts | `LINES`, `talkOf` (lip-sync), `wordAt`/`lineAt` (cut on a word) |
| Sample.tsx | the motion sample: the shot list and the place change (reference for the editing style) |
| sets.tsx, castSheet.tsx | look-sheet stills · Root.tsx + ../pigs.ts: Studio entry |

## Build notes (after the sample is OK)
- Build each place as a shot list like Sample.tsx: per line, which shot (wide / character / story zoom) from the voiceover timings, so a regenerated voiceover re-syncs.
- Into/out of the cottage: the same zoom-through (or a window shot), no pan.
- Add sleepy eyes to Bumble, Scooter, Tilly and Barnaby; arch bricks fly from Tilly's barrow (1, 2, then the gold keystone); memory cloud of Mama Pig in full colour.
- Watermark (`withWatermark`), level-matched SFX (`sfx/norm/`, `python -X utf8 ../tools/sfxnorm.py --link CucuAdventures`), kidsmusic (new bpm/key/seed), end fade, dense stills check every ~3 s, parts ≤ 2.5 min, **720p GPU renders (`--720` / `--scale=0.6667`) per user instruction (2026-10-27; user explicitly does NOT want 4K)**.
- Then: Shorts (house approach, 35–45 s, spoken hooks ≥ 72), 8K thumbnails, 3 Pinterest pins, Package.md.
