# Remotion video projects

- `exp_vids/` — 2D stick-figure explainer videos for the YouTube channel **Bazinga Reality** (the main project). **Read `exp_vids/CLAUDE.md` before doing any work there** — it holds the full style contract and workflow.
- `CucuAdventures/` — second channel (**Cucu Adventures**; the folder was called `myth3d` before 2026-10-04): Hindu mythology videos in Hindi, now made in **flat 2D SVG vector** style (not 3D), plus kids'-story samples. **Read `CucuAdventures/CLAUDE.md` before working there.** Never put this work in `exp_vids`.

- `tools/` — shared by every project. Keys go in `Remotion/.env` (git-ignored); never print or commit them.
  - `tts.mjs` — Azure (default) / ElevenLabs voiceover → WAV/MP3 + word-timing JSON + SRT.
  - `dialogue.mjs` — multi-voice dialogue: script lines `SPEAKER: [tag] text` with `@SPEAKER <voice>` cast lines → one WAV + per-line/word timings (for lip sync) + SRT.
  - `voiceover.mjs` — whole Hindi story → one expressive WAV.
  - `cast.mjs` — multi-voice story voiceover: `SPEAKER (style): line` script + the story's `cast.json` (one Azure voice per character, groups like `ALL`) → one WAV + per-line/word timings + SRT, with a per-line cache (`vo-cache/`, git-ignored). A speaker can be an animal sound instead of a voice (cast.json `sfx`, e.g. Goldie the goose: one library honk per word).
  - `kidsmusic.py` — procedural cheerful background music for kids' stories (ukulele, marimba, bass, shaker; loops cleanly) → MP3.
  - `render-parts.mjs` — render long videos in parts of ≤ 2.5 min (cut on scene boundaries), re-render only changed parts, join with the audio rendered once.
  - `caption-slots.mjs` — measures, per frame of a vertical Short, where the characters and key props are (renders it plain and masked at 0.2 scale on the GPU, diffs them) so captions can move to the clearest slot.
  - `synth.py` — procedural sound effects (`--list` shows them; includes pops, whooshes, dings, shimmers, wind, roar, meow, purr, rain, goose honks, rooster, cluck, goat bleat, gold clink, door creak, tractor…). New sounds always go into the shared library `exp_vids/public/sfx` (`--to exp_vids`), never a story folder.
- `publisher/` — local video publishing platform (npm workspace; React + Tailwind UI, Fastify + `node:sqlite` server in TypeScript run directly by Node 24). `npm run publisher` → http://localhost:4000. Scans the library folders (`publisher/data/settings.json`: exp_vids, CucuAdventures) on every start and watches them, matches each video with its story's `Package.md` (format: `publisher/PACKAGE-FORMAT.md`), and shows YouTube / Instagram / TikTok buttons per video. Phase 1 (library + YouTube review panel + "+ Add") is built but the user wants more phase-1 changes before phase 2 (Google sign-in), phase 3 the upload engine — see `publisher/README.md`. The user wants it polished enough to sell to clients later. Don't commit it until the user has tested it.
- **One shared `node_modules`** at the repo root (npm workspaces: `exp_vids`, `CucuAdventures`, `tools`). Run `npm install` only at the root, never inside a project; to add a package use `npm install <pkg> -w <project>`. Keep the Remotion packages on the same version in every project.

Media (voiceovers, renders, images) is not in git; each person keeps their own. Only `exp_vids/public/sfx/*.mp3` (the shared sound library) is committed.
Run Claude Code from inside the project folder you're working on (e.g. `exp_vids/`), and start a new 2D explainer story with `START-PROMPT-2D.txt`.

