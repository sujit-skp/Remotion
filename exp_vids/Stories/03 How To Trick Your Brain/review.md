# Story review — How To Trick Your Brain (v1 → v2)

Skill: `tools/yt-skills/story-review`. Channel voice: `tools/yt-skills/voices/bazinga-reality.md`.
Original kept as `voiceover script - v1.txt` (+ `voiceover - v1.json/.srt`, `sentences - v1.txt`, `words - v1.txt`).

## Score

| # | Check | v1 | v2 | What changed |
|---|---|---|---|---|
| 1 | Hook (`hookscore.py` ÷ 10) | 4 (41 WEAK) | **10 (96 STRONG)** | New cold open: a "why" question with a contrast every viewer has lived (an hour lost before a 2-minute task, never before TikTok) and the stakes ("your brain thinks work could kill you"), paid off at ~1:20 (tiger vs tax return); "2-minute task" sets up Trick #1 |
| 2 | Promise | 6 | 8 | "Trick your brain" is set up by line 2 and "four tricks" is promised by ~0:50 |
| 3 | Turn by 0:45 | 6 | 7 | "In the next few minutes…" (a soft intro) → "So I'm going to show you… four tricks…" at ~0:50; filler lines removed before it |
| 4 | Open loops | 3 | **8** | "the last one sounds completely wrong" (paid off at Trick 4) + a teaser at every trick change |
| 5 | One idea per beat | 8 | 8 | unchanged (the visuals already work) |
| 6 | Pacing | 5 | 7 | Trick 3 and Trick 4 trimmed (5 lines cut); the long tip lists are shorter |
| 7 | Payoff | 8 | 8 | the recap delivers all four; the "sounds wrong" trick is now an explicit payoff |
| 8 | Close | 8 | 9 | one ask (comment which trick); the extra trailing line was cut |
| 9 | Voice fit | 7 | 8 | no "in the next few minutes" intro |
| 10 | Facts | 5 | **9** | removed "willpower runs out by 10 A.M." (ego-depletion research failed to replicate) and the invented "nine times out of ten"; softened the prefrontal-cortex claim |
| | **Total** | **60** | **82** | target 80 ✅; the weakest check left is the turn (~0:50, not 0:45): moving it earlier would mean reordering scenes |

