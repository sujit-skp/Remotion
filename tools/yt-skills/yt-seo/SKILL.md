---
name: yt-seo
description: >-
  Write the description, tags and search-facing text for a YouTube video,
  aimed at the query a real person types. Use for "write my description",
  "tags", "SEO", "help this video get found", "nobody is finding this".
---

# yt-seo

Search is a smaller lever than packaging and a bigger one than people think for evergreen videos.
For a video aimed at the subscriber feed, say so and spend the effort on `/yt-package` instead.

## Before you write

1. Work out which channel this is for from the folder: `BazingaReality` = Bazinga Reality, `CucuAdventures`
   = Cucu Adventures (kids, made for kids), `DevKathaHQ` = Dev Katha HQ (Hindi katha). Read that
   channel's voice file in `tools/yt-skills/voices/` (repo root `Remotion/`) and the project's
   `CLAUDE.md`. Never ask the user for sample videos; the voice files and past scripts are enough.
2. Never invent a number, a result or a source. If a figure would strengthen it and you do not have
   one, write the line without it (Dev Katha HQ: never add events that are not in the katha's source).
3. Run the Python tools with `python -I -X utf8 <tool>` (Windows has no `python3`). The scorers read
   English, Hinglish and Hindi (Devanagari).

## The description

**Required on every channel (user, 2027-01-01):** right under the hashtag line, above the hook: `▶ Watch next: <exact live title> https://youtu.be/<id>`,
a public film of the same channel (previous in the series, else the closest, else the most viewed). Read the title and id from YouTube, never from memory.

- **The first two lines are the only ones anyone reads.** They show above "...more" and they are
  the search snippet. Say what the video gives them, in the words they would have typed.
- Then the link or the resource, if there is one, so it is above the fold.
- Then chapters (`/yt-chapters` writes them).
- Then the long version: what is covered, who it is for, what it assumes.

## Tags, honestly

Tags are a weak signal and YouTube has said so. Use them for disambiguation - spellings, the tool
names, the abbreviations people actually type - and stop. Fifteen is plenty. A wall of tags is not
a strategy and stuffing unrelated ones is against the terms.

## The query test

Before handing anything over, write the three search queries this video should win, and check the
title and first two description lines contain the words in those queries. If they do not, the
problem is the title, not the description.

## No approval stop

The user's rule for every project: no approval stops. Pick the best option yourself, use it, and
report what you chose (with the scores) at the end. Nothing here uploads anything; the publisher app
does that when the user decides.
