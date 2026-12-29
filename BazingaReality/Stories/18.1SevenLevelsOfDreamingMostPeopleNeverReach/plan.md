# 18.1 Seven Levels of Dreaming Most People Never Reach — plan

## CLOSED (2026-12-29)
User: "81.1 done, do the clean up". Parts, voiceover, full-audio WAV, per-part QC and the Flow originals deleted; film, package, images,
code and `qc-film.*` kept. The window fault at film 10:18-10:24 stays (a re-render would need a new voiceover). Open: upload, commit.

## Status (2026-12-28)
- User: "you can directly start with VO and meanwhile define all the flow media needed or gather some online available media"
  → same as 17.3: no story-review stop. The user's `18.1….md` is untouched; every change is in the SPOKEN text only.
- VOICEOVER DONE: 25:08, 3,980 words, 158 wpm, Andrew HD, 48 kHz mono WAV → `media/audio/voiceover.wav`, `voiceover.json`,
  `voiceover.srt` (`scripts/prep-vo.py` → `scripts/build-vo.py`, now 3 segments at a time). Names via `say.json`.
  Checked with Azure speech-to-text (`scripts/stt-check.mjs`): seg22/27/28/40 re-recorded because a word was not heard; the
  ending (seg48–51) re-recorded calmer (was ~197 wpm). Still zero-length in the timings: some "a/the/of" (audio is there).
  Faster than the rest: seg 3, 11, 13, 49 (~187–191 wpm).
- FLOW BATCH LOADED in the extension: 51 stills, NO Veo clips (user, 2026-12-28: "lets avoid videos"; `VIDEOS = False`) (`scripts/gen-prompts.py` → `prompts.txt`, `flow-plan.md`
  with scene → time → part). `node tools/flow-load.mjs --reset` after the batch.
