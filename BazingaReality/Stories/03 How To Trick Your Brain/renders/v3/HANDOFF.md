# HANDOFF — finish "How To Trick Your Brain" v3

You are taking over an unfinished Remotion (React/TypeScript) explainer video. Two-thirds is built. Your
job: build the 3 missing sequences, check everything, and render the final 4K film. Read this whole file first.

## 0. Ground rules
- Repo: `C:\Users\Sujit Prasad\Documents\Remotion`. Project folder: `BazingaReality` (run `npx` commands from there).
  Windows; a Git Bash shell is easiest.
- **Never** run `npm install` (packages are already installed at the repo root). **Never** commit to git.
  Never print the keys in `Remotion/.env`.
- Don't touch v2 (`src/TrickBrain/`, the story's `renders/*.mp4`): it's a finished, separate version.
- Style rules: `BazingaReality/CLAUDE.md` and the root `CLAUDE.md`. Read both. They are the user's agreed style.
- The user wants no approval stops. Decide from the rules, then report what you did at the end.

## 1. What exists
- Script and voiceover are final: `Stories/03 How To Trick Your Brain/voiceover script.txt`, `voiceover.wav`
  (10:37.4, Andrew HD, no music), word timings `voiceover.json`. Line timings: `renders/v3/sentences-v2.txt`.
- **Storyboard + all status notes: `renders/v3/plan.md`.** Read it fully: "The rule: no hard cuts",
  "Quality gates", the S1–S9 beat lists, "Foundation", and the builders' "status (paused)" sections.
- Code: `BazingaReality/src/TrickBrain3/` (read `README.md` there first)
  - `seqs.ts`: the 9 sequence windows (`SEQS`) and the `HANDOFF` contract (exact camera, poses and set state at
    every join between two sequences).
  - `sets/HQ.tsx` (Brain HQ, the control room inside Hero's head) and `sets/Apartment.tsx` (one wide cutaway home
    + park), with layout constants and ready camera framings (`HQ_VIEW`, `APT_VIEW`).
  - `transitions.tsx`: `HeadDive`, `EyeOut`, `ScreenThrough`, `MatchFill` (the no-cut scene changes).
  - `view.tsx`: `SafeShot` (camera that never shows black edges), `inView`, `keepInView`, `screenPos`, `headOf`,
    `walk`.
  - `words.ts`: `at(phrase, after)` / `endOf(phrase, after)` give word start/end times in voice seconds.
  - `s1.tsx`…`s9.tsx`: one component per sequence (`S1`…`S9`), each with its `S{n}_SFX` cue list.
    `props-a/`, `props-b/`, `props-c/`: each builder's props.
  - `index.tsx`: `TB3-Full` (the whole film) and `TB3-S1`…`TB3-S9` (one composition per sequence),
    registered in `src/Root.tsx`.
- Reusable older props: `src/TrickBrain/part1…6/props.tsx`, `src/TrickBrain/lib/cast.tsx` (`Hero`, the lead),
  shared library `src/ExtremeWealth/lib/` (`Brain` mascot, `Figure`, `draw.tsx`, `props*.tsx`,
  `sfx.tsx` SfxName list), `src/WhenYouDie/lib/camera.tsx`.

## 2. Status

| Seq | Time (s) | State |
|---|---|---|
| S1–S3 | 0 – 116.6 | **FINAL.** Rendered as 4K segments `renders/v3/segments/TB3-S1/2/3-4K.mp4` (check they exist; if not, render them, see §4). Don't edit. |
| S4 | 116.6 – 167.5 | Built. Its last fixes are not re-checked yet. **TODO:** S4 must START with the HQ default eye-window view (as S3 ends), then change the eye view later, away from the join. |
| S5 | 167.5 – 271.3 | Built. About 37 recent layout fixes are not re-checked yet. |
| S6 | 271.3 – 370.9 | **NOT BUILT** (placeholder). Plan beats in plan.md; props ready in `props-b/kit.tsx`. Starts with `MatchFill mode="reveal"` from `MATCH_COLOR`; ends on `HANDOFF.s6s7`. |
| S7 | 370.9 – 472.2 | Built (one continuous glide). Last fixes not re-checked. |
| S8 | 472.2 – 575.7 | **NOT BUILT** (placeholder). Design notes in plan.md, "S7–S9 status". Helpers in `props-c/kit.tsx`. |
| S9 | 575.7 – 640.9 | **NOT BUILT** (placeholder). Same notes. The film ends at 640.9 (last word + 3.5 s). |

A 720p preview of the current state is in `renders/v3/preview/`.

