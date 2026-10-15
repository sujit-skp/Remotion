# exp_vids — stick-figure explainer videos (Remotion)

2D hand-drawn stick-figure explainer videos for YouTube, built from a voiceover. **2D only** — no 3D in this project.
Finished stories: `src/WhenYouDie/` (02) and `src/ExtremeWealthV2/` (01, rebuilt) — the references for the current style. `src/ExtremeWealth/` is the old fast-cut version of 01 (its `lib/` is still the shared library).
Start a new story with the prompt in `../START-PROMPT-2D.txt`.

## Inputs for a story (one folder per story)
New stories live in `Stories/<NN> <Story Name>/` and **all of that story's media stays in that folder** (script, voiceover WAV + JSON/SRT, timing tables, plan, renders). When Remotion needs a file under `public/` (e.g. the voice for `staticFile`), hard-link it there (`New-Item -ItemType HardLink`) instead of copying. Older stories used `out/<NN><StoryName>/`, which contains:
- The voiceover — one WAV, or several numbered WAVs in `Audio/` (join them losslessly with ffmpeg concat, check the seam, save to `public/audio/<story>-voice.wav`)
- `Story Script.txt` — the script (sections may only be separated by blank lines; take all wording from here)
- A timestamp file (SRT from speech-to-text) — use it for timing only; its wording has errors

