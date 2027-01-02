# Quill & Kingdom History (YouTube @QuillAndKingdom)

Fourth channel (started 2026-11-18): illustrated history documentaries, one big question per film. For the next six films (user,
2026-12-28): **40+ minutes, always** (user, 2026-12-29; 40–45 min, script 6,700–7,200 words counted before voicing; 002 Canada at 27 min is the only exception), 1080p master, big questions
first, title + thumbnail settled before the script. Why, the film order and the stop-or-change checkpoint: `docs/GROWTH-PLAN.md`,
read it before choosing a topic. (001 Cuba was already voiced at 40 min in 4K and stays so.) English. The user's old empty @HeavenWorshipSongs channel was
renamed to this.

## 🔒 DIRECTION, LOCKED (user, 2027-01-01: "lets stick to one direction … no more experiments")
**Every new film is "What Life Was Really Like in <place> under <Hitler, Stalin, occupation, the Cold War>", Europe 1933-1991.** Evidence:
`../GROWTH-RESEARCH-2027-01-01.md`. No other subject or title style for the next 10 films; the old topics 17-35 are in `StoriesParked/`. The list with dates and status is `Stories/STORY-LIST.md`:
folders are numbered week.day (`1.1NaziOccupiedNorway`, 1.2 ... 1.7, 2.1 ...) and made only when a script starts, never empty. Wins over older topic lists here
and in `docs/GROWTH-PLAN.md`. Still 40+ minutes, 1080p.
- **Why this era:** small channels' "what life was like" films passed 2K in 22% of cases for WW2 / Soviet subjects, 3% for older history.
- **Script:** open on one real, named person on one real day (diary, letter, testimony), then ordinary life: food, work, school, fear, love, choices.
  Follow 2-4 real people to the end. Every quote sourced. Crimes and victims treated with respect; no glorifying.
- **Title:** place + "What Life Was Really Like" + years. Check first that no film with that place exists this month; never the same wording as a rival.
- **Thumbnail:** one ordinary person, one sign of the regime, one place you recognise at once, 2-3 words. Same look every film. No politicians' portraits.
- **Package:** "Watch next" link, series playlist, end screen to the next one, category Education.

- **Every video follows `docs/VIDEO-RULES.md`** (format, screen-time mix, pacing, shot types, script, description).
  Read it before planning a story; when a new reference analysis or our own analytics change a rule, update that file
  and its changelog (user, 2026-11-18: "we will follow the same and update in future").
- **Every story ships a Bazinga-style package** (user, 2026-11-19): `Package.md` with **1 title and 2 thumbnails** (user, 2027-01-01),
  the full description order (hashtags first, What you'll learn, Questions, all chapters, editing-service block,
  sources, credits, subscribe line), tags, pinned comment (no invented comments or replies, 2026-12-28), a community post (4 square
  cards + caption + poll), and a `## FACEBOOK · Post` section (title + description with hashtags, **≤ 2,200
  characters**, emoji counted as 2; user, 2026-11-21). Full rules: `docs/VIDEO-RULES.md` §6; reference `Stories/01_Russia/Package.md`.
