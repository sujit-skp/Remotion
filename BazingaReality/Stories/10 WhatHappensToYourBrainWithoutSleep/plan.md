# Story 10: What Happens to Your Brain Without Sleep (plan + status)

Source: the user's production bible `WhatHappensToYourBrainWithoutSleep.md` (kept untouched).
Template: Story 09 (same kind of bible, 40 min) → `Stories/09 WhatTotalIsolationActuallyDoes/` + `src/Isolation/`.
Code will live in `src/NoSleep/` (comps `NS-`), Shorts in `src/NoSleepShorts/`.

## ⏸ USER REVIEW PENDING (2026-11-06) — start the next session here
The user will watch the full film + the 3 Shorts and look at the thumbnails/package, then bring any changes in a new session.
Re-render only what changes: picture fixes → re-render that part (`node ../tools/render-parts.mjs NS-PartN … --4k --max 400
--force`) and re-run `renders/join-full.sh`; music/SFX-only fixes → just re-run `renders/join-full.sh` (audio in 4 chunks,
~15 min); Shorts → `shorts/scripts/build_vo.py` / `music.py` / `mix.py` N then `shorts/scripts/render.mjs N`; thumbnails/cards →
`src/NoSleep/thumbs.tsx` + `npx remotion still … --scale=4 --frame=15`. Open questions for the user: music level under the
voice (by ear), Instagram handle @bazingareality on the Shorts end cards. Committed 2026-11-06 (code + docs only, no media).

## ✅ STATUS 2026-11-06 03:05 — STORY 10 COMPLETE (film, thumbnails, package, community cards, 3 Shorts) (user: "finish the entire thing, don't wait for me")
- Film: `media/videos/What Happens to Your Brain Without Sleep - FULL-4K.mp4` (verified, see below). hook-720p sample deleted.
- Thumbnails 8K: `media/images/thumbnails/thumb1-4-8K.png` (AWAKE 11 DAYS · SEEING THINGS · EYES OPEN, ASLEEP · NEVER SLEPT
  AGAIN), Shorts covers `media/images/shorts/short1-3-8K.png`, community cards `media/images/community-post/card1-4.png`
  (2160²). Code: `src/NoSleep/thumbs.tsx` + `thumbs-entry.tsx`.
- `Package.md`: 5 title/thumbnail pairs (title.py 98/98/98/98/94), description ≈ 4,710 chars (7 timestamps, editing-service
  block, research, photo credits, AI-image note, CTA), ai-content: yes, tags, pinned comment, community post + poll, 3 Shorts
  sections (titles title.py 98 each, descriptions, Instagram captions).
- Shorts: scripts `shorts/sN/script.txt` (hooks 80/82/85; user: "sounds good"), Andrew HD VO, `shorts/scripts/{build_vo,music,
  mix,render}.mjs/py` (Story 09 engine), code `src/NoSleepShorts/` (s1 booth, s2 local sleep, s3 night wash), mixes −14 LUFS.
  **4K DONE + verified**: `media/videos/shorts/NS-Short1-3-4K.mp4` 2160×3840 30 fps, 35.5 / 39.4 / 38.8 s, −14 LUFS, peak −0.9 dBFS.
- NOT done / for the user: listen to the film + Shorts by ear; confirm the Instagram handle @bazingareality; commit when asked.

## ▶ RESUME HERE (user will say "lets start with story 10") — STATUS 2026-11-05 night: PART 1 BUILT + 4K RENDER
- User OK'd the hook sample ("seems fine") → **Part 1 built**: `src/NoSleep/part1/ch1.tsx` (scenes A–F, header comment
  lists them), `src/NoSleep/compositions.tsx` (`NS_COMPS`, registered in `src/Root.tsx` + `sample.tsx`). Part windows:
  | Part | voice window | content | file |
  |---|---|---|---|
  | 1 | 0 → **166.52** (pause after "…over the limit.") | hook + Ch 1 head room, 9 PM espresso, caffeine plugs, desk, Dawson & Reid lab + chart, Tuesday road (start) | `media/videos/parts/part01-4K.mp4` |
  | 2 | 166.52 → **330.12** (pause after "…had time to think.") | road end (Part 1 code) → office sunrise + second wind, whiteboard (sleep pressure / body clock, ≈ 20,000-cell inset, HIDDEN band), Walker photo + memory cabinet (≈ 19 %), vending machine + leptin/ghrelin seesaw, skit 1 (cone hat, two wheels), head-room brake cable frays (Hour 36), 2007 scanner lab (Yoo + Walker tags, 26 people, 100 pictures) → into the AMYGDALA smoke alarm | `part2/ch1b.tsx` → `parts/part02-4K.mp4` |
  | 3 | 330.12 → … | starts in the same head-room alarm shot (cam [1.25, 3200, 470]): "Normally, the front of your brain…" brake desk, tiger/Tuesday, SLEPT vs 35 H AWAKE (+60 %), slack cable, Soviet interrogation (Flow interrogation-room), … | to build: `part3/ch2.tsx` |
- Gate done for Part 1: tsc clean; SFX variety OK (`scripts/check-sfx.tsx`, 69 cues); SFX loudness OK (`scripts/sfx-levels.py`
  after `dump-cues.tsx`; 2 power-downs at gain 0.1, one ding 0.75); stills every 2 s checked twice; fixed: black left strip
  (sets have no bleed → keep fx ≥ 960/zoom), tag over Trump's face, chips over signs, BAC meter under a name tag, wing arms,
  HOURS chip over the wall clock, dull dawn sky (`NightRoad dawn` prop added), Trump/Reid cut at the right edge.
- Render: `node ../tools/render-parts.mjs NS-Part1 "Stories/10 …/media/videos/parts/part01-4K.mp4" --4k --max 400` (from
  BazingaReality/). **DONE + verified**: 3840×2160 h264 30 fps + AAC, 166.53 s, 175 MB, −23.8 LUFS, true peak −4.5 dBFS.
