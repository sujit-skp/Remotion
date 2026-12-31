# 001 Why the USA Attacked Cuba — plan and log

User's draft: `001_WhyUsaAttackedCuba.md` (untouched). Film script: `Story Script.txt` (15 chapters, 6,506 spoken words). Facts and corrections: `research.md`. Review: `review.md`.

## ▶ RESUME HERE
STATUS 2026-12-29 08:40: FINAL, `media/videos/Why America Can't Leave Cuba Alone.mp4` (4K, 40:04, 7.7 GB, film QC PASS 08:35 in qc-film.txt). On the user's yes, Part 13 (Raúl Castro as his older self, 30:14 and 30:38) and Part 1 (HARBOR, US spelling, four captions) were re-rendered and the film rejoined with the same soundtrack (join-picture.sh). Parts, voiceover and logs deleted the same morning (user: "do the cleanup"): any further change needs a new voiceover and a full render. Left: check the 2026 news again on upload day, then upload.
User (relayed by the "YouTube channel growth comparison" session, 2026-12-28 night): film stays 40 min; finish tonight; thumbnails final in media/images/thumbnails-single/ (main: Cuba-S5-UsaBombsCuba-Why.png); on-screen text in US spelling from Part 3 on ("harbor", "check").
1. [x] Voiceover: vo_parts.py (3 parts at once, ~4 min) + vo_post.py; 6,506/6,506 tokens, 62 zero-length runs repaired and heard by speech-to-text; beats.json/words.json made; film copy linked at public/stories/001_WhyUsaAttackedCuba/voiceover.wav. Take 1 was 38:11 (too short).
2. [x] Look OK, music (tools/cubamusic.py, 11 beds). Archive photos: archive-picks.tsv → tools/commons_fetch_fast.py (resumes; hard-link new files into public/stories/001_WhyUsaAttackedCuba/img). More candidates: media/images/cand/q/cats.py (resumes, 21 of 89 categories done). Still to do: maps (Straits of Florida, Cuba, Caribbean), archive photos (Commons PD/CC), beats → shots, LayoutGuard on CU-Check, part loop.
3. **On the day of the final render**: re-check the 2026 facts (chapters 1, 13, 14, 15). Changed lines need re-voicing.

## Decisions
- Draft was ~8,470 spoken words (~56 min) → cut to 6,506 (40–45 min rule).
- Reason File (3 boxes, 4 files) and the rent cheque kept from the user's draft. Closing plug for another film and the mid-film "comment now" line dropped; the closing question stays.
- Look: Bean figures; code in `src/stories/cuba/` (cast, props, sets, look). One flag component (US 45/48/50 stars by year, Cuba, Spain, USSR, Venezuela). Kit change: `beret` hat added to `src/kit/Bean.tsx`.
- Strike shown as a drawing with no people hurt; no AI stills passed off as footage.
- User 2026-12-28: characters BIGGER, like Bazinga Reality (Bean s ≈ 1.25–1.4), the host stays the same size; as many archive photos as we can get; finish as soon as possible.
- render: parts are fixed 4,500-frame cuts, so each pN.tsx also fixes the first shot(s) of the next part (p1 already holds b33 and the start of b35: do not move them).
