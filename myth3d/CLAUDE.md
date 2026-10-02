# myth3d — 2D vector story videos (Remotion)

Second YouTube channel: Hindu mythology stories in **Hindi** (voiceover, script and SRT all Hindi). Despite the folder name, the user switched from 3D to **flat 2D SVG vector art drawn in code** (2026-09-30). Don't build new Three.js scenes; the old 3D sample (`src/Shiva/`) is kept for reference only.

## References
- `src/VectorSample/` — 30 s Kailash scene (Shri Yantra, Mahadev silhouette, parallax ridges, gold title): the mythology vector look.
- `src/Meeku/` — "Meeku, the Rainy Day Kitten" (composition `Meeku-Kitten`, story folder `Stories/story2/`): a 57 s English kids' story in the flat-cartoon style of the user's sample images (`Stories/story2/sample*.jpeg`). Reusable pieces:
  - `Kitten.tsx` — poseable tabby (stand/lie/held, walk, hop, moods, meow mouth, wet + shiver, drinking dip).
  - `Riya.tsx` — front-facing girl (stand/hold/reach/sit, walk/run, faces, lip-sync `talk`, bundle/lap slots).
  - `kit.tsx` — keyframe camera (`camAt`/`Cam`), blink, `talkAt` (mouth from voiceover word timings), hearts, clouds, rain, iris wipe.
  - `timeline.ts` — generated from the voiceover JSON.
- Style that matches the samples: solid flat fills, a darker second tone for shading, soft highlights, ground-shadow ellipses, thin dark outlines on people (none on animals), bright colourful sets.

## Workflow
1. Script → voiceover (see the root `CLAUDE.md` for voices; multi-character stories use `tools/dialogue.mjs`). Save it in `Stories/<story>/` and hard-link it into `public/<story>/`.
2. Generate `timeline.ts` from the voiceover JSON; time every action and the camera to the words.
3. SFX: reuse `../exp_vids/public/sfx` (hard-link the needed files into `public/<story>/sfx/`). Missing sounds → `python ../tools/synth.py <sound> --to Stories/<story>/sfx`.
4. One stills check (render a few frames at `--scale=0.4` and tile them with ffmpeg `tile=2x4`), fix, then render.
5. Samples at 720p: `npx remotion render <Id> Stories/<story>/<Name>-720p.mp4 --scale=0.6667 --image-format=jpeg --concurrency=8`. Finals use the 4K flags: `--scale=2 --image-format=png --crf=12 --x264-preset=slow --color-space=bt709 --audio-bitrate=320k`.

Fonts: `@remotion/google-fonts` — YatraOne (Hindi titles), TiroDevanagariHindi (Hindi text), Baloo2 (kids' English titles).
In dialogue stories characters may lip-sync (the exp_vids "characters never talk" rule doesn't apply here).