## 3. Rules that matter most (the user rejected earlier versions over these)
1. **No hard cuts.** Every change of place is a camera move or a transition component (see plan.md).
   Inside a sequence the camera keeps moving gently. Always use `SafeShot` with the right `worldW`.
2. **Nothing cropped, judged ON SCREEN after the camera.** Every label, title, stamp, bubble, card and character
   stays ≥ 60 px inside the 1920×1080 frame for its whole visible life, at that moment's zoom. Use
   `keepInView` / `inView`. (v2 had a "×10" title cut off at the top edge when zoomed; the user noticed.)
3. **Joins are seamless.** The last frame of a sequence = the first frame of the next. Follow `HANDOFF` in
   `seqs.ts` and hold the handoff camera ≥ 0.3 s on both sides.
4. **Word timing:** always search from the sequence start: `at("phrase", SEQS[i].from)`. Phrases said more
   than once ("completely wrong", "trick number one", "tiktok", "willpower", "zero motivation"…) otherwise land
   on the wrong occurrence.
5. Labels pop on the exact spoken words. Text never covers a face. Bright colours. Hero big (scale ~1.5–1.9).
   Characters never mouth-talk (no `talking` prop). Real people = plain stick figures with a name tag.
6. Never show "9/10" or "nine times out of ten" (that invented statistic was removed from the script).
7. SFX: about 1 cue per 1.5–2 s, only names from `SfxName` in `src/ExtremeWealth/lib/sfx.tsx`. The files are
   pre-mixed, so no volume presets (optional `gain` only). No background music.

## 4. Commands (from `BazingaReality/`)
- Type check: `npx tsc --noEmit` (ignore the old errors in `src/WealthBuilder`).
  Lint: `npx eslint src/TrickBrain3`.
- Stills: `npx remotion bundle --out-dir="$TEMP/tb3/bundle"`, then
  `OFFSET=0 SCALE=0.5 node scripts/stills.cjs "$TEMP/tb3/bundle" TB3-Full "$TEMP/tb3/out" 120.5 121.0 …`
  (times = absolute voice seconds), then `bash scripts/sheets.sh "$TEMP/tb3/out" TB3-Full` tiles 2×3 contact
  sheets. Open and LOOK at every sheet. Add `GL=swangle` to render on the CPU if the GPU is busy.
- Render one sequence as a 4K segment (GPU auto-detected, NVENC):
  `node ../tools/render-parts.mjs TB3-S6 "Stories/03 How To Trick Your Brain/renders/v3/segments/TB3-S6-4K.mp4" --4k`
- Final film (after all 9 segments exist):
  1. Audio once for the whole film:
     `npx remotion render TB3-Full "Stories/03 How To Trick Your Brain/renders/v3/segments/full-audio.wav" --codec=wav`
  2. Join the 9 segment videos without re-encoding and add that audio. In `renders/v3/segments/` write
     `list.txt` with `file 'TB3-S1-4K.mp4'` … `file 'TB3-S9-4K.mp4'` (one per line), then:
     `ffmpeg -f concat -safe 0 -i list.txt -i full-audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -movflags +faststart "../How To Trick Your Brain-v3-4K.mp4"`
  3. Check with `ffprobe`: 3840×2160, 30 fps, audio present, duration ≈ 640.9 s.
     All segments must be encoded the same way (same machine and render path) for `-c:v copy` to work.
     If the join glitches, re-encode the join instead.

## 5. Your tasks, in order
1. S4: the eye-view start fix (see §2). Then re-check S4 and S5 with stills (a still every 2 s, plus every
   transition at 0/25/50/75/100 % and every join ±0.2 s). Fix what you find.
2. Build S6 from plan.md (Trick 2: Temptation Bundling).
3. Re-check S7, then build S8 (Trick 4: strategic laziness) and S9 (recap + ending) from plan.md and builder C's
   notes.
4. Check every join: frames at boundary −0.2 / 0 / +0.2 s for 116.6, 167.5, 271.3, 370.9, 472.2 and 575.7 must
   look continuous.
5. Dense crop sweep: a still every 1.5 s over the whole film (`SCALE=0.25`). Check every frame for edge crops,
   text over faces, black edges and dull or empty frames. Fix, re-check.
6. Render segments S4–S9 in 4K (one at a time), then the final assembly (§4). Output:
   `renders/v3/How To Trick Your Brain-v3-4K.mp4`.
7. Update `renders/v3/plan.md` (status) and report to the user: what each sequence shows, any decisions, the file
   path and its ffprobe result.
