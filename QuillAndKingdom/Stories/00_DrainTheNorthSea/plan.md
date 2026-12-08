# 00 Drain the North Sea — sample of the "drain the sea" effect (2026-12-07)

Asked by the user after a breakdown of an X/Twitter Short ("Why there's no bridge between Europe & Africa"): build a
50–59 s sample of its sea-draining effect in our setup, in Quill & Kingdom. Our topic, our data, our style — none of
their footage. 16:9 like every Quill film; no burned-in captions (Quill uploads the SRT).

## Pieces
- Script `voiceover script.txt` (126 words, facts in `research.md`), voiced andrew-hd `--wav` → `media/audio/voiceover.wav`
  48.6 s, 0 zero-length words; starts 1.0 s into the film. Hard link `public/stories/00_DrainTheNorthSea/voiceover.wav`.
- Music `tools/northseamusic.py` → `media/audio/bgm.wav` (54 s, −24 LUFS, five sections), hard link in public/.
- Map data: `tools/crop_s2.py northsea -6 12 48.5 59 --zoom 8 --year 2017 --width 4096` (Sentinel-2 cloudless 2017,
  CC BY 4.0) and the new `tools/crop_dem.py northsea-dem --sat northsea` (AWS Terrain Tiles heights on the same grid,
  coast made to agree with the image, sea painted over in `northsea-fill.jpg`).
- Host v4 bottom right only in 0.3–7.8 s and 43.6–49.8 s (user: "not all the time, just like other stories").
- Code `src/stories/drainsea/DrainSea.tsx`, composition `DS-Sample` (54 s, 30 fps). One three.js mesh, vertices below
  the sea level held flat at the level → lowering `uSea` drains the sea; per-pixel colour: satellite land, sand seabed
  with 10 m contours, Doggerland green, teal water with a foam line. Overlay: year chip, sea-level gauge, Cinzel labels
  (fade out before any edge), rivers, walking route, camps, 1931 card, Dover ring, ferry.

## Timeline (film s)
0–4 top-down + title · 4.6–11.4 drain 0→−120 m while the camera tilts · 12.6 Britain/Europe + walking route ·
17.9 Doggerland (land greens) · 19.6–24.4 Thames + Rhine → Channel River · 26.3 camps · 28.3 1931 card + pin ·
34.6–37.2 refill to −27 m (Dogger Bank island) · 38.6–41.6 → 0 m, Strait of Dover · 45–53 Dover–Calais ferry · fade.

## Render
`node ../tools/render-parts.mjs DS-Sample "Stories/00_DrainTheNorthSea/media/videos/DrainTheNorthSea-720p.mp4" --720`
(GPU path), then `tools/qc-video.sh`.
