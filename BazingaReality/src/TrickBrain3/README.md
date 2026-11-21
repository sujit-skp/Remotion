# TrickBrain3 — "How To Trick Your Brain" v3 (smooth rebuild)

Storyboard: `Stories/03 How To Trick Your Brain/renders/v3/plan.md`. Line times: `renders/v3/sentences-v2.txt`.
Everything is timed in **absolute voice seconds** of the v2 voiceover (`audio/trick-brain-voice.wav`). No time map,
no `warp`, no TimeWarp: `const now = useNow(t0)` gives voice seconds directly.

## Files
| File | What |
|---|---|
| `words.ts` | `WORDS`, `at(phrase, after?)`, `endOf(phrase, after?)` — time beats on spoken words. `voiceover.json` is a hard link of the story's voiceover.json. |
| `view.tsx` | `SafeShot` (Shot that never shows past a wide set's edge), `safeCam`, `camLimits`, `screenPos`, `inView`, `keepInView`, `circleOnScreen`, `rectOnScreen`, `headOf`, `walk`, `useSid`. |
| `sets/HQ.tsx` | Brain HQ (world 2600 wide): `HQ`, `HQ_X`, `HQ_EYES`, `HQ_SCREEN`, `HQ_VIEW`, `HQ_CARDS`, `TrickCard`, `NeonSign`, `CoinJar`, `Candy`, `DefaultEyeView`, `HQLabel`. |
| `sets/Apartment.tsx` | The cutaway home (world 7800 wide): `Apartment`, `ROOMS`, `APT_VIEW`, `OFFICE`, `HALL`, `KITCHEN`, `LIVING`, `BEDROOM`, `PARK`, `FRONT_DOOR_X`, `WALLS`. |
| `transitions.tsx` | `HeadDive`, `EyeOut`, `ScreenThrough`, `MatchFill` (+ the engine `PortalZoom`, `progressOf`). |
| `seqs.ts` | `SEQS` (windows), `HANDOFF` (boundary contract), `MATCH_COLOR`, `FILM_END`. |
| `s1.tsx` … `s9.tsx` | One sequence each: `S{n}: React.FC<SceneProps>` + `S{n}_SFX`. Placeholders until the builders replace them. |
| `index.tsx` | `TB3_FULL`, `TB3_SEQ_COMPS`, `TB3_SFX` (variants rotated across the whole film with `TB3_GROUPS`). |
| `palette.ts` | Shared colours (`CANDY` = MATCH colour, HQ and room walls). |

Compositions (Root.tsx): `TB3-Full` (0–640.9 s) and `TB3-S1` … `TB3-S9` (each plays only its window).

## The crop rule (mandatory)
Judge crops **on screen, after the camera**: every label, title, stamp, bubble, card and character stays **≥ 60 px
inside the 1920×1080 frame for its whole visible life**, at that moment's zoom and focus.
- `screenPos(keys, now, x, y, worldW?)` → where a world point lands on screen (`{x, y, zoom}`).
- `inView(keys, now, x, y, hw, hh, margin = 60, worldW?)` → is the box fully inside with the margin?
- `keepInView(keys, now, x, y, hw, hh, margin = 60, worldW?)` → world position nudged inside the current view
  (use for labels that live through a camera move).
Pass `worldW` (HQ_W / APT_W) when the scene uses `SafeShot`, so the check uses the same clamped camera.
All set fixtures sit far enough inside the camera limits that any SafeShot framing showing them keeps them ≥ 60 px in.

## Camera
`<SafeShot now keys worldW={HQ_W | APT_W}>` with the usual `[t, zoom, fx, fy]` keys (absolute seconds). It clamps every
frame to the camera-inside-set rule (`fx ∈ [W/2/z − 80, worldW − W/2/z + 80]`, same for y; zoom ≥ 1), so a pan can
never show black. Ready framings: `HQ_VIEW.*`, `APT_VIEW.*` (`[zoom, fx, fy]`).
GLIDE = a SafeShot pan along the Apartment: at zoom 1 fx 880..6920; at 1.3 658..7142; at 1.5 560..7240. Allow
~2.5–4 s per room. Park and bedroom are only centred at zoom ≥ ~1.5.

## Transitions (render inside a `<Stage>`, only during the transition window)
```tsx
// OUTSIDE -> INSIDE
const head = circleOnScreen(keys, now, headOf({ x: OFFICE.heroX, y: FLOOR_Y, scale: 1.6, sitting: true }), APT_W);
<HeadDive now={now} start={at("work could kill")} dur={1.4} head={head}
  outside={<SafeShot now={now} keys={keys} worldW={APT_W}><Apartment now={now}>{hero}</Apartment></SafeShot>}
  inside={<SafeShot now={now} keys={hqKeys} worldW={HQ_W}><HQ now={now} alarm={1}>{brain}</HQ></SafeShot>} />
// INSIDE -> OUTSIDE through an eye window (pass the outside scene as HQ `eyeView` before it, so the window already shows it)
<EyeOut now={now} start={t} dur={1.2} eye={circleOnScreen(hqKeys, now, HQ_EYES.left, HQ_W)} inside={…} outside={…} />
// into a screen (HQ big screen / office monitor / TV); `reverse` pulls back out of it
<ScreenThrough now={now} start={t} dur={1.1} rect={rectOnScreen(hqKeys, now, HQ_SCREEN, HQ_W)} outer={…} inner={<Savanna/>} />
// candy swells to a flat colour (end of S5); S6 starts with mode="reveal" from the same colour
<MatchFill now={now} start={t} dur={0.8} x={sx} y={sy} r0={50} color={MATCH_COLOR} from={…} />
```
Portals are in screen coordinates; keep the outer camera steady during the transition or recompute the portal every
frame from the same keys. The outer is always drawn underneath and only zooms in, so there is never a black edge.
The inner ends exactly at identity (full frame, unscaled), so the next plain scene continues without a jump.
For ScreenThrough, draw the same content on the screen first (HQ `screen`, Apartment `officeScreenFrame` / `tvScreen`,
all in 1920×1080 coordinates, cover-fitted) so nothing pops when the zoom starts.

## Boundary contract
`HANDOFF.s1s2 … s8s9` in `seqs.ts`: camera `[zoom, fx, fy]`, set props and poses at each join. The last frame of a
sequence equals the first frame of the next; hold the handoff camera ≥ 0.3 s on both sides. S5→S6 is a flat
`MATCH_COLOR` frame.

## Checking stills
```bash
# from BazingaReality/ (Git Bash)
T=$(cygpath -u "$TEMP")/tb3
npx remotion bundle --out-dir="$T/bundle"
# TB3-Full: OFFSET=0, times are absolute voice seconds
OFFSET=0 SCALE=0.5 node scripts/stills.cjs "$T/bundle" TB3-Full "$T/s3" 70 75.8 86 94.1 97.6 105
# a sequence comp: OFFSET = its start (SEQS[n-1].from, printed in seqs.ts), times still absolute
OFFSET=68.3667 SCALE=0.5 node scripts/stills.cjs "$T/bundle" TB3-S3 "$T/s3" 70 75.8
bash scripts/sheets.sh "$T/s3" TB3-Full     # 2x3 contact sheets sheet0.png, sheet1.png …
```
GPU (default `angle`) is fine. Check several stills per beat including mid-transition frames; look for crops (on
screen, ≥ 60 px), labels over faces, dull colours and black edges.

## Rules recap
Big characters (Hero 1.6–1.9, Brain 0.8–1.4), bright colours, nothing cropped, labels never over faces, characters
never mouth-talk (no `talking`), camera always inside the set, no hard cuts (every change of place is a camera move or
one of the transitions), ~1 SFX cue per 1.5–2 s from `public/sfx` (name the original of a variant family).
