# 16 Baltic Fleet 1904–05 / Tsushima — plan and log

Quill & Kingdom film 16 (Russia Deep Cut). Topic brief: `topic.md`. User's blueprint + draft script:
`16_BalticFleet1904.md` (kept untouched; its script STOPS mid-sentence in Act 5 — "either bounced" — so Acts 5–7 and the
epilogue were written here from research).
Spoken script: `Story Script.txt` (10 chapters, ~6,160 words, fact-checked). Through-line: the FLEET LOGBOOK (miles to go /
real speed / coal / readiness) spoken at the start of ch. 3, 5, 6, 7 + Eugene Politovsky's letters (Suvorov's engineer,
PD translation "From Libau to Tsushima", Godfrey 1906, Gutenberg #49735) as the human voice; bookend = the lit hospital
ship + Narukawa's wireless.

## ▶ RESUME HERE (keep this block current)
STATUS 2026-12-27 23:06 (user went to sleep, laptop goes to sleep too, so nothing runs overnight):
**LOOK APPROVED ("look approved, build the scenes but do not render").** NO video renders of any part until the user says so;
check stills only. No scene code written yet: kit.ts / draw.tsx / film.tsx / shots are the next step.
- DONE: voiceover (take 2, 40:15, film copy in public/), beats.json/words.json, six look sheets (approved).
- DONE: MUSIC, own score: tools/balticmusic.py -> media/audio/bgm/*.wav (hard-linked into public/stories/16_BalticFleet1904/bgm), all
  -24.0 LUFS. One bed per chapter: 0 fog, 1 winter, 2 shipyard, 3 dogger, 4 coal, 5 hellville, 6 signal, 7 tsushima, 8 aftershock, 9 letters.
- DONE: MAPS in public/maps (not in git; NASA Blue Marble, public domain; heights AWS Terrain Tiles; not yet looked at):
  bf-voyage (flat, lon -28..152, lat -42..66: whole route), bf-east (lon 112..146, lat 28..50, 3D terrain: Port Arthur, Korea, Japan,
  Vladivostok), bf-strait (lon 126..133, lat 31.8..37, 3D terrain: square 203, the battle). Reuse: northsea (3D, Dogger Bank),
  us-europe (flat), ot-med (3D, Suez). To cut maps run with `python -P -X utf8` (with -I it can't find PIL).
- ARCHIVE: NOT downloaded yet, only small previews. media/images/cand/cand-names.tsv = the free (PD/CC) candidates; previews in
  cand/cand/, cand.tsv says which number is which file. If the harvest was cut off, do NOT restart it (it deletes the previews): pick
  from cand-names.tsv. Missing people/places: `python -I -X utf8 tools/commons_search.py Stories/16_BalticFleet1904/archive-queries.txt`
  (one job at a time: Commons throttles). Both download jobs were stopped at 23:06; answers so far = archive-found.txt, archive-queries.txt
  holds only the searches still to do. An EMPTY answer in archive-found.txt may be a throttled request, not "nothing exists": retry those
  with shorter words (Dogger Bank, Hull memorial, Shinano Maru, Politovsky, Folkersahm, 203 Meter Hill, Ballin). Then: picks list "key<TAB>File:Exact name" -> tools/commons_fetch.py -> look at every
  picture -> credits.tsv -> hard-link into public/stories/16_BalticFleet1904/img.

NEXT, in order:
1. Archive picks (above).
2. src/stories/baltic/: kit.ts, regions, draw.tsx, film.tsx (copy 15 Persia's structure; BF-Check wrapped in LayoutGuard), Root BF-Film/BF-Check.
3. shots/p1 ... p17 (2.5 min each, 418 beats), Stories/16_BalticFleet1904/check_shots.py; tsc + check_shots + stills per part.
   CLAUDE.md "Before every part render" (added 2026-12-27) applies: LayoutGuard zero findings, one full-size still per new set, flags real.
4. render-part.sh + join.sh prepared but NOT run. Then wait for the user's go for renders. Package, thumbnails, cards after that.

CODE SO FAR (tsc clean):
- src/kit/Bean.tsx: ADDED hat "beskoz" (sailor cap + ribbons), "souwester"; outfit "sailor"; props "binoculars", "sack"
  (additive only; older films unchanged).
- src/stories/baltic/ships.tsx: Warship (kinds borodino/oslyabya/oldbb/coastal/aurora/mikasa/jcruiser/repair; navy
  ru/jp; flag; damage; roll; fire; elev; night; belt), Destroyer (tb), Trawler (hit, lit), Merchant
  (collier/liner/hospital, lights), Flag (ru/jp/uk/de/white/redcross), FunnelSmoke, SeaSky/SeaFront (day/tropic/night/
  fog/battle/dusk/north), Fog, Searchlight, Splash, Flare, BattleSmoke, HullSection (armour belt diagram: load, flood).
- src/stories/baltic/sets.tsx: Deck, Rail, Bridge, Cabin, RadioRoom, Island, HarbourHills, WinterPalace, PeaceTable,
  HullDock (plinth left blank: real inscription unverified).
- src/stories/baltic/cast.tsx: 29 characters (rozh, politovsky, folk, nebogatov, makarov, vitgeft, ruSailor, stoker,
  gunner, priboy, togo, narukawa, operator, jpSailor, kimura, jpSoldier, nogi, nicholas, kaiser, ballin, witte,
  komura, roosevelt, fisher, fisher2, wife, worker, guard, mutineer).
- src/stories/baltic/look.tsx: BF-Cast, BF-CastClose, BF-Ships, BF-SetsA (9 sea scenes), BF-SetsB (9 rooms/land);
  registered in src/Root.tsx.

## User decisions / rules applied
- No story-review rewrite (Quill 13–15 precedent: user goes straight to VO). Opening line checked with hookscore: 70
  ("You would never guess what doomed thirty-eight Russian ships in 1905, seven months before Japan fired a shot at them.").
- Length 40–45 min: 6,000–6,700 words → ~6,160.
- Spoken debate prompts kept short (user's blueprint asks for two): ch. 6 (obey or turn back?) + the closing question.

## Fact fixes made to the draft (STRICT gate)
- Hospital ship Orel TRAILED the fleet (draft: "dead ahead"); seen ~2:45, identified ~4:30 (Shinano Maru article).
  Ship's name not spoken (battleship Oryol shares it).
- Deaths: "between four and five thousand, depending on whose figures" (4,380 vs 5,045 in different sources); 21 sunk /
  7 captured / 6 disarmed; Japan 117 dead + 3 torpedo boats.
- Japan broke relations Feb 6 (draft: same night); "name-day party" legend cut; "little yellow monkeys" → "is reported
  to have called the Japanese monkeys"; Petropavlovsk sank in ~2 min (draft 90 s).
- Dogger Bank: Commission of Inquiry sat in PARIS (draft: The Hague); £66,000; Crane: George Henry Smith + William
  Leggett, a third fisherman died later; Aurora: chaplain + a sailor died; "28 battleships", codfish-waving, cutlass
  panic on Borodino, "sixty miles off Yorkshire" cut; Oryol "500 shells" hedged "by one account".
- Coal: no daily-tonnage / "half a million tons" figures (unsourced); HAPAG "by one count some sixty colliers";
  Borodinos ~2,200 t "by one estimate", "roughly double"; belt up to ~7.5 in, "most of it under water".
- Nosy Be: "about two months"; Nakhimov mutiny + Kamchatka shooting Aurora AGAIN at Madagascar (unverified) cut →
  "had to put down at least one mutiny"; snakes cut.
- Fölkersahm died May 24, body in the cold store, Nebogatov not told (Wikipedia, several sources).
- Ural jamming request kept as "according to Russian accounts".
- Battle times hedged: Oslyabya ~15:10; Aleksandr III capsized ~19:00 (no survivors); Borodino ~19:30 (1 survivor);
  Suvorov finished by torpedo boats that evening.

## Steps
1. [x] Script (Story Script.txt ~6,160 words), wry.txt, say.json, voiceover script.txt (vo_format.py, 418 beats).
2. [x] TAKE 2 (2026-12-27) is the film voice, see RESUME; take 1 history below. VO andrew-hd `--wav --say say.json` (from the story folder: `node ../../../tools/tts.mjs --file "voiceover script.txt"
   --out media/audio/voiceover --voice "en-US-Andrew:DragonHDLatestNeural" --wav --say say.json`) → 40:15 (2415.6 s,
   153 wpm, 19 chunks, ~12 min). vo_post: 10 zero-length runs (34 words) repaired, all heard (vo_spot_check; "crews" heard
   as "cruise" = homophone); the leaked "<sub" token at "Zinovy Rozhestvensky" (tts.mjs adjacent-alias bug) merged in
   voiceover.json + stripped from the SRT → 6,158/6,158 tokens, ratio 1.0000. beats.json/words.json (418 beats).
   Film copy media/audio/voiceover-film.wav (+7.45 dB through a 192 kHz limiter) −16.7 LUFS, −3.2 dBTP → hard link
   public/stories/16_BalticFleet1904/voiceover.wav.
   Chapters (take 2): 0:00 · 3:14 · 7:59 · 11:21 · 15:09 · 20:26 · 26:09 · 29:52 · 35:05 · 38:05 (10 script chapters; the
   description needs one every ~3 min → split the long ones at package time).
3. [ ] Archive (Commons PD/CC + credits.tsv): Rozhestvensky, Togo, Makarov, Nebogatov, Politovsky?, Suvorov, Mikasa,
   Oslyabya, Aurora, Hull Crane memorial, Dogger Bank press, Port Arthur 1904–05, Shinano Maru, Portsmouth treaty,
   Witte/Komura, Potemkin, Kimura Type 36, Barr & Stroud rangefinder.
4. [ ] Music, maps, look sheet (WAIT for OK), parts loop, join, film QC, package, thumbs, community cards.

## Time log
| Step | From → to | Min |
|---|---|---|
| Research + script (fact-check, write Acts 5–7, Politovsky) | 2026-12-23 23:30 → 2026-12-24 00:10 | ~40 |
| VO take 1 + post | 00:12 → 00:35 | 23 |
| Look-sheet code (Bean additions, ships, sets, cast) | 00:40 → 01:30 | ~50 |
| VO take 2 (12 min) + post, look sheets reworked | 2026-12-27 22:30 → 23:00 | ~30 |

## Log
- 2026-12-27 23:06: look approved; music (10 beds) and maps made; archive previews stopped at 36 when the user went to sleep.
- 2026-12-24: draft found truncated; script finished and fact-checked (6,158 words); VO take 1 = 40:15, post-processed;
  then the Hull memorial wording was found wrong (public subscription, not "the fishermen") → script fixed, whole film
  re-voiced (take 2 running overnight). Bean naval additions + ship kit + sets + cast + look sheets coded; stills and
  Commons harvest running. User went to sleep ~01:30.
- 2026-12-27: overnight VO + harvest found cut off, both redone; look sheets reworked (new Bean options: beards captain/captainLong,
  `glass` chest/eyes, `boards`, props shell/pen/fish/sack; ships clipped at the waterline; sets with desk/bench/table in FRONT of the
  figures: Cabin + CabinDesk, RadioRoom + RadioBench, PeaceRoom + PeaceTable; HullDock → HullStreet). tools/look_stills.mjs added;
  tools/commons_category.py: URL-length batches, --per-cat, pacing, old thumbs deleted only when the new list is ready.
