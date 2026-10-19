# DevKathaHQ — Hindi katha videos for the Dev Katha HQ channel

- **Read `WORKFLOW.md` first**: it is the full story → prompts → voiceover → video → package workflow.
- `DevKatha_wf.txt` (SceneForge V5.1) is the rule book for image prompts. `WORKFLOW.md` → "Changes to SceneForge V5.1" overrides it.
- `example-prompts.txt` holds the approved lock strings and scene prompts: copy their grammar.
- `Package.txt` (this folder) is the style reference; each story gets a `Package.md` in the publisher format (`channel: dev-katha-hq`).
- No Shorts, no on-screen subtitles; the user makes the thumbnails. Name cards show each character the first time they appear. Logo watermark: `logo Transparent.png`.
- **No painted light rays** (user, 2026-10-19): the Flow images already have their own god-rays, and the rotating ray overlay looked like streaks over every scene. No automatic Mode-B glow either; a soft glow only where a scene's `fx` lists `glow`.
- **Name cards stay well inside the frame**: the second line ends ~150 px above the bottom edge. If a character stands in the centre, use a `left-*`/`right-*` slot (`card=key@right-low` in `scenes.txt`).
- Stories live in `Stories/<NN Title>/`, folder names in English letters (Hindi names break Windows tools; if the user names one in Hindi, rename it). The user makes the scene images in Google Flow (Nano Banana 2) and downloads them in scene order into `media/images/inbox/`; `prep_images.py` numbers them by arrival and removes the Gemini watermark → `media/images/sceneN.png` (originals kept in `media/images/originals/`). **Every media file of a story lives in its `media/` folder** (audio/, images/, videos/; all projects, 2026-10-17); text files stay at the story root.
- Shared tools are in `../tools/` (`cast.mjs` voiceover, `synth.py` SFX → shared library `exp_vids/public/sfx`, `render-parts.mjs`). The root `CLAUDE.md` rules (4K uploads, no approval stops, short pauses, no `sad` voice, media never committed) apply here too.
