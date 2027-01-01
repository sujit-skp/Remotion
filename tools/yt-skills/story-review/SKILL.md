---
name: story-review
description: >-
  Score a new story/script for YouTube retention (hook, structure, pacing, payoff, channel voice),
  rewrite it to fix the weak spots, re-score, then continue the normal video pipeline. Use FIRST,
  before any voiceover, plan or build, whenever the user hands over a new story or script in any
  Remotion project (BazingaReality / Bazinga Reality, CucuAdventures / Cucu Adventures, DevKathaHQ /
  Dev Katha HQ), or says "score this story", "review my script", "improve this story".
---

# story-review

Every new story goes through **score → edit → re-score → build**. No approval stop between them
(repo rule): do the review, write the improved script, and carry straight on with the project's
pipeline. Report the before/after scores and the main changes in the end-of-job summary.

Tools live in `tools/yt-skills/` under the repo root (`Remotion/`). Run them with
`python -I -X utf8 <path>`.

## 1. Read

- The user's story file, untouched.
- The channel's voice file: `tools/yt-skills/voices/bazinga-reality.md` (BazingaReality),
  `cucu-adventures.md` (CucuAdventures) or `dev-katha-hq.md` (DevKathaHQ).
- The project's `CLAUDE.md` (and `DevKathaHQ/docs/WORKFLOW.md`): their story rules win over this skill.
- `tools/yt-skills/yt-script/SKILL.md` and `hooks.json` (the 21 formulas + their rules).

## 2. Score the original (out of 100)

Ten checks, 0–10 each. The hook check uses the tool, the rest is judgement against the script:

| # | Check | 10 means |
|---|---|---|
| 1 | **Hook** — first ~15 s (≈ 35 English / 40 Hindi words) | `hookscore.py` verdict ÷ 10 (72+ = STRONG) |
| 2 | **Promise** | The first sentence confirms what the title promises |
| 3 | **Turn** by 0:45 | Says what the video will do and starts doing it; no channel intro, no "aaj hum…" |
| 4 | **Open loops** | A question or "but here's the strange part" re-hook every ~60–90 s; none left unanswered |
| 5 | **One idea per beat** | Every beat is one picture we can animate (`[ON SCREEN]` writes itself) |
| 6 | **Pacing** | No long flat stretches, no runs of tiny fragments; runtime fits the channel (≈150 wpm English, ≈130 wpm Hindi) |
| 7 | **Payoff** | The hook's promise/question is answered explicitly near the end |
| 8 | **Close** | One ask at the very end, not three; kids: a cheerful goodbye + the moral once |
| 9 | **Voice fit** | Matches the channel voice file (audience, tone, banned words, kid-safety) |
| 10 | **Facts** | Nothing invented: no new numbers, studies, events, boons or quotes |

For check 1: write the current hook into a file plus **five new hooks** from formulas that fit the
channel (kids: wonder, never fear; katha: name the god, ask the "क्यों"), run
`python -I -X utf8 tools/yt-skills/yt-script/hookscore.py hooks.txt`, keep the best one.

## 3. Edit

Rewrite only what scored below 8, keeping the user's story, characters, facts and language:
- Put the winning hook at the top (≤ 15 s), then the turn.
- Add re-hooks/open loops where the middle sags; cut or merge flat stretches.
- Make the payoff explicit; one closing ask.
- Kids: keep it safe, funny and warm; Dev Katha: no new katha content, no filler lines.
- Never invent a number, study, event or quote to raise a score.
- **Spoken lines use plain words only** (always, even where nothing else is rewritten): no letter-stretched or all-caps words ("EEEEK", "A-CHOO", "GLOOOOW", "Shhhhhh", "PUSH!", "VERY"). Azure spells them out or mangles them. Write "eek", "ah... ah... achoo", "glow", "shh", "push!" and let "!" and the delivery style carry the energy; big sound words can still appear on screen. `tools/cast.mjs` refuses to run while any remain.

## 4. Re-score and save

Score the edited version the same way. Target: total ≥ 80 and the hook WORKABLE (≥ 55), ideally
STRONG. If a check is still low, fix it once more, then move on.

Save in the story folder:
- the user's original kept as-is (if the pipeline file has the same name, copy it to
  `<name> - original.txt` first; never overwrite the only copy);
- the edited script under the name the project's pipeline reads (BazingaReality `story script.txt`,
  CucuAdventures `Story Script.txt`; DevKathaHQ: the review feeds Step 1 "Refine the story", so the
  edits go into `scenes.txt` / `story-refined.txt` through the normal build);
- `review.md`: the before/after score table, the five hooks with their scores, and a short list of
  changes.

## 5. Continue

Carry on with the project's normal pipeline (English narrator: still ask which voice). Later in the
same job:
- **Title + thumbnail text** for `Package.md`: try several with
  `tools/yt-skills/yt-package/title.py`, write **only the best one** + 2 thumbnails (user, 2027-01-01); the thumbnail words must not repeat the
  title (see `yt-package`). Kids' titles keep the channel's emoji + "Kids Story" style.
- **Shorts** (Bazinga Reality, Cucu Adventures): pick moments with the `yt-shorts` rules
  (complete thought, a turn, ends on a line, a new first line scored with `hookscore.py`).
- **Description**: first two lines carry the words of the three searches the video should win
  (`yt-seo`).

After upload, on request: `yt-retention` (Studio retention CSV), `yt-comment`, `yt-viral` (topic
research).