If the user gives only a script, generate the voiceover with Azure first: format the script into one beat per line with delivery tags (`[quiet intensity] …`), show it, ask which voice (the user's three: `en-US-Andrew:DragonHDLatestNeural`, `en-US-AndrewMultilingualNeural`, `en-US-Steffan:DragonHDLatestNeural`), then run `node ../tools/tts.mjs --file <script> --voice <id> --wav --out <story folder>/vo`. Its `.json` has exact word timings, so no SRT or `align-words` step is needed.

## Who builds what (since 2026-10-09)
The user saves this Claude account's limit for office coding. **Claude does the creative front; Google Antigravity does the heavy build.**
- Claude: story-review → voiceover → storyboard (every beat and every transition designed, as in `Stories/03 How To Trick Your Brain/renders/v3/plan.md`) → `HANDOFF.md` in the story's render folder (status, rules, commands, ordered tasks; model: `renders/v3/HANDOFF.md` of story 03) → after AG finishes, a cheap verification (ffprobe + 1–2 tiled frame grabs from the final video, joins ±0.2 s). Fixes go back to AG as a short prompt.
- Antigravity: builds the sequences, stills checks, the dense crop sweep, 4K renders, final assembly.
- Use a fresh Claude session per story. No parallel builder agents here unless the user asks.

## Before building (decide, don't ask)
**Length: every film runs 10–15 minutes** (user, 2026-10-09). If the edited script is shorter (~1,600 words ≈ 10 min at 160 wpm), expand it during story-review with real, cited research before the voiceover.
**Look approval gate** (the one approval stop, 2026-10-09): before building scenes, render a look sheet to `Stories/<story>/preview/` — a cast sheet (every character, pattern `src/WhyIgnoring/castSheet.tsx`) and one still per set with the characters in it — show it to the user and wait for their OK. Nothing is built or rendered before that OK.
The user does not want approval stops: make these decisions yourself from the style rules, record them in `Stories/<story>/plan.md`, build through to the finished render, and report at the end. (Still ask which voice for a new English voiceover, and ask only when genuinely blocked, e.g. a real-world sound that can't be synthesised.)
0. **Story review first** (`tools/yt-skills/story-review`): score the script (hook + retention checks), rewrite it, re-score, save `review.md`, then format the edited script for the voiceover.
1. Plan: parts (~1.5–2.5 min each, cut in a pause between sentences), cast (reuse vs new), background mood per section, storyboard for Part 1.
2. SFX: build the cue plan from the files **already in `public/sfx`**. When nothing existing works, first try `python ../tools/synth.py <sound> --to exp_vids` (`--list` shows the types: pops, whooshes, dings, shimmers, risers, booms, heartbeat, ticks, wind, roar, meow, rain…); it writes `<sound>-synth*.mp3` at library level. Tell the user which files you added. Ask the user for a file only for real-world sounds synthesis can't do (animals, vehicles, glass, crowds), 1–2 at most. The user dislikes long shopping lists.
3. Resolve open questions with sensible defaults (tone, sensitive labels/numbers, real people, title) and note them in plan.md.

## Style rules (agreed with the user)
- **Continuous sequences, not cuts.** One set per sequence (~8–25 s), about 6–8 hard cuts per minute at most. Move between beats with the `Shot` keyframe camera (zoom/pan), walk-ins, crossfades and zoom-throughs (e.g. into a lamp → white flash → tunnel). Frequent cuts "tire the eye" — the user rejected a 23-scene, 89-second part.
- **Big characters**: leads at Figure scale ~1.5–1.9, never cut off at the frame edge.
- New visual beats land on the exact spoken words (labels pop, props enter, expressions change).
- Colourful backgrounds that change mood per section (never plain white).
- **No subtitles.** Short labels only: chapter banners, names, key terms. Speech bubbles for short quoted lines are fine.
- **Background music: none.** The user decided (2026-10-09, story 04) no music bed: voice + SFX only. Don't ask per story; add music only if the user asks (ukulele/marimba kids bed rejected for this channel; if ever added, the ducking pattern is in `src/TrickBrain/v2/music.tsx`: 0.06 under speech / 0.12 in pauses; voice ≈ −23 LUFS).
- Keep the camera inside the set: at zoom `z`, the focus x must stay within `[W/2/z − 80, W − W/2/z + 80]` (same for y) or a black strip shows.
- Labels must not cover faces; check every still for overlaps.
- **Crops are judged on screen, after the camera**: a label inside the set can still be cut off when the camera is zoomed (story 03 v2: a "×10" title cut at the top edge at 0:28). Keep every label/title/stamp ≥ 60 px inside the frame at the zoom it's seen at, and before the final render do a dense stills sweep (one still every ~1.5 s, scale 0.25, 4×4 contact sheets) of the whole film.
- Serious stories: calm, awed tone with gentle humour; no comedy stings.
- Recurring cast (`ExtremeWealth/lib/Figure.tsx`): Everyman (blue cap), Billionaire, Yes-men, Scientist (lab coat), Brain mascot. `Figure` also supports `hair` (short/long/bun), `outfit` gown/scrubs, `hat="surgical"`, `mask`, `ghost` (soul tail), expressions `asleep`/`blissful`.
- Real people appear as plain stick figures with a name tag — no likenesses.
- **Calm scenes, not noisy**: only the props a beat needs (2–4 per set) on simple walls/skies; no wallpaper patterns, rows of objects or decorative clutter (user, 2026-10-13).
- **Adult characters (audience 25+)**: ~4 heads tall, small dot eyes + eyebrows, no kid blush/bows/pigtails; women in fitted dresses, men in collared shirts. Arms come out from UNDER the sleeve and both arms are always visible. **Thin black outlines (~2 px on screen)** on characters and props. Reference: `src/WhyIgnoring/lib/Toon.tsx`.
- **Readable labels**: every `<text>` in a scene gets `stroke="none"` (an inherited outline smudges the letters), ≥ ~30 px at 1080p, dark text on a light label panel; glows and light cones get no outline either. Men must read as men in every era (Stone-Age men: hide top + trousers, not a dress-like tunic).
- **Eye-pleasing, colour-blind-friendlier palette** (`src/WhyIgnoring/lib/palette.ts`): warm muted-bright colours; never carry meaning with red vs green alone — use blue vs orange plus a shape (✓/✗).
- **Own setup per story**: every story gets its own newly designed sets/environments (not reused sets from earlier stories, not generic dark rooms); bright and detailed.
- **Fresh lead per story**: define the story's lead in `src/<Story>/lib/cast.tsx` as a `Figure` wrapper with its own shirt colour, hair and accessories (story 03 used `Hero`: teal shirt `#12a39a`, messy brown hair, round glasses). Don't reuse Everyman or a previous lead; the Brain mascot and Scientist may recur.
- **Characters never talk**: no `talking` mouth animation on any Figure or Brain — the narrator is the only voice. Characters react with expressions and poses instead.

## Code layout
- `src/ExtremeWealth/lib/` — shared library: `theme.ts`, `draw.tsx` (Stage, Cam, Title, Bubble, Stamp, ChapterTag, Sparkle…), `Figure.tsx`, `Brain.tsx`, `backgrounds*.tsx`, `props*.tsx`, `sfx.tsx`. Keep changes backward compatible (optional props only).
- `src/ExtremeWealth/Timeline.tsx` — plays scenes + voice + SFX for a time window; pass `voice="audio/<file>.wav"` per story.
- `src/WhenYouDie/lib/` — reusable pieces from story 02: `camera.tsx` (`Shot`, `camAt`, `ease`), `hospital.tsx` (ER room, bed, `Patient`, `HeartMonitor`, `Medic`, OR table), `spirit.tsx` (`Soul`, `Glow`, `BeingOfLight`, `Tunnel`, `LightRealm`, `StarSky`, `GlowDoor`), `icons.tsx`, `props*.tsx`.
- Per story: `src/<Story>/voice.ts`, `partN/` (scene files + `index.tsx` with `PARTN_START/END`, `PARTN_SCENES` in absolute seconds, `PARTN_SFX`), `Full.tsx` (all parts, for the audio mix). Register `<ID>-PartN` and `<ID>-Full` in `src/Root.tsx` inside `RemotionRoot` (the current story). Finished stories live in `ArchiveCompositions`, hidden from the Studio sidebar unless `SHOW_ARCHIVE = true`; when a story is finished, move its compositions there.

## Timing
- Azure voiceovers (`tools/tts.mjs`) come with a `.json` of exact word start/end times — use it directly.
- For a user-supplied voiceover, the SRT only times whole lines. Run `node scripts/align-words.cjs <file.srt> <voice.wav> <tmpDir>` → `words.txt` (start time per word) and `sentences.txt` (start–end per sentence). It spreads each line over its words and snaps to real pauses (`silencedetect`); accuracy is about ±0.3 s. Where the SRT puts punctuation in the wrong place, check the loudness envelope and fix by hand.
- Sequence and part boundaries go in the pauses between sentences.

## Sound effects
- Files in `public/sfx/*.mp3` (copies grouped in `public/sfx/category/`, keep new files copied there too). The user pre-mixes them; **no volume presets** — play at file level. Use a cue's `gain` only for a single moment, e.g. when a new file is much louder than the voice (check with `volumedetect`; the voice averages about −24 dB). Use `len` to stop long files before the next beat.
- **Light sounds often, heavy sounds rarely** (user, 2026-10-13, after watching story 03 on YouTube): soft UI-like cues — pings, dings, ticks, clicks, pops, soft whooshes, swipes, notification blips — can run at the full density. Heavy or alarming sounds (alarms, sirens, `siren-synth`, `tension-riser`, `slam*`, `glass-shatter`, `roar*`, `boom`, `thunder*`, `heartbeat`, `beep-monitor`, `flatline`, `buzzer-wrong`, `record-scratch`) felt like too much: use at most one every ~30–45 s, only on a key story beat, never back to back.
- Density: the user wants plenty of sound — roughly one cue every 1.5–2 s, each on an on-screen event (pop-in → pop/pop-small, slides → swipe, impacts/stamps → slam, reveals → ding/heavenly-shimmer, camera moves → whoosh/whoosh-soft, writing → marker). Too few cues felt empty; confirm with the user if unsure.
- **Variants**: when a sound has variants (`name`, `name1`, `name2` — e.g. `heavenly-shimmer*`, `notification*`), rotate them across the whole story so the same file never plays twice in a row. Every everyday sound now has synthesised siblings (`pop`, `pop-small`, `click`, `whoosh`, `whoosh-soft`, `swipe`, `ding`, `slam` → `<name>-synth`, `-synth1`, `-synth2`, level-matched with `tools/synth.py --match`); cues just name the original and the rotation spreads them over the family. When a story leans on another sound a lot, generate siblings the same way (`python ../tools/synth.py <sound> --variants 3 --match <original> --to exp_vids`) and add the family. Do it in code: list the family in `VARIANT_GROUPS` (sfx.tsx) and pass all of the story's cues through `rotateVariants()` once (see `src/TrickBrain/compositions.tsx`), then give each part its window of the rotated list.
- Un-mixed files that arrive much louder than their siblings get a per-file level in `FILE_LEVEL` (sfx.tsx) matched to the sibling's mean; remove the entry once the user re-mixes the file.
- New SFX names must be added to `SfxName` (and `MAX_LENGTH` if long) in `ExtremeWealth/lib/sfx.tsx`.

## Workflow
1. Read script + timestamps, compute word times, plan (see "Before building").
2. Build part by part. For each part: `npx tsc --noEmit` (ignore old `src/WealthBuilder` errors), `npx eslint src/<Story>`, then render **stills across every sequence** (several per sequence, including mid-transition frames), tile them into contact sheets, fix overlaps/cut-offs/black edges, re-check.
   - Fast stills: `npx remotion bundle --out-dir=<tmp>/bundle` once, then `OFFSET=<PARTN_START> node scripts/stills.cjs <tmp>/bundle <CompId> <outDir> t1 t2 …` (absolute seconds), then `bash scripts/sheets.sh <outDir> <CompId>` to tile them into contact sheets and view those images. To check one part before it is in `Root.tsx`, bundle a small `partN/entry.tsx` that calls `registerRoot` with just that composition.
3. Render each finished part **directly in 4K** (no 1080p previews), one render at a time (building the next part meanwhile is fine). A ~2-min part takes ~20–30 min. Renders go to `Stories/<story>/renders/`.
4. Final compile: render the full audio (`npx remotion render <ID>-Full <story>/renders/full-audio.wav --codec=wav`), then join the part MP4s with ffmpeg concat (`-c:v copy`) and mux the full audio (`-c:a aac -b:a 320k`).
5. SFX-only changes: re-render the full audio and re-mux (~5 min); no picture re-render needed.

## Large jobs
- Parts are independent, so several parts can be built in parallel (e.g. one sub-agent per 2 parts, each in its own `partN/` folder, not touching `Root.tsx`); then review, register and render them.
- Queue 4K renders one after another in a background script; join at the end.

## 4K render command (top quality)
```
npx remotion render <CompId> out/<Story>/renders/<Name>-4K.mp4 --scale=2 --image-format=png --crf=12 --x264-preset=slow --color-space=bt709 --audio-bitrate=320k
```
The MP4 only appears when the render finishes. System ffmpeg (WinGet) has the full filter set; Remotion's bundled ffmpeg does not. ffmpeg `drawtext` needs `fontfile='C\:/Windows/Fonts/arial.ttf'` on this machine.

## Channel: Bazinga Reality
Tagline: "Real science. Ridiculous drawings." Logos and banner are Remotion stills in `src/TrickBrain/branding.tsx` (`BR-Logo-Burst`, `BR-Logo-Brain`, `BR-Banner`, banner title inside YouTube's 1546x423 safe area); exports are in `Stories/03 How To Trick Your Brain/branding/`.

**Thumbnails per video** (in the story's `thumbnails/` folder): at least 4, designed at 1920x1080, rendered with `--scale=4 --frame=15` to 8K PNG (frame 0 catches characters mid-blink; still comps are 30 frames long). Keep **only the 8K PNGs** in `thumbnails/`: no JPG or smaller copies (YouTube accepts thumbnails up to 50 MB, so the 8K PNG is uploaded directly). Rules: one big emotion, 3–4 words, high contrast, nothing important bottom-right (timestamp). **Channel branding on every thumbnail** (the user's design, 2026-10-09): the channel logo (`BR - logo transparent.png`, no background, straight on the thumbnail) top-left and a gold "4K" badge top-right. Register each thumbnail comp as `component={branded(MyThumb)}` (`src/branding/ChannelBadges.tsx`) and keep the title and the characters clear of both top corners.

**Every story ships a full YouTube package**: make all of these as part of the pipeline once the video is rendered, without being asked. Use story 03 as the template for format and length.
1. **Thumbnails**: as above (8K PNG only).
2. **`Package.md`** in the story folder, in the fixed headings of `publisher/PACKAGE-FORMAT.md` (`channel: bazinga-reality`, a `## YOUTUBE · Video` block naming the full render and the upload JPG thumbnail) so the publisher app can read it, with: 4 titles (under 60 characters); a description of 3500–4000 characters (hashtags first, hook, timestamps, a breakdown by section, citations, then the channel's call to action as the last line, word for word: *"Subscribe to Bazinga Reality for real science and ridiculous drawings every week."*). **No AI disclaimer in the description** and `ai-content: no` in `## YOUTUBE · Video` (user decision 2026-10-14: our videos are original cartoon/vector animation, which YouTube's synthetic-content label doesn't require, and a disclaimer pushes viewers away). A one-line "for education, not medical advice" note is fine where the topic needs it; tags (under 500 characters); 20 comments (5 one-line, 10 two-line, 5 three-line, casual viewer voice with emojis); 20 two-line replies. If the story has Shorts, each `## SHORT n` section's Instagram caption is **1,900–2,100 characters** (structure in `publisher/PACKAGE-FORMAT.md`).
3. **Community post**: 4 images at 1:1 in the story's `community-post/` folder, designed at 1080x1080 and rendered with `--scale=2 --frame=15` to 2160x2160 PNG. They are a swipeable carousel: card 1 is the hook, cards 2–3 are key takeaways, card 4 is a takeaway plus "Full video on the channel now ▶". Each card has a big title, the story's characters, a one-line caption strip, a "BAZINGA REALITY" tag and an n/4 marker (pattern: `src/TrickBrain/community.tsx`, comps `TB-Post1–4`). At the end of the package file, add a "YouTube Community Post" section with the image order, a ready-to-paste caption (hook, the tricks/points with emojis, a question for the comments, a pointer to the full video, hashtags) and an optional follow-up poll.

## Story status
- 01 Extreme Wealth (`src/ExtremeWealthV2/`), 02 When You Die (`src/WhenYouDie/`): finished.
- 03 How To Trick Your Brain (`src/TrickBrain/`): full 4K render done (`Stories/03 How To Trick Your Brain/renders/How To Trick Your Brain-FULL-4K.mp4`, 10:34); waiting for the user's change requests. To apply changes: edit scenes, delete only the affected part MP4s, rerun `renders/render-all.sh` (skips parts that exist), re-mux. SFX-only changes need only the full-audio render + mux. Check `render-log.txt` first. Story 03 keeps its own frozen `STORY03_GROUPS` for SFX rotation.
