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
- [ ] **User: images** → download in scene order into `images/inbox/`, say "images ready"
- [ ] prep_images.py → check images → place name slots → link_story.py → stills check → 4K render → Package.md
