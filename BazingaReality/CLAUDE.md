# BazingaReality — stick-figure explainer videos (Remotion)

2D hand-drawn stick-figure explainer videos for YouTube, built from a voiceover. **2D only** — no 3D in this project.
Finished stories: `src/WhenYouDie/` (02) and `src/ExtremeWealthV2/` (01, rebuilt) — the references for the current style. `src/ExtremeWealth/` is the old fast-cut version of 01 (its `lib/` is still the shared library).
Start a new story with the prompt in `../START-PROMPT-2D.txt`.

## 🔒 DIRECTION, LOCKED (user, 2027-01-01: "lets stick to one direction … no more experiments")
**Every new film is "Your Life at Every Level of <a money, work or home situation>".** Evidence: `../GROWTH-RESEARCH-2027-01-01.md`.
No other topic or title style for the next 10 films. Older scripts wait in `StoriesParked/` (moved 2027-01-01).
- **Three films a week: Thursday, Friday, Saturday, 3 PM UK time** (= 10 AM New York, 8:30 PM India; user, 2027-01-01). Folder = week.day: 19.1 Thursday, 19.2 Friday,
  19.3 Saturday, then 20.1 ... The list with dates and status is `Stories/STORY-LIST.md`. Make a story's folder (`19.1InheritingAHoardersHouse`) only when its script starts: no empty folders.
- Wins over older topic and length rules here.
- **Homes first:** housing topics passed 2K in 40% of small channels' films, plain jobs only 15%. Pick from `TOPIC-BANK.md` (100 topics), check each on YouTube.
  First film: 19.1 **Inheriting a Hoarder's House**.
- **Length 20-25 min** (never under 15: 0 of 69 such films by small channels passed 2K). Replaces "10-15 minutes".
- **Title:** starts "Your Life at Every Level of", then an exact situation, with an age or a dollar figure where it fits. Search YouTube first; don't
  repeat a title that exists. Mind topics (burnout, anxiety, overthinking, sleep) are out: they flop even in this format.
- **Script = one life story in second person, not a lecture.** First sentence is already inside a scene. One "you" (age, job, town, family) all the way.
  7-8 levels, each the next event in the same life, caused by the one before. Exact small details and prices. Sentences mostly 7-10 words.
  No "in this video", no list of contents, no study names in the narration. Quiet ending on one image, no lesson.
