# माँ महथिन इंटरप्राइजेज — Promo 1 (9:16, 58–60 s with song breaks)

Status (2026-11-13): **720p previews rendered with stock stand-ins** — media/videos/MaaMahthin-Promo1-{chhath,groove}-preview-720p.mp4 (59.93 s, -13.9 / -13.6 LUFS, TP -1). Waiting for the Flow batch (prompts.txt, 20 portrait stills, loaded into the extension → media/images/inbox/).
**2026-11-13 user review of the preview: audio is good (both mixes approved); the video is not — wants REAL photos/videos of the store instead of AI/stock. Waiting for the user's own store footage (shot list in shotlist.md) → drop into media/footage/; then re-cut src/shots.json around it (stock/Flow only as filler). Flow batch on hold.**
RESUME: `python -X utf8 prep.py` (cleans the Flow sparkle, links public/img/sN.jpg) → check each still → `node scripts/stills.mjs` → `node scripts/render.mjs` (final 1080×1920, both audios) → `node tools/flow-load.mjs --reset`; delete inbox originals after the check.
Edit = src/shots.json (shots, texts, SFX) → src/Promo.tsx; audio = mix.py (+ `groove`), music.py; free stock = media/stock (Pixabay, SOURCES.txt). The shop's posters/clips are NOT used (user: they are for status posts).
Raw take: media/audio/vo.wav; `python -X utf8 tighten.py` cuts silences to 0.2 s (0.45 s after "और अब...").
Next: Flow image prompts → build (Remotion 1080×1920) → render. Film ≈ 45 s (≈1 s music intro + VO + ≈2 s end card).

Name (spoken and on screen): "माँ महथिन इंटरप्राइजेज" (user, 2026-11-13). Voice: hi-IN-ArjunNeural, rate 0.
Facts (all from the shop's own posters in `MaaMathinEnt/`): owner बिरेन्द्र जी, mobile 8051992412,
address "राज दरबार के ठीक सामने, डाक बंगला चौक, बिहिया (भोजपुर)", "किफायती दरों पर", "आसान किस्तों पर उपलब्ध".
The user asked for fewer spoken item names (2026-11-13): the VO names the main products; the rest
(ड्रेसिंग टेबल, स्टूल, तकिया, चादर, कंबल, मच्छरदानी, ट्रॉली बैग, मिल्टन बोतल, फ्रिज स्टैंड, आयरन) appear on screen only.

| # | Voiceover (spoken) | On screen / visual idea |
|---|---|---|
| 1 | बिहिया वालों! घर बसाना हो... या घर सजाना हो... | Empty bright new home → furniture pops in with whooshes |
| 2 | तो चले आइए — माँ महथिन इंटरप्राइजेज! | Big 3D gold name title slams in, sparkle burst, shop front |
| 3 | घर का हर ज़रूरी सामान... एक ही छत के नीचे! | Showroom wide shot (vid2), camera glides in |
| 4 | पलंग, गद्दा, सोफ़ा सेट, अलमीरा... फाइबर कुर्सी-टेबल, और बिस्तर का पूरा सामान। | Fast product cards with labels; bedding montage shows तकिया, चादर, कंबल, मच्छरदानी; ड्रेसिंग टेबल, स्टूल, ट्रॉली बैग, मिल्टन बोतल, फ्रिज स्टैंड flash by |
| 5 | और अब... इलेक्ट्रॉनिक्स की पूरी रेंज! | Lights-out → spotlight reveal of the electronics podium (bass hit) |
| 6 | फ्रिज, कूलर, वाशिंग मशीन, स्मार्ट टीवी... और रसोई के लिए मिक्सर, इंडक्शन और केतली भी! | Appliances on glowing podiums with badges "60 L", "7 kg", "32\" Smart LED", "500 W", "2200 W", "1.5 L"; आयरन (1000 W) flashes in |
| 7 | सब कुछ किफायती दामों पर... और आसान किस्तों पर भी उपलब्ध! | Red-gold "आसान किस्तों पर उपलब्ध" seal stamps in, confetti |
| 8 | तो आज ही पधारें — राज दरबार के ठीक सामने, डाक बंगला चौक, बिहिया, भोजपुर। | Map pin drops; address card |
| 9 | संपर्क करें — बिरेन्द्र जी: आठ शून्य पाँच एक... नौ नौ दो... चार एक दो। | Big number 8051992412 with a ringing phone icon |
| 10 | माँ महथिन इंटरप्राइजेज — आपके घर का भरोसेमंद साथी! | End card: name + number + address, marigold frame, sparkle |

Spoken text with delivery tags: `vo.txt`.

## Plan after OK
- Images: Google Flow 9:16 stills (~14–18 prompts), via the Flow extension; vid1 (electronics) and vid2 (furniture showroom) as B-roll.
- BGM like the Wohna promo; SFX on every cut (whoosh, pop, sparkle, bass hit on the reveal, ding on the price line), all measured under the voice.
- Remotion 1080×1920: swipe/zoom/light-leak transitions, Ken Burns on stills, Hindi text cards.
