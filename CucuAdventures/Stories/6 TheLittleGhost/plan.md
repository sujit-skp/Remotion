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

## WAITING: the user's OK on the look sheet (house rule) — no scenes built, nothing rendered (user: "do not start the render")

## Next (after the look OK)
- Part plan (~9 parts, ≤ 2.5 min each, cut on section/line boundaries): 1 hook + windmill ghosts (0:00–~1:35) · 2 nightlight + practice + meep (→ 3:16) · 3 costume wind (→ 5:57) · 4 forest shadow + Tickles + sneeze (→ 8:47) · 5 bridge + Hiccup (→ 11:11) · 6 windmill climb (→ ~12:56) · 7 glow + swoop (→ 14:04) · 8 square + lanterns + parade (→ 16:16) · 9 bedtime + goodbye + fade (→ 17:35).
- Build like episode 1 (src/Pumpkin: timing.ts from voiceover.json, kit.tsx camera `Shot`/`camAt`, scenes/PartN.tsx, Film.tsx with SHOTS/CUES, `EndBlack` + `endFade`), withWatermark in Root, one part at a time in the main session, dense stills check (a frame every ~3 s) before each render.
- SFX to reuse/synthesise (shared library): dingdong (exists), squeak (shoes), whoosh/wind gust, flap, leaf crunch, owl hoot, meep (voice), boing/plop, sneeze (voice), bump-clank, ping + pop, shimmer/glow rise, lantern ping, parade drum, crickets bed.
- Then: 4K render in parts (GPU), join, 5 Shorts (4K, caption-slots), 4 thumbnails + 5 covers (8K PNG), 3 Pinterest pins (PinFrame.tsx), ffprobe everything.
- Deadline: publish Sat 24 Oct 2026 05:00 Lisbon.