- **Package text is researched and unique per film** (user, 2026-12-08): search the topic first (competitor titles, real
  search phrasing), write titles/description/tags from this film's own facts, and never reuse earlier packages' sentences
  beyond the fixed blocks (editing-service, subscribe line) — YouTube may otherwise flag the channel as repetitious content.
  **Titles too**: never lead with the "The Entire History of X in N Minutes" template (01–07 all did) — each film gets
  its own title from its own hook, checked against competitors and our earlier films (user, 2026-12-08: "we need unique
  title, to avoid inauthentic and repetitive content").
- **Thumbnails: `../tools/THUMBNAILS.md`** (STRICT, all projects, user, 2026-12-31): exactly 2 (user, 2027-01-01), made like 003 Finland's.
- **Card text must fit** (user, 2026-12-11, after Cixi Part 15 shipped a cut-off 5th list line): before marking a part
  ready, render a full-size still at the END of every card/label shot (all items shown) and check that the last line of
  every card, list and label box sits inside it. The kit list card shrinks for 5+ items; check anything longer.
- **Before every part render** (user, 2026-12-27, after 13 Boxer: "make sure you won't make the same mistake in future stories"):
  1. **Wrap the story's `*-Check` comp in `<LayoutGuard>`** (`src/kit/LayoutGuard.tsx`, as in `boxer/film.tsx` and `persia/film.tsx`).
     `tools/stills_sheet.sh` then lists every SPILL (text outside its card or label box) and EDGE (text on the frame edge) with its
     time and marks it red on the sheet. Zero findings before the 4K render, or a stated reason for each one left.
  2. **Never change a shot that starts in an already rendered part.** A shot often runs across the 150 s part border: zooming or
     moving it while preparing part N makes the picture jump at the join (Boxer 30:00, and 7:30). Before editing part N's first
     shot, check that it starts at or after (N−1)×150 s; if it starts earlier, leave it as it was rendered, or tell the user part N−1
     needs a re-render. Before rendering N: `python -X utf8 tools/join-check.py <part N−1.mp4> <still of N's first frame>`. The QC
     (`tools/qc-video.sh`) now fails a part on a JUMP.
  3. **Flags are real flags.** Draw every flag of the story once, large, on the look sheet and compare each with a reference before
     building scenes (Boxer's US flag had stripes but no blue corner in 6 finished parts, 8 shots). One flag component per story, also for flags on
     roofs and ships: no second hand-made copy of stripes. A kit fix found late = list the finished parts that show it.
  4. **Look at one full-size still per NEW set**, not only at the contact sheet: walls and buildings reach the ground (no strip of
     sky under them), figures stand on the floor or deck, nothing hides a flag or a face, no set stays empty for seconds, lines and arrows start and
     end on something.
  5. **STRICT, two mistakes that must never ship again** (user, 2027-01-02, after 1.1 Norway: "we should not make these mistakes in future, strict rule"):
     - **No scan border in a photo.** Black film edge, white paper edge, ruler or museum wall: cut it off with `crop={[left, top, right, bottom]}` on `Photo`
       (`norway/draw.tsx`). The border shows at the START of a shot, when the photo is not zoomed in yet. `python -X utf8 tools/photo_edges.py <src/stories/NAME> <Stories/FOLDER>`
       must say 0; `--ok <key>` only for a photo you have looked at. (1.1: King Haakon 3:19, Quisling at the radio 2:43.)
     - **Nothing under the chapter card.** It sits bottom-left for the first 4 seconds of a chapter: no tag, label or caption there in that time; use the top.
       `LayoutGuard` marks it as COVER; the story's `film.tsx` must check 1.2 s and 3.3 s after every chapter start (`checkTimes`, copy it from Norway). (1.1: 15:01.)
     - **The render script enforces both.** Every new film copies `tools/norway_next.sh`: its gate refuses to render a part while a check finds something. Never go around it.
     - A fault seen while looking at QC sheets is written in `plan.md` at once and told to the user; "only small" is not a reason to keep quiet.
- **Host in every part, one exception** (user, 2027-01-02: "no host is fine"): a part that shows only arrests, deportation or murder has no host (1.1 Norway, Part 10).
- Remotion workspace like the others (root `npm install` only). `npx remotion studio` from this folder.
- Channel art lives in `Quill & Kingdom History/` (logo, banner, host, watermark), drawn in `src/branding/`
  (`art.tsx` palette + quill, `HostV4.tsx` the host, `Channel.tsx` the stills). Re-render with
  `npx remotion still src/index.ts <QK-Logo|QK-Watermark|QK-Banner|QK-HostSheet|QK-HostFace|QK-HostSolo> "<out.png>" --image-format=png`.
- Stories go in `Stories/<NN Title>/` with the usual `media/` layout (root CLAUDE.md).
- **Every story has its own music** (user, 2026-11-19): never reuse another story's beds. Write a generator in the
  story's style on top of `tools/kathamusic.py` (02 France: `QuillAndKingdom/tools/francemusic.py` — baroque, musette,
  dark, hope), seamless loops at −24 LUFS, one mood per chapter in the story's `film.tsx`.

## The host — v4 (user, 2026-11-18, second session) — `src/branding/HostV4.tsx`
The user disliked v3 ("in Bazinga Reality we have a good host"), the quill ("not looking good"), the moustache and the
round face. v4 is built like the Bazinga host (`BazingaReality/src/core/Host.tsx`): big head on a thin one-line stick body,
stick limbs with line hands. Ours: **V-shaped face** (wide forehead, soft pointed chin), **no moustache**, the black
**bicorne** (gold trim, crimson cockade) kept as the signature, crimson sash + small royal-blue coat tails + gold belt
(`body="stick"`, used in the film; `body="tunic"` is the alternative), and a **big reaper's scythe** held upright in the
resting (left) hand with the blade sweeping over his head. The other hand points (`point` = arm angle, index finger out);
`armsUp` for surprise (drops the scythe). Moods grumpy / happy / smug / surprised; `talk` opens the mouth.
Height ≈ 760 × scale to the blade top — keep the blade inside the frame (close-ups use scale ≈ 1.1).
Channel art uses v4 since 2026-11-18 (user: "update our logo and banner and host details also watermark"): the logo/
watermark badge shows him from the waist up with the scythe blade arcing over the bicorne inside the gold ring; the banner
has him pointing at the scroll. `Host.tsx` (v3) is now only used by the old 01 Russia preview frames.
Rejected looks: v1 beret + cape + blush ("too kiddish"); v2 pure line body; v3 round face + brush moustache + giant quill.

## Scene figures (user, 2026-11-18)
Same stick construction as the host (`src/kit/People.tsx`). **Never a plain box body**: every figure wears a shaped
garment (shoulders, fitted waist, flared hem) with details that say who they are (belt, collar, buttons, fur collar,
crossbelts, cartridge rows, ermine trim…). **Women always have visible hair** (long hair under a crown, or a
headscarf). Who someone is shows through headwear + garment + one colour, not new character designs.

Palette: royal blue #2552c4, gold #f7bd2f, crimson #dc3b33, parchment #f7e8c6, ink #2a1d12. Fonts: Cinzel (titles),
Cormorant Garamond italic (taglines).

## Bean figures — 10 Taiping onward (user, 2026-12-10: "Yes I like it")
`src/kit/Bean.tsx`: big round white head, dot eyes, bean body = costume, stick limbs, round white hands, thick outlines
(look test: `Stories/10_Taiping/media/images/look/`). **Every character in a scene does an action** fitting the line
(writing, kneeling, marching, digging, handing over, fighting…) — never just standing or waving (user, 2026-12-10).

## Upload schedule (user, 2026-11-20)
**Long-form only, no Shorts. One film a day** (user, 2027-01-01; was two a week), aimed at English-speaking viewers (US, UK, Canada, Australia).
Schedule them in YouTube Studio:
- **One fixed time: every day, 3 PM Lisbon time** (user, 2027-01-02: "for quills we upload it at everyday 3pm lisbon time"; replaces 2 PM ET). = 3 PM UK, 10 AM New York, 8:30 PM India
  (7:30 PM India from 2027-03-28, when Lisbon changes to summer time). Always schedule in Lisbon time.
- Nothing goes out without passing QC: if a film isn't ready, skip the day.
- After ~5–10 uploads, move the slots to just before the peak in Studio → Analytics → Audience → "When your viewers are on YouTube".
