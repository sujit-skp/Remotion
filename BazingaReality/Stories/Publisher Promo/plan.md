# Publisher promo ad — plan and status

Goal: a ~1 min launch ad for our Publisher app (publisher/), in the style of the NullMotion showcase
"SaaS · Launch sequence" (GitProjects/NullMotion/NullMotion/showcase): soft gradient background, kinetic type,
clay pills with cursor clicks, real app screens on tilted cards, logo end card. Hook → problem → reveal → features → end card.

- Script: `voiceover script.txt` (Andrew HD, `tools/tts.mjs --wav`), 53.2 s, 111 words, no zero-length words.
  Every claim matches publisher/README.md + code: library scan + watch, Package.md metadata, YouTube private uploads,
  8 MB resumable chunks that resume after a restart (server/uploads/engine.ts), Schedule Shorts (one every N days),
  YouTube / Instagram / Facebook / TikTok panels, local server, encrypted tokens (server/secrets.ts).
- Screens: real Publisher screenshots (Playwright + Edge, 1600×1000 @2x) in `media/images/screens/`, hard-linked
  into `BazingaReality/public/promo/`.
- Music: `scripts/admusic.py` (py -3.11) → `media/audio/music.wav`, 120 bpm, drop on "Meet Publisher" (16.6 s),
  final hit on "Publisher." (50.0 s). Ducked to 0.16 under speech, 0.26 in pauses, 0.5 after the last word.
- SFX: shared `public/sfx/norm` light/move/big pools, rotated so no file repeats within ~30 s.
- Code: `BazingaReality/src/PublisherPromo/` with its own entry (not in the Bazinga Root):
  `npx remotion render src/PublisherPromo/entry.tsx PublisherPromo "<out.mp4>"`.

## Status (2026-10-28)
- v1 rendered: `media/videos/Publisher Promo-1080p.mp4` — 1920×1080, 30 fps, AAC, 57.0 s, -22.7 LUFS.
- Checked: tsc + eslint clean; 24-still contact sheets + full-size frames at 1.9, 2.6, 36.95, 49.4 s.
- Not done yet: 4K render, vertical (9:16) cut for Reels/Shorts, thumbnail — waiting for the user's feedback on v1.
