# Next-story playbook — the Story 15 pattern (BazingaReality)

Written 2026-12-01 after Story 15 "What Happens If You Never Brush Your Teeth Again" (v2): 34:56 film, 16 parts,
gateway-travel style, built, rendered and QC'd part by part in one evening. Follow this for every new BazingaReality
story unless the user says otherwise. Reference code: `src/Teeth/`; reference story folder:
`Stories/15NeverBrushYourTeeth/` (its `plan.md` logs every step, fix and timing).

The rules in `BazingaReality/CLAUDE.md` (STRICT quality gate, style rules, package rules) still apply; this file is the
practical "how" that worked.

---

## 0. Before any code

1. **Story review** (`tools/yt-skills/story-review`), then the user's OK on the script. Story 15 v2: the user's own
   wording, cut by whole sentences only (no rewording). Keep the cut list (`v2/cuts.txt` → `scripts/cut.py`).
2. **Voiceover**: Andrew HD, `--wav`, cap pauses (Story 15: PAUSE_CAP 0.45 s), check for zero-length words and dropouts,
   140–160 wpm. Hard-link the WAV to `public/audio/<story>-voice.wav` and the JSON to `src/<Story>/lib/voiceover.json`.
3. **Look sheet → user OK** (the one approval stop).
4. **Who builds**: the global default is Gemini for big builds. Story 15 was Claude-only because the user said
   "do not use Gemini". Ask once if unclear; never mix both in the same folder at the same time.
5. **Plan the parts up front** from the word timings: ~2–2.5 min each (Story 15: 16 parts, 106–163 s), every edge in a
   pause between sentences (`mid("last words", "next words")`). Write the list in `plan.md`.

## 1. Code layout (copy `src/Teeth/` as the skeleton)

```
src/<Story>/
  entry.tsx            registerRoot → NB_COMPS (one comp per part + Full)
  compositions.tsx     PART_EDGES = [0, ACT1_END, …]; SCENES/SFX concatenated; FILLER sfx; FadeOut on the LAST part only
                       (part(id, start, end, i === PART_EDGES.length - 2))
  act1.tsx … actN.tsx  one file per part
  check-sfx.tsx        variant/density check (must print "SFX variety OK")
  thumbs.tsx + thumbs-entry.tsx   thumbnails (branded) + community cards
  lib/
    words.ts           at(phrase, after) / endOf(...) on the voiceover JSON — every beat anchors to words
    view.tsx           SafeShot (camera keys [t, zoom, fx, fy], clamped inside the world), screenPos, walk()
    scene.tsx          mkScene(name, from, to, Body)
    travel.tsx         TravelShot (gateway travel inside one world), crossScene (between two worlds), gateCircle/gateRect, Veil
    actui.tsx          Pill, Framed (real archive photo + credit), Flame, Helix, Chomper, Screen, SrcChip
    sets.tsx, home.tsx, cast.tsx, props.tsx, microbes.tsx …   the story's own worlds, cast and props
    neon-shots.json    neon laps (pin shot ids with shot="…" so a rescan never moves laps of rendered parts)
```

### Anatomy of an act (see `src/Teeth/act11.tsx`)

1. Header comment: the part's first and last line + a scene-by-scene list (A, B, C…) with each gateway.
2. `const a0 = ACT<N-1>_END;` then a `T<N>` table: `name: at("exact spoken words", a0)` for EVERY beat; `endOf()` for
   travel starts. Anchor ambiguous phrases with a nearer `after` (e.g. `at("No", at("on its own", a0))`).
   Check them: a tiny `_t.tsx` that imports the act and prints `JSON.stringify(T<N>)` — a missing phrase throws.