- **Flow: ALL 13 IMAGES DONE + CLEANED** (2026-11-05) → `media/images/flow/*-CLEAN.png` (originals + 6 duplicate takes
  deleted, extension reset, `prompts.txt` emptied). Film: booth-square-1959 (Ch 5), interrogation-room (Ch 2), openers
  ch3-night-highway / ch4-lab-rats / ch7-farmhouse / ch8-bedroom (caption "Illustration · AI image" → **ai-content: yes**).
  Thumbnails: thumb1-lab-eyes, thumb2-booth-dj (soft patch where the watermark was, bottom-right — keep the logo there),
  thumb3-tired-driver, thumb4-clinic. Shorts covers 9:16: short1-booth, short2-eye, short3-nightwash. Hard-link into
  `public/nosleep/flow/` when a part uses them. Lab-rats image: the old monitor shows tiny fake text (dark, small; crop or
  keep it out of focus).
- **Part 2 BUILT** (2026-11-05 night): gate done — tsc + eslint clean, 110 cues variety OK, 0 too loud, stills every 2 s
  checked + fixed (host over cabinet/Ethan, Brain over the coworker's chair → Brain only in the skit, chip over a monitor,
  AMYGDALA sign under the HOURS chip, name tags over the panel, double sun at sunrise). 4K render started:
  `node ../tools/render-parts.mjs NS-Part2 "Stories/10 …/media/videos/parts/part02-4K.mp4" --4k --max 400` — verify on resume
  **DONE + verified**: 3840×2160 h264 30 fps + AAC, 163.60 s, 142 MB, −24.4 LUFS, true peak −6.6 dBFS.
- **PART 3 BUILT** (2026-11-05 night): `src/NoSleep/part3/ch2.tsx`, comp NS-Part3 (330.12 → 483.34). Gate: tsc + eslint clean,
  147 cues variety OK (Part 3's alarm uses "ding" — "notification" has only 2 files), 0 too loud (neuron-zap 0.2, bonk 0.3,
  power-down 0.1); stills every 2 s + full-size checks; fixed: face row / pain dials over heads (moved up), Trump over the
  "AI image" caption (now bottom-left), pendulum into the breaker panel, LOSS WARNING label missing, chips over books.
  4K render **DONE + verified**: `parts/part03-4K.mp4` 3840×2160, 153.20 s, 135 MB, −24.5 LUFS, true peak −7.4 dBFS.
- **PARTS 4 + 5 BUILT** (2026-11-05 night): `part4/ch3.tsx` (NS-Part4, 483.34 → 640.22) and `part5/ch3b.tsx` (NS-Part5,
  640.22 → 798.06). Gate: tsc + eslint clean, 218 cues variety OK (2-file families "notification"/"bubbles" swapped out), 0 too
  loud; stills every 2 s for both + re-checks. Fixes: ESC key over a monitor, rat light grid squashed + dark band, blink
  counter over Trump, tags on hair, stadium quiet seats too small; Part 5: bird behind the card, clocks panel over Trump, sun +
  moon together, icon on the window, sleepers floating above beds, patient hovering + halo-like bandage, cloud/chip overlaps.
  `Apartment` got an optional `glass` prop (Part 5 tips its own glass).
  **Part 3 changed too** (the sleep-lab sleeper floated above the bed → now lies on it): Part 3 must be RE-RENDERED.
  Part 4 render **DONE + verified**: `parts/part04-4K.mp4` 3840×2160, 156.90 s, 103 MB, −24.1 LUFS, true peak −7.1 dBFS.
  Part 5 render **DONE + verified**: `parts/part05-4K.mp4` 3840×2160, 157.83 s, 97 MB, −23.4 LUFS, true peak −5.1 dBFS.
  Part 3 **re-rendered + verified** (sleeper now lies on the bed, frame checked at 445 s): 153.20 s, −24.5 LUFS, −7.4 dBFS.
  **Parts 1–5 all rendered in 4K (0:00 → 13:18).**
- **PARTS 6 + 7 BUILT** (user: "go for next 5 parts" = Parts 6–10, build + render one after another). Part 6 `part6/ch3c.tsx`
  (798.06 → 959.27; AAA, dashcam, lapse test, energy heads, skit 3 split counter|breakers, Thursday 72 h, clean-up crew,
  Bellesi) — render **DONE + verified** 3840×2160, 161.20 s, 58 MB, −23.8 LUFS, −4.3 dBFS. Part 7 `part7/ch4.tsx` (959.27 →
  1121.7 "Five days."; city WAIT, lab stage + Flow lab-rats still, Rechtschaffen disc, flies/mice gut, Prather colds, curtain,
  skit 4, recap clock; the recap scene runs to 1144.46) — rendering. Gotcha fixed: `at("Five days")` matched the earlier
  "watched them for five days" → anchor phrases after a unique earlier phrase when a phrase repeats.
