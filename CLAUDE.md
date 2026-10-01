# Remotion video projects

- `exp_vids/` — 2D stick-figure explainer videos for YouTube (the main project). **Read `exp_vids/CLAUDE.md` before doing any work there** — it holds the full style contract and workflow.
- `myth3d/` — a separate 3D (Three.js) project for Hindu mythology videos in Hindi. Keep 3D work there, never in `exp_vids`.

- `tools/` — shared by every project: `tts.mjs` (Azure / ElevenLabs voiceover → WAV/MP3 + word-timing JSON + SRT), `voiceover.mjs` (whole Hindi story → one expressive WAV), `synth.py` (procedural sound effects, `--list` shows them). Keys go in `Remotion/.env` (git-ignored); never print or commit them.
- **One shared `node_modules`** at the repo root (npm workspaces: `exp_vids`, `myth3d`, `tools`). Run `npm install` only at the root, never inside a project; to add a package use `npm install <pkg> -w <project>`. Keep the Remotion packages on the same version in every project.

Media (voiceovers, renders, images) is not in git; each person keeps their own. Only `exp_vids/public/sfx/*.mp3` (the shared sound library) is committed.
Run Claude Code from inside the project folder you're working on (e.g. `exp_vids/`), and start a new story with `START-PROMPT-2D.txt`.