Runtime: v1 10:34 → v2 ≈ 10:25 (at v1's 165 wpm). The teasers cost about what the cuts saved: this edit is about structure, not length.

## Hooks tried (`hookscore.py`)

| Score | Hook |
|---|---|
| **96 STRONG** ✅ | Why do you lose 60 minutes before every 2-minute task, but never before TikTok? Your brain thinks work could kill you. |
| 100 | Why do you waste 60 minutes before a 2-minute task? But what if your brain never lets you start? *(perfect keyword score, but vague with no picture: rejected by ear)* |
| 84 | You waste 1 hour before every 2-minute task. But why? Your brain thinks your tax return could kill you. |
| 72 | Why do you waste an hour before you start anything hard? Your brain thinks your tax return is a saber-toothed tiger. |
| 70 | You lose an hour scrolling before every hard task, but it's not laziness. Your brain is running a 10,000-year-old survival trick on you. *(the 10,000-year figure is not sourced, so this one was dropped)* |
| 60 | Why does your brain let you scroll for an hour, but never start a two-minute task? It's not laziness. It's fear. |
| 59 | Your brain treats your tax return like a saber-toothed tiger, and that's why you lose hours before you start. But you can trick it. |
| 55 | You waste two hours a day avoiding one task, but you're not lazy. Your brain thinks that task could kill you. |
| 41 (v1) | Ever sit down at your desk, stare at a huge, important task, and then suddenly realize you've spent an hour organizing your desktop icons? |

Round 1 (all ≤ 55): `review/hooks.txt`; round 2 (best 72): `review/hooks2.txt`; round 3 (best 96–100): `review/hooks3.txt`.
The scorer counts signal words (numbers, "you", stakes and curiosity words), so 90+ is easy to reach by stuffing them in; every candidate was also judged by ear, and the 100 lost to the 96.

## Changes (142 of 156 sentences kept word for word)

**Added**
- Cold open (2 lines, ~7 s) before the desk scene.
- Turn: "So I'm going to show you how this system works, and four tricks that use its own cheap tactics against it. And the last one sounds completely wrong."
- Teasers:
  - end of Trick 1: "But starting is only half the battle…";
  - end of Trick 2: "Bribery works. But the next trick works even on days when you have zero motivation…";
  - end of Trick 3: "And now, the trick that sounds completely wrong."
- Trick 4: "Often, once you've started, you'll keep going. That's trick number one, sneaking back in." (a callback, replacing the invented statistic).

**Cut**
- "What if that feeling is just your get-out-of-jail-free card…"
- "That's right."
- "Your willpower… runs out by ten A.M."
- "Make it so you'd have to spend more energy avoiding them…"
- "…to wall off distracting sites"
- "The more steps you add…"
- "Allowing for boredom can actually make focused work…"
- "Think of it like an athlete…" (2 lines)
- "I'm genuinely curious to see what works for you."

**Reworded:** the willpower line ("relying on willpower") and the prefrontal-cortex line ("Real rest lets the planning part of your brain… recharge").

## Animation impact
- Kept sentences reuse their v1 animation through the time map.
- **New scenes needed (4 slots):**
  1. the cold open (Hero at the desk: a "2 MIN" task card with a "60 MIN" clock spinning past it, while the phone/TikTok gets an instant grab; then the Brain mascot screams at the task like it's a monster; reuses `HomeOffice` and the phone from Part 1 A);
  2. the turn line (four trick cards, with #4 marked "?!");
  3. three short teaser beats at the trick changes;
  4. the "trick #1 sneaking back in" callback.
- Cut lines are skipped by the time map. The seams (get-out-of-jail card, 10 A.M. battery, athlete, boredom) need a stills check.

## Titles (`title.py`, step 7 done early)

Ten written (`review/titles.txt`); every one scored 94 except "Your Brain Thinks Work Could Kill You. Here's the Fix." (76, no number). Kept in `Package.md`:

| # | Title | Score | Pair it with thumbnail |
|---|---|---|---|
| 1 | You're Not Lazy: 4 Ways to Trick Your Brain Into Working | 94 | **JUST 2 MINUTES** (pair 98) or DO IT ANYWAY! (98); not FORCE IT/TRICK IT or BRIBE YOUR BRAIN (they repeat "trick"/"brain") |
| 2 | Why You Waste 60 Minutes Before Every 2-Minute Task | 94 | **FORCE IT / TRICK IT** or BRIBE YOUR BRAIN (98); not JUST 2 MINUTES (repeats "2 minutes") |
| 3 | Stop Procrastinating: The 2-Minute Rule + 3 More Tricks | 94 | BRIBE YOUR BRAIN or DO IT ANYWAY! |
| 4 | Why You Procrastinate: 4 Tricks Your Brain Can't Resist | 94 | JUST 2 MINUTES or DO IT ANYWAY! |

Title 2 is the hook's own line, so the first seconds confirm the click. Every title has a number. All are under 60 characters, so desktop doesn't cut them; on mobile the subject survives the cut.
The existing 8K thumbnails all still work, so no thumbnail re-render is needed.

## Final (2026-10-08)
- Voiceover: Andrew HD, regenerated with natural paragraph pauses (0.6–1.0 s; `tools/tts.mjs` now keeps paragraph breaks inside requests), 161 wpm, 10:37.
- 6 new scenes built (cold open, the "?!" card tease, 3 trick-change teasers, the trick #1 callback). The v1 jail card and the "9 / 10" board are hidden under v2. Every new scene and seam was stills-checked.
- Package: titles, timestamps (01:08 / 02:47 / 04:31 / 06:10 / 07:52 / 09:35) and description (3,985 characters) updated.
