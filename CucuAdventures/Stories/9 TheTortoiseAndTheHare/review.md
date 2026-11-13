# Story review: The Tortoise and the Hare (blueprint → v2)

## v2 (user, 2026-11-11): the Story 8 cast comes back
The user chose reusability: the characters already built for Story 8 return under their Story 8 names (same code, `src/Ants/cast.tsx`), and only Dash is new.

| Blueprint | Now | Kept from Story 8 |
|---|---|---|
| Tilly the Turtle | **Pebble** | pink beanie, loves counting ("Counting? I love counting!" before the count game); a follow-on line at the start line: "Remember Pebble? She helped Milo count one hundred golden berries!" |
| Bumble the Honeybee | **Queen Rosie** (she) | honey dipper, warm "dear" ("Dash dear", "Pebble dear"); "Buzz-a-roo" dropped |
| Scooter the Squirrel | **Bramble** | "whiskers and walnuts!", glasses "on his nose, for once!" |
| Grandpa Hoot the Owl | **Ollie** | "Hoo, hoo, hee hee!", the sleepy owl who "usually naps all day, but today he was wide awake" (and at night he watches over the valley) |
| Dash the Hare | **Dash** (new) | — |

Name clash fixed: with a squirrel called Bramble, **Berry Bramble Hill → Big Berry Hill** and "plump bramble berries" → "plump, juicy berries" (set ref renamed `set-4-big-berry-hill.png`); Pebble now stops by "a round stone", not "a round pebble". Re-checked: 2,270 spoken words, 0 spoken sound-word hits, hook unchanged (75 STRONG). Scores below stand (v1 → v2 changed names and voice tics, not structure).


Skill: `tools/yt-skills/story-review`. Channel voice: `tools/yt-skills/voices/cucu-adventures.md`.
The user's blueprint is kept untouched as `TheTortoiseAndTheHare.md` (Part 2 is the script). The edited script is `Story Script.txt`, in cast format (`SPEAKER (style): line`, `>` on-screen notes).

## Score

| # | Check | Blueprint | v1 | What changed |
|---|---|---|---|---|
| 1 | **Hook** (`hookscore.py` ÷ 10) | 2.6 (26 WEAK) | **7.5 (75 STRONG)** | The blueprint opened "Hello, little explorer! Have you ever tried to walk very, very slowly…" (greeting + a 37-word question). Now a cold open on the funniest moment (Dash asleep on the mossy rock, Tilly tiptoeing past, "NAP NUMBER 3?!"), then: *"What would you do if your friend Dash was ten times faster than you, and you had 5 checkpoints to walk before he got there?"* (ten times faster and the 5 checkpoints are both from the blueprint). |
| 2 | **Promise** | 6 | **9** | The first line says race, speedy bunny, 5 checkpoints: what the titles promise. |
| 3 | **Turn** | 6 | **9** | "Can a tiny turtle really beat a super-speedy bunny? Let's find out together!" by ~0:25; the race map with its 5 checkpoints is on screen from the start line. |
| 4 | **Open loops** | 7 | **9** | A race map (turtle + bunny tokens) and a nap counter (💤 1 → 3) run the whole film; "remember Tilly's walking song, she'll need your help with it later" (paid off on the hill); "Two naps already. Do you think Dash will keep his promise?" before the hill. |
| 5 | **One idea per beat** | 7 | **9** | Every beat has an on-screen note; six places joined by camera travel along the one path (meadow → woods → bridge → hill → finish → twilight meadow). |
| 6 | **Pacing** | 5 | **8** | 3,319 spoken words (≈ 22 min) → 2,216 (≈ 16 min, measured after the voiceover). Cut: scenery the picture already shows, repeated "Dash is so fast" beats, doubled narration of the same action. Kept all 4 join-ins (warm-up, count 1–5, colours, clap chant ×3) + the breathing. |
| 7 | **Payoff** | 6 | **9** | New line answers the hook outright: "So how did a tiny turtle beat a bunny ten times faster? Dash stopped for honey, for games, and for three naps, but Tilly kept walking…" Then the moral once (Grandpa Hoot). |
| 8 | **Close** | 7 | **8** | Moral once, breathing, a shorter goodnight round (Bumble/Scooter/Hoot in one line + a group "goodnight"), one ask (subscribe, via a grown-up). |
| 9 | **Voice fit** | 6 | **9** | Spoken sound words made plain: "Zzz… snore" ×3 → "Snore…" (Zzz on screen), "Oooh" → "Ooh", "Wheee" → "Whee", "Ahh, yawn!" → a yawn shown on screen; "Blink, blink!", "Twitch, twitch!", "Gasp!" said as words → acted instead. `cast.mjs` rule check: 0 hits. |
| 10 | **Facts / consistency** | 6 | **9** | Bumble and Scooter suddenly cheering at the finish (they were back at the woods and the bridge) → one line says they hurried ahead the short way. Nap counting is consistent (Nap Number One/Two/Three). Scooter's line used style `terrified` for a mild "oh dear" → `excited`. |
| | **Total** | **59** | **86** | Target ≥ 80 met, hook STRONG |

## Hooks tried (`hookscore.py`)

| Score | Hook |
|---|---|
| **75 STRONG** ✅ | What would you do if your friend Dash was ten times faster than you, and you had 5 checkpoints to walk before he got there? |
| 75 STRONG | What would you do if your friend Dash was ten times faster than you, and you had 5 checkpoints to walk before sunset? (no sunset rule in the story: not used) |
| 75 STRONG | …and you had to walk 5 checkpoints before he could win? / …to cross before him? |
| 61 WORKABLE | Could you win a race against a bunny ten times faster than you, with only your tiny turtle steps, before the Golden Berry Cup is gone? |
| 56 WORKABLE | Can you guess how a tiny turtle beat the fastest bunny in the valley? Dash the Hare took 3 naps in 1 big race, and Tilly the Turtle never stopped once! (answers itself) |
| 48 WEAK | Have you ever raced someone ten times faster than you? Tilly the Turtle did, and the speedy bunny stopped for 3 naps! |
| 26 WEAK (blueprint) | Hello, little explorer! Have you ever tried to walk very, very slowly while someone else zoomed past you like a rocket? … |

The 75 ceiling is the same as Story 8: every longer variant loses on brevity.

## What else I found in the blueprint
- **Cast looks repeat Story 8** (turtle, bee, owl, squirrel = Pebble, Rosie, Ollie, Bramble) → resolved in v2: reuse them with their Story 8 names (user, 2026-11-11).
- **View numbers** in Part 1 (38M, 21M…) are not verified here and are not used in the film or package.
- **Shorts** (Part 3): Short 2 asks kids to count numbers but then says colours; Shorts end with "tap the link". They'll follow the house Shorts rules instead (new hook ≥ 72, 35–45 s, captions, own cover).
- **Images**: the 17 Gemini images were cleaned of the sparkle watermark (`tools/gemini-dewm.py`) and moved to `media/images/` (see `plan.md`).
