# Story review — The Girl Who Sailed in a Walnut Shell

The user's original story is kept untouched (`TheGirlWhoSailedInAWalnutShell.txt`, ~545 words). `Story Script.txt` is the multi-voice recording script (76 spoken lines across 9 sections, 868 spoken words → ~6.0 minutes at 145 words/min, plus ~32 s of line/section/join-in pauses).

## Scores (out of 100)

| # | Check | Original | Edited | Note |
|---|---|---|---|---|
| 1 | Hook | 3 (hookscore 32, WEAK) | 8 (hookscore 84, STRONG) | new cold-open question using only story facts (1 walnut shell, no oar, lost tablecloth, window) |
| 2 | Promise | 7 | 9 | first sentence immediately sets up the walnut-shell voyage promised by the title |
| 3 | Turn by 0:45 | 8 | 9 | spoon floats past the second-floor window, dollhouse flood explained, walnut boat launched promptly |
| 4 | Open loops | 8 | 9 | spoon mystery → waterfall → no wind/no oar → blinking dots → Father Frog hopping away → how to wave → stuck on root → front-step cargo & green stone |
| 5 | One idea per beat | 6 | 9 | dense prose paragraphs split into one visual beat per line (`## Section` headings + `SPEAKER (style): line`) |
| 6 | Pacing | 7 | 9 | staccato fragments joined smoothly for natural TTS; `[[1.5]]` join-in pause added for the bath-paddling beat |
| 7 | Payoff | 9 | 9 | every missing item (spoon, tablecloth, 2 shoes, 4 slippers) returns on the front step; green stone balances future trips |
| 8 | Close | 4 | 9 | one-line gentle moral, cheerful goodbye naming the cast, single grown-up subscribe ask (no comment ask) |
| 9 | Voice fit | 8 | 9 | warm, gentle, witty; preserves Millie's dry `"rather"` humour and plain Azure-safe words (`Plink`) |
| 10 | Facts | 10 | 10 | nothing invented; all clues, numbers, characters, and plot beats match the original |
| | **Total** | **70** | **90** | |

## Hooks (hookscore.py)

| Hook | Score |
|---|---|
| (original) The red sail was ready. The walnut boat was ready. Its captain was still looking for her left shoe when the kitchen spoon floated past the window. | 32 WEAK |
| How can you sail 1 walnut boat across a flooded garden without an oar, before Nell reaches the flowerpot waterfall? | 70 WORKABLE |
| If you saw 1 silver spoon floating past your window, how would you rescue Nell's lost tablecloth without an oar? | 70 WORKABLE |
| Could you sail 1 walnut boat without an oar, before Nell loses 1 silver spoon and 2 yellow slippers? | 71 WORKABLE |
| How would you stop 1 walnut boat with 1 spare shoe, before the flowerpot waterfall takes Nell's spoon? | 81 STRONG |
| What would you do if 1 silver spoon floated past your 2nd floor window, before Nell lost her tablecloth? | 84 STRONG |
| **What would you do if you sailed 1 walnut shell without an oar, before Nell lost her tablecloth? Who was sailing past her window?** | **84 STRONG** (used; spoken with `one`, formula: *The Question*) |

## Changes

- Added a kid-friendly cold-open hook (*The Question*, 84 STRONG) confirming the title promise right away, using only real story facts.
- Split multi-action paragraphs into 76 single-beat lines across 9 sections (`## Section` headings + `SPEAKER (style): line`), keeping every original clue and plot beat in exact order.
- Assigned direct dialogue to `NELL`, `MILLIE`, `FROGLETS`, and `FATHER FROG` so every character speaks in their own voice while preserving Millie's dry `"rather"` humour.
- Joined clusters of tiny fragments with commas for smooth Azure TTS phrasing, kept `Plink` as a plain word (no all-caps or stretched sound words), and added a `[[1.5]]` join-in pause after `"Right hand, left hand. Which way does the boat go?"`.
- Added a one-line gentle moral ("When you are stuck, look at what you already have, because two hands, a shoe, or a tablecloth might be all you need."), a cheerful goodbye naming the characters, and a single grown-up subscribe ask (no comment ask, per `cucu-adventures.md`).
- Cast (`cast.json`): `NARRATOR` (`en-US-Andrew:DragonHDLatestNeural`, pitch `0`), `NELL` (`en-US-AnaNeural`, pitch `+2`), `MILLIE` (`en-GB-Sonia:DragonHDLatestNeural`, pitch `+4`), `FATHER FROG` (`en-US-DavisNeural`, pitch `-10`, `friendly`), `FROGLETS` (`en-US-JasonNeural`, pitch `+12`, `excited`). All voices at `rate: 0` with `"styleMap": { "sad": "friendly" }`.
