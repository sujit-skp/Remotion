# Story 14 — start prompt (paste into a NEW session started in `Remotion/BazingaReality/`)

```
Start Bazinga Reality Story 14 "Psychology of Self-Control". Goal: a 35-minute film, delivered ONCE, with no
re-render rounds. Story 13 took two long sessions because mistakes were found after the 4K render. This time every
mistake is caught by a measurable gate BEFORE anything is rendered in 4K.

READ FIRST: BazingaReality/CLAUDE.md, the root CLAUDE.md (especially "Never re-render a finished part on your own" and
"Layout checks that Story 13 missed"), Stories/13 PsychologyOfEmotionalDetachment/plan.md (DELIVERED section = the
lessons), then Stories/14 PsychologyOfSelfControl/PsychologyOfSelfControl.md (the spoken script is inside it, after the
analysis of the reference video). Reference build: src/Detach/ (Story 13). Code for this story: src/<NewName>/, comps
with a new 2-letter prefix.

HOW TO WORK
- No parallel builder agents; one render/encode at a time; check render/ffmpeg processes before each render.
- After every code edit: tsc + eslint on the story folder, and one still of the changed time (no page errors).
- Never say "checked/fixed/verified" without a command output or an image you looked at in this session.
- Read EVERY line of every QC/check output, not just the summary line (Story 13 missed loud sounds because only the
  median line was read).
- Log the start/end time of every step in plan.md; short update to me every ~15 min; status note in plan.md after
  every step so a new session can resume.
- Long-form only (no Shorts). Commit only when I ask.

STEP 1 — SCRIPT (fix length and facts on paper; the voice is never re-made)
a. Extract only the spoken script. Run story-review (tools/yt-skills/story-review): score -> edit in the channel voice
   -> re-score -> review.md. Hook 80-90 via hookscore.py, natural, not keyword-stuffed.
b. Length: 35 min = about 5,300 spoken words at ~152 wpm. Cut or extend NOW (Story 13 had to cut after voicing).
c. Facts: research.md with a named source for every claim, number, study, date and quote (open the source, don't
   trust memory). Unsure -> hedge or cut. On-screen labels say only what the source says.
d. Voiceover formatting: one beat per line with a delivery tag; no all-caps or stretched spoken words; aliases for
   names Azure says wrong; em dashes -> commas.
GATE 1: show me the final script, word count, minutes estimate, hook score and the fact list. WAIT for my OK.

STEP 2 — VOICEOVER (Andrew HD, rate 0)
- Copy Story 13's scripts/build-vo.py + pad-joins.py (dropout rule: a zero-length word followed by silence, and a
  sentence-final word < 80 ms after digital silence = dropout -> re-record that segment; merge a failing line with the
  next one, same words). Pauses: gap 350 / para 600 ms.
GATE 2 (numbers in plan.md): 0 dropouts, 0 zero-length words, 140-160 wpm, every sentence end keeps a pause,
  duration within ±1 min of 35:00. Hard-link the WAV/JSON into public/ and src/<Story>/lib/.

STEP 3 — LOOK SHEET
- New lead character (fresh look), cast sheet + one still per set + a close-up (hands with fingers, neck visible).
- Sets are calm (2-4 props), bright, colour-blind-friendly; real photos (Commons, licence from the file page) for
  real people when a free one exists.
GATE 3: show me the look sheet. WAIT for my OK.

STEP 4 — BUILD THE AUTOMATIC LAYOUT QA FIRST (before any scene)  ← the main fix for Story 13's mistakes
Build tools/layout-qa.mjs (shared, reusable by every project), modelled on tools/caption-slots.mjs:
- A React context/input prop `qaLayer` = "all" | "cast" | "overlay" | "props". Characters (Toon/Kai/Host/Scientist/
  name-tagged figures) draw only in "cast"; screen-space overlays (HandCaption, cards, Panel, ListRows, ActCard,
  Speech, Jagged, labels, tags on props) draw only in "overlay"; set props only in "props"; everything in "all".
  Sets/backgrounds draw as a flat key colour in the non-"all" layers.
- The tool renders the Full comp at scale 0.25, one frame every 0.25 s, once per layer, turns each layer into a mask
  (pixels != key colour), and reports every frame where:
  1. overlay ∩ cast > 0 px (text/card on any character; head region = top 30 % of each cast blob, zero tolerance);
  2. overlay ∩ overlay-from-a-different-element (text over text) — use one colour per overlay element;
  3. overlay ∩ props > small threshold (card over a prop or a prop label);
  4. any cast/overlay/props pixel closer than 60 px (full-res) to the frame edge while the camera is HELD (not moving);
  5. a prop or figure entering the frame edge-cut and staying > 1 s (the "next station's prop" problem).
- Output: a table "time · rule · element" + a contact sheet of the flagged frames with the overlap painted red.
- VALIDATE the tool before trusting it: temporarily put one card on Kai's face and one prop half off-screen in a test
  comp -> both must be flagged; then remove the test.
Also build the props rule into the scene code: props of a later station stay hidden until the camera arrives.

STEP 5 — BUILD act by act (src/<Story>/hook.tsx, ch1.tsx …), Story 13 structure (Chain/MatchFill places, SafeShot
cameras, at()/endOf() word anchors). After EACH act:
- run layout-qa.mjs on that act's time range -> fix until 0 flags (or each remaining flag explained in plan.md);
- full-size stills (960 px) of every new card, caption, prop entrance and every camera zoom key; look at each one:
  natural pose, held props gripped where a hand holds them, nothing touching heads/faces, labels readable.
- SFX cues as you build (light cues often, heavy at most one per 30-45 s), families of 3+ for anything used twice,
  scripts/check-sfx.tsx must say "variety OK".

STEP 6 — AUDIO FIRST (minutes, not hours)
- Render the Full comp's AUDIO only, in ~10-min chunks. Story 13 bug: each chunk came out 16 samples short (0.33 ms
  drift per seam, and fake "loud" spots in mixcheck). Make every chunk exactly frames × 1600 samples before joining:
  ffmpeg -i chunk.wav -af "apad=whole_len=N,atrim=end_sample=N" (N = frames*1600), then concat; check that the total
  sample count = total frames × 1600.
- Run tools/mixcheck.py on that audio (it now lists EVERY spot under 10 dB). GATE 6: "spots under 10 dB: 0" for
  normal SFX, chimes/bells >= 18 dB under; heavy families (power-down, neuron-zap, boom, slam…) level-matched up front.
  Fix with per-cue gain / story-level tables until the list is clean.

STEP 7 — PRE-RENDER REVIEW (the last gate before 4K)
- layout-qa.mjs on the WHOLE film: 0 flags.
- A contact sheet every 3 s of the whole film (check it really reaches the end) + full-size stills at every part edge.
- Show me: the layout-qa summary, the mixcheck list, and 6-8 full-size stills of the busiest moments.
GATE 7: WAIT for my OK, then render.

STEP 8 — 4K RENDER (confirmation only, not for finding problems)
- Parts of ~2.5-3 min cut in sentence pauses; Story 13's renders/part-loop.sh (one at a time, QC per part, 2.5-min
  rest). After each part read the whole QC report and the whole sheet.
- If anything is wrong in a rendered part: DO NOT re-render. Give me a table (part file · m:ss · problem) + a picture
  and wait for my decision.

STEP 9 — FINISH
- Full audio (from step 6) -> join through MPEG-TS -> qc-video.sh on the film: read every line; frames = expected.
- Thumbnails (8K, branded, nothing important top-left or bottom-right, full-size check of each) + 4 community cards
  (full-size check) + Package.md (5 title+thumbnail pairs linted with title.py, description ≤ 5,000 chars).
- Once the film passes: delete parts, per-part QC files, logs, the audio leftover. Final status in plan.md.
```

## Why each gate exists (Story 13, 2026-11-25)
| Story 13 problem | Gate that catches it now |
|---|---|
| Script cut after the voice was made → re-voice | Gate 1 (length fixed on paper) |
| Words dropped by Azure | Gate 2 (dropout check, numbers) |
| Cards/captions on Marco's head, Sam's hair, tags, glass frame | Step 4 layout-qa rule 1–3, 0 flags per act |
| Next station's gauge board / corner box / thermostat cut off and under cards | Step 4 rule 5 + props-hidden-until-camera |
| Audience heads cut during a zoom; corner box off the left edge | Step 4 rule 4 + full-size stills of every zoom key |
| Megaphone held by the bell | Step 5 full-size stills of every held prop |
| Contact sheets stopped at 108 s | qc-video.sh fixed; Step 7 "sheet reaches the end" |
| Loud power-down/zap/boom found after the film was joined | Step 6 audio-first + mixcheck full list |
| Fake loud spots at audio seams | Step 6 exact-sample chunks |
| Re-render rounds | Gate 7 before 4K; Step 8 rule: ask, never re-render on my own |
