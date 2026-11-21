# CucuAdventures — 2D vector story videos (Remotion)

Second YouTube channel: **English** kids' stories. **No Hindi here** (user, 2026-10-22) — Hindi mythology belongs to DevKathaHQ; the older Hindi samples in this folder are history only. Despite the folder name, the user switched from 3D to **flat 2D SVG vector art drawn in code** (2026-09-30). Don't build new Three.js scenes; the old 3D sample (`src/Shiva/`) is kept for reference only. 1920×1080 at 30 fps; render in 720p with `--scale=0.6667` (or `--720` flag in `render-parts.mjs`) per user override (2026-10-27; do NOT render in 4K).

## ⏸ PAUSED: Shorts and Pinterest pins (user, 2026-11-21)
**Long-form films only for now.** Don't make Shorts, Short covers, Pinterest pins, or the `## SHORT n` / Pinterest parts of `Package.md` for new stories. A Cucu story is delivered as: film + thumbnails + `Package.md` (long-form section and extras only). The Shorts and Pinterest rules below are kept for when the user turns them back on. Don't restart them until the user says so.

## Kids channel: "Cucu Adventures" — watermark on every kids video
- Every kids video from The Little Red Hen onward (films, all aspect variants, shorts) carries the channel logo as a watermark, top-left. The older samples (Ganesh-Race, Ganesh-Race-V2, Meeku-Kitten) stay without it, as the user asked. In `src/Root.tsx`, wrap the component: `const MyFilmW = withWatermark(MyFilm)` from `src/brand/Watermark.tsx`, and use `MyFilmW` in the `<Composition>`. Never register a kids video without it.
- Logo: `Stories/cucu transparent png.png` (original) → `Stories/cucu-logo-watermark.png` (trimmed) → hard link `public/brand/cucu-logo.png`. Size and opacity are set in `WATERMARK` (68 px of a 1080-px short side, 22 px margin, 90%; the user found 112 px too big), so 16:9 and 9:16 match.
- Keep on-screen counters and badges out of the top-left corner. In 9:16, overlays start below `VERTICAL.safeTop`.
- Videos rendered before the watermark existed: render `Cucu-Watermark-H` / `-V` as a transparent PNG at the video's scale and stamp it with ffmpeg `overlay=0:0` (audio copied).
- Thumbnails and Pinterest pins are designed separately and don't get the watermark.
- ⏸ *Paused 2026-11-21 (see top).* **Pinterest pins for every story** (from 2026-10-05): 3 pins, each showing **one moral of the story** in big type with the story's own characters and set, **2:3 at exactly 1000×1500 PNG**, saved to `Stories/<story>/media/images/pinterest/pin1.png … pin3.png` (from story 5; stories 2–3 still use `pinterest-pin/`). Build them with `src/brand/PinFrame.tsx` (`PIN_VIEW`, `PinMoral`, `PinFooter`) in the story's `Pins.tsx`, registered as `<Story>-Pin1…3`; examples: `src/LastDrop/Pins.tsx`, `src/GoldenGoose/Pins.tsx`. Nothing cropped: characters stand clear of the moral text and the footer.
- **No YouTube community posts for Cucu Adventures** (2026-10-15): made-for-kids channels can't post to the Community tab, so packages have no community-post section or images.
- Each story's YouTube package is `Stories/<story>/Package.md` (`channel: cucu-adventures`, made for kids), written in the fixed headings of `publisher/PACKAGE-FORMAT.md` so the publisher app can read it (while Shorts/pins are paused: long-form section + extras only, no SHORT or Pinterest sections): one `## SHORT n · <file name>` section per short (YouTube title + description, Instagram and TikTok captions; **every Instagram caption is 1,900–2,100 characters**: hook line, the moment and the moral, questions for parents and kids, "full story on YouTube, link in bio", 20–30 hashtags — details in `publisher/PACKAGE-FORMAT.md`), everything else (comments, replies, keyword map, Pinterest) under `## EXTRAS · …`. Template: `Stories/2 The Goose With The Golden Eggs/Package.md`.

