---
name: yt-script
description: >-
  Write a YouTube video script from a raw idea - hook options off 21
  formulas, scored, then the full spoken script with the retention beats
  marked. Use whenever the user wants a video script, a hook, an opening
  line, "what should I say", "write my next video", or is about to record
  and does not have the first fifteen seconds yet.
---

# yt-script

One idea into a script somebody finishes.

Two tools live in this folder and both actually run. Use them. Do not eyeball the hook.

```bash
python -I -X utf8 hookscore.py hooks.txt              # rank your hook options
python -I -X utf8 hookscore.py --hook "one line"      # score a single one
```

## Before you write

1. Work out which channel this is for from the folder: `BazingaReality` = Bazinga Reality, `CucuAdventures`
   = Cucu Adventures (kids, made for kids), `DevKathaHQ` = Dev Katha HQ (Hindi katha). Read that
   channel's voice file in `tools/yt-skills/voices/` (repo root `Remotion/`) and the project's
   `CLAUDE.md`. Never ask the user for sample videos; the voice files and past scripts are enough.
2. Never invent a number, a result or a source. If a figure would strengthen it and you do not have
   one, write the line without it (Dev Katha HQ: never add events that are not in the katha's source).
3. Run the Python tools with `python -I -X utf8 <tool>` (Windows has no `python3`). The scorers read
   English, Hinglish and Hindi (Devanagari).

## The shape

**The first 15 seconds is the whole job.** It does three things or the video leaks: confirm the
click the title promised, open a question the viewer cannot close, and prove the payoff exists.

1. **Hook.** Write FIVE against [the 21 formulas](hooks.json), run them through `hookscore.py`,
   keep the top two, and show the user both with their scores. Never hand over one hook.
2. **The turn** (0:15-0:45). Say what the video is going to do, in one sentence, and start doing it.
   No channel intro, no "before we get started", no subscribe pitch. Those are the single most
   common cause of the 0:30 cliff.
3. **The body.** One idea per beat. Mark each beat with what is ON SCREEN, not just what is said -
   a talking head with nothing to look at is a podcast.
4. **The payoff.** Deliver the thing the hook promised, explicitly, and say that you are delivering
   it: "that is the prompt, it is in the description".
5. **The close.** One ask. Not three.

## What to hand back

- the two best hooks with their scored panels
- the script, beat by beat, with `[ON SCREEN: ...]` on every beat
- the runtime estimate at 150 words per minute
- one line naming which formula the winning hook used and why it fits this idea

## No approval stop

The user's rule for every project: no approval stops. Pick the best option yourself, use it, and
report what you chose (with the scores) at the end. Nothing here uploads anything; the publisher app
does that when the user decides.
