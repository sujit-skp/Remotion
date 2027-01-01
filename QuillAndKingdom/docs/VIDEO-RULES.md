# Quill & Kingdom History — video rules

Every long video on this channel follows these rules. They come from measuring a breakout video in our format
(see "Where the numbers come from" below), not from guesses. When we analyse another reference video or learn
from our own analytics, update the numbers here and add a line to the changelog at the bottom.

Numbers marked **(measured)** were measured from the reference video. Numbers marked **(our rule)** are our own
choices or come from the repo-wide rules (root `CLAUDE.md`).

---

## 1. Format

| Rule | Value |
|---|---|
| Length | **40+ min, always** (user, 2026-12-29; aim for 40–45. 002 Canada at 27 min is the only exception). Check the script's word count BEFORE the voiceover: at our measured pace (001 Cuba: 6,506 words = 40:04) that is **6,700–7,200 spoken words**; a longer script gets cut first, never voiced as is. 001 Cuba was already voiced at 40 min and stays as it is. |
| Resolution | **1920×1080 master**, 30 fps (user, 2026-12-28, for the next six films; it was 4K). In a new story's `render-part.sh`: `render-parts.mjs` without `--4k`, `qc-video.sh --size 1920x1080`. Thumbnails: 2 JPGs of 3840×2160 (`tools/THUMBNAILS.md` in the repo root). |
| Chapters | **one every ~3 min** (reference: 16 chapters in 49:34 (measured)); the first chapter is the hook, about 1 min |
| Title shape | **Unique per film, from the film's own hook** (user, 2026-12-08). Do NOT lead with the niche template "The Entire History of X in N Minutes" — films 01–07 all did, and the same template on every upload risks YouTube's repetitive / inauthentic-content flag. Keep the searched phrases ("history of X", "N years of X history") in the description and tags instead. |
| N in the title | only if a title uses a runtime; then the real runtime, rounded down |

