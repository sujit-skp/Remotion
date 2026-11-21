# How To Trick Your Brain — build plan (story 03)

## ✅ V2 REDO — DONE 2026-10-08 (final: renders/How To Trick Your Brain-FULL-4K.mp4, 3840×2160, 10:41.6, no music)
The user said the story itself must be better before posting. On "start" (after their other job finishes), run these steps end to end; **PAUSE after step 1** (user chose this): show the new script + `review.md` scores, wait for "go", then run steps 2–7 without stopping.

**Rules:** root `CLAUDE.md` + `BazingaReality/CLAUDE.md`; skills in `tools/yt-skills/` (`story-review`, `yt-script`, `yt-package`); voice file `tools/yt-skills/voices/bazinga-reality.md`. Narrator: **andrew-hd** (`en-US-Andrew:DragonHDLatestNeural`, confirmed by the user 2026-10-08; do not ask again), same cast/sets/look. GPU render. Keep v1 files until v2 passes `ffprobe`, then replace them (no extra copies).

**1. Story review (~15 min).** Copy `voiceover script.txt` → `voiceover script - v1.txt` and `voiceover.json/.srt/.wav` → `* - v1.*` (needed for the time map). Score v1 per `story-review` (5 new hooks through `hookscore.py`; v1 hook = 41 WEAK). Planned fixes:
- cold-open hook ≤ 15 s (specific + stakes, e.g. built on "your brain is cheap / survival instinct"), sharper turn by 0:45;
- an open loop at each trick change (tease trick #4 "sounds wrong but works best") and one early ("by the end you'll have a 2-minute test");
- tighten Trick 3 (environment, ~2 min of tips) and Trick 4 (strategic laziness);
- facts: drop "willpower runs out by 10 A.M." (ego depletion failed to replicate) and the invented "nine times out of ten";
- one closing ask (comment which trick). Target ≥ 80/100, runtime ~9 min (v1 10:34).
Write the new `voiceover script.txt` (same `[tag]` format), `review.md` (before/after table, hooks + scores, change list). Keep as many v1 sentences word-for-word as possible: unchanged sentences reuse their animation for free.

**2. Voiceover (~10 min).** `node ../tools/tts.mjs --file "<story>/voiceover script.txt" --voice en-US-Andrew:DragonHDLatestNeural --wav --out "<story>/voiceover"`; re-link `public/audio/trick-brain-voice.wav` (hard link). Check wpm 140–160.

**3. Time map (~30 min, the key trick).** Every scene reads time via `useNow(t0)` (`src/ExtremeWealth/lib/theme.ts`) in v1 seconds. Add an optional React context `TimeWarp` (identity by default, so other stories are untouched): `useNow` returns `warp(newTime)` = the v1 time. Build `src/TrickBrain/timemap.ts` by aligning v2 words to v1 words (both `voiceover.json`s; difflib-style match on normalised words): matched words become anchors, piecewise-linear between them. Then:
- kept sentences → existing scenes play unchanged, synced to the new voice;
- SFX cues: map v1 `at` → v2 via the inverse; drop cues inside cut v1 ranges;
- scene boundaries: map each `SceneDef.from/to` the same way; scenes whose v1 range was cut are removed or shortened;
- new/rewritten lines with no v1 anchor → a "new scene" slot in v2 time.
Script `scripts/timemap.cjs` prints a table: v2 range ← v1 range / NEW, so the gaps to build are explicit.

**4. New scenes (~1.5–2 h).** Build only the NEW slots (cold-open hook, open-loop teasers, rewritten lines), same Hero/Brain cast and per-section sets, labels on the exact words, SFX ~1 per 1.5–2 s from `public/sfx` (rotateVariants). Re-cut part boundaries (≤ 2.5 min, in pauses) for the new ~9-min timeline; update `compositions.tsx`, `PARTn_START/END`, chapter banner times.

**5. Checks (~30 min).** `npx tsc --noEmit`, `npx eslint src/TrickBrain`, stills across every sequence incl. every NEW slot and each anchor seam (frames just before/after a cut), contact sheets; fix overlaps, crops, label timing.

**6. Render 4K (~1–1.5 h, background, GPU).** `node ../tools/render-parts.mjs` per part → join → `renders/How To Trick Your Brain-FULL-4K.mp4`; `ffprobe` 3840×2160 + audio + duration = VO. Then replace the v1 renders.

**7. Package.** `Package.md`: 10 titles → `title.py` → best 4; new timestamps from the v2 chapters; description's first two lines carry the 3 target searches; fix the facts mentioned above in the description too; thumbnail words must not repeat the title (`title.py --thumb`); re-render thumbnails only if the title/thumb text changed (8K PNG). Community post: only if a card's text no longer matches.

**STATUS 2026-10-08 (done while the user's other job ran; no GPU used):**
- ✅ Step 1: v2 `voiceover script.txt` written (hook 41 → **96**, story 60 → **82/100**), `review.md`, hook/title rounds in `review/`; v1 backups `* - v1.*` (the v1 WAV is still `voiceover.wav`: in step 2 `mv voiceover.wav "voiceover - v1.wav"` FIRST, because tts overwrites in place and `public/audio/trick-brain-voice.wav` is a hard link to it).
- ✅ Step 3 code: `scripts/timemap.cjs` (word alignment, NEW/CUT table), `TimeWarp` context in `src/ExtremeWealth/lib/theme.ts` (identity default) + `warp` prop on `Timeline`, `src/TrickBrain/timemap.ts` (`warp/unwarp/snap/mapScenes/mapSfx`), `src/TrickBrain/v2/index.tsx` (`V2_SCENES`, `V2_SFX`, empty), `compositions.tsx` wired. `timemap-data.json` is currently the IDENTITY map (v1→v1), so the film renders exactly as v1. tsc + eslint clean.
- ✅ Step 7 (part): 4 new titles linted into `Package.md`, plus the thumbnail pairings (see `review.md`); the description opens with the 3 target searches and the willpower claim is fixed. Still to do in step 7: new timestamps, and trimming the description from 4,574 to ≤ 4,000 characters.
- ⏸ **Waiting for the user to read the new script**, then "go" → step 2.
- Simulated v2 (v1 pace) → **6 NEW slots, ~36 s** (exact times come after the real VO):
  1. **Cold open** (0:00–~0:08) "Why do you lose 60 minutes before every 2-minute task, but never before TikTok? Your brain thinks work could kill you." `HomeOffice`: Hero at the desk, a small "2 MIN" task card; a wall clock whizzes through "60 MIN" while Hero grabs the phone (TikTok-style scroll, instant); on "kill you" the Brain mascot pops up screaming at the task card as if it were a monster (red alarm flash, `roar-synth`).
  2. **Turn tease** (~1:06, 3 s) "And the last one sounds completely wrong." Four trick cards fan out (#1–#3 face up, #4 flips to "?!"); Brain raises an eyebrow.
  3. **Teaser 1→2** (~4:42, 8 s) "But starting is only half the battle…" Hero past the speed bump, then a long road ahead; the Brain sits down stubbornly; a dopamine candy dangles on a fishing rod (sets up Trick 2).
  4. **Teaser 2→3** (~6:33, 10 s) "Bribery works. But… changes your room, not your mind." The Brain counts the bribe money, then a "ZERO MOTIVATION" day (grey cloud); the camera pulls back to show the room rearranging itself (furniture slides), the Brain unchanged.
  5. **Teaser 3→4** (~8:34, 4 s) "And now, the trick that sounds completely wrong." The "?!" card from slot 2 returns and flips: a sofa/pillow icon, Hero's jaw drops.
  6. **Callback** (~9:50, 3 s) "That's trick number one, sneaking back in." A tiny "2 MIN" card tiptoes in wearing a burglar mask (reuse the slip-past gag from Part 2 H).
  Seams to check in the stills pass: the 0:23.7 cut (get-out-of-jail card), 6:02 (10 A.M. battery), 6:30, 7:25, 8:36, 9:16 (athlete), 10:30 (end).

**STATUS 2026-10-08 evening (user said "go"; everything except the GPU render is DONE):**
- ✅ Step 2: v2 voiceover (Andrew HD) `voiceover.wav/json/srt`, 624.75 s, 1,715 words; v1 kept as `voiceover - v1.wav`; `public/audio/trick-brain-voice.wav` hard-linked to the v2 WAV.
- ✅ Step 3: real time map in `src/TrickBrain/timemap-data.json`; table in `review/timemap-table.txt` (6 NEW slots, 32 s; 9 cuts).
- ✅ Step 4: the 6 new scenes in `src/TrickBrain/v2/scenes.tsx` (slots read from the map, SFX in `v2/index.tsx`). Part windows: 0 / 117.18 / 261.67 / 357.66 / 458.65 / 564.01 / 628.93. The v1 jail card is hidden under v2 (`part1/hook.tsx`).
- ✅ Step 5: tsc + eslint clean; CPU stills (`GL=swangle`, new option in `scripts/stills.cjs`) of every new scene and both sides of all 11 seams; fixes applied and re-checked.
- ✅ Step 7: `Package.md` titles, timestamps (00:00 / 01:06 / 02:47 / 04:28 / 06:06 / 07:42 / 09:24) and description (3,985 characters, facts fixed). Thumbnails and the community post are unchanged and still valid.
- ✅ Pause fix (user: "no pause after the hook"): every paragraph pause was ~0.1 s, because Azure drops a trailing `<break>`. Fixed in `tools/tts.mjs` (pads real silence, WAV only). For this take, silence was inserted at all 19 paragraph changes (0.6 s each, +9 s; the take itself is unchanged); json/srt shifted, time map rebuilt. New scenes and cues are now slot-relative (REF times in `v2/index.tsx`). The v1 "9 / 10" board reads "KEEP GOING!" under v2 (`part5/breaks.tsx`). Timestamps now 01:08 / 02:51 / 04:33 / 06:12 / 07:49 / 09:32. Film ≈ 10:38.
- ✅ Re-take (user: the patched pauses sounded robotic, "like WALL-E"): the patch cut ~50 ms into each word's tail. `tools/tts.mjs` now sends ~350 words (several paragraphs) per request with the paragraph `<break>`s INSIDE the request; only request boundaries get appended silence (after the audio, never cutting into it). The new take has natural 0.6–1.0 s paragraph pauses, 161 wpm, 637.4 s. The new scenes keep their first-take times through `src/TrickBrain/v2/take-map.json` (take 1 = `review/voiceover-take1.json`). Stills re-checked.
- ✖ Background music: tried (kidsmusic bed), the user rejected it ("sounds very bad") and decided on no music for this story; it was removed before the audio pass. `music.mp3` and `src/TrickBrain/v2/music.tsx` are kept, unused, for reference.
- ▶ Step 6 started 21:14 (`renders/render-v2.sh`, background).
- ✅ Step 6: rendered 21:14–22:00 on the GPU (5 parts + audio). render-v2.sh's size check had a bug (ffprobe printed "3840,2160,"; now fixed), so the v1 files were swapped out by hand after verifying the v2 file. `renders/v2/parts/` (961 MB) is kept for `--only` re-renders after feedback. Package thumbnail → `thumbnails/thumb8-just-2-minutes-8K.png` (pairs with title 1; `thumb1.jpg` never existed).
- ⏳ **Step 6, the only thing left (needs the GPU):** `bash "Stories/03 How To Trick Your Brain/renders/render-v2.sh"` (from `BazingaReality/`, in the background). It renders 5 parts (10:28.9) via render-parts (GPU/NVENC), ffprobes, then replaces the v1 renders. Log: `renders/render-v2-log.txt`. Expected ~1–1.5 h. Then watch it and spot-check the seams.

**Estimate:** ~4–5 h wall clock (≈ 2.5–3 h work + render), ~1.5–2.5M tokens processed (mostly cached), one heavy session. Leave a status line here after every step in case of a usage stop.

Voice: `public/audio/trick-brain-voice.wav` (hard link to `voiceover.wav` here), 634.4 s. Exact timings: `sentences.txt` (start/end per sentence) and `words.txt` (start of every word), absolute seconds.
Code: `src/TrickBrain/` — `voice.ts` (`VOICE`), `lib/sets.tsx` (`HomeOffice`, `DesktopIcons`, desk constants), `partN/`.
Composition IDs: `TB-Part1` … `TB-Part6`, `TB-Full`.

## Tone and look
Playful, witty explainer with real science — gentle humour, never mean. Colourful backgrounds that change per section. Big characters (Everyman ~1.6–1.9, Brain mascot ~0.9–1.6). Continuous camera-driven sequences (no rapid cuts), labels land on the exact words. No subtitles, no music.

## Cast
- **You** = `Hero` from `src/TrickBrain/lib/cast.tsx` (teal shirt, messy brown hair, round glasses) — a fresh lead for this story; **do not use `Everyman`**. `Hero` takes every Figure prop (scale, expression, arms, walkPhase, sitting, facing…). Expressions follow the beat (worried/guilty → smug/happy as they learn the tricks). Wherever this plan says "Everyman", read "Hero".
- **The Brain** = `Brain` mascot — cheap, dramatic, energy-hoarding, protective. Moods happy/neutral/shock/worried/sad/scared.
- **Amygdala** — a tiny, over-dramatic red character inside the brain with a siren (new prop, part 2).
- **Scientist** (lab coat) for "here's the science".
- Real people as plain stick figures with a name tag only: **JAMES CLEAR** (holds a book "ATOMIC HABITS"), **KATHERINE MILKMAN** (behavioral economist).

## Parts (boundaries sit in pauses between sentences)
| Part | Window (s) | Content |
|---|---|---|
| 1 | 0 – 113.06 | Hook, "not lazy", intro, Section 1 (energy hoarder) |
| 2 | 113.06 – 254.50 | The science, the cycle, Trick #1 the 2-Minute Gateway |
| 3 | 254.50 – 347.65 | Trick #2 Temptation Bundling |
| 4 | 347.65 – 455.86 | Trick #3 Engineer your environment |
| 5 | 455.86 – 568.70 | Trick #4 Strategic laziness |
| 6 | 568.70 – 634.40 | Recap, conclusion, call to action |

Chapter banners (`ChapterTag`): "WHY YOUR BRAIN STALLS" ~63.1 · "TRICK #1: THE 2-MINUTE GATEWAY" 160.9 · "TRICK #2: TEMPTATION BUNDLING" 254.6 · "TRICK #3: ENGINEER YOUR ENVIRONMENT" 347.7 · "TRICK #4: STRATEGIC LAZINESS" 455.9 · "THE RECAP" 568.8.
Title card "HOW TO TRICK YOUR BRAIN (into being productive)" lands around 58.9–63 ("We're going to trick it…").

## Storyboard (sequence starts are sentence starts; ±0.1 s to sit in the pause)

### Part 1 (0 – 113.06)
- **A 0–10.55 Desk stare.** `HomeOffice`. Everyman sits; a towering paper stack "BIG IMPORTANT TASK" looms on the desk. Camera push-in on his stare (~2 s), then the monitor's desktop icons rearrange (iconsOrder 0→1), wall clock spins an hour, "1 HOUR LATER" stamp; then his phone shows a classmate's profile ("3RD GRADE — BOBBY"), he smiles guiltily.
- **B 10.55–20.72 The little voice.** Small Brain pops on his shoulder with a bubble "LAZY!"; a grey guilt cloud settles over his head (raining); clock "5 MORE MINUTES" with a tally that counts to 10 on "For the tenth time".
- **C 20.72–33.36 Not lazy.** Big word "LAZY" gets crossed out/shatters on "isn't your real problem"; a gold "GET-OUT-OF-JAIL-FREE" card pops on "card"; "CHARACTER FLAW" stamped ✗ then "SURVIVAL INSTINCT" with a shield.
- **D 33.36–48.84 The bodyguard.** Brain mascot (big) stands in front of Everyman like a bodyguard, arms out, holding back a spiky monster labelled "HARD THINGS" ("protect" in air quotes as a label). Then a clock with ✗ ("not bad time management") and an emotion meter swinging ("EMOTIONAL REGULATION").
- **E 48.84–63.08 The plan + title.** Everyman puts on boxing gloves facing the Brain → gloves vanish, swaps to a magician's top hat + wand ("trick it"); a café menu board appears with "PRODUCTIVITY — easiest, most rewarding" as the special. Title card lands ~58.9.
- **F 63.08–70.54 Congratulations.** ChapterTag. "YOU ARE NOT LAZY" banner, confetti on "Congratulations"; Brain clutches a coin purse, label "CHEAP".
- **G 70.54–92.07 Energy hoarder.** Savanna set: a caveman Everyman saving a calorie (battery/calorie icon), saber-toothed tiger chases → camera pans right into a modern living room where a TAX RETURN form with teeth chases Everyman instead; "just as threatening" — the tax form roars.
- **H 92.07–113.06 The negotiation.** Brain sits as a negotiator at a table: left plate CAKE ("INSTANT GRATIFICATION"), right plate SOGGY BROCCOLI ("IMPORTANT TASK", flies buzzing). On "right here, right now" the cake slides close, zoom on it. "Here's the science, made simple": Scientist walks in with a pointer (hand-off to part 2).

### Part 2 (113.06 – 254.50)
- **A 113.06–128.98 Threat detected.** `BrainLab`: huge brain cross-section; a task card arrives trailing feelings (BOREDOM 😐, ANXIETY, DREAD cloud) word by word; the salience network lights up and the tiny AMYGDALA character (siren, red) flags "THREAT!".
- **B 128.98–146.01 Escape & guilt.** The amygdala shoves Everyman away from the desk toward the phone ("TikTok" scroll, relief meter rising) → relief fades, GUILT and STRESS weights drop on him, the task card grows twice as big ("loom even larger").
- **C 146.01–155.93 The cycle.** A loop diagram TASK → BAD FEELING → ESCAPE → GUILT spins ("vicious, effective"); "willpower" battery drains ("exhausting"); a blueprint "BETTER SYSTEM" unrolls.
- **D 155.93–163.62 Work with it.** Everyman and Brain shake hands; gears mesh; ChapterTag TRICK #1 at 160.9.
- **E 163.62–177.67 The wall.** A huge imaginary brick wall "EFFORT TO START" between Everyman and his task → shrinks to a speed bump; he steps over it.
- **F 177.67–188.73 The rule.** JAMES CLEAR stick figure with the book "ATOMIC HABITS"; stopwatch "< 2 MIN"; "insultingly simple" label.
- **G 188.73–205.28 The swaps.** Four quick card flips with props, on the words: WRITE A BOOK → ONE SENTENCE; CLEAN THE KITCHEN → ONE DISH; RUN 3 MILES → PUT ON SHOES; STUDY → OPEN NOTES.
- **H 205.28–225.10 Why it works.** "RIDICULOUS" label, Everyman shrugs, "2 REASONS". Reason 1: a guard Brain dozes while a tiny task tiptoes past ("slips past resistance"); opening a document — no anxiety; the wall of pushback goes poof on "disappears".
- **I 225.10–237.30 Object in motion.** Reason 2: a ball rolls / Everyman on a skateboard keeps rolling; a doorway labelled "GATEWAY HABIT".
- **J 237.30–254.50 Showing up.** Shoes on at the door → short walk outside; one sentence → second → third (pages filling); "SHOWING UP" banner with Everyman proud.

### Part 3 (254.50 – 347.65)
- **A 254.57–266.67 Dopamine fiend.** ChapterTag TRICK #2. Brain as a sugar-high toddler bouncing after a glowing DOPAMINE molecule/candy.
- **B 266.67–278.67 Delayed vs instant.** Two lanes: HARD WORK → reward far away on a calendar; DISTRACTION → instant +1 phone ping. Then two puzzle pieces WANT + NEED click together ("TEMPTATION BUNDLING").
- **C 278.67–293.87 The rule.** KATHERINE MILKMAN (behavioral economist) at a whiteboard; a padlock/chain links FUN ↔ BORING: "only while".
- **D 293.87–314.02 Four bundles.** One continuous house cross-section (4 rooms), the camera glides room to room: laundry + headphones/podcast; treadmill + TV show; $7 coffee + inbox emails; meditation → then Instagram (phone unlocked after a 10:00 timer).
- **E 314.02–332.98 Hostage.** Everyman holds a dopamine molecule in a little cage; the Brain pleads; the task becomes a golden TICKET to pleasure; a heart links task ↔ good feeling; Brain's mind blown ("truly wild").
- **F 332.98–347.65 Matchmaker.** Two lists on clipboards: GUILTY PLEASURES / PUTTING OFF; Everyman as cupid draws heart-lines matching pairs.

### Part 4 (347.65 – 455.86)
- **A 347.71–358.34 Visual cues.** ChapterTag TRICK #3. A cookie appears → Brain's eyes widen, drool.
- **B 358.34–367.27 The pull.** Phone lights up with a tractor-beam pull on Everyman; WILLPOWER battery empties as the wall clock hits 10:00.
- **C 367.27–378.75 Friction.** Two slopes: BAD HABITS uphill over rough sandpaper (friction up), GOOD HABITS down a smooth slide (friction down).
- **D 378.75–395.09 Night before.** Future self as a forgetful toddler (tiny Everyman with a bonnet); at night gym clothes, shoes and water bottle are laid by the door.
- **E 395.09–403.52 Prime workspace.** `HomeOffice`: the report document is already open; he sits, a big ✓ "STEP 1 DONE".
- **F 403.52–410.15 Book on pillow.** Bedroom: a book on the pillow; he has to move it to sleep.
- **G 410.15–426.64 Phone in another room.** Annoyance barrier: phone put in a far room; a long hallway; he gets up, sighs: bubble "Nah, never mind."
- **H 426.64–436.51 Blockers.** Website blocker wall ("FREEDOM", "COLD TURKEY") around distracting site icons; the monitor gets a babysitter face.
- **I 436.51–450.16 20-second rule.** TV unplugged, remote into a drawer in another room; a "+20 s" counter for each step; he gives up and reads instead.
- **J 450.16–455.86 Path of least resistance.** A map: the productive path is a smooth downhill road labelled DEFAULT.

### Part 5 (455.86 – 568.70)
- **A 455.93–468.29 Hustle culture.** ChapterTag TRICK #4. A hustle-culture figure with "REST = WEAKNESS" megaphone; Everyman burning out (flames on head).
- **B 468.29–482.51 Reframe.** Brain wired to conserve; "24/7" recipe card catching fire; rest reframed as a TOOL (toolbox with a pillow).
- **C 482.51–493.29 Two kinds of lazy.** Split couch: collapsing to avoid (✗) vs scheduled rest on a calendar (✓).
- **D 493.29–503.30 Back online.** Prefrontal cortex lights flick back on in the brain; "excuse for a nap" — Everyman naps with a grad cap.
- **E 503.30–517.21 Do-nothing time.** Calendar block "DO NOTHING"; nap, stare at a wall, thought balloons drift.
- **F 517.21–523.51 Boredom pays.** Bored → lightbulb, focused work sparkles "NOVEL".
- **G 523.51–538.03 The 10-minute deal.** Stopwatch 10:00, a mini contract with an escape clause; "9 out of 10" — ten figures, nine keep going.
- **H 538.03–550.56 Escape hatch & fake breaks.** A hatch door in a prison wall; spreadsheet → social feed = ✗ "NOT A BREAK".
- **I 550.56–568.70 Real breaks.** Stretch, walk outside; athlete metaphor, battery recharges; "YOU'RE BEING SMART" (grad cap).

### Part 6 (568.70 – 634.40)
- **A 568.76–580.40 The war is over.** ChapterTag THE RECAP. Brain waves a white flag; Everyman as a friendly puppeteer ("light psychological manipulation").
- **B 580.40–604.08 Four icons.** One by one on the words: STOPWATCH (2-Minute Rule), PUZZLE (Temptation Bundling), BLUEPRINT (Environment), PILLOW (Strategic Laziness).
- **C 604.08–624.10 Smarter.** Not forcing → a system where the right thing is natural; "WORK SMARTER"; Brain winks with shades: "bribery and deception".
- **D 624.10–634.40 Comments.** A big comment box "Which trick will you try first?"; Everyman points at it; like/subscribe buttons; hold to end.

## Sound
Use the library in `public/sfx` (see `SfxName`), about one cue every 1.5–2 s on on-screen events (pop-in → pop/pop-small, slides → swipe, impacts/stamps → slam, reveals → ding/heavenly-shimmer*, camera moves → whoosh/whoosh-soft, writing → marker). New for this story: `phone-buzz`, `notification`, `notification1` (rotate the variants). Rotate `heavenly-shimmer*` variants across the story. No comedy stings for science beats; gentle humour sounds (boing, bonk) are fine for the jokes.

## Status (paused 2026-10-01, user hit 75% usage)
- Built, type-checked, linted and contact-sheet reviewed by the builders: Parts 1, 2, 3, 5, 6. Part 4 is fully written and passes tsc/eslint, but its sequences G–J (410–456 s) were not yet reviewed in stills.
- All six are registered in `src/Root.tsx` (TB-Part1…6); old stories are hidden behind `SHOW_ARCHIVE`.
- Next:
  1. Review Part 4 G–J stills, then my own pass over contact sheets for all parts (cross-part continuity, Hero everywhere, no labels on faces).
  2. Synthesise the wished-for sounds and swap them in: fire ignite (5A flames), snore (naps 5D/5E), roar (1G tiger + tax monster), siren (2A amygdala), fly buzz (1H broccoli). Add names to `SfxName`.
  3. Rotate shimmer/notification variants across part boundaries; Part 2 SFX density is ~1/s — trim if busy.
  4. Add `src/TrickBrain/Full.tsx` (all parts, for the audio mix) and `TB-Full` in Root.tsx.
  5. Render each part in 4K into `Stories/03 How To Trick Your Brain/renders/` (one at a time), render full audio, join with ffmpeg.

## Status (resumed 2026-10-01 evening)
- Done: Part 4 G–J reviewed and fixed (duplicate Hero in hallway, camera bound in the 20-second rule, title over face); my cross-part review of every sequence; `talking` removed everywhere; shimmer/notification/roar variants rotated story-wide via `rotateVariants()` in `src/TrickBrain/compositions.tsx`; synth SFX added and swapped in (roar-synth*, flies-synth, siren-synth, fire-synth, snore-synth); TB-Full registered.
- Rendering: `renders/render-all.sh` (detached) renders TB-Part1…6 in 4K, then `full-audio.wav`, then joins into `renders/How To Trick Your Brain-FULL-4K.mp4`. Progress in `renders/render-log.txt`; rerunning the script skips finished parts.
