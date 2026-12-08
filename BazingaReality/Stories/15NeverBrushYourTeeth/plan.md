# Story 15: You Never Brush Your Teeth (plan + status)

## ✅ FILM DELIVERED — 2026-12-02 00:16 (v2, gateway style)
- **Film**: `media/videos/What Happens If You Never Brush Your Teeth Again - FULL-4K.mp4` — 34:55.6, 3840×2160, 30 fps,
  62,868/62,868 frames (= sum of the 16 parts), AAC 320k. **Film QC PASS** (renders/qc-film.txt/.jpg): -24.0 LUFS, peak
  -4.7 dBTP, no black/freeze outside the end, music+SFX 42.6 dB under the voice, **0 mix spots** (loudest 10.4 dB under).
  The per-part mix spots of P3/P7/P10/P11/P12/P15 were measuring artefacts (gone in the film).
- One real spot was fixed audio-only after the first film QC: the elevator "dingdong" at 0:32 was 2 dB under the voice
  → act1 gain 0.5 → 0.08, audio chunk 0 re-rendered + spliced (sample-exact), film remuxed (video copied, no picture
  re-render), QC re-run = clean. Script: renders/fix-audio-chunk0.sh.
- Whole-film contact sheet looked at: continuous across all 16 joins, ends on black.
- **Known, kept by user decision**: part 8 issues (film ≈17:00.6 0.4 s flash of the old INSTALLING box; ≈18:07–18:56
  red-dress Nina sliver at the left edge in the hallway; ≈18:56 Owen's face jump into part 9). Pictures:
  renders/part08-issue-join7to8.png, part08-issue-join8to9.png. Code is fixed, so a future re-render would be clean.
- **Package**: Package.md re-checked for v2 (timestamps, claims, 8K thumbnail paths); thumbnails thumb1–4-8K.png
  (7680×4320) + the user's 4 thumb-user*-4K.png; 4 community cards unchanged (still match).
- **Cleanup done**: media/videos/parts/ (2.3 GB), per-part logs/QC files, scratch bundles (~9 GB) deleted.
  Quill 06 Mongol parts (11 GB) NOT deleted — its plan.md keeps them until the user answers its fix list.
- **Playbook for the next story**: `BazingaReality/NEXT-STORY-PLAYBOOK.md` (linked from BazingaReality/CLAUDE.md).
- Open: commit (user asks), upload.

## ▶▶▶▶ RESUME HERE (2026-12-01 ~19:30) — "finish this film in this style" (user OK'd P1 + P2 v3, no more review stops)
User: P2 good → delete the v1 film (DONE) → finish the whole film in the gateway style → rule for BR updated (DONE:
BazingaReality/CLAUDE.md style rules + pipeline step 5; memory zoom-travel-not-slides).
- FOUND + FIXED: every act3–5 `Fade` was an HTML AbsoluteFill inside the scene <svg> → never rendered (those scene
  changes were hard cuts). lib/travel.tsx now has `Veil` (SVG rect) + `crossScene()` (PortalZoom between two scene
  bodies of different worlds; forward dive or reverse pull-out) + gateRect/gateCircle.
- P3 v3 DONE 19:11 QC PASS (4 mix spots 7–9 dB = same as v2, re-measure on final audio). 2→3 join match. Gateways: 1929 ad →
  mouth; city → pull out of Owen's grin in the mirror; mirror → office; Owen's mouth → tongue; tongue scene no longer
  slides 2,600 px (molar gaps framed at fx 3700); tongue photo moved down (was cut at the top).
- P4 v3 RENDERING (frozen-p4v3): pull out of Owen's mouth → office; dive into grin → mouth; tartar photo → driveway;
  crack in the concrete → mouth; DAY 14 clock → DAY 14 clock at the molars (was an 1,800 px slide).
- P5 (act5) reworked, NOT yet stills-checked: 1965 card → lab; bench→chart hop (paper card now on the wall chart);
  paper card → students; dental lamp → microscope; chart→easel hop; red-gummed face → gums; siren → trench.
  neon lap added by hand: laps.lab5 = [640–646 lamp1] (no full rescan: it would reshuffle laps of rendered parts).
- P6 (act6.tsx, NEW, 779.41 → 892.03) written + registered, tsc/eslint/check-sfx clean, NOT stills-checked:
  mouth pocket → periodontitis → immune system eats bone → hop to molar cavities → dive into the cavity → kitchen
  (ice zap, 30 s ache, left side) → wall calendar MONTH 3 → mirror close-up (gums/tartar/shadow) → DENTAL SHAME.
  Part 7 should dive through that bathroom mirror into the social scenes (SocialSpaces set exists in lib/sets).
- ▶ SESSION 2026-12-01 night (resumed from STATUS 19:58; Claude builds, no Gemini, no review stops):
  - P6 stills (every 2 s + 5 per travel) → FIXED: mouth labels/no-sign circles cut at the top (y 150/170/210 → 240/250/290),
    periodontitis photo cut at the top (y 210 → 330), mirror-scene brain cut at the top (now beside Owen's head).
    Re-checked those times. Frozen scratchpad/frozen-p6 → Part 6 4K.
  - PART 6 DONE 20:23 (9 min) QC PASS: 3379/3379 fr, -24.0 LUFS, peak -6.7, 0 mix spots, no black/freeze. 5→6 join
    checked on the files (match). QC sheet looked at.
  - WRITTEN (not stills-checked): act11.tsx (P11, 1379.24→1515.82) + act12.tsx (P12, →1647.80), registered, tsc/eslint/
    anchors clean; new shared lib/actui.tsx (Pill, Framed, Flame, Helix, Chomper, Screen, SrcChip); act10 now exports
    BodyD (P11's first frame lays it over the highway and fades it = join contract).
  - P7 stills → FIXED: board empty ~10 s during the 2008-study intro (camera now zooms onto the board at the start and
    the board shows "2008 STUDY · KERSHAW, NEWTON & WILLIAMS · BRITISH DENTAL JOURNAL"), host cut at the bottom edge when
    the camera zoomed (host removed from act7), "FIVE QUIET SHIFTS" over the INSTALLING box/number circles (box fades,
    circles now a column right of Nina). Re-checked. Frozen scratchpad/frozen-p7 → Part 7 4K RENDERING (~20:55).
  - WRITTEN: act13.tsx (P13 →1764.51: skull dive → anthropology hall → S. mutans acid factory → Paleolithic cave → farming
    assumption → Grotte des Pigeons photo) + act14.tsx (P14 →1879.06: photo dive → cave 15,000 yrs ago, 51.2 %, acorns/
    pine nuts → mouth balance → Hopkins' billboard: evolutionary patch → gumline biofilm → bathroom). Registered,
    tsc/eslint/anchors clean, not stills-checked.
  - PART 7 DONE (9 min) QC PASS: 3857/3857 fr, -24.1 LUFS, 1 mix spot 8.8 dB @ part 78.4 s (film ≈970.4 → re-measure on
    final audio). 6→7 join checked on the files (match; one-frame blink differs only).
  - P8 stills → FIXED: Nina a sliver at the right edge in the face close-ups (she now steps back 90 px as the camera
    zooms in), "UPPER LIP TIGHT" tag on the Duchenne photo (photos fade during the 2nd close-up), fear cloud cut at the
    top before its dive (cloud lowered, camera raised; Nina stays in frame). Frozen frozen-p8 → Part 8 RENDERING 20:53.
  - WRITTEN: act15.tsx (P15 →1984.93: spit don't rinse → fluoride enamel → mirror dive → acidic drinks → sanding →
    border/cosmetic brushing) + act16.tsx (P16, LAST, →2095.61 = last word + 1.45 s; 45° brush, floss, tongue → pain is
    no alarm → alarm-clock dive → Thursday 11:30 bed → cloud dive → dinner laugh, fence, host CTA, subscribe). compositions:
    last part gets the 2 s FadeOut. Fixed non-monotonic camera keys in act11/13/14/16. All tsc/eslint/anchors/SFX clean.
  - PART 8 DONE 21:02 (8 min) QC PASS: 3465/3465 fr, -24.4 LUFS, 0 mix spots. BUT 7→8 JOIN JUMP found on the files:
    act8's copy of Part 7's last overlays still had the old INSTALLING box + row of 1–5 circles (my P7 fix moved them).
    Fixed in act8 (copy now = P7's column of circles, no box; still checked = match). part08-4K.mp4 NOT re-rendered
    (rule: user decides) → USER REVIEW LIST:
    | part08-4K | 0:00–0:00.4 | film 17:00.6 | old INSTALLING box + row of number circles flash, then fade | fixed in code; re-render P8 ~9 min |
  - P9 stills → FIXED: pills over the "SAY CHEESE!" banner of the photo backdrop (banner text removed from
    SocialSpaces — not visible in any rendered part), Owen cut in half at the right edge during the loop-board zoom
    (he now fades out with the group). Re-checked. Frozen frozen-p9 → Part 9 RENDERING ~21:20.
  - PART 9 DONE 21:17 (7 min) QC PASS: 3325/3325 fr, -24.2 LUFS, 0 mix spots. 8→9 join on the files: MISMATCH caused by
    part08 (red-dress Nina from the dinner = a sliver at the LEFT EDGE through the whole hallway stretch ≈1087–1136, and
    Owen "worried" vs P9's "embarrassed"). Fixed in act8 (Nina not drawn in the hall; Owen embarrassed from "tilt away")
    → still of the new P8 end = P9 first frame (blink only). Added to the USER REVIEW LIST:
    | part08-4K | ~1:07–1:55 | film 18:07–18:56 | red-dress Nina cut at the left edge in the hallway | fixed in code |
    | part08-4K | last frame | film 18:56 | Owen's face ≠ Part 9's first frame | fixed in code |
    → recommend re-rendering Part 8 once (fixes all three; ~9 min). Waiting for the user.
    USER DECISION (2026-12-01 ~21:50): do NOT re-render Part 8 (keep part08-4K as is) — "don't make these kind of
    mistakes anymore" → rule added (BR CLAUDE.md join rule + memory join-and-edge-checks).
  - P10 stills → FIXED: ~26 s near-static wide frame over the PISA numbers (camera now pushes in on the healthy dot +
    pencil eraser, out again for "severe"; new pill "A YEAR OR MORE WITHOUT HYGIENE"), top pills overlapping the set's
    "GUM WOUND" label (all act10 body-highway pills moved to the bottom band y 1000). Re-checked. frozen-p10 → Part 10
    RENDERING ~21:35.
  - PART 10 DONE 21:33 (8 min) QC PASS: 3969/3969 fr, -25.0 LUFS, 2 mix spots (worst 8.0 dB @ part 85.6 s = film
    ≈1332.5, kitchen) → re-measure on the final audio. 9→10 join checked on the files (match).
  - P11 stills (first check of act11) → FIXED: body-highway pills overlapped the set labels "HEART & ARTERIES" /
    "BLOOD–BRAIN BARRIER" (moved to the bottom band; artery photo shifted left), gum-pocket camera sat on the tooth
    crowns with tiny microbes at the bottom (camera lowered fy 640→760/780; P. gingivalis, white cells, enzymes bigger).
    Re-checked. frozen-p11 → Part 11 RENDERING ~21:55.
  - PART 11 DONE 21:49 (9 min) QC PASS: 4098/4098 fr, -25.0 LUFS; 6 mix spots 8.5–9.8 dB (measure had lag 0.31 ms /
    corr 0.993 like P3/P7/P10 → re-measure on the final audio). 10→11 join checked on the files (match).
  - P12 stills (first check of act12; 11→12 first-frame still = P11 rendered last frame ✓) → FIXED: board blank ~7 s
    (now REAL SCIENCE ✓ / INTERNET FEAR ✗ cards) and ~3 s before "chewing" (title ONE MORE BRAIN LINK…), jaw icon ×1.6,
    host's feet cut at the bottom in the lab panel (camera fy 460→540), host cut at the left edge in the timeline/skull
    shots (he fades out at "Human beings"). Re-checked. frozen-p12 → Part 12 RENDERING 21:55.
  - User (22:00): "meanwhile fix the thumbnails, and package". DONE in code/text while P12 renders:
    Package.md re-checked against v2 (timestamps 00:00/02:17/06:45/10:19/14:52/20:47/27:28 from VO word times; v1-only
    claims removed: Leeuwenhoek, credit-card wound, tingle, spinach, chewing sticks; Nesse 37–39 cm² palm-sized; Feng 2001
    source dropped, Dewhirst 2010 added; thumbnail paths → thumbN-8K.png; description 4,466 chars). thumbs.tsx: Thumb1 no
    more fake bent pointing arm + redundant DAY 14 chip (worried Owen, red ring on the tartar), Thumb2 arms down, Thumb3
    gum pack lowered/smaller (was touching Owen's face). Render all four at 8K (--scale=4) in the gap after P12, then
    look at each full-size; delete the old thumb1–4-4K.png once the 8K ones are checked. Cards 1–4 still match v2
    (12 volunteers sourced in review.md).
  - PART 12 DONE 22:04 (9 min) QC PASS: 3959/3959 fr, -23.6 LUFS, 3 mix spots (same lag 0.31 ms artefact → re-measure).
    11→12 join checked on the files (match).
  - THUMBNAILS DONE 22:15: thumb1–4-8K.png (7680×4320) rendered + looked at full-size: T1 red ring now on the tartar
    teeth (first try sat on the neck), T3 Owen moved left + smaller gum pack in Nina's hand (no longer touching Owen).
    Old thumb1–4-4K.png deleted. User's thumb-user*-4K.png untouched.
  - P13 stills (12→13 first-frame still = P12 rendered last frame ✓) → FIXED: hall hops showed half of the neighbouring
    frames with cut text (only the frame in focus keeps its content now), gum-arch overlapped "NO CAVITIES" (smaller
    arch), acid-factory S. mutans tiny in an empty frame (×1.9) and the thin-air no-sign over the real photo (photo
    moved bottom-left). Re-checked. frozen-p13 → Part 13 4K.
  - PART 13 DONE 22:23 (7 min) QC PASS: 3501/3501 fr, -24.1 LUFS, 0 mix spots. 12→13 join on the files = match.
  - P14 stills (13→14 first-frame still = P13 rendered last frame ✓) → FIXED: "51.2% OF THEIR TEETH" + tooth grid drawn
    over the woman's head and she was cut at the right edge (she now stands between fire and stone; the stat fades after
    "Why?"), acorn photo over the man's head + pine-nut photo over the skulls (now framed on the cave wall, one after the
    other), grinding arm pointing up (now down to the stone), stopwatch's own "2:00" garbling "A 2-MINUTE PEACE
    TREATY", Hopkins name tag below the frame (now above him), "THREE TINY MISTAKES" over the number circles, bathroom
    stopwatch cut at the right edge and BIOLOGY/COMMERCIALS cards completely off screen (moved into frame).
    Re-checked. frozen-p14 → Part 14 4K.
  - PART 14 DONE 22:42 (8 min) QC PASS: 3437/3437 fr, -23.3 LUFS, 0 mix spots. 13→14 join on the files = match.
  - P15 stills (14→15 first-frame still = P14 rendered last frame ✓) → FIXED: Owen's body hung in front of the mirror
    during the mirror dive (he now walks out of frame before it), sanding toothbrush tiny (×2), front-teeth labels over
    the tooth crowns (bottom band, also in act16's front-teeth scene) + P. gingivalis bigger. Re-checked.
    frozen-p15 → Part 15 4K. PART 15 DONE 22:55 (6 min) QC PASS: 3176/3176 fr, -23.1 LUFS, 3 mix spots (lag artefact →
    re-measure); 14→15 join on the files = match.
  - P16 stills (15→16 first-frame still = P15 rendered last frame ✓; fade to black over the last 2 s ✓) → FIXED: floss
    nearly invisible (thick blue now), bathroom alarm clock (gateway) half cut at the right edge (x 2100 → 1880),
    stopwatch + "× 2" over Nina's head (moved to the empty wall right of the table). Re-checked. check-sfx OK
    (788 cues, film end 2095.61). frozen-p16 → Part 16 (LAST, end-ok 2.5 s) RENDERING 23:01.
  - RENDER TIMES (final v3 gateway renders, 4K GPU path: Chrome angle → JPEG → NVENC, 3 workers, below-normal priority;
    from renders/part-loop.status START → RENDERED; QC adds ~1–1.5 min per part):
    | part | frames | length | start | done | render time | fps |
    |---|---|---|---|---|---|---|
    | 01 | 4128 | 137.6 s | 18:04:48 | 18:14:13 | 9m25s | 7.3 |
    | 02 | 4900 | 163.3 s | 18:27:53 | 18:39:53 | 12m00s | 6.8 |
    | 03 | 4810 | 160.3 s | 18:58:32 | 19:11:05 | 12m33s | 6.4 |
    | 04 | 4675 | 155.8 s | 19:17:28 | 19:30:12 | 12m44s | 6.1 |
    | 05 | 4869 | 162.3 s | 19:37:36 | 19:49:50 | 12m14s | 6.6 |
    | 06 | 3379 | 112.6 s | 20:13:08 | 20:23:02 | 9m54s | 5.7 |
    | 07 | 3857 | 128.6 s | 20:34:49 | 20:44:25 | 9m36s | 6.7 |
    | 08 | 3465 | 115.5 s | 20:53:43 | 21:02:42 | 8m59s | 6.4 |
    | 09 | 3325 | 110.8 s | 21:10:30 | 21:17:54 | 7m24s | 7.5 |
    | 10 | 3969 | 132.3 s | 21:24:58 | 21:32:58 | 8m00s | 8.3 |
    | 11 | 4098 | 136.6 s | 21:39:24 | 21:48:56 | 9m32s | 7.2 |
    | 12 | 3959 | 132.0 s | 21:55:26 | 22:04:41 | 9m15s | 7.1 |
    | 13 | 3501 | 116.7 s | 22:15:50 | 22:23:33 | 7m43s | 7.6 |
    | 14 | 3437 | 114.6 s | 22:34:16 | 22:42:28 | 8m12s | 7.0 |
    | 15 | 3176 | 105.9 s | 22:48:20 | 22:55:19 | 6m59s | 7.6 |
    | 16 | 3320 | 110.7 s | 23:01:33 | 23:09:08 | 7m35s | 7.3 |
    All 16 parts: 2 h 32 min of GPU render for 62,868 frames = 34:56 of film (≈ 4.4 min of render per film minute,
    ~6.9 fps average).
  - PART 16 DONE 23:09 QC PASS: 3320/3320 fr, -23.5 LUFS, 0 mix spots; 15→16 join on the files = match; last frame
    black (YAVG 14). ALL 16 PARTS RENDERED.
  - FULL AUDIO DONE 23:25 (4 chunks, 15 min): 100,588,800 samples = 62,868 × 1600 exactly.
  - JOINED ~23:30 (MPEG-TS): media/videos/What Happens If You Never Brush Your Teeth Again - FULL-4K.mp4,
    62,868 video frames = sum of the parts. (join-full.sh fix: ffprobe csv adds a trailing comma → tr -dc 0-9.)
    Film QC running (renders/qc-film.txt/.jpg).
    Superseded earlier renders (slide-style v2, deleted): P1 10 min, P2 16 min, P3 13 min, P4 11 min.
  - NEXT: QC P16 + 15→16 join → full-audio.sh frozen-p16 (4 chunks) → join-full.sh → film QC (qc-video on the film,
    re-measure mix spots of P3/P7/P10/P11/P12/P15 + P1 pour) → whole-film sheet → delete parts/ + frozen bundles. renders/full-audio.sh + join-full.sh rewritten for v2 (16 parts, frame counts
    read from the bundle / parts; join checks frames = sum of parts).
  - ETA given to user at 20:58: film done ~01:30–02:00 (8 parts × ~25–30 min + audio/join/QC ~30 min).
  - Remaining parts planned (≈2–2.3 min each, all cut in sentence pauses):
    P11 1379.2→~1515.5 (arteries → P. gingivalis → BBB → Dominy 2019 → mouse study) · P12 →~1647.5 (honest "No" → chewing
    → Year 3–5 abscess → tooth loss/dementia → anchors → "wait a second" → 300,000 yrs) · P13 →~1764 (anthropology lab →
    fuel → S. mutans → Paleolithic → historians/Humphrey 2014) · P14 →~1879 (Grotte des Pigeons 51.2 % → acorns → flip →
    Hopkins → evolutionary patch → three mistakes) · P15 →~1985 (spit don't rinse → acid + brushing) · P16 → end (border,
    pain alarm, Thursday night, closing CTA, 2 s fade).
- ▶ STATUS 19:58 (session stopped here, user asked to save + resume in a new session):
  RENDERED + QC PASS (media/videos/parts/): part01–part05-4K.mp4 (all v3 gateway style; joins 1→2, 2→3, 3→4, 4→5
  checked on the files = match). Render speed ≈ 6–7 fps → ~12 min per part (+1.5 min QC).
  WRITTEN, registered in compositions.tsx, tsc/eslint/check-sfx clean, stills NOT yet checked:
    P6 act6.tsx  779.41→892.03  pocket→periodontitis→bone→cavities→kitchen zap→calendar MONTH 3→mirror→DENTAL SHAME
    P7 act7.tsx  892.03→1020.61 mirror dive→2008 Kershaw study (180 dots, 3 face cards, 4-trait chart)→decayed card
                 dive→dinner glance→alarm bell→installing→FIVE QUIET SHIFTS
    P8 act8.tsx  1020.61→1136.10 ①replacement smile (face zoom, Duchenne photos) ②hand shield (fear-cloud dive→hall)
                 ③eye-contact drift
    P9 act9.tsx  1136.10→1246.93 ④breath/retreat ⑤feedback loop (door dive→group photo→loop on backdrop)→loop dive→
                 body highway: DENTISTRY|MEDICINE wall collapses
    P10 act10.tsx 1246.93→1379.24 PISA (Nesse 2008: 0.3 vs 37–39 cm²)→patch dive→forearm wound→pull out of Owen's
                 lips (kitchen)→chew dive→piston→transient bacteremia→systemic inflammation
  A stills run for P6 was started into scratchpad b6/st12 when the session stopped — just redo it.
  NEXT (part loop, one render at a time, check GPU processes first):
    1. bundle → P6 stills (every 2 s + 5 frames per travel; travels at 845.89 cavity→kitchen, 861.53 calendar) →
       fix → freeze → `bash Stories/15NeverBrushYourTeeth/renders/part.sh 6 <frozen bundle>` (from BazingaReality/)
    2. while P6 renders: nothing heavy; after QC → P7 stills → render … through P10.
    3. Write P11+ from "First stop: your arteries and your heart" (1379.24): arteries + oral-pathogen DNA in plaques
       (AHA: link, not proven cause) → P. gingivalis keystone → blood-brain barrier → Dominy 2019 Science Advances
       (gingipains in Alzheimer's brains, mouse study, amyloid-beta) → honest "does it cause Alzheimer's? No" →
       chewing + Year 3–5 tooth loss/abscess → rest of script (ancestors, ending) — read v2/script-cut.txt from
       "First stop" on; parts of ~2–2.5 min; same gateway rules; archive images already in src/Teeth/archive.ts
       (porphyromonasGingivalis, bloodBrainBarrierAlzheimers, amyloidPlaqueHistology, neurofibrillaryTanglesHistology,
       aloisAlzheimerPortrait, abscessedToothXray, taforaltCave, jebelIrhoud…; v1-code/act6–9.tsx.txt = old v1 build).
    4. Last part: fade-out (part(…, true) in compositions) → full audio in ~10-min chunks → join via MPEG-TS
       (renders/join-full.sh) → qc-video on the film (re-measure P3's 4 mix spots + P1's pour @32 s) → package/thumbs
       later (v1 thumbs/cards/Package.md exist; check they still match v2).
  Tools: lib/travel.tsx (TravelShot, crossScene, gateRect/gateCircle, Veil). Never use HTML AbsoluteFill inside a
  scene for fades (doesn't render) — use Veil. Pin neon shot ids when editing keys of rendered shots.
- Remaining script after P6: ~3,000 words (shame study 2008, five body-language shifts, …, ancestors, ending) ≈ 7 parts.
  v1-code/act6–9.tsx.txt = the old v1 build of those sections (sets/props reference only).

## ▶▶▶ 2026-12-01 evening — USER REVIEW OF P1–4 + PART 1 v3 (transitions)
User watched P1–4: VO + SFX good, but "sliding to another scene in almost every scene is quite annoying". Wants zoom
travel: each scene keeps a background prop that takes us to the next scene (dive/zoom into it); slides only rarely.
User: "do this for part 1 and WAIT for my review — do not proceed to Part 2". So: Part 1 only, render, stop.
- NEW `src/Teeth/lib/travel.tsx` (TravelShot + Travel): during a travel the camera freezes on shot A while PortalZoom dives
  into a gateway prop (circle/rect, world coords) and reveals shot B through it; `render(ts)` lets a character be in
  room A in the outer copy and room B in the inner copy. SafeShot got an optional `shot` id (neon laps pinned to the
  old ids z1nor3 / 6g4syy, so neon-shots.json and the Part 1→2 join are unchanged — no neon rescan needed).
- Part 1 gateways (act1.tsx): HOME — "forgot" thought cloud (NO ring) → bathroom; blinding mirror light → bed (white
  glare); red 7:58 alarm clock display → kitchen; front door → elevator; closing elevator doors → Friday-night bed;
  "skip it again" cloud → Saturday's dry toothbrush. LAB — zoom through the habits board → comic; real cavity photo →
  DAYS (photo→photo); zoom-out/in hops DAYS→MONTHS→YEARS; dive into the red route dot → tongue/faces; hop out/in →
  stopwatch (its dive into Part 2 unchanged). No sideways slides left in Part 1. Faces framing +60 px (left-edge sliver gone).
  The old review item "skip it again cloud cut at the right edge during the glide" is gone with the glide.
- Checks: tsc + eslint clean, check-sfx OK (whoosh cues moved onto the travels, footsteps cue dropped), stills of every
  travel (5 frames each) + a dense sheet every 2 s, join frame 137.55 same as before.
- Part 1 v3 DONE 18:14 (9 min, GPU) → media/videos/parts/part01-4K.mp4. QC PASS: 3840x2160, 4128/4128 fr, -23.3 LUFS,
  peak -5.2, no black/freeze; 1 mix spot = the known coffee "pour" @32.0 s (fixed in code → final full audio).
  1→2 join checked on the rendered files (last frame P1 = first frame P2). STOPPED for the user's review.
- User: Part 1 "perfect" → do Part 2 the same way, render, then wait for review. User: "remove old parts, we need space":
  deleted the old (slide-style) part02/03/04-4K.mp4 + their logs/QC files and three old 4.5 GB frozen bundles (~14 GB).
  Kept: new part01-4K, the v1 film FULL-4K (4.8 GB, ask user), media/audio/vo-parts (390 MB, VO build takes).
- PART 2 v3 (act2.tsx): mouth section unchanged (zooms only; mouth → 1900s stays the sepia circle out of the "THE FILM"
  card). 1900s room: chart → office = zoom out to both rooms, zoom in; office → billboard = dive into Hopkins' "genius"
  lightbulb; billboard → result bars = dive into the real 1929 Pepsodent ad (end keys = old ones → 2→3 join unchanged).
  Neon shot id pinned "19dno8l". FIXED: T2.textbooks matched an earlier "dental textbooks" (208 s) → anchored to "In the
  early 1900s" (book stack now builds on its words, "FAILED" label shows, keys back in time order). Office Pepsodent
  bottle photo fades during the bulb dive (it was cut at the billboard shot's left edge). Checks: tsc/eslint/check-sfx OK,
  dense sheet every 2 s + 5 frames per travel. 4K render started from scratchpad frozen-p2v3.
- PART 2 v3 DONE 18:39 (12 min) QC PASS: 4900/4900 fr, -24.1 LUFS, peak -6.9, 0 mix spots, no black/freeze. 1→2 join
  checked on the files (match). Last frame = result room (same as before, Part 3 continues from it). Frozen bundle
  deleted (space). STOPPED for the user's review of Part 2. Next after OK: Part 3 the same way (its 2→3 join fix is in code).
- NEXT: wait for the user's review of Part 1 v3. If OK, apply the same gateway travel to Parts 2–4 (user decides which
  to re-render) and build Part 5 the new way (act5.tsx still uses fades — rework it to gateways before QA).

## ▶▶ NEXT SESSION — START HERE (stopped 2026-12-01 17:25 at the user's request, after Part 4)
User is reviewing Parts 1–4; then we restart the part loop at Part 5. **No Gemini** for this story (user). Claude builds.
**Rendered + QC PASS** (media/videos/parts/): part01 0–137.60 · part02 –300.93 · part03 –461.26 · part04 –617.11 (4K, GPU).
**Part 5 is WRITTEN, not QA'd/rendered**: src/Teeth/act5.tsx (617.11 → ACT5_END ≈ 779.4: Löe 1965 Aarhus lab → gums
(gingivitis, battle scar, spirochetes, siren) → periodontal pocket). Next: bundle → dense stills (scripts/grid.sh) → fix →
freeze → `bash Stories/15NeverBrushYourTeeth/renders/part.sh 5 <frozen bundle>` → QC + join check → prepare Part 6 while it renders.
**USER REVIEW LIST (rendered parts, NOT re-rendered — user decides):**
| part file | time in part | film | problem | status |
|---|---|---|---|---|
| part03-4K | 0:00 | 5:01 | 2→3 JOIN JUMP (empty bars board + white frames vs Part 2's chart + sepia frames) | fixed in code; re-render P3 (~13 min) |
| part01-4K | ~0:41 | 0:41 | "skip it again" cloud cut at right edge ~1 s during the glide | fixed in code; re-render P1 (~10 min) |
| part01-4K | 0:32 | 0:32 | coffee "pour" SFX only 2 dB under voice | fixed in code; final full-audio render fixes it (no video) |
| part03-4K | — | ≈5:45, 6:31, 6:35, 7:02 | mix spots 7–9 dB under voice | re-measure on the final full audio |

### How Part N is made (v2 workflow, all in BazingaReality/)
- Code: src/Teeth/actN.tsx (+ lib/home.tsx, history.tsx, part3.tsx, part4.tsx; old v1 libs reused: sets/cast/props/microbes);
  compositions.tsx: add ACTN_END/SCENES/SFX + PART_EDGES. Each act exports its END; first scene must continue the
  previous part's LAST frame exactly (join contract — check a still either side; Part 3 shows why).
- Every spoken line gets its own picture on its words (at()/endOf() from lib/words.ts; anchor ambiguous phrases with `after`
  — e.g. "In 1965" first matched inside "what happened in 1965"). Text boxes sized from textW()/fit(); clouds via Cloud.
  Archives framed in the set (Framed, credit line). Pills in empty bands, never over faces/teeth; nothing cut at edges.
- Checks: `npx tsc --noEmit -p .`, `npx eslint src/Teeth`, `npx tsx src/Teeth/check-sfx.tsx`, neon:
  `bash Stories/15NeverBrushYourTeeth/scripts/neon-scan.sh`; stills: `npx remotion bundle src/Teeth/entry.tsx --out-dir=<b>`,
  `OFFSET=<part start> SCALE=0.4 node scripts/stills.cjs <b> NB-PartN <dir> t1 t2 …`, `bash Stories/15NeverBrushYourTeeth/scripts/grid.sh <dir> NB-PartN`.
- VO: voiceover.json/wav final (34:54, 5,217 words; "Same hair." voiced as "hare"; PAUSE_CAP 0.45). Parts left: ~13 total.
- Old v1 film (FULL-4K) still in media/videos — delete once the v2 film passes QC (user).


## ▶ v2 REDO — RESUME HERE (2026-12-01)
User rejected the v1 film (boring first minute, pictures not following the words, thought-cloud text outside the cloud,
no toothbrush/"no" sign/teeth at "never brushed"). "Do not use Gemini" — Claude builds v2 alone. Use the user's
`You Never Brush Your Teeth.md` wording, cut by whole sentences only to 30–35 min (no rewording, no new hook).
Part loop: render N → prepare N+1 → QC N → render N+1 → prepare N+2 … (don't prepare all parts at once).
- DONE cleanup: v1 parts, qa/, briefs/, .snap, part logs/QC, old full-audio, v1 cut scripts deleted. v1 film KEPT until v2 passes QC.
- DONE `v2/cuts.txt` → `scripts/cut.py apply v2/cuts.txt` → `v2/script-cut.txt` + `v2/New Script.md` (5,229 words) + `v2/cut-list.md`.
- DONE user OK'd the script. VO: `story script.txt` (tags) → gen-vo → build-vo (seg07 split in two; "Same hair." voiced as
  "Same hare." — Azure kept dropping "hair"; the JSON word is "hare.", anchor lookups elsewhere) → PAUSE_CAP 0.45 →
  **34:54, 5,217 words, 149 wpm, dropout-clean, 0 zero-length words** ("a" @1411.16 given 70 ms). v1 VO overwritten.
- v1 code moved (not deleted) to `v2/../v1-code/*.tsx.txt`; src/Teeth now = v2 (act1.tsx + lib/home.tsx, compositions
  with explicit PART_EDGES). Gemini NOT used (user).
- PART 1 (0 → 137.60 s, cold open) built by Claude: HOME world (bath/bed/kitchen/elevator, day chip) + LAB wall with host
  (habits board, comic + real caries photo, DAYS/MONTHS/YEARS with 6 real archive images, Duchenne 1862 faces, stopwatch
  dive spans into Part 2 until DIVE_END). Checks: tsc+eslint clean, SFX variety OK (77 cues, 1/1.8 s), neon 2 laps,
  dense sheet every 2 s + full-size stills looked at. RENDERING 4K from scratchpad/frozen-p1.
- PART 1 DONE 15:53 (10 min) QC PASS: 4128/4128 fr, -23.3 LUFS, 1 mix spot (pour @32 s, fixed in code → final audio).
  USER REVIEW LIST (not re-rendered): part01 0:41 "skip it again" cloud cut at the right edge ~1 s during the glide (fixed in code).
- PART 2 (137.6–300.93, act2.tsx + lib/history.tsx) RENDERING 16:10 from scratchpad/frozen-p2. Archives: plaque Gram stain,
  biofilm SEM, Colgate 1913, Pebeco 1909, Kolynos, Pepsodent bottle, Pepsodent 1929 ×2, school toothbrush drill.
- PART 2 DONE 16:27 (16 min) QC PASS: 4900/4900 fr, -24.1 LUFS, 0 mix spots. Join 1→2 checked (frames match).
- PART 3 DONE 16:53 (13 min) QC PASS 4810/4810, -24.2 LUFS; 4 mix spots 7.4–9.3 dB (film ≈ 344.9, 390.9, 394.5, 422.5 s) →
  re-check on the final full audio (no cue near two of them = likely per-part artefact).
  USER REVIEW LIST: part03 0:00 — 2→3 JOIN JUMP: Part 3's first frame showed an empty bars board + white frames while
  Part 2 ends on the 7%→65% chart with sepia frames. FIXED in code (act3 Hist3 now draws the chart, sepia frames, rest
  pose); needs a Part 3 re-render (~13 min) — ASK THE USER.
- PART 4: ACT4_END anchor bug fixed (mid("does next","In 1965", at("does next")) → 617.11); 3→4 join made exact.
  DONE 17:22 (11 min) QC PASS 4675/4675, -24.3 LUFS, 0 mix spots; 3→4 join checked on the rendered files (match).
- PART 5 written (act5.tsx), not QA'd. STOPPED here (user: review, then restart).
- PART 4 (461.26–617.1, act4.tsx + lib/part4.tsx: tongue gases → office Day 7 silence/gum/bubble → mouth calcifies →
  driveway snow→concrete→scaler → microscope coral → Day 14 no return → 1965 teaser) WRITTEN, tsc/eslint clean; QA after P3 QC.


User (2026-11-30): "lets start this story, we need to take as much as archives". Claude + Gemini setup
(Gemini builds scene code via the bridge; Claude does script, VO, look sheet, stills, QA, renders, QC, package).
Process: Story 14's START-PROMPT.md gates (script gate → VO → look sheet gate → layout QA → build → audio first →
pre-render review → 4K parts loop → finish). Long-form only. Commit only when asked.

## ✅ DELIVERED 2026-12-01 02:30 — film + thumbnails + cards + package
FILM: media/videos/What Happens If You Never Brush Your Teeth Again - FULL-4K.mp4 — 30:44.3, 5.1 GB. qc-video (renders/qc-film.txt):
PASS — 3840x2160, 55330/55330 frames (join packets 55330), -23.9 LUFS, true peak -4.9, black/freeze outside the end 0,
mixcheck lag 0.00 ms, music+SFX 43.2 dB under voice, spots under 10 dB: 0 (all per-part spots were artefacts).
Joins checked (renders/joins.jpg: a frame either side of all 10 joins match; last frame black).
THUMBNAILS (media/images/Thumbnails/, 3840x2160): thumb1–4-4K.png (ours, src/Teeth/thumbs.tsx) + thumb-user1–4-*-4K.png.
CARDS: media/images/community-post/card1–4.png (2160x2160). PACKAGE: Package.md. Credits: media/archival-credits.json.
WAITING ON THE USER: the review list below (rendered parts, not re-rendered). parts/ (11 × ~0.45 GB) and renders/qc-part*
are KEPT until the user decides; then delete parts/, renders/part*-4K.log, qc-part*.*, part-loop.status, qa/, .snap/.
Code snapshot used for every render: BazingaReality/.snap/src (git-ignored). Not committed (commit only when asked).

## (older) RESUME HERE — 2026-11-30 (step 1, script)
- Original: `You Never Brush Your Teeth.md` (untouched). 7,012 spoken words ≈ 46 min at 152 wpm.
- Target: 32–35 min (the script's own target, Story 13/14 length) ≈ 4,900–5,200 words.
- Hook: original 32 WEAK → "At 11:30 you skipped brushing. Never brush again, and in 14 days your teeth grow stone.
  But what else do you lose?" 86 STRONG (hooks*.txt).
- DONE 18:40: fact check (Gemini) → `research.md` (+ Claude re-checks of AHA 2026 + WWI at the end);
  `story script.txt` (4,757 words ≈ 31 min, 9 acts) + `review.md` (62 → 87).
- RUNNING: Gemini archive hunt → `media/images/archive/archive-list.tsv` (URL list). Then Claude: verify each
  licence via the Commons API, download with one script, write `credits.tsv`.
- 18:55 user: "okay do the rest of the things" (script OK, ~31 min) → then "finish everything... I am going out":
  run the WHOLE pipeline with no gates (look sheet not waited on, same as Stories 13/14/17): VO → look sheet → Gemini
  builds acts → layout QA → audio → 4K parts loop → join + QC → thumbnails (user's 4 upscaled to 4K + 4 own) →
  Package.md + community cards → delete parts. Commit only when asked.
- DONE 19:55 VO GATE: media/audio/voiceover.wav 30:41.7 (1841.69 s), 4,753 words, 155 wpm, dropout check clean,
  0 zero-length words ("a" @892.08 was merged in continuous speech → given 70 ms in the JSON), 0 sentence ends
  without a pause. Script lines reworded so Azure stops swallowing short final words ("tears it" → "tears the tissue",
  "inside them" → "inside those plaques", "carried it" → "carried that DNA", "kill it" → "and the nerve dies",
  "worth it" → "worth the trouble"). Hard-linked public/audio/teeth-voice.wav; voiceover.json → src/Teeth/lib/ next.
- DONE 19:45: Gemini T1 foundation (src/Teeth: lib, cast, microbes, 10 sets, props, archive.ts, preview.tsx);
  tsc + eslint clean; look sheet in media/images/preview/ (NB-Cast/Close/Props.png, sets-sheet.jpg). Fix round
  running (MouthWorld real tooth shapes, Mirror, Skull teeth, Bubble label, Leeuwenhoek 17th-c coat).
- Archives: 45 licence-checked images (media/images/archive/credits.tsv, hard-linked public/archive/nb/); 3rd slow
  pass running for 19 rate-limited ones (Hopkins portrait, Duchenne 1862 sheet, Alzheimer, P. gingivalis, WPA poster…).
- DONE 20:35: Gemini T2 acts 1–2 + compositions/entry/qa-comp/sfx (tsc+eslint clean). Claude review: stills every 3 s
  (qa/a12/big01–07.jpg) → fix round running (briefs/fix-t2.md: text on Owen/Hopkins, static shots, small text,
  pencil teeth + stray neon rect, archives not used). archive.ts now GENERATED by scripts/gen-archive-ts.py (45 items;
  re-run after the 3rd download pass finishes; keys stay stable).
- PART LOOP (user, 2026-11-30 21:00: "part1 rendering → prepare part2 → QC part1 → start part2 → prepare part3 …").
  Tools: renders/part.sh N <frozen bundle> [last] (4K GPU, 3 workers, below-normal, QC via tools/qc-video.sh →
  renders/qc-partNN.*, status renders/part-loop.status); tools/render-parts.mjs got `--bundle <dir>` (render from a
  frozen bundle so Gemini's edits during a render can't touch it). QA per part: tools/layout-qa.mjs <bundle> NB-QA
  qa/pN/layoutX --from a --to b (accepted by design: MouthDive burst 1:49, MatchFill circles, PersonIntro dims).
  scripts/neon-scan.sh (re-run when shots change; 11 laps in acts 1–2). scripts/gen-archive-ts.py (64 images).
- PART 1 DONE 20:55 (11 min) QC PASS: 3840x2160 4916/4916 fr, -24.3 LUFS, peak -7.3, SFX 42.7 dB under voice, 0 spots.
  NOTE FOR USER (not re-rendered, user decides): 2:41–2:44 an empty white wall frame sits half-cut at the left edge
  (the faded animalcule drawing's frame); Part 2 keeps it so the join matches.
- PART 2 (163.87–332.97 s) RENDERING from frozen bundle scratchpad/r-p2, code snapshot .snap/src (QA: Claude fixes in
  act2 — Delft chips, host hidden in tooth zooms, agency pan to 3060 so wall frames leave the picture, chart ON the
  billboard while the ad fades, quote card, host right of desk). Neon: shot "dicqwd" (Leeuwenhoek room) laps DROPPED
  after every neon-scan so Part 1/2 match (Part 1 rendered without them).
- WRONG PHOTO CAUGHT: Commons "Claude_Hopkins.jpg" = the jazz pianist's orchestra → deleted everywhere (63 images).
  Hopkins has a name tag only. Löe: no free portrait found (NIDCR URL was invented by Gemini) → name tag.
  CHECK at act QA: Duchenne + Alzheimer portraits show the right people.
- Gemini T4 (acts 5–6) DONE (unchecked); T5 (acts 7–9) RUNNING in src. While Gemini runs, Claude edits only .snap/src.
- Part edges (frames): P1 4916 · P2 5073 · P3 4997 · P4 4889 · P5 5302 · P6 4431 · P7 4852 · P8 5316 · P9 (to act 6 end).
- PART 2 DONE 21:35 (13 min) QC PASS (5073/5073, -24.1 LUFS, 0 spots). Sheet looked at.
- PART 3 (332.97–499.53) RENDERING ~22:15 from scratchpad/r-p3 (Gemini fix round P3 + QA 46 → only set-edge/transition flags).
- ~22:25 GEMINI QUOTA EXHAUSTED (5-hour limit, reset ~23:10). All 9 acts + thumbs/cards were already built by Gemini.
  Fix/QA rounds = Claude's side of the 50/50 split: Claude applied the P4 fixes itself (act3 ScalesCard 0.75 scale,
  DAY 14 counter x1470 + hidden during snow board, stamp x760, archive frame x330, host fades in the close zoom;
  act4 Aarhus camera keys 1900/2080, Löe tag beside him, era badge after the ActCard, paper cards end earlier).
- DONE: user thumbnails renamed + Lanczos-upscaled to 3840x2160 in media/images/Thumbnails (thumb-user1…4-*-4K.png,
  originals deleted; no logo added — their titles sit top-left). Gemini T6: src/Teeth/thumbs.tsx + thumbs-entry.tsx
  (NB-Thumb1–4, NB-Post1–4) previewed OK (tiny overlaps on Post3/Post4 to tidy); render 4K at the end.
- All 9 acts built (FILM_END ≈ 1844 s); parts: P1 4916 · P2 5073 · P3 4997 · P4 4889 · P5 5302 · P6 4431 · P7 4852 ·
  P8 5316 · P9 4138 · P10 5821 · P11 5595 frames (11 parts).
- PART 3 DONE 22:31 (14 min) QC PASS (4997/4997, -24.3 LUFS; 1 mix spot 7.9 dB at part 20.8 s = film ≈ 353.8 s —
  per-part lag artefact likely; RE-CHECK in the final full audio, fix by cue gain + audio re-mux if real).
- PART 4 DONE 22:58 (11 min) QC PASS (4889/4889, -23.6 LUFS, 0 spots). Claude fixed P4 (Gemini quota out).
- PART 5 (662.5–839.2) RENDERING ~23:10 from scratchpad/r-p5 (fixes: frame y190, immune chip x1440 y100, host fades in
  the two close zooms, Month-3 mirror zoom 1.6 waist-up).
- REVIEW LIST FOR THE USER (rendered parts, NOT re-rendered — user decides):
  | part file | time in part | film | problem |
  | part01-4K | 2:41–2:44 | 2:41 | empty wall frame half-cut at the left edge (animalcule drawing faded) |
  | part03-4K | 2:31–2:39 | 8:04–8:12 | coworker stands overlapping Owen (Day 7 hallway) |
  | part04-4K | 2:09–2:15 | 10:29–10:35 | Löe walks through the student in green |
  | part04-4K | 2:26–2:43 (+ part05 0:00–0:17) | 10:46–11:20 | micrograph frame sits over the green-dress student's head |
- PART 5 DONE 23:22 (14 min) QC PASS (5302/5302, -23.5 LUFS, 0 spots).
- PART 6 (839.2–986.9) RENDERING ~23:45 from scratchpad/r-p6. Act 5 fixes (Claude): host hidden on the museum wall
  stretch; museum/Duchenne camera stops aligned to fx ≡ 560 (mod 700) so every frame is whole; traits card 75 % under
  the frames; EYES CRINKLE chip under the ToolCard; thought cloud left of the stranger.
- PART 6 DONE 23:45 (9 min) PASS (2 mix spots 9.7/9.9 dB at film 954.8 / 883.2 s → re-check in full audio).
- PART 7 DONE 00:08 (10 min) PASS (1 spot 9.5 dB at film ≈ 1035.3 s → re-check). Fixes: loop Cycle static + left,
  Social set "SAY CHEESE!" banner raised (y110, text 168, neon rect 94/472).
- PART 8 (1148.6–1325.8) RENDERING ~00:20 (Act 6 fixes: credit card x1010, forearm card x1560, CLOSE TO HALF chip y205,
  P.g. frame y120 + villain y475, host fades during the sugar/iron card).
- PARTS 9–11 DONE (00:46 / 01:14 / 01:36), all QC PASS (P11 1 spot 9.5 dB at film ≈ 1752 s). Act 6–9 fixes by Claude
  (museum camera alignment fx ≡ 560 mod 700, P.g. chip top-right, Act 7 panels/chips/51.2% card/Hopkins tag, host out in
  the Hopkins wrap-up, 11:30 cloud clamped inside).
- 01:49 full-audio.wav: 88,528,000 samples = 55,330 × 1600 exactly. Join + film QC running (renders/join-full.sh).
- Package.md written (5 title/thumbnail pairs linted, description 4,247 chars incl. emoji, tags 383); media/archival-credits.json (63).
- REVIEW LIST additions: part06 0:00–0:25 (film 13:59–14:24) mostly empty museum frames before the faces appear;
  part07 ~2:00–2:10 (film ≈ 18:45–18:55) "POOR ORAL HEALTH ↔ LONELINESS" chip on the "SAY CHEESE!" sign text.
- NEXT (old): P6 QC → QA P7 (986.9–1148.6) → render P7 → P8 (1148.6–1325.8) → P9 → P10 → P11 (last, --end-ok 2.5)
  → full audio in chunks + mixcheck (check the 353.8 s spot) → join (MPEG-TS) → film QC → 4K thumbs/cards → Package.md.
## Thumbnails — AFTER the film is done (user, 2026-11-30 18:05)
User added 4 ChatGPT images in `media/images/Thumbnails/` ("ChatGPT Image Nov 30, 2026, 06_04_38 PM-1.png" … "-4.png").
When the movie is done: (1) rename them (e.g. `thumb1-user-4K.png` … with a short subject name), (2) upscale each to
4K 3840×2160 (keep one copy each, no duplicates), (3) make 4 MORE thumbnails with our own characters (host + story cast,
src/<Story>/thumbs.tsx, branded logo top-left), rendered at 4K. Pair all 8 with titles in Package.md (title.py).

## Decisions
- Archives first (user): real photos/ads/posters/micrographs framed in the 2D sets (wall frame, TV, board, held card,
  never full screen — archival-framed-with-host rule), each 3–6 s with a slow zoom, credits in `media/archival-credits.json`
  + description. Real person named first time → PersonIntro photo when a free one exists (Hopkins, Löe, Leeuwenhoek,
  Duchenne, Alzheimer…).
- Clinical photos (gingivitis, calculus, abscess) are kept small/framed; nothing gory full-size.

## Step times
| Step | Start | End |
|---|---|---|
| 1 Script review + facts + archives | 2026-11-30 ~18:05 | |