- Ethan = NEW look: short tousled dark-brown hair, light stubble, navy T-shirt (the man on this story's Gemini thumbnails).
- ARCHIVE PHOTOS: 13 from Wikimedia Commons in `media/images/archive/`, licences in `media/images/archival-credits.json`
  (`scripts/get-archive.py`; sleep-study-1.jpg was refused by the server (429): re-run later, optional).
  No free photo found (Commons' search was down, only categories / Wikipedia lead images checked) → plain figures for now:
  Konkoly, Aserinsky, Kleitman, Revonsuo, van der Helm, Wamsley, Barrett, Hearne, Worsley, LaBerge, Paré.
  uchicago-eckhart = campus only (not the 1953 lab); eeg-machine-1970s = not Hearne's or Kleitman's machine; hull-venn is 640 px.
- Thumbnails: 2 Gemini ones, cleaned, 4K, in `media/images/thumbnails/`. "95% FORGET" rests on a popular estimate with no
  traceable study: the film says so.

## Fact fixes in the spoken text (`FACT` in prep-vo.py)
- Konkoly 2021 (read: PMC8162929): 18.4 % correct, 3.2 % wrong, 17.7 % ambiguous, 60.8 % no response → "The rest were unclear,
  or simply silent" (was "the rest being no response"); "number of … conversations … was zero" → "used to belong to science fiction".
- Aserinsky & Kleitman 1953 (reprint read): 20 of 27 awakenings → "about three times out of four" (was "almost all").
- 95 % forgotten: "one popular estimate". Hypnic jerk, REM forgetting, heavy legs: told as ideas, not proven causes.
- Stickgold 2000: 17 of 27; 3 of 5 amnesic patients → "three of the five"; "proved" → "suggested".
- van der Helm & Walker 2011: "dramatic" → "clear"; norepinephrine "completely free" → "drops to almost nothing"; overnight therapy =
  Walker's idea, still being tested; nightmare medication = "some patients, though not all".
- Loewi: his own account; year disputed (1920/1921) → "Around 1920"; "won" → "shared the Nobel Prize" (with Henry Dale).
- Wamsley 2010 (read: PMC2869395): the tenfold result is FOUR nappers → said out loud, "a clue, not a law".
- Barrett 1993: half dreamed of it, about half of those got an answer (secondary source: Wikipedia's Barrett article; another
  Wikipedia page says two-thirds / one-third). VERIFY in the paper before the package.
- Hearne 1975: "eight times" not in a source we could open → "again and again". LaBerge: "helped convince".
- Lucid brain scan = Dresler 2012, a small case study. Saunders 2016: 55 % once, 23 % monthly → "fewer than one in four … once a month".
- Llinás & Paré 1991: "exact same" → "the same kind of process"; the "famous quote" is now "on this view".
- "Seven levels" = "our own map, not an official scale". Ending: Hallucination is "a story for another night" (18.2 is the IQ film).

## RESUME HERE (working 2026-12-29)

**13:35 — FILM + PACKAGE DONE.** Whole-film QC PASS 13:25 (`renders/qc-film.txt`: 3840x2160, 45303/45303 frames, 25:10, −23.9 LUFS, peak −4.0,
0 black/freeze); sheet (every 6 s), all 10 joins and the fade looked at: fine. Chapters checked against the voice. 5 thumbnails 8K (flow3 changed
from HOW HIGH? to LEVEL ONE) + the user's 2, 4 community cards. Test folders and bundles deleted.
**CLOSED 2026-12-29:** user: leave Part 5 as it is, clean up. Parts, voiceover WAVs, `vo-cache/`, `public/audio/dreaming-voice.wav`, part logs/QC
and check sheets deleted (a re-render would need a new voiceover). Kept: film, `renders/qc-film.*`, scripts, Flow stills, `voiceover.json`.
Left: upload; commit only when asked.

**13:16 — ALL 11 PARTS RENDERED + QC PASS (Part 11 at 13:00, −24.2 LUFS, join 10→11 smooth); full audio + FILM JOINED (45303/45303 frames).**
Whole-film QC running (`renders/qc-film.txt/.jpg`). Left: look at the film sheet + joins, thumbnails FT181-1…5, cards SD-Post1–4, chapters check.
OPEN QUESTION to the user: re-render Part 5 for the cloud/hair at the window (0:02–0:08)? No answer yet → leave it.

**12:53 — Part 11 RENDERING (last part, bundle h11 = also the bundle for the full audio; ALL acts FROZEN).** Fixed before the render: hands off
the edges/lights, slots on the habits board, "EVEN MORE DREAMING LOST", wake cards stay until the question, the big eye looks around, 8 dashed bars.
Next after QC + rest: `renders/full-audio.sh <h11>` → `renders/join-full.sh` → whole-film QC + look → thumbnails (FT181-1…5) + cards (SD-Post1–4).

**12:46 — Part 10 QC PASS (12:41, −24.1 LUFS); join 9→10 checked by hand (SSIM 0.999; the tool skipped "part09", fixed in `tools/join-check.py`).**
Joins 1→2, 2→3 looked at again: smooth (running zoom). Gate 11 running (bundle g11), then sheets `b11_*`, `dives11.jpg`.

**12:36 — Part 9 QC PASS (12:25, −24.0 LUFS, join smooth). Part 10 RENDERING** (bundle h10; act10.tsx FROZEN; join 9→10 smooth). Fixed before
the render: Ethan's hand off the Llinás board light, "= BEING AWAKE" card lands on "corrected" (~2.7 s visible), SENSES sign darker.
Next: gate 11 (1416.60–1510.11, last part: `part.sh 11 <bundle> 1`) after the QC + rest, then finishing.

**12:25 — FINISHING PREPARED while Part 9 renders** (nothing rendered yet): `Package.md` (3.7k characters, DOIs checked on Crossref), cards
`src/Dreaming/community.tsx` + `community-entry.tsx` (SD-Post1–4), thumbnails `src/FlowThumbs` FT181-1…5, `renders/full-audio.sh`, `renders/join-full.sh`.
Loudness: deliver like 17.1–17.3 and CLAUDE.md §5 (about −23.7 LUFS), not −14; mention it to the user.

**12:17 — Part 9 RENDERING** (bundle h9; act9.tsx FROZEN; join 8→9 smooth). Fixed before the render: LOSE FOCUS card under Ethan's hand, dial smaller,
scientists' hands apart, slots/scan line/captions in the still stretches ("four labs, four countries" checked: US, France, Germany, Netherlands).
Next: gate 10 (1326.97–1416.60) after the QC + rest, then 11.

**12:02 — Part 8 QC PASS 11:59** (3794/3794 frames, −22.9 LUFS, join 7|8 smooth). Gate 9 running (bundle g9).

**11:49 — Part 8 RENDERING** since 11:49 (bundle h8; act8.tsx FROZEN; join 7→8 smooth 0.0 %). Part 7 QC PASS 11:38 (5221/5221 frames; one spot at
1:15.6 with effects 9 dB under the voice, accepted). Next: gate 9 (1199.53–1326.97) after the QC + rest. Parts 9–11 have layout pre-fixes, stills not looked at.

**11:25 — Part 7 RENDERING** since 11:22 (bundle h7; act7.tsx FROZEN; join 6→7 smooth). Part 6 QC PASS 11:08. Part 8 prepared (students' arm, two slots);
next: gate 8 (1073.06–1199.53) after the QC + rest. Parts 9–11 built, stills not looked at.

**10:54 — Part 6 RENDERING** (bundle f4; act6.tsx FROZEN; join 5→6 smooth). Part 5 QC PASS 10:42 BUT small layout fault at its start (cloud edge on
the window glow 0:02.5–0:07, hair in front of the window 0:07–0:08.5; picture `media/images/preview/part05-window-0m05.jpg`): user ASKED whether
to re-render (fix = move the window right, x 966, and BONK to x 1262 in act5 Wall), no answer yet → leave it. Tools: `gate.sh` (full check) → fix →
`recheck.sh N from to <bundle> <work dir> [ranges]` → look at the big sheets → `part.sh N <bundle>`.

**10:34 — Part 5 RENDERING** since 10:31 (gate clean on the fixed code, join 4→5 smooth; act5.tsx FROZEN). Parts 6–11: hands moved off the
neon, small text enlarged, empty walls filled (`lib/slots.tsx`: dashed "?" slots, dream idea, clover, mystery winner) in 6 + 7. Next: gate 6
(739.05–899.02), join `scripts/join-check.sh 6 <bundle> <dir>`, `renders/part.sh 6 <bundle>`; look at 8–11 for empty walls too.

**10:22 — PART LOOP** (user: QC part N → render N+1 → prepare N+2; since 10:02 also: 2 min GPU rest after every render + QC, built into
`renders/part.sh`). Parts 1–4 RENDERED + QC OK (FROZEN: act1–4.tsx and the existing files in lib/). Joins 1→2, 2→3: QC says JUMP = FALSE ALARM
(cut inside a running zoom; measured smooth with `scripts/join-measure.py`); 3→4 SMOOTH. QC's "SFX … under voice" median swings 20–42 dB with
sub-sample alignment; measured at 48 kHz the effects of Parts 2, 3, 4 are equal (loudest 10 % ≈ −45 dB).
ALL ELEVEN PARTS ARE WRITTEN, code check clean (751 cues): 5 act5 615.61–739.05 · 6 act6 –899.02 · 7 act7 –1073.06 · 8 act8 –1199.53 ·
9 act9 –1326.97 · 10 act10 –1416.60 · 11 act11 –1510.11 (ending, 2 s fade). Parts 5–11 have NOT been looked at yet: per part
`scripts/gate.sh N from to <bundle>` → sheets + dives + full-size stills of new props → fix → `join-measure.py` → `renders/part.sh N <bundle>` (11: add `1`).

**08:54 — Part 1 rendering in 4K** (`renders/part.sh 1`, status in `renders/part-loop.status`, QC follows by itself). Part 1 gate passed:
tsc/eslint/sfx clean, neon scan 7 laps, layout-qa 0-148 s (only intended flags left), dives and full-size stills looked at.
Part 1 code is FROZEN from here (act1.tsx and anything shared in lib/): do not re-render it without the user.
`tools/layout-qa.mjs` fixed today: `--step` was never passed to the comp, so step 0.5 checked only half the range with doubled times.
Parts 2 + 3: spacing fixes made after their last stills (film strip, cloud, insurance card, body monitor + Ethan 1.22, amnesia picture):
still to do for each: new bundle, stills, layout-qa, dives, neon-scan, then render (2.5 min rest) and join check.
User, 2026-12-29: "if part1 images are downloaded clean them and start preparing for part1,2,3" · "by 8:50 gpu will get free" ·
"you can start rendering at 9AM once gpu is free / and dont make any mistakes please" (= the go-ahead to render).

- DONE: all 51 Flow stills downloaded, looked at, cleaned (`scripts/flow-clean.sh` → `media/images/flow/`, linked to
  `public/flow/dream/`), star corners checked; Flow extension reset. Originals still in Downloads.
- DONE: names checked with Azure speech-to-text (Konkoly, Aserinsky, Kleitman, Stickgold, Loewi, Llinás, Revonsuo): no re-record.
- CODE: `src/Dreaming/` (comps SD-). Part 1 `act1.tsx` 0–148.3 s, Part 2 `act2.tsx` –320.2, Part 3 `act3.tsx` –483.3; shared
  `lib/cast.tsx`, `lib/base.tsx`, `lib/places.tsx`. Code gate: `bash Stories/18.1…/scripts/check.sh` (from BazingaReality/).
- PER PART: `scripts/stills.sh <bundle> from to step out` (sheets) → full-size stills of new props → dive strips →
  `../tools/layout-qa.mjs <bundle> SD-QA …` → `scripts/neon-scan.sh from to` → new bundle → `renders/part.sh N <bundle>` (4K + QC).
  Nothing may use the GPU while another film renders (`scripts/gpu-free.sh`). 2.5 min rest between parts.
- NEXT: Part 4 from 483.3 s (Level 3), same way, one part ahead.

Open points
- Voiceover level: whole file measured -23.8 LUFS, true peak -0.9 dBFS. Raise it in the mix with a limiter (film target
  -14 LUFS): plain gain would clip.
- Barrett 1993 figures: paper page 404 on 2026-12-29; two summaries disagree (half + a quarter vs two-thirds + one-third); both fit "half of those", "roughly half" only the first. TELL THE USER at delivery.
- Package: `ai-content: yes` (Flow stills). Long-form only, no Shorts.
- After 18.1: 18.2 (IQ levels) and 18.3 (Hallucination) hold only the script and two clean 4K thumbnails each.
