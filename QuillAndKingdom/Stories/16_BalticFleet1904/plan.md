# 16 Baltic Fleet 1904–05 / Tsushima — plan and log

Quill & Kingdom film 16 (Russia Deep Cut). Topic brief: `topic.md`. User's blueprint + draft script:
`16_BalticFleet1904.md` (kept untouched; its script STOPS mid-sentence in Act 5 — "either bounced" — so Acts 5–7 and the
epilogue were written here from research).
Spoken script: `Story Script.txt` (10 chapters, ~6,160 words, fact-checked). Through-line: the FLEET LOGBOOK (miles to go /
real speed / coal / readiness) spoken at the start of ch. 3, 5, 6, 7 + Eugene Politovsky's letters (Suvorov's engineer,
PD translation "From Libau to Tsushima", Godfrey 1906, Gutenberg #49735) as the human voice; bookend = the lit hospital
ship + Narukawa's wireless.

## ▶ RESUME HERE (keep this block current)
STATUS: FILM FINAL 2026-12-28. media/videos/Tsushima 1905 - Russia's 18,000-Mile Naval Disaster.mp4 (4K, 40:19, 72570 frames, -16.7 LUFS, film QC PASS, 16 joins looked at). Thumbnails (8K x4), cards (x4), Package.md done. Parts, per-part QC and logs deleted.
KNOWN, LEFT BY USER'S CHOICE (2026-12-28): at 7:36 the voice says Rozhestvensky was "fifty-six"; he was 55 (born 11 Nov 1848). Voiceover WAVs deleted.
TIME LOG: part loop 10:31-15:12 (17 parts, 14-17 min each, part 17 2 min), join + film QC 15:15-15:54. No part re-rendered.
Steps below are history.
- All 335 shots written (src/stories/baltic/shots/p1…p17, 418 beats), tsc + check_shots clean. Archive picked + credited.
- Per part N (17 parts of 150 s, last 19 s; TOTAL 72570 frames): in the gap after part N-1's QC run
  `node tools/check_stills.mjs BF-Check <out> <from> <to> 2` (0 LAYOUT findings), look at the sheets, fix, then
  `bash Stories/16_BalticFleet1904/render-part.sh N` (background; ends with QC line in media/videos/chain.log).
  Before rendering N: `python -X utf8 ../tools/join-check.py <part N-1 mp4> <still of N's first frame>`.
  Never edit a shot that starts in a finished part. While a part renders: code edits only, no stills.
- p1–p13 stills looked at before; p14–p17 NOT yet looked at (new sets7.tsx: Ward, Bed, TokyoStreet, PoliceBox, Court, RailYard, Medal, Book).
- DONE early: Package.md (titles linted, limits measured), src/stories/baltic/thumbs.tsx (BF-Th1..4, render --scale=4) and community.tsx (BF-Post1..4, --scale=2): stills still to render + check.
- After part 17: join.sh (film audio + film QC), then package, 8K thumbnails, community cards; then delete parts + VO.
- Tell the user at the end: shared kit edits (src/kit/film.tsx map pin sub-line box 96→112; LayoutGuard SVG trim 14 %), the voice says
  Rozhestvensky was "fifty-six" (born Nov 1848 → about 55), photos not found (Hull memorial, Witte, Cam Ranh, Barr & Stroud).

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
3. [x] Archive (Commons PD/CC + credits.tsv): Rozhestvensky, Togo, Makarov, Nebogatov, Politovsky?, Suvorov, Mikasa,
   Oslyabya, Aurora, Hull Crane memorial, Dogger Bank press, Port Arthur 1904–05, Shinano Maru, Portsmouth treaty,
   Witte/Komura, Potemkin, Kimura Type 36, Barr & Stroud rangefinder.
4. [x] Music, maps, look sheet, scenes · [ ] parts loop, join, film QC, package, thumbs, community cards.

## Time log
| Step | From → to | Min |
|---|---|---|
| Research + script (fact-check, write Acts 5–7, Politovsky) | 2026-12-23 23:30 → 2026-12-24 00:10 | ~40 |
| VO take 1 + post | 00:12 → 00:35 | 23 |
| Look-sheet code (Bean additions, ships, sets, cast) | 00:40 → 01:30 | ~50 |
| Scenes p1–p17 (335 shots) | 2026-12-27 → 2026-12-28 | — |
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