- **PARTS 8–10 BUILT** (2026-11-06): Part 8 `part8/ch5.tsx` (1121.7 → 1264.99; recap + Times Square 1952 photo + Flow booth +
  Tripp's 201 h, hallucinations, stimulants, payola, dream leak) — render **DONE + verified** 3840×2160, 4291 frames, 98 MB.
  Part 9 `part9/ch5b.tsx` (1264.99 → 1421.0; Dement 1960, Iowa 1896, Kleitman, skit 5, Gardner 1964 photo (not pinned to a
  person: two people in it), den, Ross + Dement, day 3/5). Part 10 `part10/ch6.tsx` (1421.0 → 1578.1 "…a very rare
  illness."; pinball, serial 7s to 65, Jan 8 264 h, Gardner-asleep photo, Gulevich modest rebound (schematic), karmic payback,
  skit 6, Tripp|Randy split, puzzle brain, STOP door, Ethan nods off). 364 cues variety OK, 0 too loud; stills every 2.5 s +
  fixes. **Part 7 re-rendering** (recap clock: the needle covered "120" → labels moved below the hub).
  Part 7 re-render **DONE + verified** (clock labels clear): 162.73 s, 94 MB, −24.0 LUFS, −5.4 dBFS.
  Part 9 **DONE + verified**: 156.27 s, 74 MB, −24.4 LUFS, −5.5 dBFS. Part 10 **DONE + verified**: 159.77 s, 68 MB, −24.4 LUFS,
  −6.3 dBFS. **Parts 1–10 all rendered in 4K (0:00 → 26:18).** User wants a progress note every 15 min (session cron).
- **PART 11 BUILT** (2026-11-06): `part11/ch7.tsx` (1578.1 → ≈ 1737.7 "A night wash for the brain."; Flow farmhouse opener,
  Bologna clinic, NEJM 1986 card, Lugaresi tag, family tree, brain-slice photo with thalamus ring (CC BY 2.5), gate diagram,
  prion beads, overdrive icons, agrypnia excitata, ≈ 18 months, questions, rare/not contagious, skit 7 (phone + gate booth),
  Nedergaard 2013 city wash). 391 cues OK. 4K render started → `parts/part11-4K.mp4`.
- Part 11 render **DONE + verified**: 156.77 s, 57 MB, −24.2 LUFS, −4.7 dBFS.
- **PART 12 BUILT** `part12/ch8.tsx` (≈ 1737.7 → ≈ 1902.4; 2024 counter-study, Shokri-Kojori 2018, recap strip, Van Dongen
  2003 + FINE speedometer, Kitamura 2016 jar, IARC night shift, Walker 2002 tapping, four doors). 419 cues OK. Rendering.
- Part 12 render **DONE + verified**: 164.60 s, 62 MB, −23.8 LUFS, −6.0 dBFS.
- **PART 13 BUILT** `part13/end.tsx` (≈ 1902.4 → FILM_END = voice 2028.77 + 2 s; four doors with study cards, social-jetlag
  plane, NOT MEDICAL ADVICE, skit 8 (bed + clean-shift inset), Story 07/09 posters, doors ✓, clock 264 → 0, Ethan asleep at 11,
  end card + subscribe, last 2 s fade to black). Comps `NS-Part13`, `NS-Full` registered. 444 cues OK.
  Fix in `Slide` (part3/ch2.tsx): when k ≤ 0 it now draws only `from` (a nested slide's SafeShot "to" leaked an 80 px strip in
  Part 13; earlier parts' nested "to"s are plain full-frame scenes, so their renders are unaffected). Part 13 rendering.
- Part 13 render **DONE + verified**: 128.33 s, 38 MB, −23.8 LUFS, −5.3 dBFS; ends on black. **ALL 13 PARTS RENDERED (4K).**
- **Music**: fresh loops `tools/docmusic.py --seed 10` → `media/audio/bgm/{drone,pulse,cello}.wav`; `bgm-zones.txt` (37 zones,
  skits silent) → `scripts/build-bgm.py` → `media/audio/bgm/bgm-full.wav` (hard link `public/audio/nosleep-bgm.wav`);
  `src/NoSleep/music.tsx` (Story 09 ducking) added to every NS comp. Part videos don't need re-rendering (the join uses its own
  audio).
- **FULL FILM DONE + verified** (2026-11-06 02:14): `media/videos/What Happens to Your Brain Without Sleep - FULL-4K.mp4` —
  3840×2160 h264 30 fps + AAC 48 kHz, 2030.77 s (33:50.8), 1.22 GB, −24.0 LUFS, LRA 4.5, true peak −4.2 dBFS. Audio chunk seams
  (483.33 / 1122.00 / 1581.07 s) clean (no jump at the seam). Whole-film contact sheets (a frame every 3 s, 15 sheets) checked:
  continuous, no black frames or broken joins, ends on black. NOT done: listening by ear (user) — music level under the voice.
- THEN: package (titles via title.py, 8K thumbnails from Flow thumb1–4, description ≤ 5,000 chars, ai-content: yes, editing-
  service block, community cards) → 3 Shorts (Flow covers short1–3).
- **PART 5 PREPARED** (2026-11-05): window **640.22 → 798.06** (2:38; ends in the 0.6 s pause after "…far more common than
  any disaster." so the Triple A drowsy-crash figures open Part 6). File: `src/NoSleep/part5/ch3b.tsx` (CH3B_SCENES, CH3B_SFX,
  PART5_END; NS-Part5). No skit (skit 3 is at 846.1–862.1, Part 6). Clock: 36 → **48 at "early on Wednesday morning" (736.4)**.
  Assets ready (hard links in `public/nosleep/archival/`): chernobyl-1986.jpg (IAEA Imagebank, CC BY-SA 2.0), tmi-1979.jpg
  (US DOE, PD), exxon-valdez-1989.jpg (**licence checked: US Navy photo, PH2 Poche, National Archives → PD**; credit updated in
  archival-credits.json). Sources (review.md): Rattenborg et al. 2016 Nat Commun (≈ 41 min/day in flight, bouts ≈ 11 s, more
  than half the day on land); Tamaki et al. 2016 Curr Biol (Brown, 35 people, left hemisphere on watch); Nir et al. 2017 Nat Med;
  65 mph × 3 s ≈ 286 ft; Chernobyl 1:23 AM 1986 · TMI ≈ 4 AM 1979 · Valdez 12:04 AM 1989, fatigue named only for the Valdez (NTSB).
  Shot plan (voice seconds):
  | t | line | picture |
  |---|---|---|
  | 640.5 | great frigatebird, weeks without landing | Ocean set continues (camera pans up): Frigatebird with red pouch soars; mini calendar flips |
  | 645.8 | Rattenborg 2016, recorders, sleep in flight | Nature Communications 2016 card; the bird circles a spiral of warm air; tiny "zz" bubbles pop (≈ 11 s each) |
  | 662.2 | ≈ 40 min a day / on land more than half the day | two clocks: "IN FLIGHT ≈ 41 MIN / DAY" · "ON LAND · MORE THAN HALF THE DAY" |
  | 669.0 | pays it back | bird lands on a branch, tucks its head (asleep), big moon rises |
  | 674.3 | first night in a new place | Apartment bedroom set dressed as a hotel room: suitcase by the bed |
  | 680.2 | Brown 2016, 35 volunteers | Current Biology 2016 card (TAMAKI, SASAKI ET AL. · 35 PEOPLE) |
  | 686.8 | left half lighter, reacts to odd sounds; wakes faster | sleeper + brain icon: left half keeps a small lantern lit; a "beep" ripple → lantern flares, figure sits up |
  | 699.8 | night 2: watch stood down | "NIGHT 2" panel: lantern off, sleeps on |
  | 703.4 | guard on duty vs parts off duty awake | split frame: sleeper with one lantern | Ethan awake with a few grid lights off |
  | 712.4 | 2017 Nir, epilepsy patients | Nature Medicine 2017 card; hospital bed (Clinic set or Lab), patient with head bandage plays a tablet game; Trump respectful at the side |
  | 726.2 | weaker, slower, longer; "little nap inside a few cells" | a row of cell lights: most snap on, a few glow late + dim; the tablet's response bar lags |
  | 736.4 | Wednesday morning, kitchen | Apartment kitchen, grey dawn; HoursChip 48; chip "WEDNESDAY · 7 AM" |
  | 742.2 | hand closes on air next to the glass | the glass slips past his fingers and tips over (soft splash, no shatter) |
  | 746.4 | patch stepped out | inset: brain grid, the MOVE patch blinks back on |
  | 751.1 | microsleep | Trump flips an easel page: MICROSLEEP |
  | 754.9 | whole brain drops for seconds, eyes open | Ethan at his desk; the whole grid dims; eyes half open |
  | 760.7 | felt like nothing happened | wall clock 10:14 → jumps 3 s; Ethan doesn't react |
  | 763.2 | 65 mph × 3 s ≈ 286 ft, football field | 2D road from above: car rolls, ruler grows "≈ 286 FT · 3 SECONDS"; football-field outline beside it |
  | 770.6 | the night shift knows this hour | night sky, three photo cards fade in one by one |
  | 773.3 | Chernobyl 1:23 AM · TMI ≈ 4 AM · Valdez just after midnight | real photos (credited): "CHERNOBYL · 1:23 AM · 1986", "THREE MILE ISLAND · ≈ 4 AM · 1979", "EXXON VALDEZ · 12:04 AM · 1989" |
  | 783.2 | many things went wrong; Valdez: fatigue named | Valdez card enlarges; chip "FATIGUE NAMED AS A CAUSE (NTSB)"; small moons on the other two ("SMALL HOURS") |
  | 794.1 | ordinary roads far more common | quiet night highway from above, headlights (carries into Part 6) |
  New props: frigatebird spiral + zz bubbles, two clocks, branch + moon, suitcase, half-brain lantern icon, NIGHT 2 panel,
  tablet + response bar, cell-light row, tipping glass + splash, easel, road-from-above with ruler + football field, photo cards.
- **PART 4 PREPARED** (2026-11-05): window **483.34 → 640.22** (2:37; ends in the 0.6 s pause after "…keeps one eye open."
  so the frigatebird opens Part 5). File: `src/NoSleep/part4/ch3.tsx` (CH3_SCENES, CH3_SFX, PART4_END; add NS-Part4 to
  compositions.tsx). Clock: 36 h until "It's seven PM on Tuesday" (528.65), stays 36. Assets ready (hard links):
  `public/nosleep/archival/loftus-portrait.jpg` (credit "Photo: BDEngler · CC BY-SA 3.0 · Wikimedia Commons"),
  `public/nosleep/flow/opener-ch3-night-highway.png` (Ch 3 opener, caption "Illustration · AI image"). No free photos of
  Vyazovskiy/Tononi/Cirelli → name tags. Sources (review.md): Frenda, Berkowitz, Loftus & Fenn 2016 PNAS (88, ESC key,
  18 % vs 50 %); Vyazovskiy et al. 2011 Nature (RATS chip); dolphins: Mukhametov & Supin 1970s + Lyamin review.
  Shot plan (voice seconds):
  | t | line | picture |
  |---|---|---|
  | 483.6 | Loftus 2016 | PersonIntro real photo (3.2 s) → PNAS 2016 card (FRENDA, BERKOWITZ, LOFTUS & FENN · 88 STUDENTS) |
  | 488.2 | 88 students, never press escape | Lab test room: a student at a monitor; giant keyboard key ESC glowing; sign "DON'T PRESS" (blue/orange, no red) |
  | 495.3 | nobody pressed it; asked to sign | a paper slides across the desk: "I PRESSED ESCAPE." + pen |
  | 500.4 | 18 % rested / 50 % up all night | two bars RESTED 18 % (blue) · UP ALL NIGHT 50 % (orange) |
  | 506.5 | half confessed to something they never did | big hand-drawn circle round the 50 % bar; HandCaption "never did it" |
  | 509.5–528.3 | SKIT 2 (voiced, no mouths) | Apartment kitchen: toast butter-side down on the floor, Ethan teary; Brain in the toy ARMY helmet holding giant scissors beside a cut cable labelled BRAKE ("raising the alarm" → small siren-light blink); then a framed frog picture, Ethan laughing; chips "PANIC" / "GIGGLE" |
  | 528.7 | 7 PM Tuesday, sun going down 2nd time | Apartment living window at sunset (time dusk → night), Ethan stands, eyes forced wide; Trump shakes his head |
  | 541.1 | he's wrong; pieces switch off | push into Ethan's eye → a grid of lights where a few blink out |
  | 547.7 | Ch 3 opener: one big switch | Flow night-highway still 3 s + EraBadge "HOUR 36–72 · PARTS OF YOU SWITCH OFF" → Trump beside a giant wall switch AWAKE / ASLEEP; a brain icon lights / darkens with it |
  | 555.7 | EEG cap | Lab sleep area: a figure in an electrode cap, EEG pen draws busy waves |
  | 561.6 | microphone over a stadium | stadium bowl of seat dots, one big mic overhead; a few seat patches go dark, the roar meter doesn't move |
  | 574.6 | 2011 Wisconsin: Vyazovskiy, Tononi, Cirelli | EraBadge "2011 · MADISON, WISCONSIN"; three name tags on lab figures; Nature 2011 card + chip "RATS · NOT PEOPLE" |
  | 584.1 | tiny electrodes in rats, kept awake | cute healthy Rat with toys, wide awake |
  | 591.0 | small groups go silent; one area not the next; more often with time | grid of lights over the rat: patches blink off; a counter of dark blinks climbs with a mini clock |
  | 607.6 | fumbled sugar pellet | Rat reaches, misses by a whisker as its MOVE patch blinks off |
  | 614.7 | "local sleep" | HandCaption "local sleep" |
  | 617.2 | animals' superpower | grid dissolves into the Ocean set; Trump on a FloatRing |
  | 621.5 | dolphin half-brain | Dolphin glides; split-brain icon: left half dark + moon, right half lit + sun |
  | 629.0 | 1970s recordings, one eye open | chip "DOLPHINS · 1970s RECORDINGS"; Dolphin eyeOpen pulses with the lit half |
  New props: ESC key + DON'T PRESS sign, confession paper, two bars, scissors + cut BRAKE cable, frog frame, siren light,
  eye-grid portal, giant wall switch, EEG cap, stadium + mic + roar meter, light grid + blink counter, sugar pellet, split-brain icon.

- **PART 3 PREPARED** (2026-11-05): window **330.12 → 483.34** (2:33; ends in the 0.55 s pause after "…the people asking the
  questions." so Loftus + skit 2 open Part 4). File to write: `src/NoSleep/part3/ch2.tsx` (export CH2_SCENES, CH2_SFX,
  PART3_END; add to `compositions.tsx` as NS-Part3). HoursChip 36 throughout. Assets ready: `public/nosleep/flow/interrogation-room.png`
  (hard link of the Flow still; caption "Illustration · AI image"), `public/nosleep/story07-thumb.jpg` (1280 px copy of
  Story 07's Thumb1 for the wall frame). Sources all in review.md (Yoo 2007 Curr Biol; Gujar 2011; Venkatraman 2007;
  Goldstein-Piekarski 2015; Krause 2019; Soviet memoirs via HRW 2005).
  Shot plan (voice seconds):
  | t | line | picture |
  |---|---|---|
  | 330.4 | "Normally, the front of your brain…" | same head-room alarm shot → pan left to the brake desk; Brain in headset holds the lever (FRONT BRAIN chip) |
  | 335.9 | cut off in traffic / alarm / "not a tiger, it's a Tuesday" | alarm flashes, Brain pulls the lever, alarm settles; tiny tiger on a calendar page TUESDAY |
  | 344.1 | slept vs hadn't, +60 % | split screen SLEPT (small orange glow) / 35 H AWAKE (big glow) + chip "+60 %" |
  | 354.6 | connection weaker, cable slack | cable sags + dashes (cable 0.3) |
  | 360.7 | brainstem, fight-or-flight | new wire lights alarm → FIGHT OR FLIGHT box (glow) |
  | 369.2 | opposite side swings (Gujar 2011) | pendulum ALARM (blue) ↔ REWARD (orange); J NEUROSCI 2011 card; sparkles |
  | 381.5 | snapping → laughing in 3 min | Apartment kitchen at dusk: Ethan frowns at fallen toast → laughs at the ceiling fan (no mouth talk) |
  | 388.5 | decisions, bets (Venkatraman, Chuah, Huettel, Chee 2007 *Sleep*) | game table, chips RISK; Ethan pushes all chips; LOSS WARNING bulb dims; card |
  | 405.4 | faces (Goldstein-Piekarski 2015, 70 faces) | street (NightRoad dawn without car, or Office window street): 3 neighbours wave; row of faces smile→frown card; blue haze, brows tilt |
  | 420.3 | pain (Krause 2019) | Ethan stubs toe on the desk leg, big zigzag; two dials PAIN SIGNAL up / PAIN CONTROL down |
  | 436.0 | why one night? REM, noradrenaline off | Trump on a crescent moon (FloatRing-style prop: new MoonSeat) → Lab sleep-lab bed, sleeper, soft waves; STRESS CHEMICAL tap closes (HeadRoom `tap` 1→0), room turns blue |
  | 450.5 | "overnight therapy", reels replay | small film reels over the sleeper, red edges fade to blue; HandCaption "overnight therapy" |
  | 458.8 | Ethan skipped that, tap running | head room: tap wide open (tap 1), orange puddle under the alarm |
  | 463.1 | far beyond a bad mood / interrogation tool / Soviet 1940s memoirs | room darkens → Flow interrogation-room still (ArchivePhoto slow zoom, caption "Illustration · AI image"), chip "SOVIET PRISONS · 1940s (MEMOIRS)", Trump at the edge, sombre (rim) |
  | 477.2 | "If you watched our film on brainwashing…" | framed Story 07 thumbnail on the wall: "HOW BRAINWASHING ACTUALLY WORKS"; Trump points (wink) |
  New props to draw: Pendulum, game table + chips + LOSS bulb, toast + ceiling fan, face row card, two dials, MoonSeat,
  film reels, wall frame. Same gate: tsc/eslint, check-sfx + sfx-levels, stills every 2 s (full res for new props), 4K render.
- Still open: skit 6 gap trim (~25:07), BGM zones + `music.tsx`, Exxon Valdez licence tag.

## (history) STATUS — 2026-11-05 late: HOOK SAMPLE READY ⏸ waiting for the user's feedback
- User: "yes 34 min is good" → film stays 33:49; taken as the look-sheet OK too.
- Archive photos fetched (`scripts/fetch-archival.py`, licences in `media/archival-credits.json`): Times Square 1953 + 1952
  (LOC, PD), Gardner ×3 (PD newspaper photos), Walker (CC BY-SA 4.0), Loftus (CC BY-SA 3.0), Chernobyl (CC BY-SA 2.0),
  TMI (PD), Exxon Valdez (PD — page asks for a proper tag, check before use), glymphatic schematic (PD), brain slice
  (CC BY 2.5). Tononi is only 113 px originally → not usable. Hard links in `public/nosleep/archival/`.
- **Decision: no Flow still in the hook** — the real 1953 Times Square photo, then our 2D booth. If no Flow image is used
  anywhere, the package can say `ai-content: no`.
- Hook sample: `src/NoSleep/hook.tsx` + `sample.tsx` (comp NS-Hook), `media/videos/hook-720p.mp4` — 1280×720, 30 fps,
  AAC, 43.82 s, −23.9 LUFS, true peak −4.5 dBFS. Stills every ~2 s checked; fixed: caption over Tripp's face, chip at the
  top edge, host over the clock/chips, black strip at the bedroom's left edge, strip over the window. SFX levels NOT
  measured cue by cue yet (do it at the Part 1 gate with check-sfx + volumedetect).
- Next after feedback: Part 1 (≈ 0:00–2:45) build.

## (history) STATUS — 2026-11-05 evening: VOICEOVER DONE · LOOK SHEET READY
- Voiceover: `media/audio/voiceover.wav` 2028.8 s = **33:49**, 48 kHz mono, 5,479 words, narrator 162 wpm (Andrew HD, rate 0),
  8 skits (Brian HD / Davis HD +8 %). Dropout scan: none left (seg3/seg4/seg7/skit4 needed retries; one line reworded:
  "he woke them straight away"). 8 zero-length words, all with speech after them (timing only). Longest gaps 0.6 s,
  except **2.95 s inside skit 6 after "Sixty-five." → trim to ~1 s at build time** (Part with skit 6, ≈ 25:07).
  Skits at 4:30, 8:30, 14:06, 18:18, 22:30, 25:07, 28:07, 32:50.
- Length is 33:49, not ~40 (Andrew HD read faster than the 155-wpm estimate). Asked the user: keep, or add ~1,000 words.
- Look sheet (`media/images/preview/`): cast-sheet, ethan-sheet (hours 0→72 eye-bags, outfits, close-up hands/neck),
  critters-sheet (rat, dolphin, frigatebird, fruit fly, astrocyte, microglia, 7 Brain costumes), sets-1..4 (11 sets:
  world map, apartment, office, head room, lab, cell city, Times Square 1959, San Diego den 1964, ocean, night road,
  Bologna clinic 1986). Code: `src/NoSleep/lib/{cast,sets,places,ui,view,worldLand}`, `src/NoSleep/castSheet.tsx`.
- Next after the OK: hook sample (first ~45 s, 720p) → parts.

## (history) STATUS — 2026-11-05: script APPROVED by the user ("ok"); Step 3 voiceover RUNNING
- `scripts/build-vo.py` (copied from Story 09: Andrew HD narrator, skits Brian HD / Davis HD +8 %, dropout scan + 3 retries,
  pause cap 0.6 s) → `media/audio/vo-parts/`, `media/audio/voiceover.wav`, `voiceover.json`, `voiceover.srt`. If interrupted:
  just re-run it (re-uses finished parts). Then: check zero-length words + wpm, measure length → parts table → look sheet.

## (history) STATUS — 2026-11-05 (later): Step 1 script v1 DONE, waiting for the user
- `script-beats.md` v1 complete (hook 86 STRONG, story 88.6/100, `review.md` has every fact fix + sources); generated
  `voiceover script.txt`, `skits.txt`, `Story Script.txt` (`scripts/gen-scripts.py`).
- Length: 3,857 narrator words + 8 skits ≈ **29 min**, not 41 (unsourced bible material cut). ⏸ User decides: keep ~30 min,
  or expand to ~40 with more real research (candidates: animals that sleep half a brain at a time, sleep and catching colds,
  six hours a night for two weeks ≈ two nights lost, drowsy-driving data, night-shift health).
- **User 2026-11-05: expand to ~40 min; narrator Andrew HD** (skits: Brian HD / Davis HD +8 % as Story 09). Expansion research
  running (dolphins/frigatebirds/first-night effect → Ch 3; colds, flies' gut → Ch 4; dream deprivation → Ch 5; recovery
  sleep → Ch 6; sleep debt, practice-makes-perfect, night shifts → Ch 8; drowsy-driving data → Ch 3). Then: write ~1,800 words,
  re-run gen-scripts, show the full script ⏸, then voiceover.
- Expansion DONE: 5,153 narrator words + 8 skits ≈ 37.7 min estimate (review.md lists every added source). ⏸ User reads the full script (`Story Script.txt` = plain text), then Step 3 voiceover with Andrew HD.

## (history) STATUS — 2026-11-05 (night, user asleep: "plan everything, then we work on it one by one")
- DONE: bible read in full; BazingaReality rules + Story 09 process re-read; hook scoring started (best so far 75 STRONG, below).
- RUNNING when the user left: a fact-check of 25 bible claims, plus a search for free Commons photos. Results get
  merged into "Fact check" and "Real photos" below.
- NOTHING built, voiced or rendered. Next = Step 1 (script), shown to the user before any voiceover.

## What the bible gives us, and what is missing
| Have | Missing / must change |
|---|---|
| Research, titles, description, tags, 4 thumbnail ideas, 3 Shorts scripts, community-post ideas | — |
| Full script for the hook + Ch 1–2 (0:00–10:30, ~1,860 words) | **Ch 3–8 (~4,700 words) are only an outline** + prompts meant for other Claude accounts → I write them (Story 09 did the same) |
| 8 lab-study anchors with DOIs | Several facts are wrong or unsourced (list below) |
| Ethan + Pink Brain skits, BGM zones | Must be fitted to channel rules (decisions below) |

## Decisions (from the style rules + Story 09 precedent; change any of them in the morning)
1. **Length ≈ 41 min**, ~6,600 words, 8 chapters, the bible's **hour-by-hour countdown** as the spine (Hour 0 → Hour 264, then
   FFI). **~15 parts of 2.5–3 min** (Story 09 pattern). Long-form scenes the Story 03 way (wide sets, moving camera, no hard cuts).
