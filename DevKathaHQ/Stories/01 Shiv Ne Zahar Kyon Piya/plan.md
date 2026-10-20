# 02 · शिव ने ज़हर क्यों पिया और साँप को गले क्यों लगाया — plan

Composition `Katha-ShivVish` · slug `shivvish` · source files `characters.txt`, `scenes.txt` (everything else is generated).

## Story refinement (vs the original .txt)
- Kept every event and both explanations (Purana account + later bhakti interpretation, with the honest "not directly in the main Puranas" line).
- Smoothed the narration for speaking: shorter joins, storyteller rhythm, "ज़हर" → "विष" where it reads better in a sacred register.
- Quotes became voiced lines: Vishnu (2 lines), the devas' prayer (chorus), Parvati, Shiva (2 lines); "हर हर महादेव" is chanted by a crowd chorus at the start of the churning and at the end.
- The mid-story CTA (like/share/subscribe) moved to the end, after the conclusion. Comment request kept ("हर हर महादेव / ॐ नमः शिवाय").
- Closing line "ज़िंदगी का तमाचा नहीं" → "भय का चिह्न नहीं, बलिदान का मुकुट है" (the original phrase reads oddly).
- The spiritual-meaning list (कुंडलिनी, समय का चक्र, भय पर जीत) is narrated as flowing sentences, not a list.

## Numbers
- 112 scenes (words per scene 8–28, avg 17), Mode B 85 (75 %) / A 27.
- Voiceover 13:25 (Arjun narrator ~152 wpm); video ≈ 13:33 incl. 3.6 s title hold and 4 s end screen.
- Prompts: 12 character references, 112 scenes, 2 community posts (1:1).

## Voices (`cast.json`)
NARRATOR Arjun · SHIVA Madhur (−6 % pitch, −6 % rate) · VISHNU Aarav (−3 %, −9 %) · PARVATI Swara empathetic (−12 % rate) · DEVAS chorus (Kunal, Rehaan, Aarav) · CROWD chorus (+ Arjun).

## Name cards (handwritten, bottom centre) — first appearance
दुर्वासा 8 · इंद्र 9 · ऐरावत 10 · बलि 15 · विष्णु 17 · कूर्म 28 · वासुकी 31 · लक्ष्मी 40 · हलाहल 42 · ब्रह्मा 48 · शिव 52 · पार्वती 61 · नीलकंठ 77.
Slots are `auto` (bottom) until the images are checked.

## Music moods (by section)
परिचय mystery · खंड 1 calm · खंड 2 bhakti · खंड 3 tension · खंड 4 mystery · खंड 5 sorrow · खंड 6 bhakti · खंड 7 calm · निष्कर्ष divine.

