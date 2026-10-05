# How to build a scene of "The Last Drop"

You are building one to three scenes of a ~24 min 2D kids' cartoon about saving water (Remotion 4, React SVG, 1920×1080,
30 fps, English, channel "Cucu Adventures", ages 3–10). The previous film `src/GoldenGoose/` is the quality bar: read
`src/GoldenGoose/scenes/S3Shiny.tsx` and `S2Farm.tsx` to see the density expected — every sentence of narration gets its own
visual beat, characters always moving a little, camera always breathing, comic words, sparkles, SFX every 1.5–2 s.

## Files you may edit
Only your own scene file(s) `src/LastDrop/scenes/S<n><Name>.tsx` (placeholders exist: replace the body, keep the export names
`S<n><Name>` and `S<n>_CUES`). If you need a small extra prop or set piece, define it inside your scene file. Do **not** edit any
shared file (cast.tsx, town.tsx, kingdom.tsx, places.tsx, props.tsx, stage.tsx, theme.ts, timing.ts, sfx.ts, cues.ts, names.ts,
LastDrop.tsx, Root.tsx, the briefs). Never touch git. If a shared piece is truly broken, work around it locally and say so in your report.

## The kit (read these files and look at their previews)
- Story + stage notes: `Stories/3 save water for kids/Story Script.txt` (the `>` line under each `## n.` heading describes the scene).
- Voiceover: `Stories/3 save water for kids/voiceover.json` (lines[id]: text, speaker, style, start, end, section, words[{w,s,e}]).
  A readable index: `Stories/3 save water for kids/lines.txt` (id · section · speaker · start–end · text).
- `timing.ts` — `L(id, "SPEAKER")` (throws if the script drifts), `W(id, "word", nth)` / `WE` (word start/end; words matched lowercase
  with punctuation stripped: "Uh-oh!" → "uhoh", "Mr." → "mr"), `S(n)` section start/end/title.
- `stage.tsx` — `stage(t, [[NAME, x, y, opts], ...])` builds actors with automatic acting (blink, lip-sync, look at the speaker, mood from
  the line's style, hop + gesture on "!"). Opts override anything (Pose fields of cast.tsx, plus s, face ±1, lookAt, auto:false,
  shadow, z, still, id — `id` for several actors of the same name). `<Actors list t />` draws back-to-front. `camAt(t, keys)` keyframed
  camera {x,y,z} (equal times = hard cut), `drift(cam, t)`, `walker(t, [[time, x], ...])` → {x, walk, phase, face}.
- `cast.tsx` — the characters and the `Pose` fields (see the top of the file and `preview/CastPreview.tsx`). Crowd drops: `Drop`.
- `town.tsx` — Sunnyville: `Town`, `Backyard`, `Bathroom`, `Kitchen`, `School`, `Square` + their spot constants.
- `kingdom.tsx` — `Tunnel`, `Lagoon`, `LilyPad`, `SkyScreen`, `Journey`, `LostLand`, `Machine`, `BucketMountain`, `Mountain`, `Summit`.
- `places.tsx` — `Village`, `Castle`, `CastleBath` (+ `TubFront`), `RaceArena`, `Garden`, `Stadium`.
- `props.tsx` — taps, streams, drops, buckets, hose, watering can, toothbrush, wrench, signs, timer, badge, key, words, thought clouds,
  name tags, counting numbers, the water-cycle arrows, puppy, birds, rain, confetti, bursts…
- Kit previews (art check of every piece): compositions `Last-Drop-Kit-Cast/-Town/-Kingdom/-Places/-Props` (one page per second).
- `cues.ts` — `c(at, name, len?, vol?)`, `each(times, name, len?, vol?)`, `v(name, variants)` rotates name, name1, name2.

