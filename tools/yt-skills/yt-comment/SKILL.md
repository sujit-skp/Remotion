---
name: yt-comment
description: >-
  Draft replies to YouTube comments in the creator's voice, triaged by which
  ones are worth answering. Use for "reply to my comments", "handle the
  comment section", "someone asked X", or a pasted comment thread.
---

# yt-comment

The comment section is a retention surface, not a chore. Replies in the first few hours are what
decide whether a thread becomes a conversation other people read.

## Before you write

1. Work out which channel this is for from the folder: `BazingaReality` = Bazinga Reality, `CucuAdventures`
   = Cucu Adventures (kids, made for kids), `DevKathaHQ` = Dev Katha HQ (Hindi katha). Read that
   channel's voice file in `tools/yt-skills/voices/` (repo root `Remotion/`) and the project's
   `CLAUDE.md`. Never ask the user for sample videos; the voice files and past scripts are enough.
2. Never invent a number, a result or a source. If a figure would strengthen it and you do not have
   one, write the line without it (Dev Katha HQ: never add events that are not in the katha's source).
3. Run the Python tools with `python -I -X utf8 <tool>` (Windows has no `python3`). The scorers read
   English, Hinglish and Hindi (Devanagari).

## Triage first, always

Sort what the user pastes into four piles and say how many are in each before writing anything:

1. **Questions** - answer them. These are your next video's topics, so note the repeats.
2. **Corrections** - if they are right, say so plainly and thank them. Never argue a fact you
   cannot check.
3. **Praise** - reply to a few, briefly, with something specific from their comment. A wall of
   identical "thank you!" replies reads as automated because it is.
4. **Bait** - do not reply. Say so and move on. Never write a comeback, however deserved.

## Writing the reply

- Under 30 words. A long reply in a comment thread is a blog post nobody asked for.
- Answer the actual question in the first sentence.
- One question back, only when it is real.
- No emoji unless the user's own replies use them. Check their voice file.
- Never promise a video you have not agreed to make.

## The heart and the pin

Say which ONE comment to pin and why. Pin the question the most people also have, not the nicest
one. Heart generously - it costs nothing and it is visible.

## No approval stop

The user's rule for every project: no approval stops. Pick the best option yourself, use it, and
report what you chose (with the scores) at the end. Nothing here uploads anything; the publisher app
does that when the user decides.
