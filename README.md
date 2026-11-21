# Remotion video projects

Code for AI-assisted YouTube videos made with [Remotion](https://www.remotion.dev/) (React → MP4) and [Claude Code](https://claude.com/claude-code).

| Folder | What it is |
|---|---|
| `BazingaReality/` | 2D hand-drawn stick-figure explainer videos built from a voiceover (e.g. *When You Die*, *The Dark Psychology of Extreme Wealth*) |
| `CucuAdventures/` | Cucu Adventures channel: 2D vector stories (kids, Hindi mythology) |

Videos, voiceovers and images are **not** in the repo — only code and the small sound-effect library (`BazingaReality/public/sfx`).

## One-time setup (Windows)

1. Install **Node.js 20+** — https://nodejs.org
2. Install **Git** — https://git-scm.com
3. Install a full **ffmpeg** build (needed for timings, contact sheets and the final join):
   `winget install Gyan.FFmpeg` (then open a new terminal; `ffmpeg -version` should work)
4. Install **Claude Code** — https://claude.com/claude-code (terminal or the VS Code extension)
5. Clone and install:
   ```
   git clone https://github.com/sujit-skp/Remotion.git
   cd Remotion
   npm install
   ```
   Run `npm install` **at the repo root only** — all projects share one `node_modules` there (npm workspaces).
   Add a package to one project with `npm install <pkg> -w BazingaReality` (or `-w CucuAdventures`).
5b. For the shared voice and sound tools: install **Python 3** and run `python -m pip install numpy`,
   then create `Remotion/.env` with your own keys (this file is git-ignored):
   ```
   AZURE_SPEECH_KEY=...
   AZURE_SPEECH_REGION=eastus
   ELEVENLABS_API_KEY=...        (optional)
   ```
6. Check it runs: `npx remotion studio` → opens http://localhost:3000 with all compositions.
   (Existing stories need their voiceover in `BazingaReality/public/audio/` to play sound — those files aren't in git.)

## Making a new video with Claude

1. Create a folder `BazingaReality/out/<NN><StoryName>/` (e.g. `out/03BlackHoles/`) containing:
   - `Story Script.txt` — the narration script (headings like `## 1. HOOK` help)
   - the voiceover — a WAV (or several numbered WAVs in an `Audio/` subfolder)
   - a timestamps file — an SRT from any speech-to-text tool (only timing is used; wording comes from the script)
2. Open Claude Code **in the `BazingaReality` folder** and paste the prompt from [`START-PROMPT-2D.txt`](START-PROMPT-2D.txt), filling in your folder and file names.
3. Claude replies with a plan (parts, cast, backgrounds, storyboard, sound effects). Approve or adjust it.
4. Claude builds part by part. Watch each part in the Studio (`npx remotion studio`) and give feedback with timestamps.
5. Ask for the final render: every part in 4K, then one joined `…-FULL-4K.mp4` in `out/<Story>/renders/`.

Everything Claude needs to know about the style (continuous camera-driven scenes, big characters, no subtitles/music, plenty of sound effects, 4K settings) is written in [`BazingaReality/CLAUDE.md`](BazingaReality/CLAUDE.md), so it follows the same approach automatically.

## Useful commands (from `BazingaReality/`)

| Task | Command |
|---|---|
| Preview | `npx remotion studio` |
| Type-check | `npx tsc --noEmit` |
| Word timings from SRT + voice | `node scripts/align-words.cjs <file.srt> <voice.wav> <outDir>` |
| Render one part in top-quality 4K | `npx remotion render <CompId> out/<Story>/renders/<Name>-4K.mp4 --scale=2 --image-format=png --crf=12 --x264-preset=slow --color-space=bt709 --audio-bitrate=320k` |

## Shared tools (`tools/`)

| Task | Command (run from a project folder) |
|---|---|
| Voiceover from a tagged script (`[calm wonder] line…`) | `node ../tools/tts.mjs --file script.txt --voice en-US-Andrew:DragonHDLatestNeural --wav --out <folder>/vo` |
| List voices | `node ../tools/tts.mjs --voices --locale en-US` |
| Hindi story → one voiceover WAV | `node ../tools/voiceover.mjs "Stories/story1/<story>.txt"` |
| List synthetic sound effects | `python ../tools/synth.py --list` |
| Generate a sound effect into a project | `python ../tools/synth.py whoosh --variants 3 --to BazingaReality` |

`tts.mjs` writes the audio plus a `.json` with exact word timings and an `.srt`. `synth.py` writes files at the same quiet level as the existing library (and copies them into `BazingaReality/public/sfx/category/`).

## Adding sound effects

Drop `.mp3` files into `BazingaReality/public/sfx/`, add the name to `SfxName` in `BazingaReality/src/ExtremeWealth/lib/sfx.tsx`, and commit them so everyone has the same library. Keep them pre-mixed quietly (about −25 to −50 dB average) so they sit under the voice.