3. `export const ACT<N>_END = mid("last words", "first words of next part", a0);`
4. Gateway constants: `XA0 = T.x + 0.1; XA1 = XA0 + 1.1` (travel 0.8–1.3 s, in a pause or on the line naming the place).
5. One component per place: `SafeShot` (or `TravelShot`) drawing the world, then a `<Screen>` layer for pills.
6. `ACT<N>_SCENES`: `mkScene` for each place, `crossScene` for each dive / pull-back between worlds.
7. `ACT<N>_SFX`: one light cue every ~1.5–2 s on on-screen events; heavy cues ≤ 1 per 30–45 s.
8. Register in `compositions.tsx` (import, PART_EDGES, SCENES, SFX), then `npx tsc --noEmit -p .`,
   `npx eslint src/<Story>/act<N>.tsx`, `npx tsx src/<Story>/check-sfx.tsx`.

### Style that the user approved (Story 15)

- **No sideways slides.** Every change of place is a gateway: dive into a prop (thought cloud, mirror, alarm-clock
  display, a skull, a photo frame, a capillary, a mouth, a lens, a billboard tooth) or pull back out of one; or zoom out
  until both places show, then zoom in. Mix the kinds; no two identical travels in a row.
- Every spoken line gets its own picture on its words (label, prop, expression).
- Real archive photos framed in the set (`Framed`, label "(REAL)" + credit line), never full screen, never over heads.
- Pills (labels) in an empty band: top (y 96) OR bottom (y 1000) — choose per scene so they never cover set labels,
  tooth crowns, heads or number circles.
- Host (Trump) ~0.5 scale, only where he presents; fade him out before the camera zooms where he would be cut.
- Characters ~1.85 scale; bright backgrounds; neon lap per set.

## 2. The join contract (the mistake that cost Part 8)

- Part N's first frame must equal part N-1's LAST RENDERED frame. Draw the previous part's last scene as a "lead"
  layer that fades over the first ~0.5 s (Story 15: `act11` renders `<BodyD now={now}/>` from act10 at opacity `lead`;
  `act15` renders `Bath14`; `act16` renders `Front15` — export those components).
- **Any fix to the END of a part must also update the next act's lead copy in the same edit.** (Story 15: a Part 7 fix
  moved the number circles; act8's copy kept the old layout → a 0.4 s jump the user saw.)
- Before rendering part N: render the still at its first frame and hstack it with part N-1's rendered last frame:
  ```
  ffmpeg -sseof -0.04 -i parts/part<N-1>-4K.mp4 -frames:v 1 -vf scale=640:360 a.png
  ffmpeg -i a.png -i <stills>/<Comp>-<start>.png -filter_complex "[1:v]scale=640:360[b];[0:v][b]hstack" join.png
  ```
  After rendering part N: the same with both rendered files. Only a blink may differ.

## 3. Stills check (every part, before its render)

```
npx remotion bundle src/<Story>/entry.tsx --out-dir=<scratch>/b<N>
OFFSET=<part start s> SCALE=0.4 node scripts/stills.cjs <scratch>/b<N> NB-Part<N> <scratch>/st<N> t1 t2 …
bash Stories/<story>/scripts/grid.sh <scratch>/st<N> NB-Part<N>      # 4×4 sheets grid0.jpg …
```
Times: the part's first frame + one every 2 s + 5 frames through every travel (start, ¼, ½, ¾, end) + the last frame.
Look at every sheet, then full-size stills of anything doubtful. Fix → rebundle → re-render ONLY the changed times →
look again. What the Story 15 checks actually caught (scan for these every time):

| problem | fix used |
|---|---|
| pill over a set's own label ("HEART & ARTERIES", "SAY CHEESE!") or over tooth crowns | move pills to the other band; drop the set text |
| character a sliver at the frame edge (neighbouring station of a wide set) | don't draw them in that place; move or fade them |
| half of the neighbouring wall frames with cut text when the camera zooms on one | only the frame in focus keeps its content |
| real photo / stat drawn over a head or skulls | frame it on an empty wall area; show photos one after the other |
| board / frame empty for ≥ 3 s while the voice talks | put the line's own content on it |
| subject tiny in a big empty frame (microbe, toothbrush) | scale ×1.6–2, or push the camera in |
| host cut at the bottom/left when the camera zooms | lower the camera or fade the host out first |
| a prop touching another character (gum pack, ring on the neck instead of the teeth) | move/resize; check full-size |
| prop's own text garbling a label (stopwatch "2:00" over "2-MINUTE") | remove the duplicate text |
| a body in front of the gateway during a dive (Owen before the mirror) | walk them out of frame before the travel |
| camera keys out of time order (a key before the previous travel ends) | keep keys strictly increasing; recompute from XB1 etc. |
| arm pose wrong (grinding arm pointing up) | rightArm/leftArm angles; check a full-size still |

