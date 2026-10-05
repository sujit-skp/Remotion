# "The Last Drop" — shared kit brief (characters, sets, props)

A ~22 min English 2D kids' cartoon for the channel **Cucu Adventures** (Remotion 4, React SVG drawn in code, 1920×1080 @ 30 fps,
rendered in 4K with `--scale=2`; 9:16 Shorts at 1080×1920 too). Story: `Stories/3 save water for kids/Story Script.txt` — read it,
the `>` lines describe every scene. Lesson: every drop counts.

The previous film, `src/GoldenGoose/` (with `src/RedHen/` under it), is the quality bar and the code pattern to copy. Read
`src/GoldenGoose/cast.tsx`, `world.tsx`, `props.tsx`, `stage.tsx` before you start. **This film needs its own look**: never reuse the
Goose's world, colours or characters — only its techniques.

## The channel's style rules (from the user — all mandatory)
- Flat 2D vector, round chibi proportions, cute and friendly. **Bright, saturated, cheerful colours, never dull or muddy.**
- **Thin self-coloured outlines on every filled shape**: `{...ol(fill)}` from `../theme` (a deeper shade of the fill). No thick dark
  outlines, no black lines. Facial features (brows, closed mouths) use `FEAT` from `../theme`, thin.
- Believable, complete clothes (collars, hems, pockets, laces, buttons). Front-facing people show two eyes, face turned a little toward +x.
- Side-on creatures show one eye. Water drops are front-facing with two eyes.
- Constant tiny life: idle bobbing, blinking (the stage passes `open`), shimmer on water, swaying plants, drifting clouds — driven by `t`.
- Everything deterministic: animate only from `t` (seconds) and props; randomness only via `random("seed")` from remotion.
- Kid-safe. The "monsters" are funny and soft, never scary (googly eyes, round shapes).

## Conventions
- Units: world coordinates. The default camera `{x:960, y:540, z:1}` shows x 0…1920, y 0…1080. Use `Cam`, `Layer`, `useView`
  from `../../RedHen/stage` (or `../RedHen/stage` from `src/LastDrop/`) exactly like `src/GoldenGoose/world.tsx` does.
- Every **set** is a component `<SetName t cam {...options} behind children front overlay />` returning an `AbsoluteFill` with one
  `<svg viewBox={`0 0 ${v.w} ${v.h}`}>` (v = `useView()`), parallax `Layer`s for far things and `Layer p={1}` for the world, then
  `behind` (world, behind set pieces), the set's furniture, `children` (world, where actors go), the set's foreground pieces,
  `front` (world, in front of everything), `overlay` (screen space). Copy the shape of `Farm`/`BarnInside` in `src/GoldenGoose/world.tsx`.
- Sets must survive camera moves and the tall 9:16 view: draw backgrounds/floors far beyond the frame (x −2000…4000, y −1600…2400).
- Close sets (rooms): floor line ≈ y 760–800, actors' feet at y ≈ 940–1000. Export named constants for key spots (e.g.
  `export const SINK = { x: 1180, y: 700, tap: [1210, 620] }`) so scene builders can place actors and effects precisely.