## House style for 2D stories
`src/GaneshRace/` (composition `Ganesh-Race`, story `Stories/s8-ganesh-race/`) is the agreed style. Build new 2D stories from it:
bright sky, meadow and lotus, a smiling sun, round chibi characters with a warm brown outline, springy pop-in motion (`pop`, `backOut`), and plenty of SFX.
Its parts are reusable: `theme.ts` (colours, easing, `blink`), `shapes.tsx` (`Limb`, `Eye`, `Sparkle`, `Heart`, `MangoArt`, gradients), `Background.tsx`, `Parents.tsx` (Shiva, Parvati), `Ganesha.tsx` (Ganesha, Mouse), `Kartikeya.tsx` (Kartikeya on his peacock).
`src/GaneshRaceV2/` is the same film with self-coloured outlines (`ink()` in its `theme.ts` gives each fill a deeper shade of itself).
Avoid realistic, thin-line or all-dark 2D: the user rejected that look (`src/GaneshRaceAdult/`). `src/Neelkanth/` holds five style samples of one adult script (cartoon, 3D, shadow puppet, miniature, clothed stick figures).
- **Every story gets its own environment design** (sky, sun, clouds, hills, trees, buildings, ground): don't reuse the previous story's world. **Outlines are thin and self-coloured** (a deeper shade of each fill, like `Little-Red-Hen-SelfOutline`; `ol()` in `src/GoldenGoose/cast.tsx`), not the thick brown ink line.
- Studio for one story only: give it its own entry (e.g. `src/goose.ts` → `npx remotion studio src/goose.ts`) so the Studio lists just that story.

Side-on characters (hen, chick, duck) show **one eye** with the beak at the front edge of the head; front-facing ones show two eyes with the nose/beak centred.

