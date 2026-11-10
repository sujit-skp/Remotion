# Story review: The Ant and the Grasshopper (blueprint → v1)

Skill: `tools/yt-skills/story-review`. Channel voice: `tools/yt-skills/voices/cucu-adventures.md`.
The user's blueprint is kept untouched as `TheAntAndTheGrasshopper.md` (Part 3, Section 4 is the script). The edited script is `Story Script.txt`, in cast format (`SPEAKER (style): line`, `>` on-screen notes).

## Cast change (user, 2026-11-10)
The cast follows the user's reference images (`RefCharImgaes/1–6.png`), not the blueprint's text, and names that Story 7 already used are replaced:

| Ref | Character | Replaces in the blueprint |
|---|---|---|
| 2.png ant | **Milo** — blue neckerchief, woven basket backpack | Milo (vest + red boots dropped, the ref wins) |
| 1.png grasshopper | **Sunny** — yellow scarf, wooden fiddle + bow | Sunny (orange polka-dot scarf + leaf fiddle dropped) |
| 5.png turtle | **Pebble** — baby turtle, pink beanie with pom-pom | the twin baby ants Pip & Tilly (both names used in Story 7) |
| 3.png bee | **Queen Rosie** — round bee with a honey dipper, Cozy Hill's baker | Queen Rosie the baker ant |
| 6.png owl | **Ollie** — big round sleepy owl, red bow tie | Barnaby the badger (name used in Story 7; owls really do sleep by day) |
| 4.png squirrel | **Bramble** — round glasses he keeps losing | Bramble |

## Score

| # | Check | Blueprint | v1 | What changed |
|---|---|---|---|---|
| 1 | **Hook** (`hookscore.py` ÷ 10) | 3.8 (38 WEAK) | **7.5 (75 STRONG)** | The blueprint opened with "Hello, little adventurers! Welcome back…" (a channel intro). Now a cold open on Sunny's super jump for berry 100, then: *"What would you do if your friend Sunny played all day, while you needed 100 golden berries before the first snowflake?"* |
| 2 | **Promise** | 6 | **9** | The first line says berries, 100, first snowflake, a friend who plays: the title's promise. |
| 3 | **Turn** | 5 | **8** | "Who is right, the busy little ant or the bouncy grasshopper? Let's find out!" by 0:25; Cozy Hill + the jar by ~1:00. |
| 4 | **Open loops** | 7 | **9** | The 90 → 100 counter runs the whole film; "we're going to need this song later"; Milo's foot taps, then he finally smiles; "who is right?" is answered at the end. |
| 5 | **One idea per beat** | 8 | **9** | Every beat has an on-screen note; five places joined by zoom-throughs (meadow, brook, tree, Shiver Hill, inside Cozy Hill + night). |
| 6 | **Pacing** | 6 | **8** | The blueprint assumes 130 wpm to reach 22–24 min; the house rule is natural pace. Picture-only narration cut: 1,979 spoken words ≈ 14 min at the cast's usual pace (measured after the voiceover). Eight join-ins, about one every 1.5–2 min. |
| 7 | **Payoff** | 7 | **9** | "So, who was right this morning? Both of them!" answers the hook explicitly, then the moral once. |
| 8 | **Close** | 6 | **8** | Moral once (narrator), one ask (subscribe, via a grown-up), whispered chant, goodnight. The breathing moment stays (bedtime). |
| 9 | **Voice fit** | 5 | **9** | Spoken sound words are plain now (Yaaaawn, Hrrrgh, Ooooh, whooooosh, ONE HUNDRED, SUPER BOING, STOP, HEE-HEE → plain words, big words on screen only). `cast.mjs` check: 0 hits. |
| 10 | **Facts / consistency** | 5 | **9** | Berry count fixed: the blueprint had "three berries on this lower branch, one on the middle, one way up high" (= 5) when only 3 were needed. Now 90 + 5 + 2 + 1 + 1 + 1 = 100, one counter all the way. Berries go in one place (Rosie's wagon), not backpack → wagon → jar. Character looks follow the refs. |
| | **Total** | **59** | **86** | Target ≥ 80 met, hook STRONG |

## Hooks tried (`hookscore.py`)

| Score | Hook |
|---|---|
| **75 STRONG** ✅ | What would you do if your friend Sunny played all day, while you needed 100 golden berries before the first snowflake? |
| 75 STRONG | What would you do if your friend played music all day, and you needed 100 golden berries before the snow fell? |
| 75 STRONG | What would you do if your friend Sunny played music all day, while you had to find 100 golden berries before the first snowflake fell? |
| 72 STRONG | What would you do if your best friend played music all day, while you had to find 100 golden berries before the first snowflake fell? |
| 70 WORKABLE | …same + "Could his fiddle save winter?" (too long) |
| 60 WORKABLE | What would you do if a grasshopper knocked on your door in the snow? Milo the ant had 100 golden berries, and only one choice to make! |
| 48 WEAK | Milo has 99 golden berries, the snow is falling, and berry number 100 is stuck at the top of the tallest tree! Can you guess who reaches it? |
| 38 WEAK (blueprint) | Hello, little adventurers! Welcome back to Cucu Adventures! … Have you ever had to clean up your toys…? |

Every variant above 75 lost points on brevity, so the hook rests at 75 (the house target is 80–90; the 75 hook is the best of 4 rounds).

## What else I found in the blueprint
- **View numbers** in Part 1 (2,249 / 2,000 / 1,900…) are not verified here and are not used in the film or package.
- **Shorts**: the blueprint's Shorts end with "tap the link below" (does nothing in a Short) and are 20–30 s; they'll follow the house Shorts rules instead (new hook ≥ 72, 35–45 s).
- **Runtime**: ≈ 14 min vs the blueprint's 22–24. If longer is wanted, a natural addition is a scene where Bramble rides the pulley basket with Pebble (new action, not repetition).
- **Voices** (`cast.json`, all at 1×): narrator Aria (as every Cucu film) · Milo Guy +10 · Sunny Jason +4 · Rosie Nancy · Pebble Ana +4 · Ollie Christopher −6 · Bramble Brandon +8. `sad` → hopeful/friendly.
