# Shorts plan — Toby the Little Pumpkin (new Shorts approach, 2026-10-15)

## Why the old Shorts got ~0 views (Goose / Red Hen)
- They opened on the film's own narration from mid-story: a line that assumes the previous minute. A stranger scrolling has no reason to stop.
- A static title card sat over the first ~4 s while story audio ran; nothing spoke *to* the viewer in the first second.
- 30–60 s clips with set-up before the fun part; no loop.

## New rules (every Cucu Short)
1. **A NEW spoken first line** (narrator, recorded for the Short), starting at frame 0. Hook scored with `hookscore.py`, **STRONG (≥ 72) only**, facts from the story only.
2. **Motion at frame 0**: open on 1–1.5 s of the Short's payoff (the most magical frame) under the hook, then cut into the moment. No fade-in, no title card.
3. **On-screen text for the first 2 s**, different words from the spoken line, big, top of frame; captions after.
4. **35–45 s total**; the last line sets up the first line, so it loops.
5. **Participation**: count with me / say it with me / guess — kids answer the screen, which drives rewatches.
6. **Native vertical framing**: characters big and centred, nothing cropped.
7. **Made for kids**: the hook works for the parent scrolling too; titles carry search words (pumpkin story, Halloween story for kids).

## The five Shorts
| # | Short | Span (film) | Hook (score) | On-screen 0–2 s | Loop |
|---|---|---|---|---|---|
| 1 | Say the magic words | 11:05.3–11:37.7 (lines 96–99) | "Could you make Toby glow before Halloween is lost? He never could, but 3 magic words might work. Ready?" (**81**) | SAY IT WITH ME! ✨ | ends "I'm really glowing!" → hook asks "could you make Toby glow?" |
| 2 | Count to 3 | 2:13.1–2:47.8 (lines 17–20) | "Could you count to 3 with Toby before the whole patch sees him fail? He has never glowed. What happens?" (**81**) | 1… 2… 3… GLOW? | ends "I just wish I knew what my special thing was" → "could you count to 3 with Toby?" |
| 3 | The tickle sneeze | 5:48.7–6:21.3 (lines 51–53) | "What would you do if a ticklish tree dropped 3 leaves on you before you could save Halloween? Toby couldn't stop this sneeze!" (**76**) | DON'T SNEEZE! 🍂 | ends "my branches get very giggly!" → the tree drops leaves again |
| 4 | The bell trick | 8:57.2–9:32.9 (lines 78–81) | "What would you do if a star was trapped under a giant bell you can't push? Toby has 1 clever trick before Halloween is lost!" (**74**) | CAN YOU GUESS? 🔔 | ends "I'm free! Thank you!" → "a star trapped under a bell" |
| 5 | Two little words | 12:44.1–12:51.7 + 13:04.0–13:28.2 (lines 113–114, 119–120) | "What would you do if every light in your town went out before the Halloween parade? Toby fixed it with 2 words!" (**72**) | 2 WORDS = MAGIC ✨ | ends on the whole village glowing → "every light went out" |

Rejected (invented facts): "Would you give up if you failed 100 times?" (78), "a bell 10 times your size" (66). Earlier drafts without stakes or "you" scored 35–57 (WEAK/WORKABLE).

## Build notes
- Hook lines: new narrator lines (Aria, `cast.json` NARRATOR, style excited), generated with `tools/cast.mjs` from a small `shorts-script.txt`; plain words only.
- Opening teaser frames: Short 1 Toby fully glowing · 2 the "1 2 3" bubbles · 3 the A-CHOO leaf burst · 4 the bell tipping (ding) · 5 the square bursting gold.
- 1080×1920 comps rendered at `--scale=2` (2160×3840), captions placed with `tools/caption-slots.mjs`, one cover per Short (8K PNG), watermark on.