2. **Ethan**: the bible's name is kept with a **new look** for this story (fresh lead rule; Story 09 did the same). He is "you", the
   all-nighter. Real people get their own name-tagged figures. **Pink Brain** = core MindBrain in pink.
3. **Host Trump** in (nearly) every scene (not in the bible; channel rule).
4. **Skits** (one per chapter, 8 total, ~15 s): voiced with `tools/dialogue.mjs` (Story 09 voices: Ethan = Brian HD, Brain = Davis HD
   +8 %), **no mouth animation**; tags `[wry humor]`/`[playful]`/`[urgent]` (`[deadpan comedy]` is not a TTS tag). Gags kept
   light (no "brain eats itself" gore).
5. **Music**: the bible asks for BGM zones → kept the Story 09 way (`bgm-zones.txt` → `build-bgm.py`), ducked under the
   voice, silent during skits.
6. **Hybrid doc look**: real photos (Commons PD/CC) where they exist, otherwise Flow stills captioned "Illustration · AI image"
   (then the package says `ai-content: yes`). Generic people only in Flow: no fake "photo" of Tripp or Gardner.
7. **Biometric panel**: no invented heart-rate/percent numbers (Story 09 rule). The panel shows only sourced values or words
   (CALM → WIRED).
8. **Palette**: blue vs orange + ✓/✗, never red vs green alone (the bible's red/cyan scheme is adapted).
9. **Ch 7 framing fix**: Ethan can't reach fatal familial insomnia by staying awake (it's a genetic prion disease). The film
   says so plainly: "No healthy person can go further. To see what happens when sleep stops for months, we need one family in
   Italy." And it says scientists still debate whether the lost sleep itself is what kills.
