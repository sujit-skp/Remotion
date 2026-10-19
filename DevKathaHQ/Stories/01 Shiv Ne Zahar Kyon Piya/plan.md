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
- [ ] **Next (resume here)**: user reviews the sample → stills pass for the other 11 name cards (scenes 15, 17, 28, 31, 40, 42, 48, 52, 61, 77; move any that cover a character) + contact sheet of all 112 scenes → final 4K render (~1–2 h on the GPU).
- [ ] Final 4K video render: ready to render via `node tools/render-parts.mjs Katha-ShivVish "DevKathaHQ/Stories/01 Shiv Ne Zahar Kyon Piya/media/videos/ShivNeZaharKyonPiya-4K.mp4" --4k --vo "DevKathaHQ/Stories/01 Shiv Ne Zahar Kyon Piya/voiceover.json"`
