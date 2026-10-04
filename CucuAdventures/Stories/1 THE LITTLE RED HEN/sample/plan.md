# Style sample — "Who Will Help?" (30 s)

**Studio composition:** `Red-Hen-Style-Sample` (1920×1080, 30 fps, 900 frames), with the Cucu Adventures watermark.
**Code:** `CucuAdventures/src/RedHenSample/` — `cast.tsx` (front-facing hen, pig and cat) and `StyleSample.tsx` (scene, timing, sound).
**Status:** built in the Studio only; not rendered.

## What it tests
The thumbnail look in motion: front-facing characters with bold outlines, flat colours, big eyes, blush, a feathered belly, a collar, overalls and tabby stripes. The set has a sunburst sky, a leafy tree, the barn, a fence, daisies, hay bales and a woven basket of wheat.

## Beats
| Time | What happens |
|---|---|
| 0–2 s | "WHO WILL HELP?" pops in; Ruby, Benny and Milo pop in with a bounce |
| 2.6–5.4 s | Ruby waves: "Hello, friends! 👋" |
| 6–9 s | Ruby lifts her wheat, with sparkles: "Look! Golden wheat!" (camera pushes in) |
| 9.6–13 s | "Who will help me?" — Benny and Milo scratch their chins, "?" marks pop |
| 13.6–18 s | Benny, then Milo: "NOT ME!" (head shakes, camera on them) |
| 18.5–21 s | Ruby looks sad (sad trombone) |
| 21.4–25 s | "Then I'll do it myself!" — a determined hop with sparkles |
| 26–30 s | End card: "The Little Red Hen" · "Coming soon on Cucu Adventures!" — everyone bounces |

**Audio:** the story's music bed (`public/redhen/music.mp3`) plus shared library sound effects. There's no voiceover; the dialogue is in speech bubbles.

## Status (paused 2026-10-03, night)
- Done: front-facing cast and 30 s scene built in the Studio (not rendered). Thin self-coloured outlines on the characters, the wheat and all text (`text.tsx`). Smaller Cucu watermark (68 px of a 1080-px short side).
- Next: give the scenery (tree, fence, barn, basket, hay bales, clouds) thin self-coloured outlines too, then review in the Studio and fix layout; optionally add voices with `tools/cast.mjs`.
- Red Hen renders (the 4K film and the 5 shorts) still have the older, bigger logo baked in; re-render them only if the user asks.