## 4. Render loop (one render at a time, GPU only)

```
tasklist | grep -i -E "ffmpeg|chrome-headless"          # GPU free?
mv <scratch>/b<N> <scratch>/frozen-p<N>                   # freeze the checked bundle
bash Stories/<story>/renders/part.sh <N> <scratch>/frozen-p<N> [1 for the last part]   (run_in_background)
```
`part.sh` renders 4K through `tools/render-parts.mjs` (Chrome angle → JPEG → NVENC, 3 workers, below-normal priority)
then runs `tools/qc-video.sh` → one PASS/FAIL line in `renders/part-loop.status`.
While part N renders: write/fix code for later parts and update `plan.md` (no other GPU work).
After it: read `qc-part<N>.txt` + `qc-part<N>.jpg`, check the N-1→N join on the files, then start part N+1's stills
(you can stills-check N+1 from the frozen bundle of N if no code changed in between).
**Never re-render a finished part on your own** — list part · m:ss · problem + a picture, let the user decide.

Story 15 timings (for planning): 4K render 7–13 min per 2–2.7 min part (~6.9 fps, ≈ 4.4 min of render per film
minute; 16 parts = 2 h 32 min of GPU). Stills (60–80 frames at 0.4) 3–4 min. Part QC ~1 min. A full part cycle with
fixes ≈ 20–25 min. Full audio 15 min (4 chunks). Join 3 min. Film QC ~20 min.

Mix spots "under 10 dB" with `lag 0.31 ms / corr 0.99` in a part's QC were per-part measuring artefacts — re-measure on
the final film instead of changing gains.

## 5. Finishing the film

```
bash Stories/<story>/renders/full-audio.sh <scratch>/frozen-p<last>     # 4 chunks, sample-exact, reads frame counts from the bundle
bash Stories/<story>/renders/join-full.sh                              # MPEG-TS join, 2 s audio fade, checks frames = sum of parts
bash ../tools/qc-video.sh "<film>.mp4" public/audio/<voice>.wav 0 <total frames> renders/qc-film.txt renders/qc-film.jpg --label film --lufs -23.5 --end-ok 2.5
```
Then: look at the whole contact sheet and both sides of every join in the FINAL file; last frame black. When it passes
and the user has no open re-render decisions: delete `media/videos/parts/`, per-part logs/QC files and frozen bundles
(keep the film, `qc-film.*`, `part-loop.status`). Log everything in `plan.md`.

## 6. Package (can run in parallel while parts render — text/code only; thumbnails in a GPU gap)

- `Package.md`: re-check EVERY claim against the final script (Story 15 v1 package still mentioned cut scenes);
  timestamps from `at()` on the chapter openings; description ≤ 5,000 chars (emoji × 2), editing-service block, closing
  subscribe line; sources = only what the film uses.
- Thumbnails: `thumbs.tsx` (branded), render `npx remotion still <bundle> <Id> <out>-8K.png --scale=4 --frame=15`,
  look at each full-size (Story 15: the red ring first landed on the neck; the gum pack touched a face) → delete old copies.
- Community cards: 4 × 1080² → `--scale=2`, check they match the final film.

## 7. Session hygiene

- `plan.md` gets a line after EVERY step (what was fixed, render time, QC numbers, join check, next step) so a new
  session can resume from it.
- Post a short status to the user about every 15 min; answer "how long?" with real times from `part-loop.status`.
- Scratch work in the session scratchpad; never commit media.