- Wide outdoor sets: actors smaller (export a scale table like the Goose's `FARM_S`), ground band y ≈ 760–1050, a `SPOT` map of x positions.
- Export small adjustable pieces separately too (e.g. `Tap`, `WaterTank`, `LilyPad`) so scenes can reuse them anywhere.
- Hide context: wrap key props/creatures that captions must avoid with `important()` from `../GoldenGoose/hide` (re-exported here if useful).
- Text on signs: font `FONT` from `../theme` (Baloo 2, already loaded), bold 800, bright fill with a deeper stroke (`paintOrder="stroke"`).
- TypeScript strict, `React.FC` with `readonly` props, no `any`. Prettier-ish formatting like the Goose files (long lines are fine).
- `src/LastDrop/theme.ts` exists: palette `P`, `ol`, `LW`, `FEAT`, `ink`, easing (`ease`, `pop`, `backOut`, `ramp`, `bump`, `hold`,
  `window4`, `track`, `colorMix`, `mix`, `clamp01`, `blink`), `FONT`, `Pt`. Add colours you need locally in your own file.
- `src/LastDrop/names.ts`: the `Name` union of speaking characters.

## Files and owners (edit ONLY your own files; never touch git; never edit theme.ts/names.ts/Root.tsx/preview/kit.ts)
| Owner | Files |
|---|---|
| Cast | `cast.tsx`, `preview/CastPreview.tsx` |
| Town (Sunnyville) | `town.tsx`, `preview/TownPreview.tsx` |
| Kingdom (water kingdom part 1) | `kingdom.tsx`, `preview/KingdomPreview.tsx` |
| Places (water kingdom part 2) | `places.tsx`, `preview/PlacesPreview.tsx` |
| Props | `props.tsx`, `preview/PropsPreview.tsx` |

Others' files may not exist yet or may be half-written while you work: don't import from them. Only import from `theme.ts`,
`names.ts`, `../RedHen/*`, `../GaneshRace/*`, `../GaneshRaceV2/theme`, `../GoldenGoose/hide`, and remotion.

### Preview (required)
Your preview file exports `<NAME>_PAGES` (number of pages) and a component that shows one page per second (`page = floor(frame/30)`),
each page a labelled sheet of your work in several states (e.g. a set with tap off / tap running / night; a character in 4–6 poses).
It is registered as composition `Last-Drop-Kit-<Owner>` in `src/lastdrop.ts`. Check from `CucuAdventures/`:
`npx remotion still src/lastdrop.ts Last-Drop-Kit-Cast <scratch>/p0.png --frame=0 --scale=0.5` (frame = page × 30), then look at the PNGs.
Keep rendering light (the laptop is shared by several builders): one pass over your pages, fix, one re-check.
Checks: `npx tsc --noEmit` (ignore errors in other owners' files) and `npx eslint src/LastDrop/<your files>` must be clean.

## Cast contract (`cast.tsx`)
```ts
export type Expr = "smile" | "grin" | "sad" | "o" | "flat" | "worried";
export interface Pose {
  look: Pt; open: number; mouth: number; expr: Expr; happy: boolean; wide: number; big: number; brow: number; slant: number;
  hop: number; tilt: number; lean: number; walk: number; phase: number;
  armL: number; armR: number; elbowL: number; elbowR: number;   // degrees from hanging; >0 outward/up; <0 across the body (as in the Goose)
  crouch: number; seat: number;                                 // 0..1
  outfit: "day" | "pj";       // pyjamas for Max, Emma (+ Emma's bunny slippers), Mom and Dad (dressing gowns)
  badge: boolean;             // Water Patrol badge on Max/Emma's chest
  foam: number;               // toothpaste foam around the mouth 0..1
  blush: number;              // embarrassed pink cheeks 0..1
  wet: number;                // dripping wet / splashed 0..1 (drips on hair and clothes)
  squash: number;             // drops & blobby creatures: −1 squashed … 0 … 1 stretched
  glow: number;               // a soft glow around the character 0..1 (Wally, the Last Drop moments)
  cry: number;                // tears 0..1
  sneeze: number;             // 0..1 build-up (eyes scrunch, head back) — at 1 the head snaps forward
  droop: number;              // 0..1 sad slump; for FLOWER the wilted head
  buckets: number;            // WASTE MONSTER: 0..1 how many leaky buckets are still on him (they pop off from 1 → 0)
  sock: boolean;              // DAD wears only one sock (the other foot bare)
  color?: string;             // FLOWER petal colour / tint override for drops
  holdR?: React.ReactNode; holdL?: React.ReactNode; holdBoth?: React.ReactNode;
}
export const BASE: Pose;
export const CHARS: Record<Name, React.FC<{ readonly t: number; readonly p: Pose }>>;   // feet (or bottom) at (0,0), facing +x
export const HEAD: Record<Name, number>;    // height of the eyes above the feet at scale 1 (for gaze, name tags)
export const TOP: Record<Name, number>;     // top of the head at scale 1 (thought bubbles, word balloons)
export const SHADOW: Record<Name, number>;  // ground-shadow half-width at scale 1 (0 = no shadow, e.g. floaters)
export const Drop: React.FC<{ t: number; p: Pose; color?: string; seed?: number }>; // a generic little water drop with a face (crowds)
```
Characters (sizes at scale 1, feet at 0,0):
- **MAX** (10, boy, ~470 tall): warm light-brown skin (`P.skin`), messy dark-brown hair with a cowlick, big round head, orange tee with
  a blue stripe (`P.maxTee`, `P.maxStripe`), navy shorts with pockets, red sneakers with white soles + laces, a blue wristwatch.
  Pyjamas: blue with little yellow stars. A fresh design — not Jack, not Noah.
- **EMMA** (8, girl, ~420): same family skin and dark hair in two puffy bunches with yellow bobbles, freckles, purple pinafore dress over
  a yellow tee, white socks, pink sneakers. Pyjamas: pink with white clouds + fluffy bunny slippers with ears.
- **MOM** (~640): wavy dark hair in a big bun, teal blouse, sunny-yellow skirt, earrings. Dressing gown when `outfit:"pj"`.
- **DAD** (~660): short dark hair, neat beard, round glasses, red-checked shirt with collar and rolled sleeves, jeans, belt; `sock`.
- **LADY** (neighbour, ~600): pink bathrobe, hair in rollers with a towel turban, fluffy slippers (no water for her bath — funny).
- **GRANDPA** (neighbour, ~580): bald with white tufts, big white mustache, green cardigan, towel round the neck, holding a toothbrush works.
- **BOY** (little park boy, ~360): yellow cap backwards, green tee, shorts.
- **GIRL** (village girl in the water kingdom, ~400): blue hair in a bun with a drop clip, aqua dress with drop pattern, rosy cheeks.
- **WALLY** (~170 incl. the point): round blue water drop (`P.wally` with a lighter belly, glossy highlights), point on top, huge sparkly
  eyes with star glints, little drop-shaped ears at the sides, small stubby arms + hands (use armL/armR), tiny feet; he usually floats —
  his origin is his bottom; idle hover/wobble from `t`; `squash`, `glow`, `mouth` lip-sync, `happy`, `expr`. The star of the film: make him adorable.
- **DROPLET** (~110): a tiny light-blue drop, big wet eyes, `cry` tears; can be held in a hand (`holdR`).
- **TINY DROP** (~120): the Waste Monster after shrinking — a little purple (`P.tinyDrop`) drop, sweet and a bit shy.
- **MR. DRIP** (~760): giant purple creature (`P.drip`), pear-shaped with a round belly, ENORMOUS round ears, a giant curly black mustache
  (twirlable: `holdR` near it / or arm poses), short legs, big feet, a sign on a string around his neck reading "MR. DRIP". Silly and lovable.
- **MONSTER** (the Bath Monster, ~700 standing): huge, green, furry (`P.monster`, shaggy fur edge), round belly, two little horns,
  big friendly grin with two buck teeth, wearing a yellow rubber-duck hat (a duck head with an orange bill on top of his head).
  He sits in a bathtub for half his scene: when `seat` is 1, draw him sitting (the scene draws the tub around him).
- **WASTE MONSTER** (~1100): giant soft blob monster, grey-purple (`P.waste`), enormous hands, googly eyes, a wide mouth, broken leaky
  buckets stuck all over his body with water dribbling out (animated from `t`); `buckets` 1 → 0 removes them one by one (each pops
  away). Big but silly, never scary.
- **FLOWER** (~260): a cartoon flower with a face in the middle (petals = `color`, default pink), a stem with two leaf arms; `droop`
  wilts the head; `sneeze` scrunches then ACHOO shakes the petals (spray of droplets at 1).
- `Drop`: generic crowd drop (~90 tall), colours vary by seed (blues, aquas, a few lilac/mint), waves (armR), cheers (mouth open).

## Town contract (`town.tsx`) — Sunnyville (the real world)
A brand-new look: a cheerful pastel town under a bright cyan sky (`P.sky`), a big smiling sun with rotating rays, puffy round clouds,
rolling green hills, lollipop trees, rainbow-coloured houses with round windows, a smiling water tower (level 0..1), a park with a
fountain, a sparkling river (clean 0..1), a road. Options: `dry` 0..1 (drought: browner grass, empty fountain, droopy flowers),
`rain` 0..1 (grey-blue clouds, falling rain, puddles), `night` 0..1 (stars, moon, lit windows), `bloom` 0..1 (extra flowers, birds,
greener — the happy ending).
- `Town` — the wide street / town panorama with a `SPOT` map (home, neighbour houses, park, river, school, square) and `TOWN_S` scales.
- `Backyard` — behind Max and Emma's yellow house: back wall with door and window, garden bed, garden hose on a reel, the big blue
  **water tank** on a stand with a ladder (`tank` level 0..1, `lid` open 0..1), a bush (`bushOpen` 0..1 parts the leaves) hiding the
  **tiny blue door** (`doorOpen` 0..1, glowing words "ONLY THOSE WHO CARE MAY ENTER" readable on a close-up), wet round footprints
  (`prints` 0..4 shown), a puppy kennel. Export `TANK`, `BUSH`, `DOOR` positions; export `WaterTank` and `TinyDoor` separately.
- `Bathroom` — a cosy family bathroom: sink + tap + mirror (`SINK` with the tap's spout point), a shower with a curtain (`showerOn`,
  `steam` 0..1), a window (day sky / night with moon via `night`), tiles, towels, a rubber duck, toothbrush cup. `tap` 0..1 = water
  running; a single drip helper. Export `Tap` (with `turn` handle rotation and `flow` 0..1) separately.
- `Kitchen` — counter with sink/tap, fridge with drawings, table, window to the yard, plant.
- `School` — a bright classroom-corridor with a row of sinks and a sign "CHECK THE TAP!" (`sign` 0..1 pops it in), a poster wall.
- `Square` — the town square with the mayor's giant blue sign "SUNNYVILLE — HOME OF THE WATER-SAVING KIDS" (`sign` 0..1 rises it),
  bunting, a fountain, flower beds, benches.
Character scale: rooms ~1.0 for kids (Max ~470 px); outdoors export `TOWN_S`.

## Kingdom contract (`kingdom.tsx`) — the magical water kingdom, part 1
Its own magical palette (aqua, turquoise, lilac, soft pink, sparkles), different from Sunnyville.
- `Tunnel` — falling through a giant spiral tunnel made of water: screen-filling swirling rings/bands of blue water, bubbles and
  sparkles rushing past; `spin` from `t`, `speed` 0..1; the kids are drawn by the scene in `children` (screen centre area).
- `Lagoon` — the landing place: a lagoon of giant lily pads (export `LilyPad` and pad positions `PADS`), bubble trees, glowing
  waterfalls, floating bubbles, a far mountain (the Waterfall of Tomorrow's peak), a dreamy sky. `SkyScreen` — a floating screen in the
  sky (rounded frame, sparkly edge, `open` 0..1 pop-in) that shows `children` clipped inside (scenes put little vignettes in it).
- `Journey` — a wide panorama to walk across (x 0…6000) with a `SPOT` map: a sparkling river with stepping stones, a mountain made of ice,
  trees whose leaves are water drops, then the giant **gate** with the sign "THE LAND OF LOST DROPS" (`gate` 0..1 swings open).
- `LostLand` — inside the gate: grey-blue rocks, puddles, broken buckets, a huge clanking **collector machine** (pipes, gauges,
  a funnel, animated pistons; export `Machine`), a mountain of colourful buckets (export `BucketMountain`), a huge black swirling
  confused cloud (`cloud` 0..1, spinning), sad drops are drawn by scenes. Export spots.
- `Mountain` — the climb: steep rocky path in clouds, strong wind streaks (`wind` 0..1), swirling clouds; and `Summit` — the top with a
  giant **crystal waterfall** (`flow` 0..1: dry → gushing), crystal rocks, a pool; spot `LAST_DROP` where the floating drop hangs;
  `rumble` (camera shake value the scene can read) optional; a rainbow when `flow` is 1.

## Places contract (`places.tsx`) — the magical water kingdom, part 2
- `Village` — the leaking village: little round houses with drop-shaped roofs, pipes along walls with numbered leak points
  (`leaks: number[]` intensities 0..1 for 4 leaks: drip / spray across the street / etc.; export `LEAKS` positions), a house with an open
  kitchen window and a running tap (`kitchenTap` 0..1), a wilting flower spot by the road (`FLOWER_SPOT`), the street with puddles
  (`puddles` 0..1), and a sky with 3 black clouds (`blueClouds` 0..3: how many have turned bright blue).
- `Castle` — exterior: a pink castle shaped like a giant bathtub with towers, bubbles floating out of the windows; and `CastleBath`
  interior: a giant clawfoot bathtub (export `TUB` and a `TubFront` piece to draw in front of the monster), golden taps (`tap` 0..1),
  `overflow` 0..1 (water spilling over the rim, floor flooding), `bubbles` 0..1, a little bucket spot, tiles, a big window.
- `RaceArena` — the Toothbrush Race: a shiny arena with two giant sinks with taps as tall as lamp posts (`taps: [number, number]`
  flow 0..1 for left/right), giant toothbrushes, a "TOOTHBRUSH RACE" banner, a countdown spot, finish confetti spot; export `SINKS`.
- `Garden` — a rainbow garden of flower beds (red, yellow, pink, purple), a giant hose reel, a small watering-can spot, butterflies,
  `droop` 0..1 for the background flowers (scenes add the FLOWER character and a few speaking flowers in front).
- `Stadium` — the Great Water Challenge: a big arena with tiers of cheering water drops (drawn cheaply: rows of little drop shapes
  bobbing, `cheer` 0..1 waves them), a giant scoreboard showing "THE GREAT WATER CHALLENGE" and a score `score` 0..5 ("n / 5"),
  a stage where the kids stand, and a card slot where challenge pictures appear (`card` content passed as children via `cardNode`).
  Export `SCOREBOARD`, `STAGE`.

## Props contract (`props.tsx`)
Small reusable props, each origin at a sensible handle point, each sized for kids' hands at scale 1 (e.g. a toothbrush ~120 long):
`Toothbrush` (foam 0..1), `Cup`, `Bucket` (broken? leaking? water level), `Hose` (spray 0..1, wiggle), `WateringCan` (pour 0..1 with
a stream), `Wrench`, `Pipe` (a straight pipe with a joint, `leak` 0..1 spray), `WaterStream` (from a point, flow 0..1, wobbling),
`Splash` (at time), `DropFall` (a drop falling from y0 to y1 between two times with a "plop" ring), `Puddle`, `Ripple`, `Rain`
(screen-filling rain, intensity), `Bubbles` (rising soap bubbles), `Steam`, `Sparkles`, `Key` (made of drops, glow), `Scoreboard`-free
`PointDrop` (a glowing point that flies), `Sign` (a hand sign with text, pop), `BigSign`, `Timer` (a kitchen timer showing 5:00
counting, beep pop), `Badge` ("WATER PATROL"), `WashingMachine` (door with one shirt spinning), `RainBarrel`, `Shower` head with spray,
`Word` (comic word: text, colour, rotation, pop scale — bold, bright, outlined; like the Goose's `Word`), `Thought` (a cloud bubble
with children, tail toward a point, always **full colour**), `SpeechBurst`, `NameTag` (introduces a character: name + subtitle,
pops in), `Pointer` (bouncing arrow), `Hearts`, `Confetti` (screen, at time), `Burst` (sparkle burst at time), `Dust`, `CountNumber`
(big bouncing number for counting along: 1,2,3,4), `CycleArrows` (the water-cycle loop: four curved arrows in a circle with icons
sun/steam/cloud/rain, `step` 0..4 lights them one by one), `Footprint` (round wet drop print), `Mud` (mud splats), `Puppy` (a small
muddy puppy, side-on, `muddy` 0..1, wagging) and `Bird` (flying, flapping) for town life, `TrashBag` / `Litter` for the river beat.
Re-export Goose/RedHen props only where they truly fit; restyle anything golden for water.