### Topic choice
**Big questions first** (user, 2026-12-28; evidence and film order: `GROWTH-PLAN.md`). Before any script, all three must be yes:
(a) would someone who doesn't like history want the answer? (b) has a channel under 5K subs passed 10K views on this subject in the
last two months? (c) is our question different from theirs? Then make the **title and thumbnail pair first**, check it at 168×94 px, and
only then write the script. One question per film. Never two films on the same region in a row. The older list below ranks what is left.
1. **A country, empire, war or revolution with a ready-made audience** (people from there and its diaspora search for their own history). Countries are the backbone.
2. **Comparisons** ("why X rich, Y poor") are the strongest second type.
3. **Topics in the news** get a boost (the reference hit 100K just after Israel's October 2026 election). Recent events stay "as of recording".
4. Check the topic isn't a recent upload on HistorySuitcase / Ziro History / Animated History; if it is, take a different angle.

---

## 2. Screen-time mix (measured, ±5 points is fine)

| What's on screen | Share | In a 45-min film |
|---|---|---|
| Illustrated 2D scenes (flat sets + stick-figure people, no host) | **29%** | ~13 min |
| Host explainer cards (host on parchment with numbers, icons, mini-diagrams) | **24%** | ~11 min |
| Host close-up over a blurred background (emphasis beat) | **5%** | ~2 min |
| Satellite maps, no host | **21%** | ~9.5 min |
| Satellite maps with the host pointing | **7%** | ~3 min |
| Flat vector maps / diagrams | **2%** | ~1 min |
| Archival photos, footage, documents | **12%** | ~5.5 min |
| Text-only cards | **1%** | ~0.5 min |

- **The host is on screen about 36% of the film.** He carries the explaining; scenes and maps carry the story.
- **No 3D and no stock video.**
- Don't stay in one type for long: the reference changes type nearly every shot.

---

## 3. Pacing (measured)

| Rule | Value |
|---|---|
| Average shot between hard cuts | **~9 s** (median 8 s) |
| First minute | faster: **~7 s** per shot |
| Middle | ~8–8.5 s |
| Last third | can slow to ~10 s |
| Motion | **No shot is fully still.** Scenes and maps always drift or pan slowly. Archival gets a slow push (Ken Burns). Host cards are the calmest: only the host and the popping elements move. Flat diagrams may hold still. |

---

## 4. How each shot type is built

### Illustrated 2D scenes
- Flat 2D set with sky and clouds, buildings of the place and era, stick-figure people.
- Who people are (era, group) shows through **headwear and one clothing colour**, not new character designs.
- A **paper-tape label** at the top names the place or moment ("OLD CITY OF JERUSALEM", "JAFFA, 1948").
- Use these for every "here is what life / this event looked like" beat.

### Host explainer cards
- Parchment background. The host stands at the side (left or right) and points with his quill.
- One idea per card: a **big red number** with a short caption ("580,000+ / killed, claimed Cassius Dio / likely exaggerated"), a mini-timeline, 2–3 icons, a split "A vs B" box, or a small framed photo.
- Card title in caps at the top ("THE PERSIAN BARGAIN", "BRITAIN'S FIRST CENSUS").
- Numbers count up when they appear.

### Host close-up over a blurred background
- The host, large and centred, over a blurred copy of the previous shot, with a caps heading ("NOT GENTLE RULERS", "A TURNING POINT").
- About **one every 2 minutes** (the reference has ~23 in 50 min). Use it for twists, judgements and chapter turns.

### Satellite maps
- A **real satellite base map** (public-domain / free imagery only), reused for many shots of the same region.
- Drawn on top: coloured region fills, invasion and migration arrows, dashed routes, small place labels, a **date pill top-left** ("800s BCE", "1187 CE").
- The camera drifts slowly; fills and arrows animate in.
- About a quarter of map time has the host pointing from the side.
- **A dated map shows the borders of that date** (period regions such as 1783 borders, Louisiana 1803, the 1848 cession),
  never today's country outlines with an old date on them (05 America: the 1823 and 1845–47 maps had to be re-rendered).

### Flat vector maps
- Only for small areas where satellite detail adds nothing (city plans, a border strip, a tunnel route).

### Archival
- **Never full screen**: the photo is framed in the centre over a blurred copy of itself, with a tape caption label (what it is, where it is kept).
- A slow push in, with a highlight box on the key detail (e.g. the one line of an inscription).
- Wikimedia Commons public-domain / CC only, with the source in the description (root rule "real photo first" for named people).

### Text-only cards
- Only for the gravest moments (genocide, mass death): a dark background, a candle or a single symbol, quiet text. No host, no jokes.

---

## 5. Script

| Rule | Value |
|---|---|
| Narration speed | **our rule:** andrew-hd at 1× (no rate changes), aim 140–160 words/min. The reference runs ~168 wpm; we get its energy from short sentences, not speed. |
| Length | **6,700–7,200 words** (40–45 min; 6,506 words gave 40:04). Count the words before voicing; trim or ask if over. |
| First 20 seconds | The film's one question and its stakes are spoken by 0:20; the rest of the hook row follows after that. |
| Hook (first ~60 s) | (1) **open on the place** with one plain question ("Who does this land belong to?"); (2) **2–3 short human voices** with opposite answers; (3) **one striking number card** ("captured and recaptured 44 times, by one count"); (4) the **object or turning point** that starts the story; (5) the promise of what the film covers. Hook score 80–90 on `hookscore.py`. |
| Structure | **Chain of cause and effect**: every chapter ends with the reason the next one happens. No "In year X… then in year Y…" lists. |
| Fairness | On contested history, give **each side's experience side by side** (e.g. 1948 = War of Independence *and* Nakba). Attribute every disputed number to who reported it ("according to…", "by one count", "likely exaggerated"). |
| Facts | The root **STRICT quality gate** applies to every date, number and quote: sourced, or hedged, or cut. |
| Ending | **Bookend**: return to the opening question and the same people from the hook; end open and thoughtful, not with "like and subscribe". |
| Comment question | Put it in the **description** (the reference doesn't speak it). |

---

## 6. Description and package

Every story ships a full `Package.md` in the Bazinga Reality layout (user, 2026-11-19: "create a package file like we
do in Bazinga reality"). Headings exactly as in `publisher/PACKAGE-FORMAT.md`, `channel: quill-and-kingdom`.
Reference: `Stories/01_Russia/Package.md`. Every line in it (bullets, cards, comments, replies) states only what the
film says; check each against `Story Script.txt` / `research.md`.

**`## YOUTUBE · Video`**: the joined film (1080p, §1), thumbnail, `made-for-kids: no`, `ai-content: no` (yes only when an
AI-looking image is used, in the film or the chosen thumbnail), `captions: voiceover.srt`, `language: en`,
`category: Education`.

**`## YOUTUBE · Titles`**: **one title only, with 2 thumbnails** (user, 2027-01-01: no title list, no "Not kept" line; made by the STRICT method in the
repo root's `tools/THUMBNAILS.md`, user 2026-12-31). Try several while working, lint them with
`python -I -X utf8 tools/yt-skills/yt-package/title.py --title "…" --thumb "<thumbnail text>"`, then write only the winner: `1. <title>`, `recommended: 1`,
and one line per thumbnail (T1 = upload, T2 = for YouTube's thumbnail test) with its file and words. The title is new and built from this film's own facts — never the "The Entire History of X in N Minutes" template,
never a shape copied from our earlier films or from a competitor (search the candidates first) (§1). The
thumbnail style repeats the country's name, so the linter's "duplicate" note is expected; say so.

**`## YOUTUBE · Description`** (≤ 5,000 characters with emoji counted as 2, no `<` or `>`; measure it), in this order:
1. **3 hashtags first** (`#History #<Country> #Documentary`).
   Then, on its own line, the **"Watch next" link** (user, 2027-01-01, required): `▶ Watch next: <exact live title> https://youtu.be/<id>`.
2. **The hook paragraph**: the opening lines of the story in 2–3 sentences.
3. **What the film covers + fairness line**: one paragraph naming the span in order, then "…gives each side's
   experience side by side… casualty figures are attributed to the sources that reported them, legends are told as
   legends, historical borders on the maps are approximate, and recent events are described as they stood at the
   time of recording."
4. **WHAT YOU'LL LEARN:** 6–8 bullets (•), one concrete thing each.
5. **QUESTIONS THIS VIDEO ANSWERS:** 4–6 bullets, worded the way people search ("Why is X so big?").
6. **TIMESTAMPS:** every chapter (§1: one every ~3 min, first at 0:00). This channel keeps all chapters; it does not
   group them into 5–7 like Bazinga.
7. **The editing-service block**, word for word (never dropped to save space; trim the credits instead):
   ```
   ━━━━━━━━━━━━━━
   🎬 WANT VIDEOS LIKE THIS FOR YOUR CHANNEL?
   Animated explainers, stories and Shorts at friendly, affordable rates.
   💬 Comment below and we'll reach out!
   ━━━━━━━━━━━━━━
   ```
8. **SOURCES:** the source and what it supports, compact.
9. **MAPS AND IMAGES:** map sources, then image credits grouped by licence (Public domain / CC0 / CC BY / CC BY-SA …,
   author in brackets); user-supplied images named as "supplied by the channel and shown briefly".
10. **The comment question**: "Which moment in X's history did the most to …, and why? Share your view in the
    comments, and please keep the discussion respectful."
11. The subscribe line, word for word: "Subscribe to Quill & Kingdom History for the whole story of a country in one sitting."
12. 2 more hashtags (`#<Country>History #QuillAndKingdom`), 5 in total.

No AI disclaimer paragraph, and **never** "[NO AI]" anywhere (we use an AI voice).

**`## YOUTUBE · Tags`**: 20–25 tags, under 500 characters (country/empire name + "history", the eras, key events,
"why is X so big"-style questions).

**`## YOUTUBE · Pinned Comment`**: the comment question with 2–3 choices from the film + 👇.

**Comments and Replies: skipped for the next six films** (2026-12-28). Never post invented viewer comments from our own or friends'
accounts: YouTube treats that as fake engagement. Reply to real comments instead. The old spec, for reference only:
**`## YOUTUBE · Comments`**: 20 in a casual viewer voice with emojis: 5 one-line, 10 two-line, 5 three-line. Mix
favourite moments, the host's jokes, viewers from the countries on both sides thanking us for fairness, and a request
for the next country (match the film's teaser).
**`## YOUTUBE · Replies`**: 20, two lines each, in the channel voice (`tools/yt-skills/voices/quill-and-kingdom.md`):
calm, dry humour, never flippant about deaths; any fact in a reply must be in the film.

**`## YOUTUBE · Community Post`**: 4 square cards, a caption and a poll.
- Cards: `media/images/community-post/card1–4.png`, designed at 1080×1080, rendered `--scale=2 --frame=15` →
  2160×2160 PNG. Card 1 = the hook, cards 2–3 = key takeaways, card 4 = a takeaway + "Full video on the channel now ▶".
  Each card: big Cinzel title, the host (v4) pointing at a flat map (or a scene), a royal-blue caption strip,
  "QUILL & KINGDOM HISTORY" tag and an n/4 marker. Borders follow the film's rules (e.g. Crimea hatched on today's
  maps, Ukrainian on maps before 2014). Code pattern: `src/stories/russia/community.tsx` (comps `RU-Post1–4`). Look at
  every card full size: no overlapping labels, nothing touching the map frame, nothing cropped.
- Caption: the hook, the film's 2–3 answers as emoji bullets, a question, `Full video on the channel now ▶ "<title>"`,
  5 hashtags. Poll: one question, 4 options.

**`## FACEBOOK · Post`** (user, 2026-11-21), placed just before `## EXTRAS · Notes`, three sub-sections:
- `### Video title`: the recommended YouTube title.
- `### Description (about N characters with emoji counted as 2, under the 2,200 limit)`: **hard limit 2,200
  characters** (measure as UTF-16 length, so emoji count as 2; aim ~1,500–1,800). Order: the hook in the first two
  lines (they show before "See more") + 2 emoji; one line of the story in order + "in one N-minute sitting";
  `📜 In this film:` + the 7 What-you'll-learn bullets, each with its own emoji; the each-side's-experience line;
  the pinned-comment question with "Tell us in the comments, and please keep it respectful."; `🔔 Follow Quill &
  Kingdom History for the whole story of a country in one sitting.`; `▶ Also on YouTube: [YouTube link]`; ~12
  hashtags (#History #<Country> #<Country>History #HistoryDocumentary #WorldHistory #Documentary, 4–5 topic tags,
  #HistoryBuff #QuillAndKingdom). No timestamps, sources or editing-service block. Every fact comes from the YouTube
  description (nothing new).
- `### Notes`: hook sits before "See more"; upload natively and move the YouTube link to the first comment if reach
  drops; facts copied from the YouTube description; for heated topics (e.g. Israel) turn on comment filtering.
Reference: `Stories/01_Russia/Package.md`.

**No Shorts on this channel** (user, 2026-11-20: long-form only, two films a week). **`## SHORT n`** sections only if
the user asks for Shorts again (YouTube + Instagram, captions 1,900–2,100 characters, as in
`publisher/PACKAGE-FORMAT.md`). **`## EXTRAS · Notes`**: thumbnail warnings (AI-looking or third-party images,
`ai-content` changes), unused images and why, and any rule this story bends.

---

## 7. Audio (our rules; not measured from the reference)

- Voice: andrew-hd, `--wav`, short pauses (root rules).
- Music: **each story gets its own beds** in a style that fits the country/era (user, 2026-11-19); never reuse another story's.
- Music bed: calm and documentary-like, **~27 dB under the voice during speech**, ~20 dB between lines (root `bgm-level` rule). Darker drone only for wars and destruction.
- SFX: light and frequent (paper rustles, map whooshes, quill scratches, pops on number cards); heavy hits rare. Measure every mix (root STRICT quality gate).

---

## 8. What we don't copy
- The reference host's look (conical hat, orange sash). Ours is the bicorne host (`QuillAndKingdom/CLAUDE.md`).
- Their wording and their exact scene designs.

---

## Where the numbers come from

**v1 reference:** HistorySuitcase, *3000 Years of Israel History in 49 Minutes* (`_VTribjIjHc`, uploaded 2026-11-02, ~102K views, 2,038 likes, 241 comments on 2026-11-18). Second video of a brand-new channel; its other uploads (same format) got 5–36K, so the topic and timing helped too.

**Method (repeat it for every new reference, so the numbers stay comparable):**
1. `yt-dlp --skip-download --write-info-json --write-auto-subs` gives metadata, chapters, the description and the transcript (words/min = words ÷ minutes, `[music]` tags removed).
2. Download a ≤480p video-only copy. `ffmpeg … select='gt(scene,0.25)'` gives the hard cuts and the average shot length.
3. Split shots longer than 10 s into ≤10 s segments, take one frame from the middle of each, tile them into numbered contact sheets, label every segment by type (the §2 categories), and weight each label by its duration.
4. Motion: the median frame-to-frame difference (1 fps, 160 px greyscale) per segment, per type.

The report that first described this video (`Downloads/forensic_video_analysis_report.md`, AI-written) was checked against the real video and was mostly wrong about the content. Don't use it as a source.

---

## Changelog
- **v1 — 2026-11-18**: first version, from the HistorySuitcase Israel video analysis.
- **2026-11-19**: §7 — every story has its own music beds (user).
- **v2 — 2026-11-19**: §6 rewritten. The package now follows the Bazinga Reality layout (user: "create a package file like we do in Bazinga reality" → "write all these in Quill rule"): 5 title + thumbnail pairs linted together, hashtags first, What you'll learn / Questions bullets, the editing-service block, 20 comments + 20 replies, a 4-card community post with caption and poll. Chapters stay one every ~3 min.
- **2026-11-21**: §6 — every package gets a `## FACEBOOK · Post` section (title, description ≤ 2,200 characters with hashtags, notes) (user). Added to 01–04.
- **2026-11-24**: §4 — dated maps use period borders, not today's outlines (05 America fixes).
- **2026-11-27**: §1/§5 — films are **40–45 min max** (user, after 06 Mongol came out at 65 min from a ~10,200-word script). Word-count gate before the voiceover.
- **2026-12-08**: §1/§6 — titles must be unique per film (user: "we need unique title, to avoid inauthentic and repetitive content"). The "Entire History of X in N Minutes" template is dropped as title 1; 08 China leads with "The 4,000-Year Loop That Explains China".
- **2026-12-28**: §1/§5/§6 — for the next six films: **25–30 min, 1080p, big questions first, title + thumbnail before the script**; no invented comments (user approved `GROWTH-PLAN.md`: 11 films had ~800 views). Checkpoint after six films: if none passed 1,000 views, stop and rethink.
- **2026-12-29**: §1/§5 — films are **40+ minutes again** (user: "our rule is 40+ minutes"); 002 Canada (27:13) is the one exception. 1080p, big question first and title + thumbnail first stay.
- **2026-12-31**: §1/§6 — thumbnails for every film are made the way 003 Finland's were (user: "strict and global rule"): YouTube research, painted Flow portraits, plain cutouts, 3 JPGs. Method: repo root `tools/THUMBNAILS.md`.
- **2027-01-01**: §6 — **one title, one package, two thumbnails** per film, and a "Watch next" link under the hashtags (user, global rules). Direction locked: see `../CLAUDE.md`.
