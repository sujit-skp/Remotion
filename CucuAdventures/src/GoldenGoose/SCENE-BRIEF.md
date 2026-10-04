# How to build a scene of "The Goose with the Golden Eggs"

You are building one or two scenes of a ~17 min 2D kids' cartoon (Remotion, React SVG, 1920×1080, 30 fps), English, channel "Cucu Adventures".
Scenes 1–3 are finished and approved by the user — **match their quality, density and style exactly**. Read them first:
`src/GoldenGoose/scenes/S2Farm.tsx` and `S3Shiny.tsx` (and `S1Hook.tsx` for the comic panel).

## Files you may edit
Only your own scene file(s) in `src/GoldenGoose/scenes/` (a placeholder exists: replace its body, keep the export names
`S<n><Name>` and `S<n>_CUES`). Do **not** edit any shared file (cast.tsx, stage.tsx, world.tsx, interiors.tsx, props.tsx,
theme.ts, timing.ts, sfx.ts, cues.ts, GoldenGoose.tsx, Root.tsx). If you need a new small prop or set piece, define it inside
your scene file. Never touch git.

## The kit (read these files)
- `timing.ts` — `L(id, "SPEAKER")` (a voiceover line; the speaker check throws if the script drifts), `W(id, "word", nth)` / `WE` (word start/end),
  `S(n)` (section n start/end). Words are matched lowercase with punctuation stripped: "Woo-hoo!" → "Woohoo", "Ha-ha" → "Haha".
  The voiceover text + timings: `Stories/2 The Goose With The Golden Eggs/voiceover.json` (lines[id].text, .words, .start, .end, .section, .style).
  The script with stage notes (">" lines describe each scene): `Stories/2 The Goose With The Golden Eggs/Story Script.txt`.
- `stage.tsx` — `stage(t, [[NAME, x, y, opts], ...])` builds actors with automatic acting (blink, lip-sync, look at the speaker,
  mood from the line style, hop on "!", talk gesture). Opts override anything (Pose fields in cast.tsx, plus s, face ±1, lookAt, auto:false, shadow, z).
  `<Actors list t />` draws them back-to-front. `camAt(t, keys)` keyframed camera {x,y,z} (equal times = hard cut), `drift`, `walker(t, [[time,x],...])`.
  Names: JACK, GOLDIE, HENRY, GOLDSMITH, EMMA, NOAH, LILY. `DEFAULT_S` = close-set scales; on the farm use `FARM_S` (world.tsx).
- `cast.tsx` — Pose fields: look, open, mouth, expr (smile/grin/sad/o/flat), happy, wide, big (huge eyes), brow, slant, hop, tilt, lean,
  walk, phase, armL/armR (deg from hanging; >0 outward/up, <0 across body), elbowL/elbowR, crouch, seat (sitting), noHat (Jack),
  newBoots (Jack's new shiny boots — he has them from scene 4's ending onward), toes, holdR/holdL/holdBoth (ReactNode at the hands).
  Goldie only: flap, puff, sit (in nest), neck (-1 droop … 1 stretch), droop. Jack carrying in both hands: armL/R -10, elbowL/R -60, holdBoth.
  `ol(fill, w?)` = thin self-coloured outline props — **use it for every filled shape you draw** (no thick dark outlines).
