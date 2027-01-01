# Dev Katha HQ — Story-to-Video Workflow

Hindi mythological katha videos for the YouTube channel **Dev Katha HQ** (@DevKathaHQ).
The user makes the scene images (3D cinematic CGI stills) in **Google Flow (Nano Banana 2)** from Claude's prompts, and runs the thumbnail portraits there too (`tools/THUMBNAILS.md`). Claude does everything else: the story, the prompts, the voiceover, the music, the SFX, the motion and name cards, the 4K render and the YouTube package.

Reference files in this folder:
- `DevKatha_wf.txt` (SceneForge V5.1): the rule book for **image prompts** (lock strings, Mode A/B, camera law, zero-text law, style suffix). This document **overrides** it where "Changes to SceneForge V5.1" (below) says so.
- `example-prompts.txt`: the user's approved lock strings, palette and scene prompts. **Copy its grammar exactly.**
- `Package.txt`: the user's package style. Its content goes into each story's `Package.md` (publisher format).
- `../brand/logo Transparent.png`: the channel logo (1024×1024, transparent corners), used as the video watermark.

No Shorts and no burned-in subtitles for this channel.

---

## Who does what

| Step | Who | Output |
|---|---|---|
| 0. Put the story in `Stories/<NN Title>/` (any file name) and say "start". **Folder names in English letters** (e.g. `02 Shiv Ne Zahar Kyon Piya`): Hindi folder names break Windows tools | User | |
| 1–7. Refine the story, micro-beats, characters, lock strings, palette, mode map, all prompts | Claude | `prompts.txt` |
| 8–10. Voiceover, music, SFX, video build with placeholder images | Claude (while the user does A) | `voiceover.*`, `music.mp3`, composition |
| A. Run the Flow extension on the story's prompts (images in 2K + the scene videos in 1080p); the helper server moves each download into the story's `media/` (images → `media/images/inbox/`, videos → `media/videos/scenes/`); leave the thumbnail portraits in Downloads; say "images ready" | User | |
| 11–13. Check the images, place the name cards, render 4K, write the package | Claude | `media/videos/<Title>-4K.mp4`, `Package.md` |

No approval stops between Claude's steps (repo rule). Claude runs steps 1–10 in one go and reports what it decided at the end. The user can still edit `prompts.txt` or `story-refined.txt` and ask for changes; only the affected parts are redone.

---

## Story folder

```
DevKathaHQ/Stories/02 Shiv Ne Zahar Kyon Piya/
  story.txt              the user's original story (never edited)
  story-refined.txt      the refined story = the exact narration text
  prompts.txt            everything for Google Flow (see step 7)
  script.txt             voiceover script: "## Scene N" + "SPEAKER: line"
  cast.json              one Azure voice per speaker
  voiceover.json/.srt    (the WAV is in media/audio/)
  vo-cache/              per-line cache (git-ignored)
  plan.md                decisions, effects map, name cards, status note (so work can resume after "stop")
  Package.md             YouTube package (publisher format, Package.txt style)
  media/                 EVERY media file (all projects, 2026-10-17):
    audio/               voiceover.wav, music.mp3 (background score)
    images/inbox/        the Flow image downloads (scene007__….jpg, moved here by tools/log_server.js)
    images/              scene1.png … sceneN.png (numbered + watermark removed by tools/prep_images.py, 2752×1536), 4k/
    images/originals/    the untouched Flow downloads, renamed scene7__<flow name>.jpeg
    images/order.csv     scene ↔ original file ↔ arrival time
    images/namecards/    the name cards from Flow
    images/community-post/  post1.png, post2.png (user, 1:1)
    images/thumbnails/   the 2 final thumbnails (JPG) + cutouts/
    videos/              <Title>-4K.mp4 (+ parts/, shorts/)
    videos/scenes/       scene7.mp4 … the Veo scene clips (1080p, 8 s) for the animated scenes; older takes in replaced/
```

---

## Step 1 — Refine the story (human touch)