10. **Ch 8 fix**: only advice with evidence behind it (bible's "90-minute caffeine delay", "NSDR flush" and "1 °C core drop"
    mechanisms are replaced by studied versions: caffeine cut-off ~6 h before bed, a warm shower 1–2 h before bed, a short nap
    under ~20 min, a fixed wake time + morning light). Plus a one-line "not medical advice".
11. **End bridge**: one pointer to Story 07 (Brainwashing; sleep loss in interrogation) and Story 09 (Isolation), then the
    channel subscribe line.

## Hook (story-review check 1)
| Score | Hook |
|---|---|
| 28 WEAK | bible: "In January 1959, New York radio star Peter Tripp locked himself inside a glass booth…" |
| **75 STRONG** | "You could lose 1 night of sleep and test like you're drunk, and never notice. One man lost 8. What happens to your brain without sleep?" |
| 74 STRONG | "…and never notice. One man lost 8 nights, in 1959. What happens to your brain without sleep?" |
| 61 WORKABLE | "You could stay up 24 hours and test like you're legally drunk. One DJ stayed up 201. What happens…" |
Goal 80–90 (curiosity is the weak bar at 59). The Tripp booth stays as the archive picture under the hook.

## Fact check (bible → script). Found while reading; the agent's results get merged here
- "**Brain cells shrink 60 %**" (hook stamp + Short 3 + thumbnail 3) → **wrong**: Xie 2013 found the *space between* cells grows
  ~60 % during sleep, **in mice**. Stamp becomes "BRAIN'S SPACE OPENS 60 %"; Short 3's title changes. And a 2024 mouse study
  (Miao et al., Nat Neurosci) disputes faster clearance in sleep → the film mentions the debate.