- **Truth:** the person is invented and the description says so; every price, wage, rule and law is real, current and sourced.
- **Not a template (YouTube's rules on repetitive content):** each film has its own person, place, turning point and ending. Never copy another channel's lines.
- **Thumbnail:** painted first-person view made in Flow (your own hands in the scene, one telling object), no words or one number. Same look every film.
- **Package:** "Watch next" link to the previous film of the series, the series playlist, end screen to the next one.

## ⏸ PAUSED: Shorts (user, 2026-11-21)
**Long-form films only for now.** Don't make Shorts, Short thumbnails or `## SHORT n` sections in `Package.md` for new stories. A story is delivered as: film + thumbnails + `Package.md` (**no community cards**, user 2026-12-29). The Shorts rules below are kept for when the user turns them back on. Don't restart them until the user says so.

## Inputs for a story (one folder per story)
New stories live in `Stories/<NN> <Story Name>/` and **all of that story's media stays in that folder** (script, voiceover WAV + JSON/SRT, timing tables, plan, renders). When Remotion needs a file under `public/` (e.g. the voice for `staticFile`), hard-link it there (`New-Item -ItemType HardLink`) instead of copying. Older stories used `out/<NN><StoryName>/`, which contains:
- The voiceover — one WAV, or several numbered WAVs in `Audio/` (join them losslessly with ffmpeg concat, check the seam, save to `public/audio/<story>-voice.wav`)
- `Story Script.txt` — the script (sections may only be separated by blank lines; take all wording from here)
- A timestamp file (SRT from speech-to-text) — use it for timing only; its wording has errors

If the user gives only a script, generate the voiceover with Azure first: format the script into one beat per line with delivery tags (`[quiet intensity] …`), show it, ask which voice (the user's three: `en-US-Andrew:DragonHDLatestNeural`, `en-US-AndrewMultilingualNeural`, `en-US-Steffan:DragonHDLatestNeural`), then run `node ../tools/tts.mjs --file <script> --voice <id> --wav --out <story folder>/vo`. Its `.json` has exact word timings, so no SRT or `align-words` step is needed.

## STRICT quality gate — nothing reaches the user until every box is checked (user, 2026-10-22)
The user found mistakes Claude should have caught (plus signs drawn on top of circles, an unnatural pose, a floating
cigarette, a too-loud SFX, words cut out of the voiceover). These checks are mandatory before EVERY render and before
saying "done". A failed check is fixed, then the check is re-run. Log each part's checklist result in the story's `plan.md`.

**1. Facts — no hallucination**
- Never invent a number, date, name, quote, study, result or photo credit. Every factual line in the script traces to a
  named source listed in `review.md`. If unsure, hedge the wording or cut the line; mark open doubts as "verify" in `plan.md`.
- Photo licences come from the file's own Commons/NASA/CIA page (recorded in `archival-credits.json`), never from memory.
- Never say something was checked, verified, fixed or rendered unless a command output in this session proves it
  (ffprobe line, loudness number, still image looked at). Report what was NOT checked as plainly as what was.

**2. Voiceover — before any build**
- After `tts.mjs`/`cap-pauses.py`: no word may have zero length (`end - start < 0.03 s`) and no word's sound may be cut;
  `cap-pauses.py` repairs zero-length words from the audio — re-check the JSON after it runs.
- **Dropouts**: Azure sometimes never speaks a word (zero-length word + digital silence after it — Story 07 lost "a single thought", "prisons", "ruler"). Every take is scanned: a zero-length word followed by < -45 dBFS in the next 0.35 s = missing → re-record that segment/skit (Story 07 `scripts/build-vo.py` does it automatically, 3 tries, and refuses to join while any remain).
- Every sentence end keeps a pause; read the word list around each skit/segment join; measure wpm (140–160).
- No stretched/all-caps spoken words; names Azure mispronounces get an alias.

**3. Picture — full-size, not just contact sheets**
- Contact sheets (a frame every ~3 s) find crops and timing; then EVERY new prop, pose, symbol, label and card gets a
  full-size still (≥ 960 px wide) and is judged on its own: does it look natural? is any symbol/text drawn on top of
  another shape (e.g. a "+" overlapping a circle)? is a held object really in the hand, the right size and angle?
- Nothing cropped at the frame edge after the camera move; text never over faces or other text; name tags clear.
- Real people: real photo first when a free one exists (`PersonIntro`); no likeness drawing pretending to be a photo.
- Re-check every shot touched by a fix (a moved character can break the next shot).
- **Story 17.2 Part 1 misses (user upset, 2026-12-21: "omg too many mistakes") — check these EVERY part:**
  - Host Trump never uses the `wink` mood (one eye shut for seconds looks broken); only the 4-frame blink. The LabTests
    `HostLive` maps wink → happy; copy that guard into every new story lib.
  - Name tags go ABOVE the hair or BESIDE the head, never at forehead height (head top ≈ FEET − 362 × scale); check
    them against the top-left EraBadge/DayChip too.
  - Beards: use `beardStyle="full"` (sideburns joined to the hair, moustache, skin round the mouth); the old chin beard
    reads as a black bowl on big close-ups. Look at a full-size head crop of every new character.
  - Colour words / labels about a colour are drawn IN that colour unless the script says otherwise.
  - Gateway dives: render every dive frame by frame (every 2nd frame, 0.25 scale) and look at the whole strip. The
    gateway must be centred by the camera before the dive (widen the world if needed), no character in front of it,
    tall doors get `openAt: 0.6` + `flash: null` (else the doorway pops open and washes the cast white), and the last dive
    frame must equal the next scene's first.
  - Run `node ../tools/layout-qa.mjs <bundle> <XX-QA> <qa dir> --from a --to b` on the whole part BEFORE the render and
    clear every real R1/R4/R5 (the AI photo frames read as "heads" and the neon light as overlay: those are known false alarms).

**4. Sound — measured, not guessed**
- Every SFX cue: variant family if used twice (`scripts/check-sfx.tsx` must pass), heavy cues ≤ one per 30–45 s.
- Measure each new or loud cue in the rendered mix (`volumedetect` on a 2 s window): its peak must stay below the
  voice's peak; lower its `gain` until it does. BGM ducked (no music louder than the voice at any point).

**5. Final files**
- `ffprobe` every deliverable (3840×2160 / 2160×3840, 30 fps, audio stream, expected length) and `ebur128` loudness
  (~-24 to -23 LUFS); look at frames either side of every piece join; then report — with those numbers.

## The story pipeline (standard since Story 04, 2026-10-15)
**Practical how-to for the next story: `NEXT-STORY-PLAYBOOK.md`** (the Story 15 pattern: acts per part, gateway travel,
join contract, stills checklist, render loop, finishing, timings). Read it before building.
Every Bazinga Reality story follows these steps, in order. Since 2026-11-29 Gemini writes the scene/character
code through the bridge and Claude directs, reviews, renders and QCs (root `CLAUDE.md` → "Gemini builds, Claude
directs"; `gemini` skill); one Gemini task at a time, no parallel builder agents. Reference story: `Stories/04 WhyIgnoringWorks/`
(`plan.md` there logs every step and decision), code `src/WhyIgnoring/`.
1. **Story review** (`tools/yt-skills/story-review` + `yt-script`): score → rewrite in the channel voice → re-score →
   `review.md`. Target **hook STRONG (aim 90+, never keyword-stuffed: it must sound natural)** and story ≥ 85.
   Length 10–15 min (~1,600–2,300 words); expand with **real, cited research only**. Master script
   `script-beats.md` (every spoken line + an ON SCREEN note); `voiceover script.txt` / `Story Script.txt` generated
   from it; the user's original kept untouched.
2. **Voiceover**: ask which voice (Andrew HD usual) → `tools/tts.mjs --wav` → measure wpm (140–160) → cap pauses with
   `scripts/cap-pauses.py` (Story 04: 0.2 s in the first 60 s, 0.42 s after) → hard-link into `public/audio/` and
   `src/<Story>/lib/voiceover.json`. Keep the originals (`vo-original/` or `*-original.*`).
3. **Look sheet → user OK** (the one approval stop): own characters for this story (adult Toon style, `lib/Toon.tsx`
   pattern) + own sets (calm, 2–4 props), rendered to `preview/` (cast sheet, poses, one still per set). Nothing is
   built before the OK. Iterate on feedback here, it is the cheapest place to change the look.
4. **Hook sample**: build the hook (first ~10–17 s) and render a 720p sample for the user before building the rest.
5. **Build part by part** (parts of 2.5–3 min since Story 07, cut in pauses): every beat on its words via `words.ts` (anchor
   every lookup to a word, never to absolute seconds), own `Cam04`/`Stage04`, continuous camera, light SFX, scene
   changes by **zoom travel through gateway props** (see Style rules; no sideways slides between scenes). Stills
   check each part (frames at every transition and join), fix, re-check.
6. **Dense stills check** of the whole film before the final render: a frame every ~3 s (`WI-Full`, SCALE 0.25,
   tiled sheets). Fix every crop, overlap, empty frame, and re-check those times.
7. **4K render**: `node ../tools/render-parts.mjs <Comp>-PartN … --4k --force` for N = 1..6, then
   `renders/join-full.sh` (writes to `media/`; full audio rendered once, parts joined `-c:v copy`, **last 2 s fade to black** with the
   audio). Verify: ffprobe (3840×2160, 30 fps, audio, length), frames at the joins, black last frame.
8. **YouTube package**: 1 title, 2 thumbnails (user, 2027-01-01; `../tools/THUMBNAILS.md`; logo only, no 4K badge; score the user's ideas with `yt-package`
   rules), `Package.md` (rules below). No community cards (user, 2026-12-29).
9. ⏸ *PAUSED 2026-11-21 (long-form only, see top).* **3 Shorts** (when the user asks): new scripts with scored hooks, own voiceovers (0.15 s pauses), own vertical
   scenes (1080×1920, action in y 180–1250, 2–4 word captions ≤ 20 characters at y 1380, end-tag arrow), rendered
   4K 2160×3840, one 8K vertical thumbnail each, `## SHORT n` sections (YouTube + Instagram). Pattern:
   `src/WhyIgnoring/shorts/` + `Stories/04 WhyIgnoringWorks/shorts/make-shorts.sh`.
10. **Status note** in `plan.md` after every step, so work can resume after a pause or an account switch.
User feedback after a render: fix in code, stills-check the changed times, re-render only the affected parts
(or all six if a shared drawing changed), re-join.

## Story 07 lessons — standard for every story from Story 08 (user, 2026-10-22)
Reference build: `src/Brainwash/` + `Stories/07 HowBrainwashingActuallyWorks/` (its `plan.md` logs every decision).
- **Hybrid documentary look** (when the topic has real history): ~90 % our 2D drawings, real archive photos (Wikimedia Commons PD/CC,
  credits in `media/archival-credits.json` and the description), a few Flow AI stills (captioned "Illustration · AI image"; then the
  package gets `ai-content: yes`). **No AI video** (user, 2026-10-24, Story 08: "lets drop the video plan, have only images" —
  the masked-video idea from earlier that day is dropped): Flow `prompts.txt` gets `Image:` lines only. Flow stills may sit
  masked inside a shaped frame in our 2D sets (round lens, monitor, wall frame, window; `src/Aware/lib/clip.tsx` MaskedClip),
  captioned "Illustration · AI image", generic people only. Photo shots 3–6 s with a slow zoom; handwritten key-phrase captions typed as spoken.
- **Long-form scenes the Story 03 way** (user, 2026-10-23: "for the long video also create scenes like story 03"; reference
  `src/TrickBrain3/` + its `README.md`): each part is built from a few big **wide sets** (worlds wider than the frame, e.g. 2600–7800
  px, rooms side by side) that hold everything the beat needs from the start; the camera (`SafeShot`, keys `[t, zoom, fx, fy]`,
  clamped inside the set) glides/zooms to wherever the story is. **No hard cuts**: a change of place is a camera move through the
  set or a portal transition from `src/TrickBrain3/transitions.tsx` (`HeadDive` into a head, `EyeOut`, `ScreenThrough` a
  screen/frame, `MatchFill` colour wipe), with a boundary contract between sequences (last frame of one = first frame of the next).
  **Archival photos/videos are never full screen** (user, 2026-11-12, Story 11): they stay framed in the set (wall frame,
  TV, board, held card, about half to two-thirds of the frame) with Trump beside them explaining; no ScreenThrough to full frame for them.
  Open a sequence wide on the whole place, then move in. Real photos / Flow stills live inside the sets (framed on a wall, on a TV
  or projector screen, then `ScreenThrough` to full frame), not as cut-aways. Crop rule judged on screen after the camera: every
  label, stamp and character ≥ 60 px inside the frame in held shots.
- **Parts**: build and render in parts of **2.5–3 min** (cut on a sentence/beat). Per part: build → strict gate (tsc/eslint,
  `check-sfx.tsx`, a still every 2 s, fix, re-check) → render 4K → gate the final file → log in `plan.md`. If the user is away and
  says "don't stop", go part after part; otherwise show each part and wait.
  **Join rule (Story 11):** anything that starts animating before a cut (a slide crossfade at `at − fade`, a wipe) must exist in
  BOTH parts' scenes, or start after the cut — otherwise the next part's first frame jumps. Check a still either side of every join.
  **Join copy + edges (user, 2026-12-01, Story 15 P8):** a fix that changes a part's END must also update the next act's
  opening copy of that frame (lead layers) in the same edit; render the next part's first-frame still and compare it with
  the previous part's rendered last frame BEFORE rendering; scan all four frame edges of every still for slivers of
  characters from neighbouring set areas.
  **Join through MPEG-TS, not the mp4 concat demuxer** (Story 12, 2026-11-25: `ffmpeg -f concat … -c copy` silently dropped
  4 of 35375 frames at part edges → picture drifted ahead of the sound). Per part `-c copy -bsf:v h264_mp4toannexb -f mpegts`,
  then `-i "concat:p01.ts|p02.ts|…" -c copy`; check `ffprobe -count_packets` = the sum of the parts' frames
  (pattern: `Stories/12 …/renders/join-full.sh`).
  Join with `renders/join-full.sh` (2 s fade on the last
  part, one continuous audio track), then a whole-film stills check on the FINAL file (a frame every 3 s + both sides of each join).
- **Voiceover**: Azure sometimes drops words (a zero-length word + digital silence) — `build-vo.py` checks every take and re-records;
  a fact found wrong in the VO is cut out at silences (seg splice) rather than re-voicing everything; keep 140–160 wpm.
- **Long-form thumbnails**: `../tools/THUMBNAILS.md` (STRICT, user 2026-12-31; replaces the photoreal look of Story 07).
- **Package**: **1 title with 2 thumbnails** (user, 2027-01-01; lint both with `title.py --title … --thumb …`: no shared words,
  ≤ 3 thumbnail words); description ≤ 5,000 characters; every chip/label states only what the film says.
- ⏸ *PAUSED 2026-11-21 (long-form only).* **Shorts** (user, 2026-10-23, after rejecting cut-based and hybrid-photo Shorts): 3, each ≤ 30 s, one straight story ending on a
  twist, scored hook (`hookscore.py`), ElevenLabs voice (Brian, `--key-var ELEVENLABS_API_KEY2`). **Each Short is ONE continuous
  scene, Story 03 style**: a set built FOR the vertical frame (a 1080×1920 cutaway world, never a sideways 1920 set), opening on
  EVERYTHING in one frame (zoom 1), then the camera glides/zooms to wherever the story is and pulls back to the whole set at the end.
  Everything the story needs is in the set from the start (props, people, the thing that changes), tall props drawn vertically to
  fit (e.g. a tall shock cabinet with the switches in rows). People at scale ~1.1 so the wide shot fits the safe zone (x 80–920).
  No cuts, NO captions, short stamps in the top band only, nothing cut at the frame edge in held shots (a dense still check every
  ~1.5 s). A real photo can hang framed in the set. Reference: `src/Brainwash/shorts/Short1–3.tsx` (camera keys `[t, zoom, fx, fy]`,
  clamped inside the set). Render `--scale=2` → 2160×3840. **Shorts thumbnails from Flow too** (vertical, same cutout + glow +
  label style, 8K 4320×7680 in `media/images/shorts/`). Package `## SHORT n` with YouTube + Instagram (1,900–2,100 chars).
- **Flow images**: write the prompts into the story's `prompts.txt` — **only the current batch** (older batches saved as
  `prompts-<batch>-done.txt`). "Configure extension" = load them into the DevKathaHQ Flow extension without editing DevKatha code
  (`DevKathaHQ/tools`: `import flow_helper as fh; fh.sync_to_extension(<story dir>, [], scenes)`), run
  `scripts/flow-inbox.py "<story>" <subfolder> --expect N` so downloads land in `media/images/originals/<subfolder>/`, and
  `git checkout DevKathaHQ/extension/story_data.js` afterwards. Remind the user to set Flow's aspect ratio (it overrides the prompt).
- **No mixing**: no BazingaReality routing/fallback code inside DevKathaHQ's tools.

## Before building (decide, don't ask)
**Length: every film runs 10–15 minutes** (user, 2026-10-09). If the edited script is shorter (~1,600 words ≈ 10 min at 160 wpm), expand it during story-review with real, cited research before the voiceover.
**Look approval gate** (the one approval stop, 2026-10-09): before building scenes, render a look sheet to `Stories/<story>/preview/` — a cast sheet (every character, pattern `src/WhyIgnoring/castSheet.tsx`) and one still per set with the characters in it — show it to the user and wait for their OK. Nothing is built or rendered before that OK.
The user does not want approval stops: make these decisions yourself from the style rules, record them in `Stories/<story>/plan.md`, build through to the finished render, and report at the end. (Still ask which voice for a new English voiceover, and ask only when genuinely blocked, e.g. a real-world sound that can't be synthesised.)
0. **Story review first** (`tools/yt-skills/story-review`): score the script (hook + retention checks), rewrite it, re-score, save `review.md`, then format the edited script for the voiceover.
1. Plan: parts (2.5–3 min each since Story 07, cut in a pause between sentences), cast (reuse vs new), background mood per section, storyboard for Part 1.
2. SFX: build the cue plan from the files **already in `public/sfx`**. When nothing existing works, first try `python ../tools/synth.py <sound> --to BazingaReality` (`--list` shows the types: pops, whooshes, dings, shimmers, risers, booms, heartbeat, ticks, wind, roar, meow, rain…); it writes `<sound>-synth*.mp3` at library level. Tell the user which files you added. Ask the user for a file only for real-world sounds synthesis can't do (animals, vehicles, glass, crowds), 1–2 at most. The user dislikes long shopping lists.
3. Resolve open questions with sensible defaults (tone, sensitive labels/numbers, real people, title) and note them in plan.md.

## Style rules (agreed with the user)
- **Continuous sequences, not cuts.** One set per sequence (~8–25 s), about 6–8 hard cuts per minute at most. Move between beats with the `Shot` keyframe camera (zoom/pan), walk-ins, crossfades and zoom-throughs (e.g. into a lamp → white flash → tunnel). Frequent cuts "tire the eye" — the user rejected a 23-scene, 89-second part.
- **STANDARD for every BR story: zoom travel through gateway props, not slides** (user, 2026-12-01, Story 15: "sliding
  to another scene in almost every scene is quite annoying"; after seeing Story 15 Parts 1–2 v3: "finish this film in
  this style and update the rule for BR to have this way in future"). Plan it per scene when laying out the sets:
  - each scene keeps one background prop that becomes the doorway to the next scene — dive/zoom into it and come out in
    the next scene (used so far: a thought cloud, a lamp's glare, an alarm-clock display, a front door, closing
    elevator doors, a whiteboard, a real archive photo → the next photo, a moving route dot, a lightbulb "idea", a
    vintage ad);
  - or zoom OUT until both places are in frame, then zoom IN on the next spot (neighbouring stations of one wall);
  - a sideways camera slide only rarely, for variety; mix the kinds so no two travels in a row look the same;
  - a travel takes ~0.8–1.3 s in a pause or on the line that names the next place; the next place's first label
    lands just after it (no long empty frame).
  Tool: Story 15 `src/Teeth/lib/travel.tsx` — `TravelShot` (keys hold shot A at `start`, shot B at `start + dur`;
  circle or rect gateway in world coords; `render(ts)` lets a character stand in room A outside and room B inside;
  pass `shot=` to pin the neon shot id). Check 5 stills through every travel (start, ¼, ½, ¾, end).
- **Big characters, small host** (user, 2026-11-27, Story 14: "show our host more smaller and characters bigger"): story
  characters at scale ~1.85 (was ~1.5), the host Trump at ~0.5 (was 0.66–0.7); never cut off at the frame edge.
- New visual beats land on the exact spoken words (labels pop, props enter, expressions change).
- Colourful backgrounds that change mood per section (never plain white).
- **No subtitles.** Short labels only: chapter banners, names, key terms. Speech bubbles for short quoted lines are fine.
- **Background music: none.** The user decided (2026-10-09, story 04) no music bed: voice + SFX only. Don't ask per story; add music only if the user asks (ukulele/marimba kids bed rejected for this channel; if ever added, the ducking pattern is in `src/TrickBrain/v2/music.tsx`: 0.06 under speech / 0.12 in pauses; voice ≈ −23 LUFS).
- Keep the camera inside the set: at zoom `z`, the focus x must stay within `[W/2/z − 80, W − W/2/z + 80]` (same for y) or a black strip shows.
- Labels must not cover faces; check every still for overlaps.
- **Crops are judged on screen, after the camera**: a label inside the set can still be cut off when the camera is zoomed (story 03 v2: a "×10" title cut at the top edge at 0:28). Keep every label/title/stamp ≥ 60 px inside the frame at the zoom it's seen at, and before the final render do a dense stills sweep (one still every ~1.5 s, scale 0.25, 4×4 contact sheets) of the whole film.
- Serious stories: calm, awed tone with gentle humour; no comedy stings.
- Recurring cast (`ExtremeWealth/lib/Figure.tsx`): Everyman (blue cap), Billionaire, Yes-men, Scientist (lab coat), Brain mascot. `Figure` also supports `hair` (short/long/bun), `outfit` gown/scrubs, `hat="surgical"`, `mask`, `ghost` (soul tail), expressions `asleep`/`blissful`.
- Real people appear as plain stick figures with a name tag — no likenesses. **But the first time a real person is named, show their real photo first** when a free one exists (user, 2026-10-22): Story 07's `PersonIntro` (scene dims, framed real photo + name + credit, ~3 s), photos from Wikimedia Commons (public domain / CC, credited).
- **MANDATORY in every story (user, 2026-12-09, Story 17): Google Flow media + neon.** "make it mandatory to have flow
  images/video(very few) and neon for bazinga reality". Flow: ~3–5 photoreal stills per part in EVERY part (Part 1
  included) and very few 8-s Veo clips, framed inside the sets (`MaskedClip`, rect x/y = centre), captioned
  "Illustration · AI image / AI video", package `ai-content: yes` — pipeline = Story 17 `scripts/gen-prompts.py` →
  `tools/flow-load.mjs` → `scripts/flow-clean.sh` → `scripts/flow-ts.py` (`lib/flow.ts`, null = drawing). Neon: every
  part including Part 1 (below). Keep both off anything the script says must stay unseen or unchanged (Story 17: the
  accident master/replays, the van's beacon, the driver's hands).
- **Neon on the bright sets — every story** (user, 2026-11-27, Story 14: "follow story 12 neon thing", for all future
  stories): Story 12's `lib/neon.tsx` — each set gives 2–4 hero props a neon tube (`NeonGroup` of `rectProp`/`circleProp`/
  `pathProp` inside the set), the film stays bright; the moving light is a brighter stretch of the tube (same width, no
  dot), slow (~280 px/s), ONE lap per scene, a different prop each time. Laps are planned film-wide by the story's copy of
  `Stories/12 …/scripts/neon-scan.sh` (→ `lib/neon-shots.json`); re-run it after any change to which shot plays when.
- **Calm scenes, not noisy**: only the props a beat needs (2–4 per set) on simple walls/skies; no wallpaper patterns, rows of objects or decorative clutter (user, 2026-10-13).
- **Adult characters (audience 25+)**: ~4 heads tall, small dot eyes + eyebrows, no kid blush/bows/pigtails; women in fitted dresses, men in collared shirts. Arms come out from UNDER the sleeve and both arms are always visible. **Hands have a palm, four separate fingers and a thumb** (`src/core/Toon.tsx` `Hand`; no mitten/glove blobs), and **the neck always shows**: long hair falls as side locks behind the neck, never a sheet around the face (it read as a hijab — user, 2026-10-16 and 2026-10-17). Check both in a close-up still (`BF-Close` pattern). New stories use `src/core/` (Toon, MindBrain, PAL). **Thin black outlines (~2 px on screen)** on characters and props. Reference: `src/WhyIgnoring/lib/Toon.tsx`.
- **Varied, funny hair** (user, 2026-10-29, Story 09: "every character has similar hair … give some funny looking hair styles"): give each character a different `hair` from core Toon (swoop, messy, spiky, curly, bald; women bangs, curlybob, bob, bun, lowpony, long — sheet `Stories/09 …/media/images/preview/hair-options.png`; the first quiff/afro/fur-hood drafts were rejected as ugly), never the same short cut on everyone; hats/helmets must cover the whole head they sit on (the Brain's helmet spans its full blob).
- **Furniture fits the figure** (user, 2026-11-12, Story 11: "seating on the chair is not appropriate"): a seated Toon's hips are
  at 98 units × scale above the floor (`SEAT` in core Toon), so chair seats sit at that height with the back behind his back,
  and tables at seated elbow height (~170 px at scale 1.25) with the hand resting on the top. Beards follow each head shape
  (core `beardPath`); check both in a full-size still.
- **Readable labels**: every `<text>` in a scene gets `stroke="none"` (an inherited outline smudges the letters), ≥ ~30 px at 1080p, dark text on a light label panel; glows and light cones get no outline either. Men must read as men in every era (Stone-Age men: hide top + trousers, not a dress-like tunic).
- **Eye-pleasing, colour-blind-friendlier palette** (`src/WhyIgnoring/lib/palette.ts`): warm muted-bright colours; never carry meaning with red vs green alone — use blue vs orange plus a shape (✓/✗).
- **Own setup per story**: every story gets its own newly designed sets/environments (not reused sets from earlier stories, not generic dark rooms); bright and detailed.
- **Fresh lead per story**: define the story's lead in `src/<Story>/lib/cast.tsx` as a `Figure` wrapper with its own shirt colour, hair and accessories (story 03 used `Hero`: teal shirt `#12a39a`, messy brown hair, round glasses). Don't reuse Everyman or a previous lead; the Brain mascot and Scientist may recur.
- **Characters never talk**: no `talking` mouth animation on any Figure or Brain — the narrator is the only voice. Characters react with expressions and poses instead.
  **One exception, the on-screen HOST** (user, 2026-10-24, after `Stories/08 WhyBeingToAwareHurts/media/refVid/`): "Bazi",
  `src/core/Host.tsx`, is the narrator's face and the only character whose mouth moves, and only while the narrator speaks
  (`talk` 0–1 from the voiceover word timings). Cute chibi look; hair and face give "a glance of" Trump (user's request: a
  caricature-style nod, not a copy — swept golden swoop, warm tan, slightly hooded eyes, small pursed mouth; no flag
  colours). **Name: "Trump"** (user, 2026-10-29, Story 09: "we will call our host as - Trump"; was "Bazi", unnamed on screen). **Draft 5 (user, 2026-10-24, after the hook sample: "too big", "reduce the tummy", "not that cute —
  take the inspiration from the ref video")**: a pure stick figure like the reference host — one thin body line, thin limbs
  with line hands (4 fingers + thumb), a big round light-peach face (dot eyes, cheeks, small smile; a small round "o" when
  talking), the golden swoop as his signature, a slim red tie as the accent, a small navy hip piece, a tall star staff held
  upright. Scale ~0.66–0.7 in 1080p scenes (~400 px tall) — since 2026-11-27 ~0.5 (see "Big characters, small host"). Put him on light/mid backgrounds (his black lines vanish on dark
  navy). He stands at the side of maps and scenes; presents with the staff upright and the other arm open.
  **Bazi is in (nearly) every scene** (user, 2026-10-24: "without host sometimes it feels boring … place the host anywhere,
  not only at right side"): give him a spot per shot — left, middle, among the characters, inside a set — pointing at the
  beat; no stretch longer than ~15–20 s without him; never over faces or labels.
  **Update (user, 2026-11-12, Story 11): "the host is constantly on the screen, host can disappear some time and you can show
  the scene in full screen"** — he presents the explainer beats, then steps out; story scenes, skits and slide runs may play
  full screen without him (dive through the HQ screen into the slides). Aim for him in roughly half the time; archival media
  still stays framed in the set.
  Sheet: `media/images/preview/host-sheet.svg` (made without Remotion by `scripts/host-svg.tsx`).

## Code layout
**Planned refactor** (approved 2026-10-16): after Story 05 ships and before Story 06 is built, run `../REUSABILITY-PLAN.md` (covers all three projects)
(shared `src/core/`, `defineStory()`, Shorts/thumbnail kits, self-cueing beats, named spots). Pixels must not change.
- `src/ExtremeWealth/lib/` — shared library: `theme.ts`, `draw.tsx` (Stage, Cam, Title, Bubble, Stamp, ChapterTag, Sparkle…), `Figure.tsx`, `Brain.tsx`, `backgrounds*.tsx`, `props*.tsx`, `sfx.tsx`. Keep changes backward compatible (optional props only).
- `src/ExtremeWealth/Timeline.tsx` — plays scenes + voice + SFX for a time window; pass `voice="audio/<file>.wav"` per story.
- `src/WhenYouDie/lib/` — reusable pieces from story 02: `camera.tsx` (`Shot`, `camAt`, `ease`), `hospital.tsx` (ER room, bed, `Patient`, `HeartMonitor`, `Medic`, OR table), `spirit.tsx` (`Soul`, `Glow`, `BeingOfLight`, `Tunnel`, `LightRealm`, `StarSky`, `GlowDoor`), `icons.tsx`, `props*.tsx`.
- Per story: `src/<Story>/voice.ts`, `partN/` (scene files + `index.tsx` with `PARTN_START/END`, `PARTN_SCENES` in absolute seconds, `PARTN_SFX`), `Full.tsx` (all parts, for the audio mix). Register `<ID>-PartN` and `<ID>-Full` in `src/Root.tsx` inside `RemotionRoot` (the current story). Finished stories live in `ArchiveCompositions`, hidden from the Studio sidebar unless `SHOW_ARCHIVE = true`; when a story is finished, move its compositions there.

## Timing
- Azure voiceovers (`tools/tts.mjs`) come with a `.json` of exact word start/end times — use it directly.
- For a user-supplied voiceover, the SRT only times whole lines. Run `node scripts/align-words.cjs <file.srt> <voice.wav> <tmpDir>` → `words.txt` (start time per word) and `sentences.txt` (start–end per sentence). It spreads each line over its words and snaps to real pauses (`silencedetect`); accuracy is about ±0.3 s. Where the SRT puts punctuation in the wrong place, check the loudness envelope and fix by hand.
- Sequence and part boundaries go in the pauses between sentences.

## Sound effects
- Files in `public/sfx/*.mp3` (a junction to the shared `../sfx/`, not in git; copies grouped in `public/sfx/category/`, keep new files copied there too). The user pre-mixes them; **no volume presets** — play at file level. Use a cue's `gain` only for a single moment, e.g. when a new file is much louder than the voice (check with `volumedetect`; the voice averages about −24 dB). Use `len` to stop long files before the next beat.
- **Light sounds often, heavy sounds rarely** (user, 2026-10-13, after watching story 03 on YouTube): soft UI-like cues — pings, dings, ticks, clicks, pops, soft whooshes, swipes, notification blips — can run at the full density. Heavy or alarming sounds (alarms, sirens, `siren-synth`, `tension-riser`, `slam*`, `glass-shatter`, `roar*`, `boom`, `thunder*`, `heartbeat`, `beep-monitor`, `flatline`, `buzzer-wrong`, `record-scratch`) felt like too much: use at most one every ~30–45 s, only on a key story beat, never back to back.
- Density: the user wants plenty of sound — roughly one cue every 1.5–2 s, each on an on-screen event (pop-in → pop/pop-small, slides → swipe, impacts/stamps → slam, reveals → ding/heavenly-shimmer, camera moves → whoosh/whoosh-soft, writing → marker). Too few cues felt empty; confirm with the user if unsure.
- **Variants**: when a sound has variants (`name`, `name1`, `name2` — e.g. `heavenly-shimmer*`, `notification*`), rotate them across the whole story so the same file never plays twice in a row. Every everyday sound now has synthesised siblings (`pop`, `pop-small`, `click`, `whoosh`, `whoosh-soft`, `swipe`, `ding`, `slam` → `<name>-synth`, `-synth1`, `-synth2`, level-matched with `tools/synth.py --match`); cues just name the original and the rotation spreads them over the family. When a story leans on another sound a lot, generate siblings the same way (`python ../tools/synth.py <sound> --variants 3 --match <original> --to BazingaReality`) and add the family. Do it in code: list the family in `VARIANT_GROUPS` (sfx.tsx) and pass all of the story's cues through `rotateVariants()` once (see `src/TrickBrain/compositions.tsx`), then give each part its window of the rotated list.
- **Every sound used more than once needs a variant family (3+ files), and the same file must never repeat within ~30 s** (user, 2026-10-21: the same sound again and again is irritating). Make missing families with `tools/synth.py` (types include `shutter`, `marker`, `zap`, `steps`, `tick`, …), loudness-matched by mean level to the original; grow a family under new names (`pop-small-v*`, `click-v*`) rather than regenerating files that finished stories use. Story 07 checks this with `Stories/07 HowBrainwashingActuallyWorks/scripts/check-sfx.tsx` before renders.
- `power-down` was replaced on 2026-10-17 (the old file had hiss and a rumble after the tone ended) by `tools/synth.py powerdown` (clean fade to silence), with 4 siblings `power-down-synth`, `-synth1..3` (`POWER_DOWN_FAMILY` in sfx.tsx, also in every story's variant groups and rotated in the 01/02 Full mixes).
- Un-mixed files that arrive much louder than their siblings get a per-file level in `FILE_LEVEL` (sfx.tsx) matched to the sibling's mean; remove the entry once the user re-mixes the file.
- New SFX names must be added to `SfxName` (and `MAX_LENGTH` if long) in `ExtremeWealth/lib/sfx.tsx`.

## Workflow
1. Read script + timestamps, compute word times, plan (see "Before building").
2. Build part by part. For each part: `npx tsc --noEmit` (ignore old `src/WealthBuilder` errors), `npx eslint src/<Story>`, then render **stills across every sequence** (several per sequence, including mid-transition frames), tile them into contact sheets, fix overlaps/cut-offs/black edges, re-check.
   - Fast stills: `npx remotion bundle --out-dir=<tmp>/bundle` once, then `OFFSET=<PARTN_START> node scripts/stills.cjs <tmp>/bundle <CompId> <outDir> t1 t2 …` (absolute seconds), then `bash scripts/sheets.sh <outDir> <CompId>` to tile them into contact sheets and view those images. To check one part before it is in `Root.tsx`, bundle a small `partN/entry.tsx` that calls `registerRoot` with just that composition.
3. Render each finished part **directly in 4K** (no 1080p previews), one render at a time (building the next part meanwhile is fine). A ~2-min part takes ~20–30 min. Renders go to `Stories/<story>/media/videos/` (logs and scripts stay in `renders/`).
4. Final compile: render the full audio (`npx remotion render <ID>-Full <story>/media/audio/full-audio.wav --codec=wav`), then join the part MP4s with ffmpeg concat (`-c:v copy`) and mux the full audio (`-c:a aac -b:a 320k`).
   **Long films (> ~15 min): render the full audio in ~10-minute chunks** (`--frames=<a>-<b>` on the Full comp, edges in
   pauses), concat the WAVs losslessly (`-c copy`), check the seams, then mux. One 40-min audio render (Story 09: 73k frames,
   ~470 SFX) fills the 8 GB laptop's RAM and swaps: 26 fps fell to 5–9 fps from ~frame 45k (user, 2026-10-30: "remember it
   for next time"). Run nothing heavy alongside, and clear old `%TEMP%\remotion-webpack-bundle-*` folders (~2 GB each) first.
5. SFX-only changes: re-render the full audio and re-mux (~5 min); no picture re-render needed.

## Large jobs
- Parts are independent, so several parts can be built in parallel (e.g. one sub-agent per 2 parts, each in its own `partN/` folder, not touching `Root.tsx`); then review, register and render them.
- Queue 4K renders one after another in a background script; join at the end.

## 4K render command
**GPU only (user, 2026-11-28: never render on the CPU, in any project).** Use `node ../tools/render-parts.mjs <CompId> <out> --4k`
(Chrome `--gl=angle` frames → NVENC). The old CPU command (`npx remotion render … --crf=12 --x264-preset=slow`) is retired.
The MP4 only appears when the render finishes. System ffmpeg (WinGet) has the full filter set; Remotion's bundled ffmpeg does not. ffmpeg `drawtext` needs `fontfile='C\:/Windows/Fonts/arial.ttf'` on this machine.

## Channel: Bazinga Reality
Tagline: "Real science. Ridiculous drawings." Logos and banner are Remotion stills in `src/TrickBrain/branding.tsx` (`BR-Logo-Burst`, `BR-Logo-Brain`, `BR-Banner`, banner title inside YouTube's 1546x423 safe area); exports are in `Stories/03 How To Trick Your Brain/branding/`.

**Thumbnails per video**: follow `../tools/THUMBNAILS.md` (STRICT, user 2026-12-31; replaces "4+ thumbnails, 8K PNG"): YouTube research, painted Flow characters, plain cutouts, exactly 2 JPGs of 3840×2160 in the story's `media/images/thumbnails/`. Still comps are 30 frames long, render with `--frame=15`. **Channel branding on every thumbnail** (the user's design, 2026-10-09): the channel logo (`BR - logo transparent.png`, no background, straight on the thumbnail) top-left, no "4K" badge. Register each comp as `component={branded(MyThumb)}` (`src/branding/ChannelBadges.tsx`) and keep the words and the characters clear of the top-left corner.

**Every story ships a full YouTube package**: make all of these as part of the pipeline once the video is rendered, without being asked. Use story 03 as the template for format and length.
1. **Thumbnails**: as above (2 JPGs).
2. **`Package.md`** in the story folder, in the fixed headings of `publisher/PACKAGE-FORMAT.md` (`channel: bazinga-reality`, a `## YOUTUBE · Video` block naming the full render and the upload JPG thumbnail) so the publisher app can read it, with: **1 title** (under 60 characters; user, 2027-01-01); a description of 3500–4000 characters (hashtags first, then the `▶ Watch next: <live title> https://youtu.be/<id>` line (required, user 2027-01-01), hook, **5–7 chapter timestamps** (first at 00:00, each chapter ≥ 10 s; group sections, never one per scene — user 2026-10-15), a breakdown by section, citations, then the channel's call to action as the last line, word for word: *"Subscribe to Bazinga Reality for real science and ridiculous drawings every week."*). **No AI disclaimer in the description** and `ai-content: no` in `## YOUTUBE · Video` (user decision 2026-10-14: our videos are original cartoon/vector animation, which YouTube's synthetic-content label doesn't require, and a disclaimer pushes viewers away) — **except when the film uses Flow AI stills: then `ai-content: yes`** (user, 2026-10-21; still no disclaimer paragraph). A one-line "for education, not medical advice" note is fine where the topic needs it; tags (under 500 characters); 20 comments (5 one-line, 10 two-line, 5 three-line, casual viewer voice with emojis); 20 two-line replies. **Editing-service block right below the TIMESTAMPS** in every long-form description (user, 2026-10-26; first used in Story 07):
```
━━━━━━━━━━━━━━
🎬 WANT VIDEOS LIKE THIS FOR YOUR CHANNEL?
Animated explainers, stories and Shorts at friendly, affordable rates.
💬 Comment below and we'll reach out!
━━━━━━━━━━━━━━
```
YouTube refuses descriptions over 5,000 characters (count emoji as 2): trim elsewhere to fit, never drop this block or the closing subscribe line. **Platforms for Bazinga Reality: YouTube (video + community post; Shorts paused since 2026-11-21) and Instagram only — no TikTok captions or sections** (user, 2026-10-15). If the story has Shorts, each `## SHORT n` section's Instagram caption is **1,900–2,100 characters** (structure in `publisher/PACKAGE-FORMAT.md`).
3. **Community post: NO CARDS** (user, 2026-12-29: "we dont need community card in Bazinga Reality"): don't design or render them. Only the short text caption and poll go in `Package.md`. *Old card format, kept only in case the user turns it back on:* 4 images at 1:1 in the story's `community-post/` folder, designed at 1080x1080 and rendered with `--scale=2 --frame=15` to 2160x2160 PNG. They are a swipeable carousel: card 1 is the hook, cards 2–3 are key takeaways, card 4 is a takeaway plus "Full video on the channel now ▶". Each card has a big title, the story's characters, a one-line caption strip, a "BAZINGA REALITY" tag and an n/4 marker (pattern: `src/TrickBrain/community.tsx`, comps `TB-Post1–4`). At the end of the package file, add a "YouTube Community Post" section with the image order, a ready-to-paste caption (hook, the tricks/points with emojis, a question for the comments, a pointer to the full video, hashtags) and an optional follow-up poll.

## Story status
- 01 Extreme Wealth (`src/ExtremeWealthV2/`), 02 When You Die (`src/WhenYouDie/`), 03 How To Trick Your Brain (`src/TrickBrain*`): finished.
- 04 Why Ignoring Works (`src/WhyIgnoring/`): **done 2026-10-15** — film `Stories/04 WhyIgnoringWorks/media/videos/Why Ignoring Works - FULL-4K.mp4` (10:05), package, thumbnails, community post, 3 Shorts (voiced with Andrew Multilingual while Andrew HD was down). The reference for every new story.
- 05 Why Some People Go Quiet (`src/GoQuiet/`, sequel to 04, reuses Ethan/Maya with its own Toon copy: hands with fingers, real seated pose): **done 2026-10-17** — film `Stories/05 WhySomePeopleGoQuite/media/videos/Why Some People Go Quiet - FULL-4K.mp4` (13:02), package, 4 thumbnails, community cards. Rule learned: `Cam04` must wrap the set too (`<Cam04><Set>…</Set></Cam04>`), or zooms slide characters off their furniture.
- 06 Why Your Brain Freezes When Someone Compliments You (`src/BrainFreeze/`, comps `BF-`): **done 2026-10-17** — film `Stories/06 WhyBrainFreezes/media/videos/Why Your Brain Freezes - FULL-4K.mp4` (11:46), package, 4 thumbnails, 4 community cards; Shorts not made yet. Status in `Stories/06 WhyBrainFreezes/plan.md`. Lesson: anchor phrases to the part start (`at("…", PARTn_START)`), lines repeat. First story on the shared `src/core/` (Toon, MindBrain, palette).
- 09 What Total Isolation Actually Does to Your Brain (`src/Isolation/`, comps `TI-`; Shorts `src/IsolationShorts/`): **done 2026-10-30** — 15 parts, film `Stories/09 WhatTotalIsolationActuallyDoes/media/videos/What Total Isolation Actually Does to Your Brain - FULL-4K.mp4` (40:43, music bed ducked under the voice), 4 thumbnails + 4 community cards (`src/Isolation/thumbs.tsx`, `community.tsx`), package, 3 Shorts in 4K. **The Shorts there are the reference for every new Short** (user, 2026-10-30: "script good, video not good for Shorts — use creativity, highly engaging"): bright cheerful look (a cave may be darker), frame 0 already a striking picture + an on-screen hook tag with different words from the voice, a new visual every 2–3 s (camera reveals/dives, split screens, pop-ups, visual metaphors), crossfades or camera moves between scenes (no busy whips), the host bigger on a flying hover-plate with his wand (`FlyingHost`, waves with the free hand), the Short ends on the subscribe CTA (no thank-you card).
- 12 What Overthinking Does to Your Brain (`src/Overthink/`, comps `OT-`): **done 2026-11-25** — film
  `Stories/12 WhatOverthinkingDoesToYourBrain/media/videos/What Overthinking Does to Your Brain - FULL-4K.mp4` (19:39, 8 parts,
  QC PASS), package + 5 thumbnails + 4 community cards (2026-11-20). Night-hour-by-hour spine, Flow "place" inserts
  (ai-content yes), music bed, **neon props on the bright sets** (`lib/neon.tsx`, one slow lap per scene, laps planned by
  `Stories/12 …/scripts/neon-scan.sh` → `lib/neon-shots.json`). Status log in its `plan.md`.
- 07 How Brainwashing Actually Works (`src/Brainwash/`, comps `BW-`): **done 2026-10-22** — hybrid documentary, 13 parts, film `Stories/07 HowBrainwashingActuallyWorks/media/videos/How Brainwashing Actually Works - FULL-4K.mp4` (37:01), package (5 title+thumbnail pairs, `ai-content: yes`), 5 long-form + 3 Shorts thumbnails, 4 community cards, 3 Shorts. **The reference for every new story** (see "Story 07 lessons" above).
