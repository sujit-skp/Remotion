# Story review — 12 What Overthinking Does to Your Brain

Reviewed 2026-11-20 with the `story-review` skill + `yt-script`, the channel voice (`tools/yt-skills/voices/bazinga-reality.md`)
and `BazingaReality/CLAUDE.md`. **No user draft**: the user asked for the Quill & Kingdom path ("do real research … create
script, score it"), so Claude researched (`research.md`, 24 studies, each web-checked on 2026-11-20) and wrote the script.
Master `script-beats.md` → `scripts/gen-scripts.py` → `voiceover script.txt` (narrator, tagged, `# SKIT n` markers),
`skits.txt` (7 skits, `dialogue.mjs` format), `Story Script.txt` (plain).

**v1: 2,859 narrator words (120 lines) + 7 skits (264 words) ≈ 21 min** at 155 wpm. Length sits between the channel's
10–15 min rule and the 30–40 min films of Stories 09–11: every extra minute would have needed unverified material.

**The spine:** one night, hour by hour. 10:47 PM, Noah's boss texts "Can we talk tomorrow?"; each chapter is a clock
time (10:52 · 11:30 · 12:40 · 1:55 · 3:10 · 4:20 · 5:30 · 9:00) and asks one question (where it comes from, why it
won't stop, body, sleep, decisions, mood, the fix); the 9 AM meeting pays it off (she offers him the client pitch) and
LaFreniere & Newman's 91 % lands the point that the meeting in your head is worse than the real one.

## Score

| # | Check | Draft 1 | v1 | Notes |
|---|---|---|---|---|
| 1 | **Hook** (`hookscore.py` ÷ 10) | 6.0 (60 WORKABLE) | **8.7 (87 STRONG)** | Draft 1 "Your boss texts you 4 words at 11 PM: can we talk tomorrow?…" had no stakes. Final: "You could lose a night to four words from your boss, and never notice what it costs your brain. What does overthinking actually do?" — "you" first, cost named, title question, 21 words. |
| 2 | **Promise** | 8 | **9** | The hook asks the title; the turn names the four costs (body, sleep, decisions, mood) + the fix. |
| 3 | **Turn** by 0:45 | 8 | **9** | "So tonight, we're going to follow Noah's brain, hour by hour, until the meeting" at ~0:40; the night strip appears. |
| 4 | **Open loops** | 7 | **9** | "the meeting is not what he thinks" (→ Ch 8); "Remember that one" — Masicampo's plan (→ Ch 4 to-do lists, Ch 7 tool 3); the idle engine (Ch 1 → sgPFC link Ch 6 → nature walk Ch 7); the white bear (Ch 2 → tool 4 "remember the white bear"); "why" (Ch 6 → skit 6 → tool 1 why→how); each chapter's clock time pulls to the next. |
| 5 | **One idea per beat** | 8 | **9** | 120 narrator lines, every one with an ON SCREEN note; studies told as a picture (jam jars, bell, putting green, poster). |
| 6 | **Pacing** | 7 | **8** | A skit after every chapter (Noah + his brain); no chapter longer than ~3 min; numbers kept to one per beat. |
| 7 | **Payoff** | 8 | **9** | Ch 8 asks the title again and answers it in five plain clauses, matching the five icons on the night strip. |
| 8 | **Close** | 8 | **9** | "What can I do?" (four words to answer four words) → one subscribe line + "go to bed". |
| 9 | **Voice fit** | 8 | **9** | Second person, wry, calm; no "dive in"/"game-changer"; a "talk to a doctor" line where depression comes up. No caps/stretched spoken words (`gen-scripts.py`: none). |
| 10 | **Facts** | 7 | **9** | Every study in `research.md`; draft-1 overstatements fixed (below). |
| | **Total** | **75** | **88.7** | Target ≥ 85 ✅ |

## Hooks scored (`hookscore.py`, all in `hooks.txt`)

| Hook | Score |
|---|---|
| **You could lose a night to four words from your boss, and never notice what it costs your brain. What does overthinking actually do?** | **87 STRONG ✅ used** |
| You'll replay 4 words from your boss 50 times before morning, and never notice the cost. What does overthinking do to your brain? | 88 — not used: "50 times" is an invented number |
| You'll lose sleep over 4 words from your boss, and never notice what else it costs your brain. What does overthinking actually do? | 87 |
| Your boss texts you 4 words at 11 PM. You'll replay them until 3 AM, and never notice the cost. What does overthinking do to your brain? | 84 |
| You'll replay 4 words from your boss until 3 AM, and never notice what it costs your brain. What does overthinking actually do? | 80 |
| Your boss sends you 4 words at 11 PM, and you won't sleep. 91% of worries never come true. So why can't your brain stop? | 76 — gives the payoff away |
| Your boss texts you 4 words at 11 PM: can we talk tomorrow? You'll replay them all night. What is that doing to your brain? | 60 (draft 1) |

## Changes from draft 1 (fact + clarity fixes)
- "73 % of young adults overthink" (popular Nolen-Hoeksema quote) → cut: no primary figure found.
- Zeigarnik's waiters → cut (replications fail); Masicampo & Baumeister 2011 carries the "unfinished goals" point.
- Ottaviani 2016 "sixty studies" → "dozens of studies" (count not confirmed from the paper).
- MBCT "relapse 66 % → 37 %" → "cut the risk of relapse" (sources disagree on the MBCT arm: 37 % vs 40 %).
- Wilson 2014: only the 42 people who said they'd pay to avoid the shock are counted (12/18 men, 6/24 women) — the
  script says exactly that group.
- Beilock & Carr: the pressure studies used trained novices, not expert golfers → "trained students … until they were good".
- Lyubomirsky 1995: "a few minutes" (induction length not confirmed); "everyday problems with other people" (= interpersonal).
- Iyengar 2006: "less satisfied, both during the search and after it" (the paper's words); dropped "more regretful".
- LaFreniere & Newman: participants have generalized anxiety disorder — the script says so (no "people who worry for a
  living" joke about a disorder).
- Ch 6 adds a "talk to a doctor or therapist" line and the on-screen "for education, not medical advice" card.

## Skit voices (to choose at the voiceover step)
Narrator: Andrew HD (channel rule). Skits: NOAH + BRAIN — two HD voices different from Story 11's Brian/Davis pairing.
