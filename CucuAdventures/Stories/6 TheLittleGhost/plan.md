# Boo, the Little Ghost Who Was Afraid of the Dark — status

## Done (2026-10-15)
- **Story review**: 70 → 88/100, hook 36 → 94 STRONG (review.md). The user's blueprint stays untouched in TheLittleGhost.md; the edited script is Story Script.txt (138 spoken lines, 9 sections).
- **Voiceover**: `node ../tools/cast.mjs "Stories/6 TheLittleGhost/Story Script.txt"` (cast.json) → voiceover.json/srt + media/audio/voiceover.wav (moved there; a re-run writes voiceover.wav into the story root again, so move it and re-link public/boo/voiceover.wav). **17:33**.
  Returning voices as in episode 1; **Boo = en-US-GuyNeural +12% pitch, −2% rate** (new); GHOSTS = Jenny + Jane + Brian. `sad` → `friendly` everywhere. Narrator 159 wpm, Boo 132 wpm; a few short lines ~200 wpm (excited, fine).
- **Music**: media/audio/music.mp3 (kidsmusic.py, 1058 s, bpm 96, key 2, seed 66; episode 1 was bpm 100, key 5).
- **Shorts hooks**: shorts/Shorts Hooks.txt → shorts/voiceover.json + media/audio/shorts-hooks/voiceover.wav (84, 74, 75, 86, 82). Plan: shorts-plan.md.
- **Package.md**: titles (title.py 98 ×4), description, tags, 5 Shorts (YouTube/Instagram 1,900–2,100 chars/TikTok), keywords, thumbnails list, 3 Pinterest pins, release plan, comments/replies. Chapter times are from the voiceover; re-check them after the render.
- **Look sheet** (media/images/preview/): cast-sheet, boo-poses, props, set-01…10, sets-overview. Code: src/Boo/{theme,cast,world,sets,castSheet}.tsx; Studio entry `npx remotion studio src/boo.ts`.
  Re-render a still: `npx remotion still src/Boo/castSheet.tsx BOO-Cast|BOO-Boo|BOO-Props|BOO-Set1..10 <out.png> --frame=15 --gl=angle`
- public/boo/: hard links to voiceover.wav, music.mp3, shorts-hooks.wav.
- The returning cast is imported from src/Pumpkin/cast.tsx (Eye and Mouth are now exported from it for Boo's face; no visual change to episode 1).

## Look sheet approved (2026-10-15). Film BUILT — all 11 parts, each dense-stills-checked and fixed (2026-10-16)
- Code: src/Boo/{timing,kit,cues,Film,Root}.tsx + scenes/Part1,2,3,5,7,8,10,11.tsx (sections 3, 4, 6 are one continuous scene
  each, rendered as two parts). Registered in src/Root.tsx (Boo, Boo-Part1…11); Studio: `npx remotion studio src/boo.ts`.
- Parts (s): 1 0–95.5 · 2 –196.0 · 3 –274.6 · 4 –357.1 · 5 –437.5 · 6 –527.8 · 7 –671.9 · 8 –751.1 · 9 –844.1 · 10 –977.0 · 11 –1053.0
- Sound: films now play the LEVEL-MATCHED library `public/sfx/norm/` (tools/sfxnorm.py, every sound at -14 dB peak), so no cue
  gets lost under the voice (the Pumpkin bell lesson). New shared sounds: owl-synth, crunch-synth(1,2) (tools/synth.py).
- Fixes found by the stills checks (all fixed): half-cut characters at frame edges (reframed every close-up), Boo over Tickles'
  face, the cape/kettle/witch hat over faces, Boo over the Mayor's hat, Hiccup's kettle into Bella, a wind effect that never
  stopped (bump() > 0 bug), "3…" popping early (the narrator says "count to three" first), murky forest (lightened).

## RENDER STATUS (4K, GPU) — `bash "Stories/6 TheLittleGhost/render-all.sh" <parts…>` from CucuAdventures/
- Done 2026-10-16: ALL 11 parts rendered and verified (3840×2160 + audio) in media/videos/parts/Boo-PartN-4K.mp4. Waiting for the user to review them.
- Next: after the user confirms, run `bash "Stories/6 TheLittleGhost/render-all.sh" join` (fixes first: FORCE=1 ... N).
- Then: `bash "Stories/6 TheLittleGhost/render-all.sh" 8 9 10 11`. **Do NOT join until the user has reviewed every part and says so** (user, 2026-10-16); then `... join` → media/videos/Boo the Little Ghost Who Was Afraid of the Dark-4K.mp4
  (the script skips parts that exist; FORCE=1 to redo one after a fix). Background jobs stop at 2 h: ≤ 5 parts per run.

## After the film
- Shorts (5, 4K 9:16, shorts-plan.md; hook audio ready), 4 thumbnails + 5 Short covers (8K PNG), 3 Pinterest pins, ffprobe all,
  re-check the chapter times in Package.md against the final film.
- Deadline: publish Sat 24 Oct 2026 05:00 Lisbon.

## DELIVERED (2026-10-16)
- Film: media/videos/Boo the Little Ghost Who Was Afraid of the Dark-4K.mp4 — 3840×2160, 17:33.1, 31,593 frames (joined after the user reviewed all 11 parts).
  Fixes from the user's review (all parts re-rendered): talking mouths for every speaker (listeners smile closed), candy inside the kettle,
  cape off Tickles' branch after Boo takes it, square houses on the ground, "Cucu" spoken as "Koo koo" (tools/cast.mjs alias; also fixed in story 5).
- Shorts: media/videos/shorts/Short-1…5-*-4K.mp4 — 2160×3840, 40–46 s (src/Boo/Shorts.tsx; captions placed with caption-slots.mjs).
- Thumbnails 8K: media/images/thumbnails/thumb-1…4-*-8K.png (7680×4320); Short covers 8K (4320×7680).
- Pinterest: media/images/pinterest/pin1–3.png (1000×1500). Package.md updated (runtime 17:33, chapters match the film).
- Next (on request): upload via the publisher; git commit when the user asks.
