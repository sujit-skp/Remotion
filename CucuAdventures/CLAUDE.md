# CucuAdventures — 2D vector story videos (Remotion)

Second YouTube channel: Hindu mythology stories in **Hindi** (voiceover, script and SRT all Hindi), plus English kids' stories. Despite the folder name, the user switched from 3D to **flat 2D SVG vector art drawn in code** (2026-09-30). Don't build new Three.js scenes; the old 3D sample (`src/Shiva/`) is kept for reference only. 1920×1080 at 30 fps; render 4K with `--scale=2`.

## Kids channel: "Cucu Adventures" — watermark on every kids video
- Every kids video from The Little Red Hen onward (films, all aspect variants, shorts) carries the channel logo as a watermark, top-left. The older samples (Ganesh-Race, Ganesh-Race-V2, Meeku-Kitten) stay without it, as the user asked. In `src/Root.tsx`, wrap the component: `const MyFilmW = withWatermark(MyFilm)` from `src/brand/Watermark.tsx`, and use `MyFilmW` in the `<Composition>`. Never register a kids video without it.
- Logo: `Stories/cucu transparent png.png` (original) → `Stories/cucu-logo-watermark.png` (trimmed) → hard link `public/brand/cucu-logo.png`. Size and opacity are set in `WATERMARK` (68 px of a 1080-px short side, 22 px margin, 90%; the user found 112 px too big), so 16:9 and 9:16 match.
- Keep on-screen counters and badges out of the top-left corner. In 9:16, overlays start below `VERTICAL.safeTop`.
- Videos rendered before the watermark existed: render `Cucu-Watermark-H` / `-V` as a transparent PNG at the video's scale and stamp it with ffmpeg `overlay=0:0` (audio copied).
- Thumbnails and Pinterest pins are designed separately and don't get the watermark.
- Each story's YouTube package is `Stories/<story>/Package.md` (`channel: cucu-adventures`, made for kids), written in the fixed headings of `publisher/PACKAGE-FORMAT.md` so the publisher app can read it: one `## SHORT n · <file name>` section per short (YouTube title + description, Instagram and TikTok captions; **every Instagram caption is 1,900–2,100 characters**: hook line, the moment and the moral, questions for parents and kids, "full story on YouTube, link in bio", 20–30 hashtags — details in `publisher/PACKAGE-FORMAT.md`), everything else (comments, replies, keyword map, Pinterest) under `## EXTRAS · …`. Template: `Stories/2 The Goose With The Golden Eggs/Package.md`.

## House style for 2D stories
`src/GaneshRace/` (composition `Ganesh-Race`, story `Stories/s8-ganesh-race/`) is the agreed style. Build new 2D stories from it:
bright sky, meadow and lotus, a smiling sun, round chibi characters with a warm brown outline, springy pop-in motion (`pop`, `backOut`), and plenty of SFX.
Its parts are reusable: `theme.ts` (colours, easing, `blink`), `shapes.tsx` (`Limb`, `Eye`, `Sparkle`, `Heart`, `MangoArt`, gradients), `Background.tsx`, `Parents.tsx` (Shiva, Parvati), `Ganesha.tsx` (Ganesha, Mouse), `Kartikeya.tsx` (Kartikeya on his peacock).
`src/GaneshRaceV2/` is the same film with self-coloured outlines (`ink()` in its `theme.ts` gives each fill a deeper shade of itself).
Avoid realistic, thin-line or all-dark 2D: the user rejected that look (`src/GaneshRaceAdult/`). `src/Neelkanth/` holds five style samples of one adult script (cartoon, 3D, shadow puppet, miniature, clothed stick figures).
- **Every story gets its own environment design** (sky, sun, clouds, hills, trees, buildings, ground): don't reuse the previous story's world. **Outlines are thin and self-coloured** (a deeper shade of each fill, like `Little-Red-Hen-SelfOutline`; `ol()` in `src/GoldenGoose/cast.tsx`), not the thick brown ink line.
- Studio for one story only: give it its own entry (e.g. `src/goose.ts` → `npx remotion studio src/goose.ts`) so the Studio lists just that story.

Side-on characters (hen, chick, duck) show **one eye** with the beak at the front edge of the head; front-facing ones show two eyes with the nose/beak centred.