## Status
- [x] Refined story, micro-beats, characters, lock strings, palette, mode map, `prompts.txt`
- [x] Voiceover
- [x] New katha SFX in the shared library (shankh, damru, gong, thunder, sea-waves, churn, hiss, poison-smoke, …)
- [x] Remotion project + `Katha` composition (placeholders until images arrive), handwritten names, title card, end screen, logo
- [x] Music (`music.mp3`, plan in `music-plan.json`; listen: `media/audio/samples/opening-mix-90s.mp3`)
- [x] **Free Images & Videos pipeline**: 92 high-res mythology images + 35 dynamic stock videos from Pixabay & Commons (4K Shiva, 4K ocean churning storm, poison smoke, 4K mountain peaks, 4K cosmic galaxy space, and temple meditation)
- [x] Pixabay API key configured in `.env` (`PIXABAY_API_KEY`) and automated via `tools/fetch_pixabay.py`
- [x] 4K Lanczos upscale (`media/images/4k/`) + MP4 video conversions (`media/videos/scenes/`)
- [x] `link_story.py` hard links into `DevKathaHQ/public/shivvish/` and `assets.json` updated (112/112 scenes active: 92 images + 35 videos)
- [x] Remotion `Katha.tsx` upgraded to seamlessly support both `<Img>` and `<OffthreadVideo>` scenes
- [x] Remotion composition test passed (stills verified at frame 30, 100 and 3900)
- [x] **Real Flow images (2026-10-18)**: 112 scenes made in Google Flow (Auto-Pilot extension), 2K → `prep_images.py` → `media/images/scene1–112.png` (2752×1536, sparkle removed); `link_story.py` re-run → assets.json 112 images, 0 videos. The Pixabay stock clips were moved aside to `media/videos/stock-scenes/` (not used; Katha prefers a video over an image, so they would cover the Flow images). Character sheets: `media/images/characters/char01-shiva.jpg … char12-brahma.jpg`; alternate `media/images/alternates/scene53-alt.jpg` (both hard links to the Downloads originals — Downloads holds the only original JPGs).
- [x] Name cards: scene 8 `durvasa@right-low`, scene 9 `indra@top` (ink cards now support left-*/right-* slots, `src/Katha/Cards.tsx`). Scenes 1–10 checked.
- [x] Sample: `media/videos/samples/scenes1-10-720p.mp4` (frames 0–2139, 71 s), waiting for the user's review.
- [x] 2026-10-19 fixes after the user's review: painted light rays removed (and no automatic Mode-B glow); name-card mask padded so matras/glow aren't clipped; low cards raised ~150 px off the bottom; all 13 cards placed clear of characters (slots in `scenes.txt`). User OK'd the sample.
- [x] Logo watermark sharpened (2026-10-19): `public/brand/logo-192.png` (Lanczos copy of `brand/logo Transparent.png`, drawn 1:1 at 4K), opacity 95 %.
- [x] **FINAL 4K FILM DONE 2026-10-19**: `media/videos/ShivNeZaharKyonPiya-4K.mp4` (3840×2160, 30 fps, AAC, 13:34, 4.5 GB; GPU, 6 parts kept in `media/videos/parts/` for `--only` re-renders). Joins and logo checked. `Package.md` `file:` points at it.
- [x] **v2 changes (2026-10-20, user)**: pronunciation `cast.json` `say` (पार्वती → "पार वती", नफ़रत → "नफ़ रत"; `tools/cast.mjs` alias matching fixed for Devanagari, 4 lines re-voiced, VO 13:26); music = the user's BGM via `tools/bgm_mix.py` + `bgm.json` (cello for mystery/sorrow/divine, temple-calm for calm, krishna for bhakti, standoff for tension; all at -24 LUFS, looped and crossfaded); SFX now from the level-matched `public/sfx/norm/` (were 20–30 dB under the voice); new effects with synced sounds: lightning bolts + thunder (11 scenes), shake + boom (18), energy beam/shockwave + whoosh/divine-hit (12).
- [x] v2 part 1 rendered 2026-10-20 (new `parts/…-01.mp4`) → preview with sound `media/videos/preview/part1-4K.mp4`; pronunciation clip `media/audio/samples/pronunciation-check.mp3`. **Parts 02–06 in `parts/` are still the OLD v1 renders.**
- [x] User OK'd part 1 visuals; asked for no repeated SFX → 57 new variants (shimmer ×6, temple-bell ×4, singing-bowl ×3, boom ×4, + 2–3 each for 15 more sounds) and story-wide rotation (`src/Katha/sfxVariants.ts`). Part 1 preview re-muxed with the new sound.
- [x] **v2 FILM DONE 2026-10-20 22:16**: `media/videos/ShivNeZaharKyonPiya-4K.mp4` (3840×2160, 30 fps, AAC, 13:34.6, 4.6 GB, -17.7 LUFS, peak -3.0 dBFS). All 6 parts re-rendered today.
- [ ] Delete `media/videos/preview/` (6 part previews, ~4.2 GB, duplicates of the film) once the user has finished reviewing them.
- [ ] User: thumbnail → `media/images/thumbnails/thumb1.png` (Package.md expects it); community-post images `post1.png`, `post2.png`.
- [ ] Unused leftovers from the stock-image experiment, for the user to decide: `media/videos/stock-scenes/` (21 Pixabay clips), `media/videos/preview-60s.mp4`.
- [ ] Final 4K video render: ready to render via `node tools/render-parts.mjs Katha-ShivVish "DevKathaHQ/Stories/01 Shiv Ne Zahar Kyon Piya/media/videos/ShivNeZaharKyonPiya-4K.mp4" --4k --vo "DevKathaHQ/Stories/01 Shiv Ne Zahar Kyon Piya/voiceover.json"`
