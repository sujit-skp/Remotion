# Story 17: Two Witnesses, One Accident, Completely Different Memories (plan + status)

Pattern: Story 16 (`Stories/16NeverSleepInABedAgain/plan.md`, `NEXT-STORY-PLAYBOOK.md`). Claude builds (no Gemini, like 16).
Code `src/Witness/` (comps `TW-PartN`, `TW-Full`), entry `src/Witness/entry.tsx`. Long-form only.

## ✅ DELIVERED 2026-12-09 ~22:40 — film + package (read this first)
- FILM: `media/videos/Two Witnesses, One Accident - FULL-4K.mp4` — 28:13, 3840×2160, 50,804/50,804 frames (= sum of the
  13 parts, MPEG-TS join), -23.9 LUFS, peak -5.0 dBTP, no black/freeze outside the 2 s end fade, SFX median 43.1 dB under
  the voice (the 4 spots < 10 dB are the master crash sounds in the silent holds: 0:12, 21:40, 21:44, 22:43). QC:
  renders/qc-film.txt/.jpg. All 12 joins checked frame-by-frame (continuous). Audio = media/audio/full-audio.wav
  (rendered once, 4 chunks, with the gain fixes: act10 notification 0.4 / sparkle 0.35, act12 notification 0.25,
  act13 ding 0.15 / sparkle 0.38).
- THUMBNAILS: the user's four (media/images/thumbnails/thumb-A..D-*.jpg, 1920×1080) upscaled to 4K PNG on request
  (`*-4K.png`, ffmpeg lanczos + light unsharp). The JPG originals are still there (user's files — delete only if the
  user says so). Our drawn thumbs (src/Witness/thumbs.tsx, TW-Thumb1–4) were not used.
- COMMUNITY: media/images/community-post/post1–4.png (2160×2160, src/Witness/community.tsx).
- PACKAGE: Package.md complete (5 title+thumb pairs linted 80–98, description 3,834 chars, tags, pinned comment,
  20 comments, 20 replies, community caption + poll; ai-content: yes; Loftus CC BY-SA + Wells PD credits).
