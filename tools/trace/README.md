# tools/trace — turn the user's 2D reference art into animatable vector characters and sets

First used for CucuAdventures Story 10 (Leo the lion, Milo the mouse), 2026-11-13, when the user asked for
characters "exactly the same as the reference images". Instead of redrawing a character by hand, the user's own
drawing is cut into body parts and vectorised, so the film shows their art and only the joints and face move.

## Setup (one time, not in the repo's node workspace)
```
python -m venv <scratch>/venv
<scratch>/venv/Scripts/python.exe -m pip install opencv-python-headless numpy pillow vtracer
```
Run every script with that venv's Python and `-I`.

## Characters: `cut-parts.py <view> <ref image> <out dir> [--preview]`
- Each **view** (`lion-front`, `lion-side`, `mouse-front`, `mouse-side`) is a dict in `VIEWS`: the crop box in the
  ref, and the parts back-to-front with a polygon (crop coordinates), `"rest"` (whatever is left = body) or
  `"head"` (lion: found by mane colour inside `headZone`, + `headExtra` for the side face; mouse: a polygon), each
  with its **pivot**.
- `--preview` writes `<view>-labels.png` (each part tinted, pivots dotted) to check the cut lines.
- Without it: per part, the hidden edge under the parts in front is filled flat with the part's main fur colour
  (wide under the head, the neck only; the body keeps its own copy of the shared arm outline), specks and the
  anti-aliased white rim are removed, and the part is traced with vtracer → `<view>.json`
  `{ w, h, parts: [{ name, pivot, x, y, svg }] }`.
- Copy the JSONs to `CucuAdventures/src/characters/traced/` (`leo-front.json` …). The React side:
  `src/characters/rig.tsx` (`RigView` poses parts about their pivots; `FaceOverlay` draws lids, pupils, brows and
  mouths exactly over the traced face, using measured eye/brow/mouth positions), `exprs.ts` (expression presets),
  `leo/Leo.tsx`, `milo/Milo.tsx` (face specs, poses, walk/run, sit).
- Plan cut lines and face positions on grids: `grid.py <img> x0 y0 x1 y1 step out.png`,
  `zgrid.py <img> ox oy x0 y0 x1 y1 step scale out.png` (zoomed, labelled in crop coordinates).

## Sets: `trace-scene.py <clean scene png> <out.svg>`
Downscales to 1920 wide and vectorises. Remove Gemini's watermark first (`tools/gemini-dewm.py`, default preset;
these 2752×1536 Gemini scenes carry the 96 px star, NOT the `--flow` one). To take something out of a scene
(e.g. the empty net in Story 10's s4), inpaint it in the raster first (`story10-denet-s4.py`), then trace.
Put the SVG in the story's `media/images/sets/` and hard-link it into `public/`.

## Checks before using a character
`npx remotion still src/Lion/traceSheet.tsx LM-T-Dark …` (dark background shows any seam or halo), `LM-T-Walk`
(walk phases, raised arms), `LM-T-Match` (reference beside ours).

## Lessons (user feedback on Story 10 Part 2, 2026-11-13)
Traced parts that ROTATE tear at the joins (outline gaps, flat patches showing). Rules now in `cut-parts.py` / the rigs:
- Side views: the arm stays part of the body (no `arm` part); legs only LIFT (dy), never rotate or slide, so the
  hip join stays hidden under the body; the leg's hidden top is flat fur (never a copy of the body outline).
- Front-view arms that must wave are DRAWN in the reference's style and coordinates (`DrawnArm` in `milo/Milo.tsx`)
  instead of traced, with a drawn torso edge (`BodySide`) under the body while raised; a raised arm draws in front of
  the head (`order`). `RigView` takes `under` (drawn before all parts) and draws `over[name]` even for hidden parts.
- Every part overlaps its neighbours by a 3 px band of original pixels (closes hairline gaps), except body→arm and
  leg→body. Hidden fills use the fur colour (warm, saturated), never the cream belly.
- Check with `LM-T-Walk` at --scale=2 and zoom: raised arms, walk phases.