## References
- `src/GoldenGoose/` — "The Goose with the Golden Eggs" (`Golden-Goose-Part1` …; story `Stories/2 The Goose With The Golden Eggs/`, status in its `plan.md`): ~17 min English multi-voice kids' film, built and reviewed in parts. Jack (front-facing farmer, `cast.tsx`), Goldie (side-on goose), chickens, goats; farm + barn interior in `world.tsx`; its own `stage.tsx` on top of the Red Hen camera/layers.
- `src/RedHen/` — "The Little Red Hen and the Golden Wheat" (`Little-Red-Hen`, `-NoOutline`, `-SelfOutline`; story `Stories/1 THE LITTLE RED HEN/`): a 10 min English multi-voice kids' film in the house style.
  - `cast.tsx` (hen, chick, pig, duck, cat, owl with one shared `Pose`; outline style `ink`/`none`/`self` via `LineCtx`), `stage.tsx` (auto acting: blink, lip-sync, look-at-speaker, emotion from the line's style; camera, parallax, `ViewCtx` for 16:9 or native 9:16), `world.tsx` (farm map, sky/time of day, wheat field, kitchen), `props.tsx`, `timing.ts` (`L(id, speaker)` / `W(id, word)` from `voiceover.json`), `sfx.ts`.
  - `Shorts.tsx` — 9:16 shorts (`Red-Hen-Short-*`) drawn natively for a tall frame (VERTICAL view: camera pulled back, `safeTop` kept clear for the hook line), word-by-word captions, end call to action.
- `src/Meeku/` — "Meeku, the Rainy Day Kitten" (composition `Meeku-Kitten`, story folder `Stories/story2/`): a 57 s English kids' story in the flat-cartoon style of the user's sample images (`Stories/story2/sample*.jpeg`). Reusable pieces:
  - `Kitten.tsx` — poseable tabby (stand/lie/held, walk, hop, moods, meow mouth, wet + shiver, drinking dip).
  - `Riya.tsx` — front-facing girl (stand/hold/reach/sit, walk/run, faces, lip-sync `talk`, bundle/lap slots).
  - `kit.tsx` — keyframe camera (`camAt`/`Cam`), blink, `talkAt` (mouth from voiceover word timings), hearts, clouds, rain, iris wipe.
  - `timeline.ts` — generated from the voiceover JSON.
- `src/VectorSample/` — 30 s Kailash scene (Shri Yantra, Mahadev silhouette, parallax ridges, gold title): the mythology vector look.

## Workflow
0. **Story review first** (`tools/yt-skills/story-review`, kids rules in `tools/yt-skills/voices/cucu-adventures.md`): score, rewrite, re-score, save `review.md`; the edited script becomes `Story Script.txt`.
1. Script → voiceover (see the root `CLAUDE.md` for voices). Multi-character stories: `tools/cast.mjs` (one Azure voice per character from the story's `cast.json`, styles per line, per-line cache) or `tools/dialogue.mjs`. Text goes in `Stories/<story>/`, the WAV in `Stories/<story>/media/audio/` (the tools do this).
1b. **Look sheet, then wait for the user's OK** (from story 5, 2026-10-14): render `Stories/<story>/media/images/preview/` — `cast-sheet.png` (every character on a name card in one view), `<lead>-poses.png`, one `set-0N-<name>.png` per set with characters in it, and `sets-overview.png` (ffmpeg tile). Pattern: `src/Pumpkin/castSheet.tsx` (its own `registerRoot`; `npx remotion still src/Pumpkin/castSheet.tsx PK-Cast <out.png> --frame=15`). Build scenes in the main session, never with parallel builder agents (token cost).
1c. **Scene plan: continuous, dynamic scenes, no hard cuts** (user, 2026-10-26; the BazingaReality Story 08 way, see "Continuous scenes" below). Before building, write in `plan.md` the story's few **wide sets** (each place one world wider than the frame, e.g. 3000–8000 px, holding every house/tree/prop and character the beats need from the start), the **camera path** through each set, and **how every change of place happens** (camera travel or a portal transition). The look sheet (1b) shows these wide sets, not single-frame backdrops.
2. Time every action and the camera to the voiceover's line/word timings (`voiceover.json`), so a regenerated voiceover re-syncs the film.
3. SFX: reuse the shared library (`public/sfx/`, see Media). Missing sounds → synthesise them into the shared library (see Media). Animal speakers (a goose's honks) can be a cast.json `sfx` voice in `tools/cast.mjs`. Background music: `python ../tools/kidsmusic.py --seconds <n> --out Stories/<story>/media/audio/music.mp3`.
4. Check with `npx tsc --noEmit` and `npx eslint src`, then a **dense stills check before every render: one frame every ~3 s across the whole part** (`node ld-stills.mjs <dir> 0.3 <secs…> --entry src/<story>.ts --comp <Comp>`), looking for overlaps (a character standing on/behind another, overlay layers landing on the wrong face), crops at the edges, and bubbles off-screen or covering someone. **After moving any character, re-check every shot it appears in**, and put holds between camera keys so a move can't pass through a bad framing. Fix, re-check the fixed frames, then render. (2026-10-14: a sparse check let the Mayor stand on a pumpkin and a pumpkin's eyes land on his face.)
5. **Film parts render straight to 4K** (`node ../tools/render-parts.mjs <Comp> <out>-4K.mp4 --4k --gpu`, user 2026-11-11 — no 720p review copies), QC each part, then wait for the user's command before the next part. Long videos always in parts (see Commands).

## Continuous scenes (every story from Story 7, user 2026-10-26)
Scenes flow on from the same location instead of cutting to a new picture, and they stay dynamic: the camera is always going somewhere. Reference: BazingaReality Story 08 (`BazingaReality/src/Aware/lib/view.tsx`, `transitions.tsx`, `places.tsx`, any `part*/ch*.tsx`) and the pattern write-up `BazingaReality/src/TrickBrain3/README.md`.
- **Wide sets**: each place is one big world (e.g. a village 6000 px wide with the straw, stick and brick houses side by side; a forest path; a house cut away to show its rooms). Everything the beats need is in the set from the start; characters walk between spots instead of popping into a new scene.
- **Camera inside a place**: still shots and cuts, see "Camera = film editing" below (user, 2026-10-26; replaces the earlier glide/follow camera).
- **No hard cuts between PLACES** (cuts between shots of the same place are the normal editing, see Camera = film editing). A change of place is either a camera move through the set (walk the characters there) or a portal transition: dive through a window or door into the room, out through a window, into a picture/book/mirror/thought cloud (`ScreenThrough`), a colour wipe where a prop swells into a flat colour and the next set grows out of it (`MatchFill`), or day→night/season changes played on the same set. Copy `view.tsx` + `transitions.tsx` from `BazingaReality/src/Aware/lib/` into `CucuAdventures/src/scene/` the first time (projects never import each other's code) and reuse it for every story after.
- **Boundary contract**: the last frame of one sequence = the first frame of the next (same camera, props, poses), and a part ends on a frame the next part starts from. Check stills on both sides of every join and in the middle of every transition.
- **Crops after the camera**: every character, bubble, title and counter stays ≥ 60 px inside the frame at that moment's zoom (`inView` / `keepInView`); nothing half-cut in held shots.
- **Distinct places, not one long strip** (user, 2026-10-26, Three Little Pigs: a single wide strip "looks like a long beach"): build each location as its own place (own sky/hills/layout, parallax layers) and join them with a zoom-in → zoom-out transition (see Camera rules). **Change place every ~2–3 minutes**, never every few seconds; inside a place the story is told in still shots with cuts (Camera = film editing). Pattern: `src/Pigs/valley.tsx` + `src/Pigs/cam.tsx`.
- **Travel + focus on the speaker** (user, 2026-11-10, Story 8 on, "the way we made Stories 8, 9, 10"): the next place is reached by the camera TRAVELLING on from the current one (characters walk, the camera goes with them through the in-between scenery), and whenever a character talks the camera focuses on that character. This replaces the zoom-through for changes of place below.
- **Camera = film editing** (user, 2026-10-26): a scene is built from STILL SHOTS of the same place joined by CUTS — a wide shot showing everyone; when a character talks (or does what the narrator describes) CUT to that character's own shot (medium/close, everyone else fully in or fully out); the narrator cuts back to the wide shot. **Never pan, track or follow.** A zoom in/out only when the story needs it (a push-in on a sneeze build-up, a pull-out for a big reveal). **A change of place** = a 0.9 s zoom-through: the old place pushes straight in to its centre (no sideways slide) and dips to a soft white, the new place comes out of the white settling from a slight zoom (never a long dive into an empty spot, never two scenes ghosted on top of each other — the user rejected both). Characters big (~45–55 % of frame height in wide shots). Helpers: `frameOn`, `holdKeys`, `wordAt` (cut on a spoken word) in `src/Pigs/cam.tsx` / `timing.ts`; example `src/Pigs/Sample.tsx`.
- **Characters must stand out from the background**: every character gets a soft white rim (SVG dilate filter, see Pigs `PopDefs`) and strong self-coloured outlines (a ~0.5 shade of the fill, ~3.4 px); near ground fresh green, soft background outlines (`olBg`); no big pink/orange/lavender areas behind the cast.
- **Backgrounds stay bright and solid, never dull** (user, 2026-10-27, Pigs: "props in the background are dull and blurred"): no semi-transparent far trees or hills, only a light haze mix (≤ 0.22). Separation comes from the character rim, not from washing out the scenery.
- **Shorts**: each Short is ONE continuous set built for the vertical frame (not the 16:9 set sideways), opening on the whole set and travelling through it; the Shorts rules below (spoken hook, big text, captions in clear slots) still apply.

Fonts: `@remotion/google-fonts` — YatraOne (Hindi titles), TiroDevanagariHindi (Hindi text), Baloo2 (kids' English titles).
In dialogue stories characters may lip-sync (the BazingaReality "characters never talk" rule doesn't apply here).

## Media
- **Every media file of a story lives in `Stories/<story>/media/`** (all projects, user 2026-10-17, so clean-ups are easy and the publisher finds everything): `media/videos/` (film, `parts/`, `shorts/`), `media/images/` (`thumbnails/`, `community-post/`, `preview/`, `shorts/`, `pinterest/`), `media/audio/` (voiceover WAV, music, full mix, `parts/`, `shorts/<short>/`). Text (scripts, `cast.json`, `voiceover.json`/`.srt`, `plan.md`, `Package.md`, `.sh`) stays at the story root; `vo-cache/` stays too. The voice tools already write their WAV to `media/audio/`; `python -X utf8 ../tools/organize-media.py "Stories/<story>"` moves anything stray and fixes paths.
- `public/` is the folder `staticFile()` reads; put **hard links** there (e.g. `public/redhen/`), never copies, junctions or symlinks (Remotion's bundler can't copy those on Windows without Developer Mode).
- **Every new sound effect goes into the shared library** (`python ../tools/synth.py <sound> --to BazingaReality`, plain names, add them to `SfxName` in `BazingaReality/src/ExtremeWealth/lib/sfx.tsx`), never into a story folder, so every project can use it.
- **Use the level-matched SFX in films** (2026-10-15, after the Pumpkin film's inaudible bell): the raw library peaks anywhere from -38 dB to -2 dB, and Remotion's volume can't go above 1, so quiet sounds vanish under the voice. `python -X utf8 ../tools/sfxnorm.py --link CucuAdventures` builds `BazingaReality/public/sfx/norm/*.mp3` (every sound at -14 dB peak, git-ignored, rebuilt only when a source changes) and hard-links it into `public/sfx/norm/`; films play `sfx/norm/<name>.mp3` (see `src/Boo/Film.tsx`), so a cue's `vol` means the same for every sound. Re-run it after adding sounds to the library.
- `public/sfx/` holds hard links to the shared library in `BazingaReality/public/sfx/`. After adding sounds to `BazingaReality`, link the new ones too:
  `New-Item -ItemType HardLink -Path public\sfx\<name>.mp3 -Target ..\BazingaReality\public\sfx\<name>.mp3` (PowerShell, from `CucuAdventures/`).
- Media files are git-ignored (so is `vo-cache/`); story scripts, `cast.json` and `voiceover.json` (the code imports it) are committed.

## Commands (from `CucuAdventures/`)
| Task | Command |
|---|---|
| Preview | `npx remotion studio` |
| Check | `npx tsc --noEmit` and `npx eslint src` |
| Render long videos in 720p | `node ../tools/render-parts.mjs <CompId> Stories/<id>/media/videos/<Name>-720p.mp4 --720 --vo Stories/<id>/voiceover.json` — parts of ≤ 2.5 min cut on scene boundaries, kept in `media/videos/parts/`; after a fix re-render only those with `--only 2,4`; `--list` to preview the cuts; `--4k` only if user explicitly asks |
| Render a clip/sample in 720p | `npx remotion render <CompId> Stories/<id>/media/videos/<Name>-720p.mp4 --scale=0.6667 --crf=20 --gl=angle` |

Packages are installed only at the repo root: `npm install <pkg>@4.0.530 --save-exact -w CucuAdventures`. Keep every `@remotion/*` package on the same version.
The Remotion agent skills (`npx remotion skills add`) live in `.agents/skills` and `.claude/skills`. Re-run that command after a fresh clone.

## Quality checklist for every story (the user's rules, learned on the Goose story, 2026-10-05)
Build every new story to these from the start, and check each one before rendering the final. Reference implementation: `src/GoldenGoose/`.

**Look**
- **Its own setup**: a new environment design (sky, sun, clouds, hills, trees, buildings, ground) for every story; never reuse the previous story's world.
- **Reuse characters we've already built, under the same names** (user, 2026-11-11, Story 9; replaces the old "new lead every story" rule for this channel): when the user's refs show a character we already have (e.g. Story 8's Pebble the turtle, Queen Rosie the bee, Ollie the owl, Bramble the squirrel in `src/Ants/cast.tsx`), reuse that component and that name, so stories follow on from each other; draw only the genuinely new characters. Keep reusable characters in a shared module, not inside one story's folder.
- **Sets follow the user's scene reference images** (user, 2026-11-11): when the story folder has scene refs (`media/images/refs/sets/`), build each place to look like its ref, widened into a travelling set.
- **Bright, cheerful colours, never dull**: saturated, kid-friendly palettes. If a palette comes out muted, add a grade like the Goose's (`src/GoldenGoose/grade.ts`: CSS `saturate(1.28) contrast(1.06) brightness(1.03)` = ffmpeg `eq=saturation=1.28:contrast=1.06:brightness=0.015:gamma=1.02`).
- **Thin self-coloured outlines** on everything (`ol()` in `src/GoldenGoose/cast.tsx`; near-white fills get a warm grey line).
- **Thoughts, memories and dreams are in full colour**: never greyscale, sepia or faded "old photo" looks, and drawn *above* any night/darkness overlay so they stay bright.
- **Nothing is cropped**: characters, props (eggs, coins…), thought clouds, comic words and titles stay fully inside the frame with a margin (~60 px) in both 16:9 and 9:16. Check the frame edges in every stills pass.
- **No overlapping or ghosted text**: several thoughts/words sit side by side as solid clouds; never stacked, faded copies.
- **Sets feel full and lush, never empty** (2026-10-14, Pumpkin story): gardens and meadows get bushes, flower clumps and plants in the gaps (`Bush`, `Flowers`, `GardenDecor` in `src/Pumpkin/world.tsx`), kept behind or between characters. **Glows are strong**: a bright core, a big halo and a pool of light on the ground, not a faint tint.
- **Buildings stand straight** (no leaning/skewed walls; the user found them ugly, 2026-10-14). **Nothing covers a character's eyes**: masks, hats and hair sit behind or around the eyes, never across them.
- **Believable, complete clothes** for every character (e.g. a proper buttoned waistcoat, shirt collar, belt), not loose shapes.

**Voice**
- **Natural pace, never a slow robot**: never use Azure's `sad` speaking style. Keep `(sad)` in the script (it drives the sad acting) but set `"styleMap": { "sad": "friendly" }` on every voice in `cast.json`. After generating, measure words per minute per speaker/style: aim for ~140–160 wpm for the narrator and fix anything slower. Avoid long runs of tiny sentences ("Not one. Not two.") — join them with commas.
- **Background music stays well under the voice** (user, 2026-11-18: "bgm is very high"): about -27 dB under the voice during speech and -20 dB between lines (-21/-14 was still too loud); measure it in every mix (the pop-up mixer `popup/engine/mix.py` prints "music vs voice").
- **Every film ends with a fade-out** (2026-10-15): after the last spoken line, ~2 s fade to black of the picture *and* the watermark, with the voice, music and every SFX fading on the same curve (`EndBlack` + `endFade` in `src/Pumpkin/Film.tsx`).
- **Made for kids = no comments**: never ask viewers to comment; the ending asks them to **subscribe** (on screen and in the narration).

**Shorts** — ⏸ *PAUSED 2026-11-21: long-form only; rules kept for later.* (new approach from 2026-10-15: the old film-clip Shorts got ~0 views while the films got 1.3–1.8k; plan + reasons in `Stories/5 the Little Pumpkin/shorts-plan.md`, code in `src/Pumpkin/Shorts.tsx`)
- Pick 5 standalone moments (yt-shorts skill), **35–45 s** each, ending on a line that loops back into the start.
- **A NEW spoken hook from frame 0** (narrator, generated with `tools/cast.mjs` from a small hooks script), scored with `hookscore.py`: **STRONG (≥ 72) only**, facts from the story only (no invented numbers). The pattern that scores: "you" early, a real number as a digit, a name, what is at risk ("before Halloween is lost"), a question.
- **Motion at frame 0**: 1.6 s of the payoff under the hook, then the scene leading in (music only) until the hook ends, then the moment with the film's own sound. No fade-in, no title card.
- **Big on-screen text for the first 2 s** (different words from the hook), then word-by-word captions; **join-in bubbles** (count with me, say it with me, guess) — kids answer the screen.
- Native vertical framing with its own camera per Short: characters big (zoom ~1.5–2.2) and every character fully in or fully out; text boxes go where nobody stands (`textTop`).
- Audio note: Remotion's `volume` callback counts frames from where that audio starts playing, not from the file start — offset spans must add their own start time.
- 4K (2160×3840), each with its **own thumbnail/cover design**.
- The **hook title pops in at the start, stays ~4 s, then disappears** (`HOOK_OUT`/`HOOK_END` in `src/GoldenGoose/Shorts.tsx`); captions start after it.
- **Captions never cover characters or important props**: run `node ../tools/caption-slots.mjs src/<story>.ts <ShortId> <out.json> '{"n":<index>}'` before rendering; each caption chunk takes the clearest of four slots (bottom preferred). Wrap every new key prop with `important()` from `src/GoldenGoose/hide.tsx` so it is measured.
- **No speaker names** above captions — only the spoken words.

**Deliverables and rendering**
- Deliverables while Shorts/pins are paused: **film + thumbnails + Package.md** only.
- Film and Shorts in 4K, thumbnails 8K PNG only; corrected files **replace** the old ones (no `-old` or `-v2` copies kept once approved).
- **Use the GPU** (RTX 3050 laptop): `node ../tools/render-parts.mjs <Comp> <out.mp4> --4k --gpu [--grade "<ffmpeg vf>"] --vo <voiceover.json>` (frames drawn with `--gl=angle`, encoded with NVENC through Remotion's bundled ffmpeg; the system ffmpeg needs NVIDIA driver ≥ 610). Shorts: frames with `--sequence --image-format=jpeg --jpeg-quality=95 --scale=2 --gl=angle`, then NVENC. Examples: `Stories/2 The Goose With The Golden Eggs/brighten-all.sh`, `fix-round3.sh`.
- Background jobs stop at 2 h: split long renders with `--only`, and keep going until everything is delivered.

**Final check before delivering** (one stills pass + ffprobe): colours bright · nothing cropped at the edges · no text over characters · thoughts in colour · voice pace measured · every file 4K (thumbnails 8K) with sound.