- **Score first** with `tools/yt-skills/story-review` (Hindi hook scoring via `hookscore.py`, voice file `tools/yt-skills/voices/dev-katha-hq.md`): score the user's story, apply the fixes in this refine step, re-score, save `review.md`.
- Smooth the flow so it sounds like a storyteller speaking, not a summary read aloud: natural joins, varied sentence length, a hook at the start, a short jaikara + subscribe CTA at the end.
- **Don't change the katha**: no new events, gods, weapons, boons or dialogue that aren't in the original or its named source (Bhagavata Purana etc.). No filler lines ("मानो समय रुक गया").
- Write it to `story-refined.txt` and list the main changes in `plan.md`.
- From here on, the refined text is the "source text" for SceneForge's zero-hallucination law: every micro-beat is an exact piece of it, and the narration reads it word for word.

## Step 2 — Micro-beats (fewer, bigger than SceneForge)

Density follows the user's example (the Banasura opening paragraph = 8 scenes):
- **One beat = one picture = one clause or sentence**, usually **10–25 Hindi words** (about 5–10 s of narration). Never under 5 words.
- Split only when the picture changes (new place, person, action or emotion). A question and its "या…" answer can share a beat if it is one picture.
- Rough count: total words ÷ 15–18. A 10-minute katha (~1,400 words) ≈ 75–90 scenes.
- Format as SceneForge Step 1 (`Scene N: <exact text>`), plus the total and the longest beat.

## Step 3 — Characters and voices

- List characters as SceneForge Step 2 (`Name | Role | Gender`) with their forms (e.g. Krishna Dwarka king / Vishwaroop). Names in Hindi, as in `example-prompts.txt`.
- **Any character who speaks a line directly gets their own voice.** Quoted speech becomes that speaker's line in `script.txt`; "उसने कहा" around it stays with the narrator.

Voices (Azure, `tools/cast.mjs`, `"lang": "hi-IN"`):

| Speaker | Default voice | Notes |
|---|---|---|
| NARRATOR | `hi-IN-ArjunNeural` | user's choice; rate about −2 to 0 % |
| Male deity, deep and calm (Shiva, Vishnu) | `hi-IN-MadhurNeural`, pitch −6 % | |
| Male hero / young god (Krishna, Aniruddha) | `hi-IN-AaravNeural` or `hi-IN-RehaanNeural` | |
| Asura king, proud (Banasura, Ravana) | `hi-IN-KunalNeural`, pitch −8 %, rate +4 % | or a MAI voice with `angry`/`shouting` |
| Goddess / queen (Parvati, Rukmini) | `hi-IN-SwaraNeural` (`empathetic`) | |
| Young woman (Usha, Chitralekha) | `hi-IN-KavyaNeural` / `hi-IN-AartiNeural` | |
| Sage (Narada) | `hi-IN-Grant:MAI-Voice-2.1` or `hi-IN-AaravNeural`, pitch +4 % | |
| Child | `hi-IN-AnanyaNeural`, pitch +12 %, rate +8 % | pitch stays within ±12 % |

- The classic Hindi neural voices have **no emotion styles**; emotion comes from punctuation, rate and pitch. Where a character needs real anger, fear or a whisper, use a MAI voice (`hi-IN-Dhruv:MAI-Voice-2.1`, `hi-IN-Kavya:MAI-Voice-2.1`, `hi-IN-Priya:MAI-Voice-2.1` with `angry`, `determined`, `shouting`, `whispering`…). MAI voices give no word timings, which is fine here: the video only needs line timings. (Check that `cast.mjs` handles a line without word events the first time one is used.)
- Never the `sad` style (slow, robotic): `"styleMap": { "sad": "empathetic" }` or `"friendly"`. Aim for 140–160 words/min for the narrator; measure after generating.
- No two speakers on the same voice.

## Step 4 — Lock strings

SceneForge Step 3, in the exact form of `example-prompts.txt`: a register line, then one lock string per character/form, named in Hindi, with all 9 parts (starts "a high-quality stylized 3D cinematic CGI character of", age where known, height, stylized skin, hair, "with exactly N arms", stylized CGI garments, jewellery/weapons, expression, "clearly computer-generated, not photorealistic, not live-action"). Reuse a lock string from `example-prompts.txt` unchanged when the same character appears in a new story, so the channel's characters look the same across videos. Asuras look powerful and regal, never gory.

## Step 5 — Colour palette

Per story, chosen from its register, in the format of `example-prompts.txt` (Primary / Secondary / Accent with named colours). Claude also notes a hex for each in `plan.md`; these drive the name cards, title card and overlays. Bright and saturated, never dull.

## Step 6 — Mode map