- Flow originals in Downloads deleted (61 files; cleaned copies live in public/flow/tw).
- CLEANUP 2026-12-09 (user: "remove unwanted things like parts, logs, extra thumbnails, flow media … from all the
  stories"): parts, part logs, qc-partNN, neon-scan frames, full-audio.wav, the 4 thumbnail JPGs and this story's
  Flow media (media/images/flow, media/videos/flow, public/flow/tw) deleted. The Part 8 grey-screen fix stays in code
  only (a re-render would now need every part again). Not committed (commit only when the user asks).

## ▶▶ HANDOFF — NEW SESSION START HERE (2026-12-09 ~16:00)
Work from `BazingaReality/`. Claude builds (no Gemini, like Story 16). One render at a time, GPU path only; check
`tasklist | grep -i -E "ffmpeg|chrome-headless"` first. Part loop: render N → prepare N+1 (code only) → QC N → start N+1 …
The user reviews when they want; never re-render a finished part on your own (list part · m:ss · problem, user decides).
**Mandatory for every BR story (user, today): Flow media (stills every part + very few clips) + neon every part.**

**State**
- Voice DONE: `media/audio/witness-voice.wav` 28:11 (1690.95 s) with the 3 silent holds; JSON = `voiceover-holds.json`
  (hard links: public/audio/witness-voice.wav, src/Witness/lib/voiceover.json). Word "Bea" is "Bee" in the timings.
- PART 1 = act1.tsx (0 → 131.16) — APPROVED, final file `media/videos/parts/part01-4K.mp4` (v4).
- PART 2 = act2.tsx + lib/sets2.tsx (131.16 → 253.59) — WRITTEN, tsc/eslint/anchors/check-sfx clean. NOT done yet:
  1. Street2 people: Part 1 leaves Bea at the pharmacy door (1180) + Vic 1340, but Street2 has Bea 880 / Vic 1260 and
     Ruth walking out of the pharmacy door (1205 → 1030) — re-space (e.g. Bea 900, Ruth out of the door to 1040, Vic 1340).
  2. Flow slots for Part 2 (see flow-plan.md): s5 eggs (Vic's egg card → photo), s6 Vic texting, s7 Ruth stepping out
     (clip), s8 depot no-phone poster (supervisor beat). Use `MaskedClip` (rect x/y = CENTRE), `flowMedia(n)`, caption.
  3. Neon: Street2 → `o.neon: false` + `<NeonGroup props={streetNeon(STREET_SIGNS)} />` inside its SafeShot; Wall →
     NeonGroup on the two sheets + polaroid; Vic's sketch → his window/bus pole sign; then
     `bash Stories/17TwoWitnessOneAccident/scripts/neon-scan.sh 131.16 253.59`.
  4. Stills every 2 s + 5 per travel (`OFFSET=131.16 SCALE=0.4 node scripts/stills.cjs <bundle> TW-Part2 <dir> t…`,
     `bash Stories/17…/scripts/grid.sh <dir> TW-Part2`), join check (first frame vs part01's last frame), fix, re-check.
  5. Freeze bundle → `bash Stories/17TwoWitnessOneAccident/renders/part.sh 2 "../../../AppData/Local/Temp/claude/s/<id>/scratchpad/frozen-p2"`
     (RELATIVE path — render-parts.mjs breaks on a path with a space). Close the video in the player before a re-render
     (a locked mp4 fails the final mux; recovery: mux media/videos/parts/parts/* by hand, see Part 1 v3 note).
- PARTS 3–13 NOT written. Provisional cuts (paragraph starts): 253.6 · 384.7 · 528.9 · 673.3 · 807.7 · 941.5 · 1083.2 ·
  1220.6 · 1355.3 · 1497.5 · 1637.4 → end 1691.5 (rebalance the last two; P13 is only 54 s). Content per part: see
  "Part plan (content)" below. Pattern = act1/act2: `T<N>` table of `at("exact words", a0)`, `ACT<N>_END = mid(…)`,
  worlds in lib/setsN.tsx, gateway travels (crossScene/TravelShot), host in explainer scenes (HOST_S 0.5), pills in
  empty bands (y 96 / 1000), Flow slots per flow-plan.md, NeonGroups + neon-scan per part, register in compositions.tsx
  (PART_EDGES/SCENES/SFX); last part: `FILM_COMPLETE = true`; renders/full-audio.sh expects 17 parts → set the count.
- FLOW: all 50 stills + 11 clips cleaned in media/images/flow + media/videos/flow → public/flow/tw (flow.ts generated by
  scripts/flow-ts.py). Extension reset. Downloads originals still in Downloads/DevKathaHQ/17TwoWitnessOneAccident/ —
  delete them once the parts using them are rendered (one copy rule).
- Story rules that must hold everywhere: the master (`MASTER(t)`, street.tsx) is identical in every replay (holds at
  ~1299 s sound replay and ~1360 s final replay use it + the same 4 MASTER_SOUNDS incl. van-rolling); never a flashing
  beacon, never the driver's hands at impact, no phone drawn in Neil's hand or in imagined driver views; the tray is
  "a metallic clatter" until the reveal (~1305 s, "There goes the tray"); accounts = bright colour on cream + witness
  border (AccountFrame: Bea brown, Vic blue, Neil green), blank "?" patches where a witness has no information.
- Package at the end: `ai-content: yes` (Flow), thumbnails (Flow thumb batch + branded), 4 community cards.

**Part plan (content, from the script)**
- P3 253.6–384.7: "Think about everything you knew about the van" — the cutaway van built from assumptions (steering
  wheel, seat, brake pedal, six men cranking s9; INFERRED stamps) · glimpse s10 · telling it tonight s11 · the order
  (object → reaction → collision) · "Did Neil actually see the object?" · right but wrong about how you know · source
  monitoring · family story s12 · sandwich in the video player s13.
- P4 384.7–528.9: clues (texture, voice, effort) · two sources for the phone · "Did you picture one anyway?" · NEW
  CHAPTER "A single word gets a speedometer": Ruth asks Bea how fast · Neil "tapped / introduced itself" · Loftus &
  Palmer 1974 (show Elizabeth Loftus' real Commons photo first — PersonIntro, check licence) · 45 students s15 · smashed
  / hit / collided / bumped / contacted · ~32 vs ~41 mph · speedometer s17 · the objection.
- P5 528.9–673.3: 150 students · 50/50/50 · a week later s19 · broken glass? s18 · dots trays 16/7/6 of 50 (unlit
  dots visible) · the 34 · force travels · a tick s20 loses Bea's wobble · Vic supplies … · NEW CHAPTER "Two
  signatures, one source": Vic's pale reflection.
- P6 673.3–807.7: the upgrade (looked down) · pencils crossing sides · two separate accounts s22 · two signatures,
  separated too late · restaurant s23 / soup s24 · Gabbert, Memon & Allan (no real photos needed unless free) · pairs
  with different videos · 71 %.
- P7 807.7–941.5: "That number belongs to that setup" · train window lake s25 · which window · NEW CHAPTER "Neil gets a
  turn" (green pencil): depot, Nina s26, Neil s27, the receipt staple s28, red thing near the curb, braked, pocket.
- P8 941.5–1083.2: staple → receipt on the dashboard? (keep it on paper only) · $6 of animation · Nina's rule: label
  every line with a reason s30 · calls Bea s31 · NEW CHAPTER "How certainty travels backwards": school photo s32.
- P9 1083.2–1220.6: Wells & Bradfield lineups s33 · feedback changes recalled certainty/view/attention · "pretty sure"
  · fair lineup: walrus moustache s34, double-blind s35 · group chat s36.
- P10 1220.6–1355.3: your confidence number · sealed answer s37 · NEW CHAPTER "Listen to the crash again": Bea's
  voice message s38 + Vic's text (same cards as P1/P2) · almighty crash vs slow van s39 · HOLD 6.5 s sound replay (bump,
  hubcap, tray; once at speed, once spaced) · thud / slap / clatter · move the picture 15 ft left → Dad + tray s40.
- P11 1355.3–1497.5: final call · umbrella colour? · HOLD 14.5 s (3 quiet s + the untouched master) → freeze on the red
  umbrella s42 + dark beacon · the clock s41 · no control group · NEW CHAPTER "The version that survives": you're Nina
  s43 · Neil + Ruth unsatisfied s44.
- P12/13 1497.5–end: endings · alternate morning (separate voice notes s45, "show me where you were standing" s46,
  photos from each position s47) · family argument s48, cake s49, wrong train s50 · end on the master's edges, bare paper,
  the REPLAY button back · "I couldn't see his hands."

## User instructions (2026-12-09)
- "start this story, follow what we did in story 16" · "you can directly go for voice over" (no script stop).
- Part loop, one part at a time (don't prepare all parts at once — session limit): Part N renders → prepare N+1 → QC N →
  start N+1 → prepare N+2 …
- **Once Part 1 is rendered in 4K: STOP — the user reviews it; move on only after their confirmation.**

## Script + voiceover
- Script = the user's `17TwoWitnessOneAccident.md`, untouched (no cuts; plain paragraphs only — headings, `>` visual notes
  and the production notes are not spoken). Facts checked against the cited sources (Loftus & Palmer 1974: 45 students,
  ~31.8 vs ~40.8 mph, 150 students 50/50/50, broken glass 16/7/6; Gabbert, Memon & Allan 2003: 71 %; Wells & Bradfield
  1998: culprit-absent lineup, confirming feedback inflates recalled certainty/view/attention) — no changes needed.
- `scripts/prep-vo.py` → `story script.txt` (tags per section + overrides) + `voiceover script.txt` (53 segments of
  ~100 words — Andrew HD lost word timings in long segments; short ones re-record cheaply). Alias "Bea" → "Bee"
  (word timings carry "Bee").
- `scripts/build-vo.py` (Andrew HD, PAUSE_CAP 0.45, dropout re-tries ×8) → `media/audio/voiceover.wav` + `voiceover.json`.
- `scripts/add-holds.py` inserts the script's silent holds → `media/audio/witness-voice.wav` + `voiceover-holds.json`:
  11.5 s after "Ready?" (the 11-s master), 6.5 s after "Let's play just the sound…", 14.5 s after "What colour was the
  umbrella?" (3 quiet s + the master replay). Hard links: `public/audio/witness-voice.wav`, `src/Witness/lib/voiceover.json`.

- Pace: Andrew HD reads this script at ~170 wpm (est. 27.9 min of voice + 32.5 s holds ≈ 28.4 min). User, 2026-12-09:
  "ok keep it as is" (no re-voice for pace).
- Alias added: "picked it up from your own film" → comma before "from" (Andrew HD skipped "your own film" 10/10 times).

## Look
- Street (`lib/street.tsx`): one 1920×1080 frame = the objective master: bakery left (yellow round clock above the
  door), pharmacy, lamp post, bus stop right (Vic); blue van rolls right, brakes, nudges the silver hatchback; red
  umbrella; cyclist in green in the near lane; hubcap falls flat; tray clatter = sound only. Beacon always DARK; driver
  = tinted silhouette, hands below the window line; small rectangular glint low on the windscreen. `MASTER(t)` is the
  same in every replay.
- Accounts in pencil (`lib/sets1.tsx` PencilDefs: an SVG filter maps every colour to one pencil colour on cream):
  Bea brown, Vic blue, Neil green; no-information areas = blank paper with a dashed outline.
- Cast (`lib/cast.tsx`): Bea (coral dress, apron, curly bob), Dad (bald, grey beard, glasses), Vic (blue shirt, messy
  ginger), Neil (orange polo, navy cap), Ruth (pharmacist), Nina (plum, bangs), cyclist (green). Host Trump 0.5.
- New SFX (shared library, also hard-linked into CucuAdventures): `car-bump`, `hubcap-slap`, `tray-clatter` (mixed
  from clank/clink/thud files; tray loudest, as the script needs). Exempt from the variety check (identical replays).

## Parts
- Part 1 = act1.tsx: hook (booth → master → board → street after) + Bea's account (→ "Come down when you can.").
- Part 1 = act1.tsx 0 → 131.16 s (ACT1_END, cut before "Over at the bus stop"). Stills: every 2 s + 5 per travel, 3 rounds.
  Fixed: monitor zoom showed host/REPLAY slivers (reframed 1.62 @ 830,320, host fades out while zoomed); first dive was
  0.42 s (now on "Ready?", ~1 s; master starts 0.35 s into the hold); Bea walked in front of the van (now `pave` layer);
  tangle over the PHARMACY sign (moved to the sky); version cards cut by the pre-dive zoom (zoom removed); shelf/Dad
  sliver at the left edge of the first pencil shot; voice card over Bea's + Neil's heads (card 400 high at y 36, people
  1.0, camera 1.2); pencil tones too pale (table 0/.4/.7/.9/1); stray white open-door box; OPTIMIST pill on the ladder.
  check-sfx OK (61 cues). tsc + eslint clean.
- Render gotcha: `tools/render-parts.mjs --bundle` breaks on a path with a space (shell split) → pass the frozen bundle
  as a RELATIVE path from BazingaReality/ (`../../../AppData/Local/Temp/claude/s/<id>/scratchpad/frozen-pN`).
- PART 1 RENDERED 13:51 (9 min, GPU) — QC PASS 13:52: 3840x2160, 3935/3935 fr, 131.17 s, -23.5 LUFS, peak -5.0 dBTP,
  no black/freeze, SFX 42.0 dB under the voice (median); 1 spot 8 dB under at 0:20.0 = the tray clatter inside the
  silent master (no voice there; intended loudest accident sound, still below speech level). Sheet qc-part01.jpg looked at.
- ▶ RESUME HERE: WAITING for the user's review of `media/videos/parts/part01-4K.mp4`. After their OK (or fixes):
  Part 2 stills (bundle src/Witness/entry.tsx, every 2 s + 5 per travel; join still at 131.16 vs part01's last frame)
  → render P2 (part.sh 2 <relative frozen bundle>) → prepare P3 ("The parts you supplied for free": cutaway van) …

## Part 2 (act2.tsx + lib/sets2.tsx) — WRITTEN while P1 renders (131.16 → 253.59, ACT2_END before "Think about everything")
- Pull back out of Bea's sheet onto the ACCOUNTS WALL (two pinned sheets + street polaroid; host) → dive into Vic's
  blue sheet (mirrored view; cyclist hidden behind the van; freeze "one horrible second"; eggs; TEXT → WIFE card; blank
  "?" where he didn't see what made the van stop) → back to the wall (SEQUENCE/SPEED/HANDS ?, +20 MIN, HANDS !) → dive
  into the polaroid → colour street: Ruth, "…phone AGAIN?", RECORD scroll / 1 SYLLABLE, imagined incident cloud (no
  phone) → OTHER COMPANY → COLOUR ✓, NEIL, pocket phone, lunch going cold, SUPERVISOR, FREEZE → rewind to the impact,
  cover all but the cab window → reveal the door → pencil starts drawing → WHERE DID THE MATERIAL COME FROM?
- tsc/eslint clean, anchors resolved, check-sfx OK (108 cues for P1+P2). NOT yet: stills (after P1's render frees the GPU).

## Flow (user, 2026-12-09: "some images and some videos from flow … I mark as AI" → package `ai-content: yes`)
- `scripts/gen-prompts.py` → `prompts.txt` (50 scenes, 11 with an 8-s Veo clip) + `flow-plan.md` (scene → part → beat).
  Loaded with `node tools/flow-load.mjs "BazingaReality/Stories/17TwoWitnessOneAccident"` (50 scenes, 11 animated);
  files go to media/images/inbox if the Flow helper server runs, else stay in Downloads/DevKathaHQ/17TwoWitnessOneAccident/.
- Never in a prompt: the impact or its replays, the van's interior, Neil's hands, a phone in Neil's hand, a flashing
  beacon. Cast described the same way every time (BEA/DAD/VIC/RUTH/NEIL/NINA constants).
- Next: clean (Story 16 `scripts/flow-clean.sh` + `veo_clean.py` pattern: gemini-dewm on stills, Veo star/text inpaint on
  clips, AI badge) → public/flow/tw/ → src/Witness/lib/flow.ts slots (null = drawing) → MaskedClip framed in the sets,
  caption "Illustration · AI image / AI video". Part 1 scenes 1–4 need a Part 1 re-render only if the user wants them.
- 13-part plan (provisional, paragraph starts): 0 · 131.2 · 253.6 · 384.7 · 528.9 · 673.3 · 807.7 · 941.5 · 1083.2 ·
  1220.6 · 1355.3 · 1497.5 · 1637.4 → end 1691.5 (the last two will be rebalanced).

## PART 1 v2 — user review 1 (2026-12-09 ~13:58): ① host cut + pill over him at 0:41 ② ③ "what is this colour?" (the brown
## pencil filter) + "re-render part1 with the Flow images/videos, then wait for my review"
- ① Board close-up reframed (1.25 @ 1232,515): host whole; board pills moved to x 600 (left of him).
- ②③ The one-colour pencil filter is gone (dull). Accounts are drawn in full bright colour on cream paper; whose account
  it is = a thick border in the witness's colour (`AccountFrame`: Bea brown, Vic blue) + the label pill. Same in act2.
- Flow Part 1 scenes wired (`scripts/flow-clean.sh` → public/flow/tw/, `scripts/flow-ts.py` → src/Witness/lib/flow.ts):
  s1 clip (the real-looking street) on the cork board for "through this window" (leaves before the monitor zoom — it
  showed as an edge sliver); s4 still (blank statement form) on the board for "Would you sign"; s2 clip (Bea heading for
  the door) INSIDE the bakery window (Street `win` slot, under the van) + caption inside the window top; s3 clip (bag on
  the pavement, Vic running) in the pharmacy window (Street `pharmWin` slot); Bea now stops at the pharmacy door (1180),
  Vic beside her (1340). MaskedClip rect x/y are the CENTRE (first try was offset).
- Cleaning notes: this batch's stills are 2720x1530 with no corner "AI" pill → ai_badge step dropped (it smudged the
  corner); gemini-dewm --size 100 --margin 205 --alpha 0.34 removes the star (faint ghost only, invisible at our size);
  clips: star + "Veo" inpainted (soft smudge, same as Story 16). Contents checked: s1 street (yellow clock, red umbrella),
  s2 Bea, s4 blank form — nothing forbidden.
- P1 v2 RENDERED 14:34 (12 min) — QC PASS 14:35: 3840x2160, 3935/3935 fr, 131.17 s, -23.5 LUFS, peak -5.0 dBTP, no
  black/freeze, SFX 42.0 dB under (same 0:20 tray-clatter spot as v1). Sheet looked at.
- (v2 superseded)

## PART 1 v3 — user review 2 (2026-12-09 ~14:45): ① Bea's pavement scene needs the bakery + pharmacy behind ② "sfx of car
## crash is not good … like real not like ping pong" ③ "when muting voice over make sure running car sfx or bgm is there"
- ① BeaWorld outside now draws the master Street (hideVan, no people) shifted so the car sits at BEA.carRear, plus a
  sky/pavement/road strip left of the bakery (same gradient).
- ②③ `scripts/accident-sfx.py` (numpy) rewrote the shared files: car-bump (42–47 Hz body thump + plastic/metal crunch +
  creak, no ringing tone — checked by FFT), hubcap-slap (flat slap + settling wobble), tray-clatter (heavy clang +
  bounces + rolls, room echo), NEW van-rolling (11 s master bed: engine rolling → brakes 4.3 s → idle after 6.2 s, tyre
  noise, cyclist freewheel 1–6 s, distant traffic, birds). Levels: bump -20, hubcap -24, tray -14, bed -22 dBFS peak.
  All four in MASTER_SOUNDS (same file every replay); van-rolling added to SfxName + MAX_LENGTH 11; CucuAdventures links.
- P1 v3 RENDERED 15:00 (13 min) but the final mux failed: part01-4K.mp4 was open in the user's Media Player (Permission
  denied) → muxed the rendered pieces to `media/videos/parts/part01-4K-v3.mp4` (no re-render). QC PASS 15:01: 3935/3935
  fr, -23.5 LUFS, peak -5.0 dBTP, no black/freeze; spot 12.8 s = the engine bed inside the silent hold (intended).
  Measured in the file: engine bed mean -33.8 / peak -25.3, bump peak -21.2, tray peak -16.4, voice mean -26.7 / peak -9.1.
- (v3 superseded)

## PART 1 v4 — user review 3 (2026-12-09 ~15:10): ① "add neon in part1 too and re-render" ② the van's white square
## window "is not fitting" ③ "make it mandatory to have flow images/video (very few) and neon for bazinga reality"
## ④ "fix these neon, they are not in sync"
- ③ Saved: BazingaReality/CLAUDE.md (Style rules, "MANDATORY in every story") + memory (exp-vids-no-ai-video,
  neon-on-bright-sets).
- ② blankCab = the normal glass + dashed line inside the frame + "?" (lib/street.tsx Van).
- ①④ Neon (scripts/neon-scan.sh, Story 16 copy, PART1_END = 0): booth = monitor bezel (cyan, tight to the bezel),
  cork board (pink), desk (orange), board photo (purple, opening only); the STREET = the three signs only (bakery
  orange, pharmacy green, bus pink) drawn STEADY by <Street> in every shot (master, monitor, polaroid, street after,
  Bea's sketch) so the street looks the same everywhere ("not in sync" = the window tube crossed the van and the
  monitor street had none); laps only outside the master (NeonGroup with the same ids where `neon: false`). Bea's sketch
  inside: window frame + counter. Laps: 29.5 board, 57.2 pharm-sign, 66.6 bakery-sign, 95.1 pharm-sign (Bea).
  Booth holds (2–4 s) are too short for a 6-s lap → steady tubes there. Board close-up fy 500 (whole board for the lap).
  REPLAY ring dropped + hand/button fade out in the monitor close-up (edge slivers).
- Flow: ALL 50 scenes + 11 clips done (user 15:20), cleaned into public/flow/tw/, flow.ts regenerated; extension reset
  (`tools/flow-load.mjs --reset`, story_data.js checked out). NOTE: DevKathaHQ/extension/content.js has an uncommitted
  change from 14:02 (new Flow "2K Original size" menu) that is NOT from this session — left as is.
- Flow contents checked on one contact sheet (all 50): nothing forbidden (no impact, no van interior, no driver hands,
  no phone in Neil's hand); s40 (Dad + fallen tray) only at the tray reveal (Part ~10).
- P1 v4 RENDERED 15:49 (10 min) — QC PASS 15:50: 3840x2160, 3935/3935 fr, 131.17 s, -23.5 LUFS, peak -5.0 dBTP, no
  black/freeze, SFX 42.0 dB under; spot 12.8 s = engine bed in the silent hold (intended). Sheet looked at. v3 deleted
  (one copy: media/videos/parts/part01-4K.mp4).
- USER 2026-12-09 ~16:00: "part1 is good" → PART 1 APPROVED (v4). (old resume note:) Then Part 2: Street2 people spacing (Bea vs Ruth
  at the pharmacy door), Flow s5–s8 wiring, NeonGroups (wall sheets/polaroid, Vic's sketch, Street2 = neon:false +
  STREET_SIGNS group), neon-scan 131.16 253.59, stills, render.
- NOTE for Part 2: Street2 has Bea at 880 and Ruth coming out of the pharmacy door (1205); keep them apart now that
  Part 1 leaves Bea at the door (1180).

## PART 2 — finishing (session 2026-12-09 ~16:10; user: "dont make any mistakes in future parts")
- Flow: s5 eggs photo = Vic's egg card (above the van, centre 1010,200); s6 Vic texting beside the TEXT → WIFE card
  (fades out before the pull-back so the wall sheet has no photo); s7 Ruth clip in the pharmacy window (J4 → ≤ 7.3 s,
  the clip is 7.8 s) + screen caption; s8 no-phone poster in Neil's thought cloud on "supervisor" (+ caption).
- Neon: wall = tubes behind both sheets (orange/blue) + rotated polaroid (pink); Vic's sketch = bus-sign ring + kerb
  strip; Street2 = `neon: false` + NeonGroup(STREET_SIGNS). Laps (neon-scan): 134.0 vic-kerb · 166.5 sheet-bea ·
  185.5 bakery-sign. (Scan gotcha: its window merge truncates tw-bea's Part 1 window → restored by hand; laps unaffected.)
- Stills round 1 fixes: dive into Vic's sheet showed his END state then jumped (wall sheet now = start state until J3);
  Vic zooms cut him at the knees + fear cloud at the top → whole sheet; egg card over the van → above it; Street2
  framings cut the BAKERY sign/clock (187–193, 223–229) and Neil at the waist (231) → 1.15@880,600 / 1.0 / 1.5@760,715
  / 1.0; Vic sliver at the right edge → Vic back at the bus stop (1800); Ruth 1205→1150 (clear of the clip window),
  Bea 1290; bubble moved above the PHARMACY sign, AGAIN underlined; imagined van was OUTSIDE Ruth's cloud → centred;
  pocket/lunch/supervisor pills off Neil's legs (x 1500); dark mask over the cab (17 s, dull) → blank cream paper;
  door framing fy 720 (pill touched the window).
- Rounds 2–4 fixes: cyclist looked back hidden behind Vic's head → stops in the gap van↔Vic (1370–1410); s6 caption on
  the van roof → photo 400×225 at (1200,215); umbrella across Neil's legs → Neil x 540; door pencil line grey-on-blue →
  cream; cover 0.88 (street faintly visible); AI captions 16 → 22 px (MaskedClip `capScale`, default 1 = Part 1 pixels
  unchanged); ORDINARY pill touched the sheet neon (size 40, y 90); RUTH · PHARMACY pill touched the BAKERY sign
  (760, 84); bubble tail crossed "PHARMACY" (bubble x 1320, tail to 1175); Neil's phone sat at his hand (could read
  "phone in hand" — story rule) → phone top peeking out of the front trouser pocket, between the hands.
- GATE (2026-12-09 ~17:00): tsc + eslint clean; check-sfx OK (109 cues P1+P2); neon-scan laps 134.0/166.5/185.5; final
  stills every 2 s + 5 per travel on the FROZEN bundle (scratchpad/frozen-p2) all clean; full-size checks of every new
  piece (egg photo, s6, wall neon, Ruth clip + caption, bubble/underline, Ruth cloud, scroll, pocket, Neil cloud, door);
  join: Part 2 first frame = part01 last frame (same layout; only the usual 4-frame scene-start blink, as in Part 1).
- Known, accepted: every scene starts with a 4-frame blink (core Toon blink uses the scene's local frame) — Part 1 has
  the same; changing it would change Part 1's pixels.
- P2 RENDER STARTED 16:52 (part.sh 2, frozen-p2) → RENDERED 17:04 (12 min). QC PASS 17:05: 3840x2160, 3673/3673 fr,
  122.43 s, -23.6 LUFS, peak -5.8 dBTP, no black/freeze, SFX median 20.4 dB under the voice; sheet qc-part02.jpg
  looked at (matches the stills). File: media/videos/parts/part02-4K.mp4.
- Per-cue levels in part02 (scratchpad cuelev2.py = mixcheck alignment, 400 ms windows): 7 cues under the rule
  (bells ≥ 18 dB, others ≥ 10 dB under the voice): ding 241.4 (9.8), deskbell 229.9 (13.8), sparkle 203.6 (15.2),
  ding 147.2 (16.1), ding 195.7 (16.9), whoosh-soft 131.3 (9.4), whoosh 184.5 (9.6) → gains lowered in act2 (audio
  only: the film's soundtrack is rendered once at the join, so NO picture re-render). Act3 dings 0.35, sparkles 0.5.
- USER 2026-12-09 ~17:15: "go ahead with part 3, render when clean and do the same to all parts and finish the story"
  → part loop to the end without stopping (log each part here).
- P3 gate: neon-scan (scan now logs ≤30 options per console line — Chrome cut a 5 kB line; parser merges chunks); laps
  hand-set: glimpse 277.7–283.7 (scan put it before the frame exists), room tv 286.8–294.1 + picture 362–368 (scan
  picked the TV twice). Stills round 1 → fixes: cutaway too small/dull (now zoom 2.0 on the cab, opaque paper, van
  outline in graphite, 1.4 for the glimpse), room labels 22–24 px → 30, source chips touching the host → stacked list,
  PHOTOGRAPH tag duplicate removed; round 2 → sofa-arm sliver in the TV framing (1.55 @1301,580), TV sliver + host cut
  in the family framing (1.5 @640,400, host hidden until q1), cabinet neon sliver in the board zoom (1.62 @593,400).
  Full-size checks + join (= part02 last frame) clean. P3 RENDER STARTED 17:41 (frozen-p3).
- P4 (act4.tsx + lib/sets4.tsx) WRITTEN during the P3 render: clues wall → sources wall → pavement (SMASHED/TAPPED)
  → 1974 lab (Loftus real photo: media/images/archive/loftus-tam9-2011.jpg, CC BY-SA 3.0 BDEngler, credits in
  media/archival-credits.json; John Palmer plaque, no photo) → speedometer ≈32 → ≈41 → objection. Flow s15, s16, s17
  clip. tsc/eslint/check-sfx (212 cues) clean. Edges: P4 384.39 → 528.71.
- P3 RENDERED 17:51 (10 min) — QC PASS 17:52: 3924/3924 fr, 130.80 s, -23.5 LUFS, peak -5.3 dBTP, no black/freeze, SFX
  median 42 dB under, loudest 12 dB under (whoosh 284.4), bells 28–36 dB under. Sheet looked at.
- P4 gate: neon laps (scan) memory 385.2, src1 411.6–420.1 (hand-set; frames' neon now fades with the frames), bakery
  sign 434.2, lab screen/board4/screen. Fixes: empty sources wall 406–411 (frame 1 up on arrival), top pills over
  frame titles (frames y 220), chip touching the host, TAPPED/SMASHED chips over Ruth/Bea/van (→ sky band), host staff
  over the Palmer plaque, blank lab screen (1974 / LOFTUS & PALMER / FILMS…), speedometer labels crowded (r 140,
  0/20/40/60), blank screen between the s17 clip and the objection (AN OBJECTION?). Join = part03 last frame.
  P4 RENDER STARTED ~18:35 (frozen-p4).
- USER ~18:20: "prepare for other parts as well" / "keep going, finish all parts" → write parts ahead while renders run.
- P5 (act5 + sets5: results hall dot trays 16/7/6, 34 SAID NO, force→glass, YES ☑; pavement: form PHONE ☑ + s20,
  Vic's glint memory (MASTER 5.8 untouched), s21 clip, Bea's view, sight lines), P6 (act6 + sets6: upgrade on the
  pavement, desks/statements, café soup loop s23/s24, bookkeeping lab Gabbert·Memon·Allan plaques — no free photos on
  Commons — 71 of 100), P7 (act7 + sets7: THIS SETUP ONLY, train s25, depot Nina/Neil seated, NEIL'S ACCOUNT panels,
  s26–s29 (s29 checked: no phone in his hands), receipt vs shiny, HOLD ON) WRITTEN; tsc/eslint/check-sfx (351 cues)
  clean. Edges: P5 528.71→673.09 · P6 →~807.4 · P7 →941.14. Not yet stills-checked.
- P4 RENDERED, QC PASS (4329 fr, 144.30 s, -23.6 LUFS, SFX 43.4 dB under). P5 gate done → P5 RENDERED 18:35–18:47 (11 min),
  QC PASS 18:48: 4332/4332 fr, 144.40 s, -24.4 LUFS, peak -6.8 dBTP, no black/freeze, SFX 42.7 dB under; sheet looked at.
- P8–P13 WRITTEN (act8–act13; act13 = last part, FILM_COMPLETE = true, film end 1693.46 = "…his hands." + 2.6 s).
  check-sfx: 604 cues, variety OK. Final part edges: 0 · 131.16 · 253.59 · 384.39 · 528.71 · 673.09 · 807.38 · 941.14 ·
  1082.88 · 1211.62 · 1345.29 · 1453.74 · 1560.82 · 1693.46 (13 parts). renders/full-audio.sh: chunk edges at the
  starts of parts 5/9/13 (CUM[4]/[8]/[12]) — still right for 13 parts.
- P6 gate (19:00): neon laps pharm-sign 673.9 · sheet-v 706.4 · cafe-frame 734.9 · vid-a 769.4 (scan parser now repairs
  Chrome-cut lines). Fixes: SHINY + A WITNESS card over Vic's head (EVID → 1620,232 over the shelter), lab screens'
  labels under the viewers' heads (VID_A/B y 104 h 310), B SAYS chip on her head (→ 1260,720), 71 % card touching
  screen B, empty café frame 735–739 (Flow s23 from the dive). Join = part05 last frame (a shared blink at 673.2 only).
  P6 RENDER STARTED ~19:05 (frozen-p6).
- Fixed in code during the P6 render: act7 statement card over viewer A's face (STATE → over screen A); act12 Vic's
  voice note + FOLLOW-UP pill now clear 0.45 s before ACT12_END (Part 13 opens without them); act13: Vic walks back
  to STOP.vic, Bea walks in through the door then fades in behind the counter, question bubble clears before the
  photo gateway, five-word boxes sized to their words.
- P6 QC PASS 19:12 (4029 fr, -23.8 LUFS, SFX 43.8 dB under). P7 gate: pills off the screen tops (bottom band; act6's
  talking pill clears after ACT6_END), train lake clip fades before its end (hills + drawn lake under it), depot route
  map on the empty notice board, Neil's account panel pops with its first item, receipt = long till slip hanging below
  his hands (never phone-shaped). P7 QC PASS 19:34 (4012 fr, -24.0 LUFS, SFX 43.3).
- P8 gate: office frame up (OFLOW y 205, clear of Nina's head; StreetPrint default; s30 stays to the call), NINA'S RULE
  card on the empty cork, lineup wall + its neon fade in at "Wells" (recog lap → class frame), host bubbles to his
  right, Wells credit/AI caption apart. P8 QC PASS 19:53 (4252 fr, -24.3 LUFS). mixcheck median 21.1 dB was an
  alignment artifact (start 941.14 vs frame 941.1333): per cue from the exact start bells 24–34 dB under, whooshes 11–12.
  USER LIST (not re-rendered): part08 · ~1:50–1:52 · lineup screen plain grey ~2 s before the Flow lineup (fixed in code).
- Blink note: Toon/host blinks count the PART's frame (useCurrentFrame), so every part opens on a shared 4-frame blink.
  Left as is (consistent across parts).
- P9 gate: act8 FEEDBACK pill clears before AFTER CAN REWRITE BEFORE (no stacked pills), office9 headline card on the
  empty cork + pills to the bottom band, lineup9 frame never empty (desc → s34 → s35 → s36), silhouettes before the
  six photos. Join = part08 last frame (4K compare; the 0.4-scale still only looked brighter). P9 RENDER 20:02–20:11 (8.7 min).
- P9 QC PASS 20:11 (3863 fr, -24.0 LUFS; per cue from the exact start: bells 24–35 dB under, whooshes 11).
- P10 gate: records cards + their neon appear with their content (lap voice hand-set 1238.3), envelope/score stay to the
  voice message, BOTH MADE… pill to the bottom band, street close-up framing (wheels + inset label inside, inset off
  the BAKERY sign, crash chip off the PHARMACY sign), dent close-up above the umbrella (Y.lane − 195). P10 QC PASS 20:31
  (4010 fr, -24.0 LUFS). Cue fix (audio only, no re-render): act10 notification 0.6→0.4 (17.4 dB under), sparkle
  0.5→0.35 (16.8 dB under).
- full-audio.sh / join-full.sh updated for 13 parts (+ --gl=angle on the audio chunks).
- Package.md drafted (description, timestamps from the VO timings, sources from the script's production notes, photo
  credits, tags). Titles/thumbnail pairs, comments, replies, community post still to do.
- P11 gate: neon scan dropped tw-street10's window again (restored [1311.13,1345.29]); office11 headline card on the
  empty cork; office pills of acts 11+12 → bottom band (no overlap with the cork top). P11 QC PASS 20:46 (3253 fr,
  -23.7 LUFS; master sounds loud only in the silent hold, as in P1).
- P12 gate: forms stay until the sealed endings (no empty board), s45 caption inside the photo (off the PHARMACY
  sign). Join = part11 last frame. P12 RENDER STARTED ~20:58.
- NEXT: QC P6 → P7 gate (neon-scan 807.38 941.14, stills, join vs part06) → render → P8 … P13 → full audio (chunks) →
  join (MPEG-TS, 2 s fade) → whole-film QC → package (ai-content: yes, Loftus CC BY-SA + Wells PD credits) → thumbs,
  cards → delete Downloads Flow originals + parts after final.
- (old) ▶ RESUME HERE: user reviews part02-4K.mp4. Next: Part 3 gate (neon-scan 253.59 → ACT3_END, stills every 2 s + 5
  per travel, full-size checks, join vs part02's last frame) → render P3 → prepare P4 ("When you…").

## PART 3 (act3.tsx + lib/sets3.tsx) — WRITTEN while P2 rendered (253.59 → ACT3_END ≈ 384.4, before "When you")
- A PAPER CUTAWAY (world = street, continues Part 2's last frame exactly: impact master under cream paper, window+door
  hole, the wheel arc, the pencil) → wheel / seat / brake pedal in cream on the door, bonnet in graphite on the paper,
  INFERRED tags, Flow s9 callout; zoom 1: host, YOU FILL IN THE GAPS; Flow s10 glimpse framed where the bakery window
  is (+ neon) with ✓ "DELIVERY DRIVER SLOWING DOWN" / ✗ "BLUE RECTANGLE GETTING BIGGER" → dive into s10 →
- B ROOM (lib/sets3 Room: lamp, sofa, picture frame, TV + VCR 12:00; neon TV/picture/lamp): TV = Flow s11; cards
  1 OBJECT → 2 REACTION → 3 COLLISION, JUMP arc, "?" on card 2, TIMING strip, the driver's tinted head (no face) →
  dive into the head →
- C HEAD (HeadRoom: whiteboard + cabinet SAW/HEARD/INFERRED/IMAGINED/OLD STORIES; neon board/cabinet): DISTINCTION
  ✓/✗, THE CARTOON vs YOUR MEMORY (eyes following the umbrella) + NEVER SHOWN, SOURCE MONITORING → OLD STORIES drawer
  slides out → dive →
- B ROOM again: picture frame = Flow s12 clip (family), TV = Flow s13 clip (sandwich) + drawn slice in the VCR, rows
  DOING IT / BEING TOLD / OUTSIDE VIEW, camera crew (2 Toons + film camera), chips PHOTO (Flow s14 in the frame) /
  RETELLING / MENTAL PICTURE → arrows → "?" → AN OUTSIDE VIEW ≠ PROOF.
- Flow in P3: s9, s10, s11, s14 stills + s12, s13 clips. tsc/eslint clean, check-sfx OK (163 cues P1–P3).
- NOT yet: neon-scan 253.59 → ACT3_END, stills every 2 s + 5 per travel, full-size checks, join still vs part02's
  last frame — only after P2's QC (GPU free).