- "**Eighty years** of dark sleep experiments" → first lab study was 1896 (Patrick & Gilbert); the film says "for over a century".
- "**Venomous spiders** crawling out of his shoes" → accounts mention cobwebs/bugs; no "venomous", no "screaming" unless sourced.
- Tripp got **stimulants** in the last days → say so, as the bible itself asks.
- "**500-million-year-old** smoke detector", "missing **40 %** of visual signals", "**11.6 %** drop", "**4 shots of whiskey**",
  "KGB **prized the 36-hour window** above torture", "**60 %+** of views at 10 PM–2 AM", all BPM/HRV numbers → unsourced: cut
  or hedge.
- **Nir et al.** human local-sleep study is **2017**, not 2011. Vyazovskiy 2011 is **rats**, and Bellesi 2017 is **mice**: the
  film says so on screen ("RATS" / "MICE · NOT PEOPLE" chips, Story 09 style).
- **FFI**: the gene (PRNP D178N) was found in **1992**, not in the 1986 paper; survival varies (months to a few years), so no
  "dead in 9 months" rule.
- **Disasters**: Exxon Valdez was just after midnight (not 1–5 AM); fatigue was a factor, not "the cause" of all three.
- **Bellesi**: the authors suggest the clean-up may be partly normal housekeeping → "brain eats itself" stays a question, not a claim.
- **Dawson & Reid, Yoo 2007, Spiegel 2004, Frenda 2016, Gardner details, Rechtschaffen**: the agent checks the exact numbers.

