# Story review — The Little Bat Who Moved the Giant Pumpkin

The user's original story (`TheLittleBatWhoMovedTheGiantPumpkin.txt`) is kept untouched. `Story Script.txt` is the recording script: one sentence or dialogue beat per line, natural flowing sentences for Azure TTS (no tiny 2-word fragments or stretched/all-caps words), and the cold-open hook and closing moral/goodbye added. Spoken: ~598 words → about 4.5–5 minutes with holds and pauses.

## Scores (out of 100)

| # | Check | Original | Edited | Note |
|---|---|---|---|---|
| 1 | Hook | 3 (hookscore 34, WEAK) | 9 (hookscore 85, STRONG) | cold-open question using only story facts |
| 2 | Promise | 8 | 9 | giant pumpkin blocking the door + 3 baby bats confirmed in line 1 |
| 3 | Turn by 0:45 | 8 | 9 | Pock sniffs, Bear answers from outside, stakes (first flight tonight) set right away |
| 4 | Open loops | 8 | 9 | why does pushing wedge it tighter → what's above the knothole → how to loop the vine → will the pumpkin clear the root → first flight |
| 5 | One idea per beat | 8 | 9 | multi-sentence paragraphs split into single visual beats |
| 6 | Pacing | 7 | 8 | tiny fragments ("He sniffed. Moons didn't...") joined with commas; ~150 wpm flow |
| 7 | Payoff | 8 | 9 | hook's "Why?" answered explicitly: looking from above shows the stone, root, smile-shaped track, and gentle sideways turn |
| 8 | Close | 6 | 9 | one simple moral + goodnight + subscribe ask (no comment ask) |
| 9 | Voice fit | 8 | 9 | warm, playful, kid-safe; Pock, Bear, and youngest Baby Bat speak their lines |
| 10 | Facts | 10 | 10 | nothing invented |
| | **Total** | **74** | **90** | |

## Hooks (hookscore.py)

| Hook | Score |
|---|---|
| (original) Pock woke upside down to find an orange moon blocking his front door. He sniffed. Moons didn't smell like soup. | 34 WEAK |
| Could you move 1 giant pumpkin without pushing harder than a bear, before 3 baby bats miss their first flight? Pock looked up. Why? | 73 STRONG |
| How could you move 1 giant pumpkin before 3 baby bats miss their first flight? Bear pushed harder, and it stuck tighter. Why? | 75 STRONG |
| How would you move 1 giant pumpkin before 3 baby bats miss their first flight? Pushing only wedged it tighter, until Pock looked up. Why? | 76 STRONG |
| If you had to move 1 giant pumpkin before 3 baby bats miss tonight's flight, what would you try? Pushing only stuck it tighter. Why? | 77 STRONG |
| **Could you move 1 giant pumpkin before 3 baby bats lose their first flight? Pushing only wedged it tighter, until Pock looked up. Why?** | **85 STRONG** (used; spoken with "one" and "three") |

## Changes
- Cold-open hook added (`85 STRONG`, The Question formula): frames the puzzle and stakes using only facts from the story.
- Joined tiny fragments (`"He sniffed, because moons didn't smell like soup"`, `"Once around, twice around, and he handed the end to Hedgehog"`, `"Bear looked down and moved his foot out of the loop, because..."`) so Azure Andrew HD reads smoothly instead of staccato.
- `"We're pushing!"` attributed to `BEAR` (matching the next paragraph's reveal of Bear's voice outside the tree).
- Moral + goodbye added at the end: `"Sometimes, when pushing harder only makes a problem stick, stepping back to look from above shows the gentle turn that moves it."` followed by goodnight and a grown-up subscribe ask.
- The 6 `[Children's turn: ...]` notes become non-spoken on-screen join-in signs with holds in `holds.json`:
  1. `Find the curved stem!`
  2. `Push palms together!`
  3. `Turn your fist past the root!`
  4. `Loop twice... tug gently!`
  5. `Count 3 bats: 1, 2, 3!`
  6. `Fold hands like resting wings!`
- Speakers: `NARRATOR` (Andrew HD), `POCK` (Jason, +8 pitch), `BEAR` (Davis, -6 pitch), `BABY_BAT` (Ana, +8 pitch). Goat and Hedgehog act in the scenes without spoken lines, matching the story.