## Style rules (from the user — all mandatory)
- Bright, saturated, cheerful colours, never dull. Thin self-coloured outlines on every filled shape you draw (`{...ol(fill)}` from theme).
- **Nothing is ever cropped**: characters, props, thought clouds, comic words and titles stay fully inside the frame with ~60 px margin
  at every moment of the camera move. Check the frame edges.
- **No text over characters** and no overlapping/ghosted text: words and thought clouds sit beside characters, never across faces.
- Thoughts, memories and screens are always in full colour (never greyscale/sepia), drawn above any night/dark overlay.
- Long continuous shots with camera moves (push-ins, pans, drift); big readable characters; a hard cut is fine for a new place or beat.
- Constant small motion: walking with `walker`, hops on "!", gestures, water shimmer, the camera breathing.
- Time EVERY action to the voiceover words with `W` (never hard-coded seconds): when the narrator says "He turned it again", the hand
  turns the tap on "turned". Illustrate what the narrator says, beat by beat — kids follow the pictures.
- Introduce each new character the first time with a `NameTag` (Max, Emma, Mom, Dad, Wally, Mr. Drip, the Bath Monster, the Waste Monster).
- Join-in moments (counting, "say it with Wally", the water-cycle arm moves, the challenge answers): big friendly on-screen
  numbers/words and the characters looking at the camera, inviting the viewer.
- Kid-safe and kind: the monsters are funny; nobody is hurt; the lessons are shown as fun, not scolding.
- Made for kids: never ask viewers to comment. The ending invites them to subscribe (scene 17 only).

## Sound
`S<n>_CUES` (absolute film seconds, built from `W`/`L`) — about one cue every 1.5–2 s. Library names (files in `public/sfx/`):
pop, pop-small, click, swipe, whoosh, whoosh-soft, ding, boing, bonk, record-scratch, buzzer-wrong, slam, gasp, crickets,
sad-trombone, heartbeat, tension-riser, boom, clock-tick, footsteps, door-light, heavenly-shimmer (+1, +2), snore-synth,
glass-shatter, tunnel-wind, rain, creak (+1), clink (+1), cash-register, coins, jackpot, car-horn, typing, marker, angry-grumble,
phone-buzz, notification, honk, cluck, bleat, rooster, tractor.
Water + everyday sounds made for this film: drip (+1, +2: one plip), tap-run (running tap, up to 4 s), splash (+1), gurgle (drain),
squeak (+1: tap handle), bubbles, spray (hose), pour (watering can), clank (+1: wrench on pipe), scrub (toothbrush), timer (beep-beep-beep),
cheer (+1: crowd of kids "yaaay"), woof (+1: puppy), tweet (birds), splat (+1: mud).
Only use names that exist as files. The scene change already gets a whoosh-soft from sfx.ts.

## Checking (required)
1. From `CucuAdventures/`: `npx tsc --noEmit` and `npx eslint src/LastDrop/scenes/<your files>` must be clean.
2. One stills pass of your scene(s): `node ld-stills.mjs <your scratch dir outside the repo> 0.3 <sec> <sec> ...` (10–16 times spread
   over your scene, absolute film seconds, include the moments of biggest camera moves and every new set), then look at the sheet with
   the Read tool and fix what looks wrong (anything cropped at the edges, overlaps, wrong facing, empty frames, text over faces,
   dull colours, characters floating off the floor). Keep rendering light: one pass plus at most one re-check — the laptop is shared.
3. Report: what each beat shows, the cue count, and any problems you couldn't fix or kit pieces that were broken.

## The 9:16 Shorts reuse your scene
Five vertical Shorts replay chosen stretches of the film in the tall `VERTICAL` view (1080×1920; the `Layer` camera pulls back
automatically). So: keep the action inside the world layers (`behind`/`children`/`front`) and keep important things near the camera
centre; anything in `overlay` (screen space) must position itself from `useView()` (`v.w`, `v.h`), never from fixed 1920×1080 numbers.
Wrap key props you add locally with `important()` from `../../GoldenGoose/hide` so Short captions avoid them.
