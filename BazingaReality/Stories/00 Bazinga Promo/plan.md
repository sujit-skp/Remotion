# Bazinga Reality — Instagram promo reel (plan and status)

Goal: a channel promo Reel under 30 s, 9:16, built at 1080×1920 and rendered later at 4K (2160×3840), in the style of the
Wohna promo (`GitProjects/NullMotion/WohnaPromptClaude`): word-anchored kinetic type, glitch/shake, phone-UI animation,
procedural music with a drop, dense level-matched SFX, logo end card. It ends with a CTA: follow on Instagram + subscribe on YouTube.
User, 2026-10-29: "just prepare, do not render".

**Result:** v4 (Black + Cyan + Electric Purple) chosen → `media/videos/Bazinga-Promo-Reel-v4-Purple-4K.mp4` (39.8 s) +
Instagram metadata in `Package.md`. The log below (Status) shows how we got there; the playbook is what to reuse.

## Playbook for future promo videos (what worked, what the user rejected)

### Pipeline (copy this story's `scripts/` + `BazingaReality/src/BazingaPromo/`, then change script, scenes, cues)
1. **Script first.** Hook scored with `tools/yt-skills/yt-script/hookscore.py`, 80–90+ (here 94: "You get 1 compliment and your
   brain freezes. Why? And how do you stop it before you lose the moment?"). Show the full VO script and wait for the OK.
   Every claim from a sourced place (here: Story 06 + its review.md). Structure that worked: hook → one real science fact →
   one practical tip → "want to understand why…?" → brand (follow) → CTA (subscribe) → spoken thank-you → slow fade.
2. **Voiceover**: `tools/tts.mjs --wav` (Andrew HD), check no zero-length words and ~145 wpm. `scripts/build_vo.py` adds
   pauses (`GAPS` = word index → seconds), a lead-in, the separately voiced closing line (`vo/thanks.wav`) and an end tail;
   writes `media/audio/vo-timed.wav` + `src/BazingaPromo/words.json`. Everything on screen is anchored to words: `W(i)`.
3. **Music**: `scripts/music.py` (procedural, 120 bpm): tense intro → calm pads on the tip → riser → drop on the brand line
   → resolve on the last CTA word. **Mix**: `scripts/mix.py` — SFX from `BazingaReality/public/sfx/norm` in variant families
   (least-recently-used, no file twice within 30 s), loudness caps (bells/chimes ≥ 18 dB under the voice, others ≥ 10,
   big hits ≥ 8), music ducked by the word timings, audio fade matching the picture fade, two-pass loudnorm −14 LUFS / −1 dBTP.
   After ANY timing change run build_vo → music → mix in that order.
4. **Build** (`src/BazingaPromo/`): `kit.tsx` (Rise kinetic words, Phone, Cursor, Burst, Ring, Night background, glowText,
   THEMES), `scenes.tsx` (one component per scene, global frames), `Promo.tsx` (Layer whip/zoom transitions, cuts, punch-ins,
   fade), `entry.tsx` (own entry, not the Bazinga Root; one Composition per colour version).
5. **Check before every render**: tsc + eslint; `node scripts/render.mjs [--neon|--purple|--v3] --stills` (sheet every 1.5 s),
   then full-size stills of every new prop (`--stills 74 313 …`); fix crops/overlaps; re-check.
   Run render.mjs **from the story folder** — if the shell sits inside a stills folder, Windows can't delete it (EPERM).
6. **Render**: check no other render job is on the GPU first (the user's machine is shared). `--720` for review, no flag = 4K
   (GPU frames + NVENC, AAC 320k). Verify: ffprobe (2160×3840, 30 fps, AAC, length), ebur128 loudness, look at frames from the MP4.
7. **Package**: `Package.md` `## SHORT 1` Instagram caption 1,900–2,100 chars (searchable question as the first line,
   save + share ask, 2 comment questions, follow + YouTube link-in-bio, a "WANT A PROMO VIDEO LIKE THIS? DM us" block above
   the hashtags, 25–30 hashtags broad → niche), plus cover frame, alt text, first comment.

### User feedback to apply from the start next time
- **Not in a hurry**: give lines air (short pauses before most lines; 35–40 s is fine for a ~70-word script). Text must stay
  long enough to read (the receipt needed ~2 s). Hold the previous scene through a pause instead of cutting to an empty frame.
- **Few effects, varied**: one glitch (on the big "WHY?") — "tons of glitches" was rejected; at most ~4 gentle punch-ins;
  slower whips (13/10 frames); don't repeat the same transition/background look scene after scene.
- **No empty space**: every scene needs props filling the frame (phone + thermometer + frost; judges' "10" cards +
  spotlight; receipt; timer ring); no dull pale opening — start bright/glowing with the headline from the first word.
- **Colours the user liked**: dark backgrounds with glow (`Night`: gradient + soft glows + dot grid + rising particles),
  white glowing headlines, one accent colour + one second colour. Final pick: Black #080808 + Cyan #00D9FF + Electric Purple
  #8B5CF6 + White. Also made: Midnight Blue #081526 + Cyan (v1), Pure Black #0B0B0B + Neon Green #39FF14 (v2). Rejected:
  bright red full screens, a pink sunburst background, too many blue screens in a row. Make 2–3 palette versions from one
  build (`THEMES` + `setTheme`) and let the user pick.
- **Readable UI text**: anything typed on a phone must sit above overlays (frost etc.), ~40 px, with a glow on dark screens.
- **Host (Trump)**: in most scenes, lip-synced via word timings; arm angles ≤ ~110° (higher hides behind his head); no long
  wink at the end; a light glow disc behind him on dark backgrounds.
- **Ending**: never 3 silent seconds — a spoken "Thank you so much, for watching." + thank-you card + host wave, then a ~2 s fade
  (picture and audio).
- Don't delete earlier versions when making new ones without asking (the old light version had to be rebuilt as `src/BazingaPromoV3`).

## Script (`voiceover script.txt`, 57 words, ~25 s at Andrew HD's pace + 2.5 s end card ≈ 28 s)
Hook: "You get 1 compliment and your brain freezes. Why? And how do you stop it before you lose the moment?" — hookscore 94 STRONG
(specificity 90, address 100, stakes 100, curiosity 93, brevity 100).
Every claim comes from Story 06 (Why Your Brain Freezes When Someone Compliments You), whose `review.md` holds the sources:
- "fear of positive evaluation": Justin Weeks's construct (Weeks, Heimberg & Rodebaugh 2008, J. Anxiety Disorders 22:44–55).
- "praise feels like a bill": Story 06's own wording for that idea.
- the two-second pause + "thank you": Story 06 step one/two.

## Storyboard (frames at 30 fps; final anchors come from the word timings)
1. Hook (0–6 s): phone chat, a bubble pops in "Great job on the presentation! 👏"; on "freezes" frost spreads over the screen,
   a cartoon brain turns to ice, a loading spinner hangs, a glitch hit; "Why?" huge kinetic type; "before you lose the moment"
   a reply box types "oh it was noth—" and deletes itself.
2. Science (6–11 s): "fear of positive evaluation" kinetic type, highlighted words; a receipt prints out of the bubble:
   "PRAISE — AMOUNT DUE" (the bill metaphor), stamp.
3. Trick (11–17 s): a 2-second ring timer counts down, a breath wave expands and contracts, the reply "Thank you 😊" is sent ✓,
   the frost melts, the brain warms back up.
4. Brand (17–22 s): suction/flash into the drop, the user's logo (`BR - logo transparent.png`) slams in, "Real science.
   Ridiculous drawings." mask reveal, three real Bazinga thumbnails fan out behind (Stories 06, 07, 04 8K PNGs).
5. CTA (22–28 s): host Trump (src/core/Host.tsx, lip-synced) points at an Instagram "Follow" pill (cursor click → "Following")
   and a red YouTube "Subscribe" button (click → "Subscribed" + bell ring), "@BazingaReality" pill; hold, fade.

## Decisions
- Instagram reel safe zone: key content kept in y 150–1500; the host and brain may sit lower (feet ~1600–1720).
- No Flow images needed: everything is drawn (our style) plus the channel's own logo and thumbnails.
- Music: yes for this promo (the long-form "no music" rule is for the films); Wohna-style 120 bpm bed, drop on "Real science",
  ducked under the words. SFX caps from the Wohna mix (bells ≥ 18 dB under the voice, others ≥ 10 dB).
- Code goes in `BazingaReality/src/BazingaPromo/` with its own entry (like `src/PublisherPromo/`), not in the main Root.

## Status
- 2026-10-29: script + hook score done; user approved lines 1–3 and asked for a longer CTA ending (30–40 s allowed).
- 2026-10-29: PREPARED, NOT RENDERED (user: "do not render, rendering is busy"; "very entertaining, even better than Wohna";
  "use the host as well").
  - VO: Andrew HD, `vo/vo.wav` 30.02 s, 73 words, 146 wpm, no zero-length words. `scripts/build_vo.py` → `media/audio/vo-timed.wav`
    (0.15 s lead, 0.35 s breath before "Follow", 3.2 s end-card tail) = 33.56 s, words → `src/BazingaPromo/words.json`.
  - Music `scripts/music.py` → `media/audio/music.wav`; mix `scripts/mix.py` → `BazingaReality/public/bazinga-promo/audio/mix.wav`:
    measured −14.2 LUFS, −1.0 dBFS peak, 33.56 s; under speech voice −23.4 dB, music −37.6, SFX −37.3; no file repeats within 30 s.
  - Code `BazingaReality/src/BazingaPromo/` (entry.tsx, Promo.tsx, scenes.tsx, kit.tsx): tsc + eslint clean.
    Extras over Wohna: punch-in zooms on 13 key words, speed lines on every whip, RGB glitch on the brand drop and the last word,
    🥶 pop + ice block on the frozen brain, sweat drops, host Trump in 4 of 6 scenes (lip-synced).
  - Thumbnails: 1280 px copies of 6 channel thumbnails in `media/images/reel-thumbs/`, hard-linked to `public/bazinga-promo/thumbs/`.
- NOT checked yet (needs rendering): no still has been looked at. Next, when the GPU is free:
  1. `node scripts/render.mjs --stills` → look at `media/images/preview/stills/sheet.jpg`, then full-size stills of every new
     prop (phone chat, ice block, receipt, timer ring, follow/subscribe cards, host poses); fix crops/overlaps; re-check.
  2. `node scripts/render.mjs` → `media/videos/Bazinga-Promo-Reel-4K.mp4`; ffprobe (2160×3840, 30 fps, AAC, 33.56 s) + loudness.
- Open: Instagram handle on the Follow button is assumed `@bazingareality` (`IG_HANDLE` in scenes.tsx) — confirm with the user.
- 2026-10-29 review 1 (user: "tons of glitches, everything very fast, can't read the bill, same blue screen again and again,
  host eye closed too long at the end", then "not in a hurry, 35–37 s, add pauses and smoothness"):
  VO gaps added (now 37.51 s); one glitch only (WHY?); 4 small punch-ins; slower whips (13/10 frames), speed lines only into
  the brand drop; softer word reveals; backgrounds: science coral, question teal, CTA cream (blue only for the frozen brain);
  receipt bigger, prints over 1 s and holds ~2 s; host blinks normally at the end; scene cuts anchored to the word timings.
  720p v2: media/videos/Bazinga-Promo-Reel-720p.mp4 — 720×1280, 30 fps, AAC, 37.51 s, −14.2 LUFS, −1.0 dBFS (ffprobe/ebur128).
  Stills checked: sheet every 1.5 s + full-size 212/230/440/470/890 + two frames from the MP4. Waiting for the user's review.

## Resume here (paused 2026-10-29 — user: "we will work on this more")
- State: 720p v2 delivered for review (37.51 s). No 4K yet. User will give more feedback.
- Files: code `BazingaReality/src/BazingaPromo/` (entry, Promo = layers/cuts/punch-ins, scenes = 6 scenes, kit); scripts here:
  `build_vo.py` (GAPS = pauses) → `music.py` → `mix.py` (CUES, loudness caps) → `render.mjs` (`--stills [frames]`, `--720`, 4K default).
- After any timing change run all three audio scripts in order, then stills, then render. After visual-only changes: stills + render.
- Open: confirm the Instagram handle (`IG_HANDLE` in scenes.tsx, now @bazingareality); 4K final + ffprobe/loudness when approved.
- Check that no other render is running before rendering (user's GPU is shared with other jobs).
- 2026-10-29 review 2 (user screenshots: dull pale opening with empty space; red science screen → light ocean green;
  pink sunburst brand background not good; last 3 s nothing happens → say thank you, then fade out slowly):
  opening bright yellow→pink, headline from the first word ("You get one compliment,"), bigger phone, floating 👏✨ reactions;
  science light ocean green (dark text); trick lavender; question soft peach; brand clean white/pink with soft blobs;
  CTA butter. New closing VO "Thank you so much, for watching." (Andrew HD, `vo/thanks.wav`, appended by build_vo.py) +
  clean thank-you card, host waves, 💛, ~2 s fade to black (picture + audio). Host arms > ~120° hide behind his head — keep ≤ 110.
  720p v3 rendered: 39.79 s, 720×1280, 30 fps, AAC, −14.2 LUFS, −1.0 dBFS.
  After v3: question + CTA cuts moved to just before their first word (no empty background); mix updated. NOT re-rendered yet
  (another render job was running on the GPU).
  Note: `render.mjs --stills` fails on the first run after a code edit and works on the second (bundle cache); just run it again.
- 2026-10-29 review 3 (user screenshots: typing text in the reply box not visible; empty areas need props; "try this colours"
  Midnight Blue #081526 + Electric Cyan #00D9FF + White with glow; then "create v2 with this colour" Pure Black #0B0B0B +
  Neon Green #39FF14 + White — "you need to create two videos"):
  - reply box drawn above the frost, bigger text, glow; hook props: thermometer (warm → -20° on "freezes"), drifting frost
    crystals; science props: spotlight + three judges' "10" cards + shaking brain (being judged WELL); dark `Night` background
    (glows, cyan dot grid, rising particles) in every scene; glowing headlines; brand intro = thin light sweep across the
    frame, then the name (speed lines removed); ice/frost stay icy blue in both palettes (`ICE`).
  - Two palettes from one build: `THEMES` in kit.tsx, `setTheme()` in Promo; comps `BazingaPromo` (v1 cyan) and
    `BazingaPromoNeon` (v2 neon, all glows green, no pink/purple accents). `render.mjs --neon` renders v2; outputs
    `Bazinga-Promo-Reel-v1-Cyan-720p.mp4` / `-v2-Neon-720p.mp4`; stills in preview/stills and preview/stills-neon.
  - Stills sheets checked for both (every 1.5 s). tsc + eslint clean. NOT rendered: Story 09 Part 8 4K render was running.
  - Next: `node scripts/render.mjs --720` and `node scripts/render.mjs --neon --720` when the GPU is free; delete the old
    `Bazinga-Promo-Reel-720p.mp4` (v3, superseded) after both are verified.
- 2026-10-29: full-size prop stills (frames 74 313 432 541 769 894 1114) checked for both palettes, then rendered:
  `media/videos/Bazinga-Promo-Reel-v1-Cyan-720p.mp4` and `-v2-Neon-720p.mp4` — both 720×1280, 30 fps, AAC, 39.79 s,
  −14.2 LUFS, −1.0 dBFS (ffprobe/ebur128), frame at 9 s looked at. Old single-version 720p deleted. Waiting for the user's pick/feedback;
  4K final = `node scripts/render.mjs [--neon]`.
- 2026-10-29: user asked to keep the old light version → revived as its own copy `src/BazingaPromoV3` (scripted edits undone
  in the copy only; live code checksums unchanged) + `scripts/mix_v3.py` → `public/bazinga-promo/audio/mix-v3.wav`;
  `render.mjs --v3` → `Bazinga-Promo-Reel-720p.mp4` (39.79 s, −14.2 LUFS). Stills sheet matched the old v3 sheet.
- v4 = Black #080808 + Cyan #00D9FF + Electric Purple #8B5CF6 + White (`THEMES.purple`, comp `BazingaPromoPurple`,
  `render.mjs --purple`): cyan main accent, purple on every second glow, the "Try this." pill, "Ridiculous drawings." and
  the judges' spotlight. Rendered `Bazinga-Promo-Reel-v4-Purple-720p.mp4`.
- Stills note: the "first run fails" problem was the shell's cwd sitting inside the stills folder (Windows can't delete it);
  run render.mjs from the story folder.
- Versions now: 720p (v3 light), v1 Cyan, v2 Neon, v4 Purple — all 39.79 s. Waiting for the user's pick → 4K.
- 2026-10-29: user picked v4. 4K FINAL `media/videos/Bazinga-Promo-Reel-v4-Purple-4K.mp4` — 2160×3840, 30 fps, H.264 ~31 Mbps,
  AAC 325k, 39.79 s, 157 MB, −14.2 LUFS, −1.0 dBFS (ffprobe/ebur128); frames at 3/12/25/37 s looked at.
  Instagram metadata in `Package.md` (`## SHORT 1`): caption 2,000 chars, 28 hashtags, DM block for promo-video orders,
  cover/alt text/first comment notes. Open: confirm the Instagram handle @bazingareality.