## References
- `src/GoldenGoose/` — "The Goose with the Golden Eggs" (`Golden-Goose-Part1` …; story `Stories/2 The Goose With The Golden Eggs/`, status in its `plan.md`): ~17 min English multi-voice kids' film, built and reviewed in parts. Jack (front-facing farmer, `cast.tsx`), Goldie (side-on goose), chickens, goats; farm + barn interior in `world.tsx`; its own `stage.tsx` on top of the Red Hen camera/layers.
- `src/RedHen/` — "The Little Red Hen and the Golden Wheat" (`Little-Red-Hen`, `-NoOutline`, `-SelfOutline`; story `Stories/1 THE LITTLE RED HEN/`): a 10 min English multi-voice kids' film in the house style.
  - `cast.tsx` (hen, chick, pig, duck, cat, owl with one shared `Pose`; outline style `ink`/`none`/`self` via `LineCtx`), `stage.tsx` (auto acting: blink, lip-sync, look-at-speaker, emotion from the line's style; camera, parallax, `ViewCtx` for 16:9 or native 9:16), `world.tsx` (farm map, sky/time of day, wheat field, kitchen), `props.tsx`, `timing.ts` (`L(id, speaker)` / `W(id, word)` from `voiceover.json`), `sfx.ts`.
  - `Shorts.tsx` — 9:16 shorts (`Red-Hen-Short-*`) drawn natively for a tall frame (VERTICAL view: camera pulled back, `safeTop` kept clear for the hook line), word-by-word captions, end call to action.
- `src/Meeku/` — "Meeku, the Rainy Day Kitten" (composition `Meeku-Kitten`, story folder `Stories/story2/`): a 57 s English kids' story in the flat-cartoon style of the user's sample images (`Stories/story2/sample*.jpeg`). Reusable pieces:
  - `Kitten.tsx` — poseable tabby (stand/lie/held, walk, hop, moods, meow mouth, wet + shiver, drinking dip).
  - `Riya.tsx` — front-facing girl (stand/hold/reach/sit, walk/run, faces, lip-sync `talk`, bundle/lap slots).
  - `kit.tsx` — keyframe camera (`camAt`/`Cam`), blink, `talkAt` (mouth from voiceover word timings), hearts, clouds, rain, iris wipe.
  - `timeline.ts` — generated from the voiceover JSON.
- `src/VectorSample/` — 30 s Kailash scene (Shri Yantra, Mahadev silhouette, parallax ridges, gold title): the mythology vector look.

## Workflow
1. Script → voiceover (see the root `CLAUDE.md` for voices). Multi-character stories: `tools/cast.mjs` (one Azure voice per character from the story's `cast.json`, styles per line, per-line cache) or `tools/dialogue.mjs`. Save everything in `Stories/<story>/`.
2. Time every action and the camera to the voiceover's line/word timings (`voiceover.json`), so a regenerated voiceover re-syncs the film.
3. SFX: reuse the shared library (`public/sfx/`, see Media). Missing sounds → synthesise them into the shared library (see Media). Animal speakers (a goose's honks) can be a cast.json `sfx` voice in `tools/cast.mjs`. Background music: `python ../tools/kidsmusic.py --seconds <n> --out Stories/<story>/music.mp3`.
4. Check with `npx tsc --noEmit` and `npx eslint src`, one stills check (a few frames at `--scale=0.3`, tiled with ffmpeg `hstack`/`tile`), fix, then render.
5. Samples at 720p (`--scale=0.6667`); finals in 4K. Long videos always in parts (see Commands).

Fonts: `@remotion/google-fonts` — YatraOne (Hindi titles), TiroDevanagariHindi (Hindi text), Baloo2 (kids' English titles).
In dialogue stories characters may lip-sync (the exp_vids "characters never talk" rule doesn't apply here).

## Media
- Story media (voiceover, music, story SFX, renders) lives in `Stories/<story>/`. `public/` is the folder `staticFile()` reads; put **hard links** there (e.g. `public/redhen/`), never copies, junctions or symlinks (Remotion's bundler can't copy those on Windows without Developer Mode).
- **Every new sound effect goes into the shared library** (`python ../tools/synth.py <sound> --to exp_vids`, plain names, add them to `SfxName` in `exp_vids/src/ExtremeWealth/lib/sfx.tsx`), never into a story folder, so every project can use it.
- `public/sfx/` holds hard links to the shared library in `exp_vids/public/sfx/`. After adding sounds to `exp_vids`, link the new ones too:
  `New-Item -ItemType HardLink -Path public\sfx\<name>.mp3 -Target ..\exp_vids\public\sfx\<name>.mp3` (PowerShell, from `CucuAdventures/`).
- Media files are git-ignored (so is `vo-cache/`); story scripts, `cast.json` and `voiceover.json` (the code imports it) are committed.

## Commands (from `CucuAdventures/`)
| Task | Command |
|---|---|
| Preview | `npx remotion studio` |
| Check | `npx tsc --noEmit` and `npx eslint src` |
| Render long videos (always) | `node ../tools/render-parts.mjs <CompId> Stories/<id>/renders/<Name>-4K.mp4 --4k --vo Stories/<id>/voiceover.json` — parts of ≤ 2.5 min cut on scene boundaries, kept in `renders/parts/`; after a fix re-render only those with `--only 2,4`; `--720` for a quick test, `--list` to preview the cuts |
| Render a short clip in 4K | `npx remotion render <CompId> Stories/<id>/renders/<Name>-4K.mp4 --scale=2 --crf=14 --x264-preset=medium --color-space=bt709 --audio-bitrate=320k` |

Packages are installed only at the repo root: `npm install <pkg>@4.0.530 --save-exact -w CucuAdventures`. Keep every `@remotion/*` package on the same version.
The Remotion agent skills (`npx remotion skills add`) live in `.agents/skills` and `.claude/skills`. Re-run that command after a fresh clone.
