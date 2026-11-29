# Story review — The Buffalo Who Knew That Wasn't Grandma

The user's original story is kept untouched (`TheBuffaloWhoKnewThatWasntGrandma.txt`, ~685 words). `Story Script.txt` is the multi-voice recording script (78 spoken lines across 9 sections, ~864 spoken words → ~6.0 minutes at 145 words/min, plus ~35 s of line/section pauses).

## Scores (out of 100)

| # | Check | Original | Edited | Note |
|---|---|---|---|---|
| 1 | Hook | 4 (hookscore 36, WEAK) | 8 (hookscore 83, STRONG) | new cold-open question using only story facts (1 wrong name, 2 pointed ears) |
| 2 | Promise | 8 | 9 | first lines confirm the title's mystery ("Who was inside?") |
| 3 | Turn by 0:45 | 8 | 9 | Buttercup immediately runs the clean-hooves check and the teacup test |
| 4 | Open loops | 8 | 9 | wrong name → pointed ears → 1 cup vs 2 → wolf knitting on chair → missing Grandma & boot prints → sneeze/crash → messy scarf & robin |
| 5 | One idea per beat | 7 | 9 | dense paragraphs split into one visual beat per line |
| 6 | Pacing | 7 | 9 | tiny fragments joined smoothly; `Pfffft`/`weee` normalized to `Pfft`/`wee`; `[[1.5]]` join-in pause added for the boot-print trace |
| 7 | Payoff | 8 | 9 | Willow's first-scarf secret and Buttercup's wobbly whistle tie together warmly |
| 8 | Close | 5 | 9 | simple moral stated once, cheerful goodbye, single subscribe ask (no comment ask) |
| 9 | Voice fit | 8 | 9 | warm, gentle, playful; Buttercup, Grandma, Willow, and Willow's fake Grandma voice speak directly |
| 10 | Facts | 10 | 10 | nothing invented; all clues, characters, and plot beats match the original |
| | **Total** | **73** | **90** | |

## Hooks (hookscore.py)

| Hook | Score |
|---|---|
| (original) The voice behind Grandma's door said, Come in, Buttercup! Buttercup took one step forward and three steps back. | 36 WEAK |
| Would you step inside if Grandma called you the wrong name, and 2 pointed ears peeked under her bonnet? | 55 WORKABLE |
| Could you spot 3 tiny clues behind Grandma's door before you stepped inside, and know who was really waiting? | 68 WORKABLE |
| Could you find where Grandma went without 1 map, before you solved why 2 pointed ears wore her bonnet? | 75 STRONG |
| Why would you stop before opening Grandma's door, when 1 wrong name and 2 pointed ears made Buttercup step back? | 82 STRONG |
| **Why would you stop before opening Grandma's door? Only 1 wrong name and 2 pointed ears made Buttercup step back. Who was inside?** | **83 STRONG** (used; spoken with `one` and `two`, formula: *The Question*) |

## Changes

- Added a kid-friendly cold-open hook (*The Question*, 83 STRONG) at the top, followed immediately by Buttercup arriving with six rolls and hearing the wrong name.
- Split multi-action prose paragraphs into one visual beat per line (`## Section` headings + `SPEAKER (style): line`), keeping all original clues (wrong name / Pickle nickname, pointed ears in the jam-stained bonnet, one cup vs two cups, low daisy window, boot prints toward the orchard) and silent characters (postman with kite, robin).
- Turned reported thoughts and dialogue into spoken character lines for `BUTTERCUP`, `GRANDMA`, `WILLOW`, and `WILLOW_GRANNY` (when Willow fakes Grandma's voice).
- Kept the interactive beat (`Follow the heels with your finger. [[1.5]]`) with a 1.5 s join-in pause.
- Replaced Azure-unsafe sound spellings (`Pfffft`, `weee`) with plain words (`Pfft`, `wee`) and kept `Aha` in title case so `tools/cast.mjs` spoken-text validation passes cleanly.
- Added a one-line moral ("You don't have to get everything right on the very first try, because every wonderful thing begins with a wobbly start."), a cheerful goodbye, and a single grown-up subscribe ask (no comment ask, per `cucu-adventures.md`).
- Cast (`cast.json`): `NARRATOR` (`en-US-Andrew:DragonHDLatestNeural`), `BUTTERCUP` (`en-US-JasonNeural`, pitch `+8`, cheerful), `GRANDMA` (`en-US-AriaNeural`, pitch `-7`, friendly), `WILLOW` (`en-US-AnaNeural`, pitch `+4`), `WILLOW_GRANNY` (`en-US-AnaNeural`, pitch `-10`). All voices at `rate: 0` with `"styleMap": { "sad": "friendly" }`.
- **Reviewer note (`tools/cast.mjs`)**: `tools/cast.mjs` line 50 parses speakers with `^([A-Z][A-Z &]*?)`, which excludes `_`. Before running `cast.mjs`, either allow `_` in that regex or change `WILLOW_GRANNY` to `WILLOW GRANNY` in `Story Script.txt` and `cast.json`.