## Chapters (target words; skit idea from the bible, kept light)
| # | Window | Chapter | Anchor study | Words |
|---|---|---|---|---|
| — | 0:00–0:45 | Hook + turn (8 stages promised, 3 teasers, a fix at the end) | Tripp booth + Gardner (archive/Flow) | 120 |
| 1 | →5:00 | **Hour 0–24**: adenosine + caffeine, 0.10 % BAC, the second wind | Dawson & Reid 1997 | 750 |
| 2 | →10:30 | **Hour 24–36**: the prefrontal brake snaps, amygdala +60 %, false confessions | Yoo/Walker 2007, Frenda 2016 | 850 |
| 3 | →16:00 | **Hour 36–72**: local sleep, parts of the brain switch off with eyes open; microsleeps | Vyazovskiy 2011, Nir 2017 | 850 |
| 4 | →21:00 | **Hour 72–120**: the clean-up crew (astrocytes/microglia), rats that couldn't sleep | Bellesi 2017, Rechtschaffen 1983 | 800 |
| 5 | →26:30 | **Hour 120–201**: Peter Tripp's glass booth, 1959 | West et al. 1962 | 850 |
| 6 | →31:30 | **Hour 201–264**: Randy Gardner's 11 days, and the recovery sleep | Gulevich, Dement & Johnson 1966; Ross 1965 | 800 |
| 7 | →36:30 | **Beyond**: fatal familial insomnia, the thalamus | Lugaresi 1986 (+ Medori 1992) | 800 |
| 8 | →41:00 | **Tonight**: the brain's night wash + 4 studied habits, payoff, end bridge | Xie 2013 (+ 2024 debate), Drake 2013, Haghayegh 2019 | 750 |

