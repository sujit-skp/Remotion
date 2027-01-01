---
name: yt-package
description: >-
  Write and lint the title and thumbnail for a YouTube video as one pairing,
  checking truncation, duplication and vagueness before publish. Use for
  "title ideas", "what should I call this", "thumbnail text", "my CTR is
  bad", packaging, or any request to rename or repackage an existing video.
---

# yt-package

**Making the thumbnail pictures:** in every Remotion project follow `C:/Users/Sujit Prasad/Documents/Remotion/tools/THUMBNAILS.md`
(STRICT, user 2026-12-31: YouTube research, painted Flow characters, plain cutouts, exactly 2 JPGs; **the package holds 1 title**, user 2027-01-01). This skill only covers the words.

The title and the thumbnail are ONE unit. Writing them separately is why most packaging fails: the
thumbnail repeats the title, and half the click surface says the same thing twice.

```bash
python -I -X utf8 title.py --title "..." --thumb "AI RAN IT"
python -I -X utf8 title.py titles.txt            # one per line, ranked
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

## Rules the tool enforces, and why

- **60 characters** is where desktop search truncates, **40** is a mobile home feed. Both are
  reported because they fail differently: a desktop cut loses the tail, a mobile cut can lose the
  subject.
- **The thumbnail must not repeat the title.** Different words, same promise.
- **Three words maximum on the thumbnail.** At feed size a fourth word is a grey smear.
- **A number, a name or a date** beats every adjective available to you.
- **Two all-caps words is the ceiling** before a title reads as spam.

## Try several, deliver one

One title and two thumbnails per film (user, 2027-01-01, every project). Try several titles with `title.py`, pick the best yourself and
write only that one; no lists for the user. For it, write the thumbnail brief: the expression, the
framing, the three words, and what the background has to do to hold contrast at feed size.

## No approval stop

The user's rule for every project: no approval stops. Pick the best option yourself, use it, and
report what you chose (with the scores) at the end. Nothing here uploads anything; the publisher app
does that when the user decides.