- `world.tsx` — `Farm` (whole farm: props fixed 0→1 repaired cottage, rich 0→1 new big barn + parked tractor, tractor false to hide it,
  lit window, houseDoor, barnDoor, glow (golden light in the barn doorway), wet, behind/children/front/overlay), `SPOT` (house 620, door 735,
  veg 1220, barn 2000, coop 2620, pen 3200, pond 4150, newBarn -420, tractor 1700), `SKY` (day/noon/dawn/sunset/night) + `skyAt(t, keys)`,
  `BarnInside` (+ `NEST`, `POST`, light 0..1, glow), `Pond`/`PondReeds` (front reeds to hide a goose: `<PondReeds front side={1} …/>`),
  `Tractor` (wheel, bounce, driver; `TRACTOR_SEAT`), `NewBarn`, `Outdoor` (any open place in the valley), `AppleTree`, `Bench` (sitters stand
  at the bench's y+4 with seat:1, leave the bench ends visible), `HenryCottage`, `Hilltop` (+ `HILL_TOP`), `Swing`.
- `interiors.tsx` — `Shop` (+ `COUNTER`, `SCALES_AT`; goldsmith in `behind`, Jack in `children`), `Scales`, `Magnifier`, `Kitchen` (+ `TABLE`; night, rich;
  Jack sitting behind the table goes in `behind` with seat:1 at y≈960), `Paper`, `Pencil`, `Bedroom` (+ `BED`; pass Jack lying as `head`: 
  `<g transform="translate(74 -139) rotate(-90) scale(0.75)"><Actors list={stage(t,[["JACK",0,0,{s:1,noHat:true,shadow:false}]])} t={t}/></g>`;
  toss, sitUp, empty), `Mansion`, `GoldPile`, `GoldenCar`.
- `props.tsx` — GoldenEgg (s, glow, rays, t), Twinkles, VegBasket, Grain, HayBundle, RainCloud, Drip, Moth, Pocket, Coin, CoinBag, Word (comic word),
  Pointer, Hearts, NameTag (introduce each new character the first time with a NameTag), Thought (cloud with children), Question, Zzz, Bucket,
  Burst (sparkle burst), Confetti, Dust, WateringCan. `GaneshRace/shapes` Sparkle.
- The kit preview `KitPreview.tsx` shows working examples of every set and pose.

## Style rules (from the user)
- This film's own "Golden Valley" look; thin self-coloured outlines everywhere (`ol()`); bright, warm, cute; no thick dark outlines.
- Long continuous shots with camera moves (push-ins, pans, drift), big readable characters, few hard cuts (a cut per new place/beat is fine).
- Constant small motion: walking with `walker`, hops on "!", gestures, Goldie waddling/flapping, twinkles on gold, the camera breathing.
- Time EVERY action to the voiceover words (`W`), like S2/S3 do. Illustrate what the narrator says, beat by beat (each sentence gets a visual).
- Kid-safe: in scene 10 Jack only shakes the nest and tosses straw while shouting; Goldie is frightened and runs out through the window into the night. No harm to her.
- Sound: `S<n>_CUES` uses `c(at, name, len?, vol?)`, `each`, `v(name, variants)` from `../cues`. About one cue every 1.5–2 s. Library names
  (in `public/sfx/`): pop, pop-small, click, swipe, whoosh, whoosh-soft, ding, boing, bonk, record-scratch, buzzer-wrong, slam, gasp, crickets,
  sad-trombone, heartbeat, tension-riser, boom, cash-register, coins, money-count, jackpot, clock-tick, footsteps, door-light, heavenly-shimmer
  (+1, +2), snore-synth, glass-shatter, tunnel-wind, honk (+1,+2), honk-sad (+1,+2), honk-ask (+1,+2), honk-scared (+1,+2), rooster (+1),
  cluck (+1), bleat (+1), clink (+1), creak (+1), tractor, rain, car-horn, typing, marker, angry-grumble, phone-buzz, notification.
  Goldie's own lines (speaker GOLDIE) already contain honk sounds in the voiceover — don't double them; add honks only when the narrator says "honk".
  The scene change already gets a whoosh-soft from sfx.ts.

## Checking (required)
1. From `CucuAdventures/`: `npx tsc --noEmit` and `npx eslint src/GoldenGoose/scenes/<your files>` must be clean.
2. One stills pass of your scene(s): `node _goose-stills.mjs <your scratch dir> 0.3 <sec> <sec> ...` (8–14 times spread over your scene,
   absolute film seconds), then look at them (tile with ffmpeg: copy to seq%03d.jpg then `ffmpeg -i seq%03d.jpg -vf tile=3x4:padding=4 sheet.jpg`)
   and fix what looks wrong (characters off-screen, overlapping props, wrong facing, empty frames, text clipped). Keep rendering light:
   one pass plus at most one re-check — the laptop is shared with other agents.
3. Report: what each beat shows, any problems you couldn't fix.