## Steps, one at a time (⏸ = waits for the user)
1. **Script** (story-review): finish the fact check → write Ch 3–8, fix Ch 1–2, hook 80+ → `script-beats.md` (every line + ON
   SCREEN note) → `scripts/gen-scripts.py` → `voiceover script.txt`, `skits.txt`, `Story Script.txt`; `review.md` (before/after
   scores, hooks, fact fixes, sources). ⏸ **User reads the full script.**
2. **Voices** ⏸: narrator (Andrew HD is the usual) + skit voices (Story 09: Brian HD / Davis HD). Rate 0, no `sad` style.
3. **Voiceover**: `build-vo.py` (dropout scan, re-record), cap pauses, wpm 140–160, measured length → parts table.
4. **Look sheet** ⏸: new Ethan, Pink Brain, Trump, real-people figures (Tripp, Gardner, Dement, Walker…), one still per set
   (bedroom/office, brain control room, lab, Times Square booth, San Diego 1964, Bologna clinic, night-wash brain) → `media/images/preview/`.
5. **Flow batch 1** (hook + chapter openers, only where no free photo exists) → `prompts.txt`; the user runs Flow.
6. **Hook sample** ⏸: first ~45 s at 720p.
7. **Parts 1–15**: build → strict gate (tsc/eslint, check-sfx, a still every 2 s, full-size new props) → render (4K unless the user
   says 720p) → log here. Show each part, or go part after part if the user says "don't stop".
8. **Join**: full audio in ~10-min chunks (8 GB RAM rule), `join-full.sh`, 2 s fade, whole-film 3-s stills check.
9. **Package**: 5 title + thumbnail pairs (`title.py`), description ≤ 5,000 chars with the editing-service block, tags, 20 comments +
   replies; 4 thumbnails from Flow (bible concepts 1, 2, 4; concept 3 reworded, no "60 % shrink"), 8K PNG; 4 community cards.
10. **3 Shorts** (bible: Tripp booth, local sleep, night wash), Story 09 v2 style (FlyingHost, bright, visual every 2–3 s), 4K.

## Open questions for the user (none block Step 1)
- Keep the name **Ethan** (Stories 04/05 also had an Ethan, with a different look)? Default: yes, as in Story 09.
- **Film resolution**: 4K (standard) or 720p (as Pigs used)? Default: 4K.
- Title wording "Every Dark Experiment in 41 Minutes" depends on the final length → set after the voiceover.

## Package — titles (title.py, 2026-11-06; 10 written, best kept)
| # | Title | Thumbnail | Thumbnail text | Score |
|---|---|---|---|---|
| 1 ⭐ | What Happens to Your Brain Without Sleep (8 Stages) | thumb1-lab-eyes | AWAKE 11 DAYS | 98 |
| 2 | He Stayed Awake 201 Hours in a Glass Booth | thumb2-booth-dj | SEEING THINGS | 98 |
| 3 | A Teen Stayed Awake 11 Days. Here's What Broke | thumb1-lab-eyes | 264 HOURS | 98 |
| 4 | What 1 Night, 3 Days and 11 Days Awake Do to You | thumb3-tired-driver | EYES OPEN, ASLEEP | 98 |
| 5 | The Family That Couldn't Sleep | thumb4-clinic | NEVER SLEPT AGAIN | 94 |
Rejected (80): "…Hour by Hour" (no number), "One Night Without Sleep Tests Like Drunk Driving", "Your Brain Switches Off Pieces…",
"Why One Bad Night Makes You Feel Fine (It Lies)", "…Every Experiment in 34 Minutes" (64 chars).
