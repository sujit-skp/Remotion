# Wohna promo 3 — plan / status

Brief: `brief.md` ("Your December Chapter Starts Here" ❄️ · Meta Reels / Instagram / Facebook Ads, 9:16 vertical 1080×1920, `--4k` 2160×3840).

## Pipeline
1. [x] Analysed `promo2` architecture, `december/listings.json`, `december/assets/*`, and verified all 6 `wohna.eu` property pages live (pricing, districts, room sizes, availability from Dec 1, 2026). Selected 5 distinct districts (`0, 1, 3, 4, 5`).
2. [x] Created `promo3/` structure and staged `winter.png`, `dinner.png`, `listing.png`, `dates.png`, `room-0..5.webp`, and `wohna-mark.svg`.
3. [x] Generated Azure voiceover (`en-US-Andrew:DragonHDLatestNeural`, 68 words, 0 dropouts), retimed via `scripts/build_vo.py` (`35.113 s`, `media/audio/vo-timed.wav` + `src/words.json`).
4. [x] Built `scripts/music.py` (125 BPM, `1.92 s/bar`, modern electronic with crystal sparkles, grid-locked so ROOM 01–05 land on consecutive bar downbeats) and `scripts/mix.py` (VO + ducked music + 29 normalized SFX cues with zero < 30 s repeats → `public/audio/mix.wav`).
5. [x] Built Remotion 9:16 composition (`src/index.tsx`, `src/kit.tsx`, `src/ui.tsx`, `src/listings.ts`, `src/Promo.tsx`).
6. [x] Verified `tsc --noEmit`, inspected all 3 contact sheets (`media/images/stills/sheet-01..03.jpg`), refined layout/transitions, re-checked contact sheets, and rendered `media/videos/Wohna-Promo3-1080x1920.mp4`.

## Verified Final Output
- **File:** `media/videos/Wohna-Promo3-1080x1920.mp4`
- **Video:** `h264`, `1080×1920`, `30 fps`, `35.112 s`, `20.9 MB` (`20,935,333` bytes)
- **Audio:** `aac`, `48000 Hz` stereo, `-14.0 LUFS` integrated, `4.4 LU` LRA, `-0.9 dBFS` true peak
- **4K option:** Run `node scripts/render.mjs --4k` in `promo3/` to export `media/videos/Wohna-Promo3-4K-2160x3840.mp4`.