Mostly B: **about 75 % B / 25 % A** (never under two-thirds B). Hook, title, identity-reveal, "do you know", climax and two-gods beats are always B. A is for place-only, crowd-only or one-action beats where a faded presence would invent something. Printed as `Scene N: B` lines plus the counts.

## How the files are made (tools)

- **Source files** (written by Claude, in the story folder): `characters.txt` (Hindi name, key, role, name-card title, lock string) and `scenes.txt` (sections with music moods; per scene: mode, angle, effects, SFX, name card, the exact narration lines by speaker, and the image description with `{key}` = full lock string, `[key]` = name only).
- `py -3.11 DevKathaHQ/tools/build_story.py "<story>"` → `story-refined.txt`, `script.txt`, `prompts.txt`, `scenes.json`. Lock strings and the style suffix are pasted in by the script, so they are always verbatim. Edit `scenes.txt` / `characters.txt`, never the generated files.
- `node ../tools/cast.mjs "Stories/<story>/script.txt"` (from `DevKathaHQ/`) → voiceover.
- `py -3.11 DevKathaHQ/tools/link_story.py "<story>" <slug>` → 4K copies of the images in `images/4k/`, hard links into `public/<slug>/`, and `assets.json`. Run again after images, music or cards change.
- The composition: `src/Katha/` (generic) + `src/stories/<slug>.ts` (imports the story's `scenes.json`, `voiceover.json`, `assets.json`) + an entry in `src/Root.tsx`. Preview with `npx remotion studio` from `DevKathaHQ/`.

## Step 7 — `prompts.txt` (one plain-text file, copy-paste ready)

Plain text, no markdown tables, a blank line between blocks (SceneForge copy law). Sections in this order:

1. `TITLE` — working title
2. `MICRO-BEATS` — `Scene N: <exact text>`
3. `CHARACTERS` — list
4. `STYLE + REGISTER` and `LOCK STRINGS`
5. `COLOUR PALETTE`
6. `MODE MAP`
7. `CHARACTER PROMPTS` — one reference-sheet prompt per character/form (full body, front three-quarter, plain neutral backdrop, 16:9, no text), so the user can make reference images in Flow first and use them as ingredients for consistent faces.
8. `SCENE PROMPTS` — every scene at once (no batches of 10), in the exact shape of `example-prompts.txt`:
   ```
   Scene 7
   Image: 3D animated cinematic CGI still, … full-bleed 16:9, locked <angle>, no zoom. <Mode B line or Mode A line>. Foreground hero is fully opaque, <Hindi name>: <full lock string>, <action and place from the beat>. Behind the hero, inside a swirling white-gold sky vortex, a giant faded semi-transparent <presence named in the beat>, sharp in detail but faded not blurred, <meaning>. <props>, volumetric god-rays. <full style suffix>
   ```
   - Mode A line: "single-plane scene, one hero plane only, no giant duplicate emanations".
   - The angle changes from scene to scene (SceneForge camera law).
   - Scenes where a name is written get "keep the bottom fifth of the frame calm" added automatically.
9. `COMMUNITY POST PROMPTS` — 2 images, **1:1**: post 1 = the story's emotional key image, post 2 = the climax or the two gods together. Same lock strings and style suffix, with "1:1 square composition" instead of "16:9 widescreen composition". No text in the image; the caption goes in `community-post/caption.txt` and in `Package.md`.
10. `THUMBNAIL PROMPTS` — **always the last section of `prompts.txt`, never a separate file** (user, 2026-10-20). Written by Claude after the YouTube research, following `../../tools/THUMBNAILS.md` (STRICT, user 2026-12-31): 3:4 portraits of the characters on a plain background, text-free, with the full lock strings, for 2 thumbnails for the one title (user, 2027-01-01) (`title.py`, thumbnail words never repeat the title). `build_story.py` keeps this section on rebuilds.

Thumbnail prompts only as item 10 says; the user runs them in Flow, Claude makes the 2 thumbnails.

### Scene animation — `Video:` prompts (user, 2026-10-19)

Stills alone get boring, so **50–60 % of the scenes are animated** in Flow with **Veo 3.1 Lite, 8 s** (~10 credits each; the user has 1,000 credits a month, so a 112-scene story is about 56–67 videos ≈ 560–670 credits). The rest stay stills with Remotion's camera moves.

- In `scenes.txt` an animated scene gets a `VID: <motion>` line after its `IMG:` line (`[key]` = Hindi name). `build_story.py` turns it into a `Video:` line under that scene's `Image:` prompt (fixed wording: "Animate the attached image … 8-second video with the Google Veo 3.1 Lite model … locked camera, no zoom … very minimal, gentle motion only: <motion>") and prints a note when the share is outside 50–60 %.
- **Which scenes**: the hook and title scenes, emotional peaks, close-ups of a god's face, the climax, and scenes with something that naturally moves (water, mist, smoke, the poison storm, fire, petals, hair and cloth in wind). Keep stills for explanation-heavy beats and very short scenes. Spread them out: at most 3 animated scenes in a row and at most 2 stills in a row.
- **How they move**: very minimal. Hair, jata, sashes and saree edges sway; slow breathing; a slow blink; a faint smile or softening of the eyes; glows pulse; mist, water, petals, embers, snow drift. **Never** walking, fighting, big gestures, lip movement or talking (the Hindi voiceover would not match), and no camera moves (Remotion adds those).
- **The extension** (`DevKathaHQ/extension/`, `🎬 Anim: ON`): after a scene's image is made and saved in 2K, it right-clicks that image → **Add to prompt**, sends the `Video:` prompt, waits for the video (up to 10 min), then right-clicks the video → Download → **1080p Upscaled** (~1 min) and checks the file arrived. A video that never appears stops the run instead of re-sending (credits). Downloads are named `Downloads/DevKathaHQ/<story>/scene007__….jpg` and `scene007-video__….mp4`, and the helper server (`tools/log_server.js`, started by `tools/start-flow-chrome.cmd`) moves each one into the story as it lands: images → `media/images/inbox/`, videos → `media/videos/scenes/scene7.mp4`, character sheets → `media/images/characters/`. If the server wasn't running, `py -3.11 DevKathaHQ/tools/flow_helper.py --story "<story>" --import-inbox --slug <slug>` moves what's left, runs `prep_images.py` and `link_story.py`. The live log is `logs/extension_live.log`, fresh on every Start (the previous run is kept as `extension_live.prev.log`). Jump `12v` restarts at scene 12's video step. Test story: `Stories/00 Sample Test` (3 scenes, 2 animated).

## Steps 8–10 — Audio and build (while the user makes images)

**Voiceover** — `script.txt` mirrors the micro-beats:
```
## Scene 7
NARRATOR: उसकी भक्ति इतनी गहरी थी कि जब महादेव तांडव करते, तो बाणासुर अपनी हज़ार भुजाओं से मृदंग बजाकर संगीत देता था.
## Scene 8
NARRATOR: उसकी इस भक्ति से खुश होकर भगवान शिव ने उसे एक वरदान मांगने को कहा.
SHIVA: माँगो बाणासुर, क्या वर चाहिए?        ← only if the story has the quote
```
`node ../tools/cast.mjs "Stories/<story>/script.txt"` (run from `DevKathaHQ/`) → `voiceover.wav/json/srt`. Every `## Scene N` is a section, so `voiceover.json` holds each scene's start and end. Gaps in `cast.json`: `line 0.30`, `section 0.45`, `lead 0.8`, `tail 3.0` (short pauses; the user dislikes long ones). `[[0.8]]` adds a deliberate pause before a reveal.

**Background music** — a new shared tool, `tools/kathamusic.py` (built on the first story, same idea as `kidsmusic.py`): a procedural devotional score with tanpura drone, bansuri melody, tabla/dhol, low strings and pads, and temple bells. Moods: `calm`, `bhakti`, `mystery`, `tension`, `battle`, `divine` (triumph). `plan.md` maps scene ranges to moods; the tool renders each part and crossfades them into one `music.mp3`, mixed quiet under the voice (and ducked under speech in Remotion).

**SFX** — about one cue every 2–4 s, chosen per scene. Reuse the shared library first (`bell`, `bowl`, `drone`, `shimmer`, `sparkle`, `boom`, `rumble`, `riser`, `whoosh`, `wind`, `fire`, `thud`…). Sounds a katha needs that the library lacks are added to `tools/synth.py` and saved to the **shared library** `BazingaReality/public/sfx` (`--to BazingaReality`, plain names, added to `SfxName`, hard-linked into each project's `public/sfx/`), never a story folder. First batch planned: `shankh` (conch), `damru`, `mridang`, `war-drums`, `arrow`, `chakra` (spinning whirr), `thunder`, `divine-hit`, `aura-hum`, `chains`, `crowd-war`, `ghungroo`.

**Video build** — `DevKathaHQ` becomes a Remotion project like the others (npm workspace, same `@remotion/*` version, 1920×1080 at 30 fps, rendered with `--scale=2` → 3840×2160).
- One generic composition `Katha` reads the story's `voiceover.json` and a `scenes.json` made from `plan.md` (effects, name cards, music moods), so each new story is mostly data, not new code.
- Scene N's image is on screen from its narration start to the next scene's start; cuts land on the voice.
- An animated scene keeps its still underneath and plays its Veo clip over it from the moment the scene shows, muted, under the same camera move. A scene longer than the clip slows it (never below 70 %); past that the clip fades into the still (the motion is minimal, so they look almost the same). `link_story.py` records each clip's length in `assets.json` (`videoDur`).
- Until images arrive, each scene shows a placeholder card (scene number + beat text) so timing, music and SFX can be checked early.

**Images (2752×1536)** — slightly wider than 16:9. Each one is upscaled once with ffmpeg (Lanczos + light sharpen) to 3870×2160 and centre-cropped to 3840×2160 (about 15 px lost per side, never anything important), saved in `public/<story>/` for the render. The originals in `images/` are never changed. That is a 1.4× upscale, so the 4K video is a little softer than true 4K art; camera moves stay small (scale ≤ 1.06) so it doesn't get worse.

## Step 11 — Effects, name cards, watermark

Chosen per scene in `plan.md` as an effects map (`Scene 7: push-in · embers · mridang`).
- **Camera**: slow push-in (default for B and emotional beats), pull-out (reveal, scale), pan left/right (journeys, armies), rise (monumental, towering gods), drift. No two neighbouring scenes get the same move.
- **Mode B scenes**: a gentle glow pulse in the vortex area + god-ray shimmer, so the faded presence feels alive.
- **Overlays**: god-rays, divine dust, embers, flower petals (blessings), mist/incense smoke, rain, lightning flash (anger/war), light shake on impacts, white flash on divine reveals and boons, heat shimmer for fire.
- **Transitions**: short crossfade by default; white flash for divine moments; dip to black between chapters.
- **Title card**: after the hook, the story title in Yatra One gold with a glow, ~3 s.
- **Character names**: the first time a character appears on screen (and the first time a new form appears, e.g. Neelkanth), their name is **written on in a handwritten brush-pen Devanagari style** (Kalam font, cream with a soft amber glow) at the bottom centre, with a short title line under it ("वासुकी" / "नागों के राजा"). It writes on left → right like a pen (~1.2 s), holds ~3 s with a gently breathing glow, then wipes off the same way. Drawn in code, so the spelling is always right and the user makes no extra images. The image prompts of those scenes ask Flow to keep the bottom fifth of the frame calm; after the images arrive Claude checks each one and moves the name (`card=<key>@top` or `@middle` in `scenes.txt`) if it would cover a face or hands. Other styles exist in `src/Katha/Cards.tsx` (`sweep`, `unfold`, `dust`) for image-based cards if ever wanted.
- **Watermark**: the round logo in the top-right corner, about 96 px of the 1080-px frame (192 px at 4K, drawn from the pre-sized `public/brand/logo-192.png` so it stays sharp), 95 % opacity, on every frame. Name cards and the title stay out of that corner.
- **End**: the last image held with "Like · Share · Subscribe" and the logo, synced to the CTA line.
- No subtitles on screen.
- A light colour grade keeps everything bright; the user's images are never darkened or desaturated.

## Step 12 — Image check and final render

When the user says "images ready":
0. Number and clean them: `py -3.11 DevKathaHQ/tools/prep_images.py "DevKathaHQ/Stories/<story>"` (from the repo root). It numbers `media/images/inbox/` by the extension's scene prefix (`scene007__…`; older takes of a scene go to `originals/older/`), or by arrival time for files without one, removes the Gemini sparkle (LaMa on detail, a smooth fill on plain sky, only the sparkle's own pixels are touched), saves `media/images/sceneN.png`, and moves the originals to `media/images/originals/`. `--dry-run` shows the order first. A regenerated image: put just that one in the inbox and run with `--as 12`. More images later: run again, numbering continues after the last scene. The count must equal the number of micro-beats; if not, show the user `order.csv` and fix the order before anything else.
1. Check every `sceneN.png` is there, 2752×1536 (or another ~16:9 size: handled the same way), and that none are missing or misnumbered. Look at a contact sheet for wrong characters, text in the image, borders or wrong arm counts, and tell the user which scene numbers to regenerate.
2. Place the name cards (see step 11), then one stills pass at low scale (a frame from each scene, tiled): effects, overlays and cards clear of faces, nothing cropped.
3. Final render on the GPU: `node ../tools/render-parts.mjs Katha-<Story> "Stories/<story>/media/videos/<Title>-4K.mp4" --4k --vo "Stories/<story>/voiceover.json"` (parts ≤ 2.5 min; after feedback re-render only the changed parts with `--only`).
4. `ffprobe` the result: 3840×2160, audio present, duration matches the voiceover.

## Step 13 — YouTube package (`Package.md`)

One `Package.md` per story, in the publisher format (`publisher/PACKAGE-FORMAT.md`), with the content and tone of `DevKathaHQ/Package.txt`:

- Header: `# PACKAGE — <Title>` and `channel: dev-katha-hq`.
- `## YOUTUBE · Video`: `file: media/videos/<Title>-4K.mp4`, `thumbnail: media/images/thumbnails/<recommended one>`, `made-for-kids: no`, `language: hi`, `category: Entertainment` (or Education), `ai-content: no` (stylized mythology is not realistic footage, so YouTube's label isn't needed).
- `## YOUTUBE · Titles`: the suggested title + the 7 alternates from the Package.txt style, `recommended: 1`. Each ≤ 100 characters.
- `## YOUTUBE · Description`: the Package.txt body: emoji header and hook lines, jaikaras, katha summary, key quotes, names/forms line, ⚡ topic list, Release Information (title, Dev Katha HQ, date, Hindi, genre, @DevKathaHQ), comment call, Like/Share/Subscribe, hashtags, keyword list, AI disclosure. ≤ 5,000 characters, no `<` or `>`, at most 15 hashtags.
- `## YOUTUBE · Tags`: the TAGS line (≤ 500 characters as YouTube counts them).
- `## YOUTUBE · Pinned Comment`: the Pinned Comment.
- `## YOUTUBE · Community Post`: `### Images` = `post1.png`, `post2.png`; `### Caption`; optional `### Poll`.
- `## EXTRAS · Comments`: the Comment block. `## EXTRAS · End Screen CTA`: the end-screen line.
- AI disclosure for katha: "यह वीडियो AI की सहायता से बनाया गया है — चित्र, आवाज़ और संपादन। कथा श्रीमद्भागवत पुराण और पौराणिक परंपराओं पर आधारित है।" (The template's "theories & studies … References" line belongs to the science channel.)

The publisher app lists `DevKathaHQ` as the library "Dev Katha HQ" (source id `dev-katha-hq`, Hindi, not made for kids) and reads each story's `Package.md`.

---

## Changes to SceneForge V5.1 (this doc wins)

1. **Story refinement is allowed** (step 1). Micro-beats are exact pieces of the *refined* story.
2. **Bigger beats**: 10–25 words, not 6–14 / max 16; count ≈ words ÷ 15–18.
3. **Mode map ~75 % B** (user: "mostly B"), still never under two-thirds.
4. **No step-by-step confirmations or batches of 10**: everything goes into one `prompts.txt`.
5. **Video prompts for 50–60 % of the scenes only** (Veo 3.1 Lite, 8 s, minimal motion; see "Scene animation" in step 7). Camera moves, effects, voice, music and SFX are made in Remotion.
6. Extra outputs: character reference prompts and 2 community-post prompts (1:1).
7. "No zoom" stays in the image prompts (a stable still); the video adds its own slow camera moves.
8. The only text in the video is added by Remotion: the title card, name cards and end CTA. The images stay text-free.

## Rules carried over from the repo

- Every upload is 4K (3840×2160).
- Bright colours; nothing cropped; no text over characters.
- Short pauses; no `sad` voice style; pitch shifts ≤ ±12 %.
- Media is never committed. New SFX go to the shared library.
- GPU render when NVENC works, else CPU (automatic).
- On "stop", leave a status note in the story's `plan.md`.