## How the user wants to work (all projects)
- **No approval stops.** Decide from the style rules and sensible defaults, run the pipeline end to end (plan → voiceover → build → stills check → render), report decisions at the end. Only exceptions: ask which voice for a new English narrator, and ask when genuinely blocked (a missing input, a real-world sound that can't be synthesised).
- **Be quick on samples/tests.** Build, do one stills check, render at 720p (`--scale=0.6667 --image-format=jpeg`) or 480p, deliver. 4K top-quality flags are for finals only. Don't do repeated review rounds for a short sample.
- **Story media lives in the story's folder**: `<project>/Stories/<story>/` holds the script, voiceover WAV + JSON + SRT, generated SFX, plan and renders. When Remotion needs a file under `public/`, hard-link it (`ln -f` in Git Bash, or `New-Item -ItemType HardLink`) instead of copying.
- **Every video meant for upload is 4K, always** — the film, its Shorts/Reels/TikToks and any other aspect variant, on every channel and platform (16:9 → 3840×2160, 9:16 → 2160×3840: 1080-px comps rendered with `--scale=2`). Before delivering, check each file with `ffprobe` and re-render anything below 4K. 720p/480p is only for samples and tests. Thumbnails are 8K PNG only (`--scale=4`); never keep lower-resolution or JPG copies.
- **Nothing is ever cropped** (characters, props, thought bubbles, titles, captions stay inside the frame with a margin), **colours are bright, never dull**, and **text never sits over characters**. Check frame edges and overlaps in every stills pass. Full checklist for the kids films: `CucuAdventures/CLAUDE.md` → "Quality checklist for every story".
- **GPU or CPU is picked per machine**: `tools/render-parts.mjs` checks whether NVENC works (it encodes `tools/nvenc-probe.jpg`). On the RTX 3050 laptop it uses the GPU path (Chrome `--gl=angle` + NVENC, ~2.5–3× faster, ~20–40% bigger files); on a laptop without an NVIDIA GPU it falls back to the CPU (x264) automatically. `--cpu` forces the CPU. Story render scripts (e.g. `render-all.sh`) do the same check.
- **Re-render only what changed** after feedback.
- **Fresh look per video**: each new story gets its own lead-character design; don't reuse the same lead every time.
- **Git**: commit and push directly on `main` (solo repo, no feature branches). Stage only code, docs and package files — never media or keys. Commit only when the user asks.
- The user watches their usage limit and may say "stop" mid-job; leave a short status note (e.g. in the story's `plan.md`) so work can resume.

## Voiceovers
- **English narrator**: format the script first (one beat per line, each with a delivery tag such as `[calm wonder]`, `[quiet intensity]`, `[playful]`, `[warm encouragement]`; tags are in `tools/tts.mjs` `TAGS`), show it, then ask which of the user's three approved voices: `en-US-Andrew:DragonHDLatestNeural` (andrew-hd, warm storyteller — the usual pick), `en-US-AndrewMultilingualNeural` (andrew-neural), `en-US-Steffan:DragonHDLatestNeural` (steffan-hd, crisp). Output uncompressed WAV (`--wav`).
- Keep pauses short: the defaults (`--gap 350`, `--para-gap 600` ms). The user dislikes long pauses.
- **Never a slow, robotic voice**: don't use Azure's `sad` style (it drops to ~90–120 words/min and sounds like a slow robot). In `cast.json` map it away with `"styleMap": { "sad": "friendly" }`; after generating, measure words/min per style and keep narration around 140–160. Keep pitch shifts within about ±12% (bigger shifts sound robotic); choose a naturally higher or lower voice instead.
- **Multi-voice stories** (`tools/dialogue.mjs`): narrator Andrew HD; a child girl = `en-US-AnaNeural`; an adult woman = `en-US-Ava:DragonHDLatestNeural`. `node ../tools/tts.mjs --voices --locale en-US` lists the rest.
- **Hindi**: Azure `hi-IN-MadhurNeural` (default), `hi-IN-ArjunNeural`, `hi-IN-SwaraNeural` (female storyteller). Child voice trick: `hi-IN-AnanyaNeural --pitch "+18%" --rate "+8%"`. The MAI voices (Dhruv/Kavya/Priya) give no word timings.
- ElevenLabs (`--engine eleven`) is a free plan (~10 min/month, non-commercial). Don't suggest rotating multiple free accounts (breaks their terms).
