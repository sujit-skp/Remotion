# 15 Persia / Iran — plan and log

Quill & Kingdom film 15. Topic brief: `topic.md`. User's blueprint + draft script: `15_Persia.md` (kept untouched).
Spoken script: `Story Script.txt` (9 chapters, 6,690 words, fact-checked and trimmed from the draft's 8,172).
Through-line: the Cyrus Cylinder + the "WHO OWNS CYRUS NOW?" ledger (ruler / court language / Cyrus status).

## ▶ RESUME HERE (keep this block current)
STATUS 2026-12-23 21:40 — FINAL. Re-rendered Parts 3 5 6 8 10 (late real photos: NY post office, Behistun, Crassus bust
[hedged], Parthian bronze, Shapur relief; Parts 8/10 cards filled from frame 1), all QC PASS; re-joined; whole-film QC PASS
(80280/80280, −16.7 LUFS, peak −5.1, no black/freeze, music+SFX 22.0 dB under). Film: media/videos/Iran - The King It
Forgot for 2,000 Years.mp4 (8.5 GB). Package.md + thumbnails + community cards done. Cleaned: parts/, per-part QC copies,
per-part qc sheets + render logs, voiceover WAV (re-rendering now needs a new VO). NOT committed (commit only when asked).
The open questions below are ANSWERED (all fixed).
 Photos added (archive + credits + public): mosaddegh.jpg (Mossadegh Foundation, PD),
mosaddegh_house.jpg (William Arthur Cram, PD, 960 px thumb — the original 1551 px was rate-limited, fine framed),
shah_leaves.jpg + khomeini_returns.jpg (PD, full size), ottoman_next.png (hard link of our Ottoman Th1, end card).
Harvests: cand-modern (Mosaddegh, partial — stopped, it was hammering Commons into 429s), cand-1979.
User (17:05) on the re-render list: "omg so many to re-render wth" → told them none is needed, recommended skipping all
(drawn stand-ins are fine; the empty cards are 3–4 s). NO re-render unless the user says which.

NEXT (the part loop, user rule: prepare N+1 while N renders; QC N; start N+1 only if it passes; ONE part ahead):
1. Part 10 stills: `COMP=PE-Check bash tools/stills_sheet.sh 1348 1502 <scratch>/pe10 3 90` → look → fix → full-size
   stills of fixes → `npx tsc --noEmit` + `python -X utf8 Stories/15_Persia/check_shots.py` → `bash
   Stories/15_Persia/render-part.sh 10` (background) → while it renders write Part 15 (code only) → QC 10 → Part 11 …
   Part N window = (N-1)*150 … N*150 s; sheet from (N-1)*150-2 to N*150+2. All run from QuillAndKingdom/.
2. After Part 18: join (copy 14_OttomanEmpire/join.sh pattern: audio in chunks), whole-film QC (qc-film), Package.md
   (titles from topic.md, unique text), thumbnails, community cards; then delete parts + per-part QC (delete-parts rule).

LESSONS (apply to every remaining part):
- Every pop-in shot shows its title/first item from its first frame (Part 8 scholars card opened ~4 s empty).
- Terrain labels: check overlaps at the end of each map shot; labels near the host box get hidden; `dy` on `city`
  layers is ignored — move the label or use a separate `label` layer instead.
- Card titles: long text needs a smaller font (Part 6 name cards); Tag width = chars × size × 0.8 + 40, clamped to frame.
- Never use the Boxer sets' Interior/Throne (Chinese palace) — use AncientHall / ThroneP (setsPersia.tsx).
- If a render fails in the audio pass (network/Google-fonts DNS drop), the video piece in parts/ is fine: re-render only
  the audio + mux + QC (see the Part 6 command in chain.log / this log), don't redo the video.

OPEN QUESTIONS FOR THE USER (rendered parts — never re-render on my own):
- Real photos arrived after their parts were rendered (drawn versions used): Part 3 behistun.jpg (Behistun relief, PD,
  b65) + post_office_ny.jpg (NY inscription, CC BY-SA 2.0, b62); Part 5 crassus.jpg (CC0, b107) + parthian_prince.jpg
  (CC BY 2.0, b108); Part 6 shapur_valerian.jpg (Naqsh-e Rustam relief, CC BY-SA 4.0, b131–136). Re-render 3/5/6?
- Part 8 film 18:01–18:05: scholars card opens ~4 s nearly empty — fix + re-render Part 8?
- Part 10 film 22:53–22:56: "A COLD DIVISION OF LABOUR" split card shows only its title ~3 s before the Seljuk pops in
  (found in the Part 10 QC sheet after render) — fix + re-render Part 10?

ARCHIVE: media/images/archive (+ credits.tsv), hard-linked into public/stories/15_Persia/img. Commons SEARCH is mostly
"too busy" (main fetch 25 ok / 106 failed) → use tools/commons_category.py <out> "<Category>" … then fetch picks by exact
"File:" name with commons_fetch.py (fast). Harvests done: cand-ancient, cand-safavid. Checked + unused so far:
reza_persepolis(2).jpg (Reza Shah at Persepolis, PD — for ch.7), susa_archers, persepolis_gate/pano, darius_behistun,
nabonidus, taq_bostan, ctesiphon. Still needed for Parts 15–18: Mosaddegh, 1953, 1971 celebration (tents_1971,
celebration_1971, shah_1971 already in), Khomeini 1979, Shah leaving, National Museum of Iran 2010 — harvest by category.

Loop details: render-part.sh N renders on the GPU (3 workers, below-normal priority) and runs tools/qc-video.sh;
result line goes to media/videos/chain.log. Code: src/stories/persia/ (kit, cast, draw, setsPersia, film, shots/p1–p14),
Root PE-Film / PE-Check / PE-Cast*. Bean hats added (kit/Bean.tsx): achcrown, tiara, sascrown, taj, kolah, amameh,
crested, chador. Maps: pe-iran; regions tools/persia_regions.py (ach500, sas600, saf1600, qaj1800, lost1828, iran).
Music tools/persiamusic.py (9 beds). Look sheets media/images/look/PE-Cast*.png.

## User decisions
- No story-review / hookscore: user said to go straight to VO (as 13–14).
- Length 40–45 min: script cut to 6,690 words (≤ 6,700 rule).

## Fact fixes made to the draft (STRICT gate)
- Shah's speech "seven years" before the revolution (draft said eight); Khomeini returned two weeks later (not 15 days).
- 2010–11 Tehran loan: ~190,000 visitors (Tehran Times) — draft's "hundreds of thousands" dropped.
- 1971: the real cylinder WAS lent and shown in Tehran for a week (Art Newspaper); "69 states" (Time); the
  "60-mile perimeter", "Evin prison" (built 1972) and helicopter story cut; "two-thirds rural" → "more than half".
- Alexander: found the tomb robbed in 324 BC (not "days later" in 330) and executed the robber (Plutarch), not the guards.
- Valerian: "first Roman emperor captured by a foreign enemy" (not "only", not "seventy"); Shushtar dam = tradition, ruins.
- Carrhae prisoners went to Merv (not "Afghan frontier"); Darius: 19 battles in a year (not 19 rebellions).
- Shahnameh: "never names Cyrus" + scholars hear faint echoes; Ferdowsi quote = "brought the Persians back to life";
  "several times longer" than Iliad+Odyssey; who remembered Cyrus in 1010 = Byzantine scholars + Bible readers.
- 1500: Iraq was not Ottoman yet (dropped); Ismail's "red hair" and "80% Sunni" cut; Chaldiran did not fix the border.
- Qajar capital Tehran (1786) before the 1796 crowning; 1907 Anglo-Russian convention was not secret; APOC 1909.
- Cylinder not "hollow"; not found in a "rubbish mound"; Babylon "food for 20 years" attributed to later Greek writers.

## Steps
1. [x] Script (Story Script.txt 6,690 words), wry.txt, say.json (73 names), voiceover script.txt (vo_format.py, 403 beats).
2. [x] VO andrew-hd → 44:32 (2672.1 s, 150 wpm); vo_post ratio 0.9993 (only 3 'al-' prefixes split by the alias →
   merged), 7 zero-length runs repaired, all heard (vo_spot_check); loudnorm 2-pass → −16.7 LUFS, −3.0 dBTP.
   Chapters (chapters.txt): 0:00 · 2:42 · 8:45 · 15:14 · 21:44 · 25:24 · 31:32 · 37:39 · 41:52.
3. [ ] Archive (Commons PD/CC, credits in media/images/archive/credits.tsv) — every picture checked by eye.
4. [ ] Music, maps, look, parts loop, join, film QC, package, thumbs, community cards.

## Time log
| Step | From → to | Min |
|---|---|---|
| Topic research + brief | earlier 2026-12-23 | — |
| Script fact-check + trim (8,172 → 6,690) | | ~25 |
| VO (Azure, 21 chunks) + post + spot checks + loudness | 12:31 → 12:48 | 17 |
| Archive fetch (Commons) | 12:33 → | |

## Log
- 2026-12-23: script fixed and trimmed; VO and archive fetch started in parallel.
