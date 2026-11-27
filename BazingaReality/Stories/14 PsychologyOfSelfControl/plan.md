# Story 14: Psychology of Self-Control (plan + status)

User (2026-11-27 00:00): "start the story except rendering do all things" (START-PROMPT.md steps 1–7, no 4K render).
User (00:04): "not 47 minutes, we need 30–35 minutes".
Gates 1 and 3 ("WAIT for my OK") are NOT waited on: the user said do everything except rendering (same as Story 13);
the gate material is saved here and in review.md / research.md / media/images/preview/ for review.
Code: `src/SelfControl/` (comps `SC-`). Reference build: `src/Detach/` (Story 13).

## ▶ RESUME HERE — 2026-11-27 16:30 — FILM DELIVERED, one small part-12 question open
FILM: `media/videos/Psychology of Self-Control - FULL-4K.mp4` (32:52, 892.6 MB). qc-video (renders/qc-film.txt):
PASS — 3840x2160, 59162/59162 frames, 30 fps, -23.7 LUFS, true peak -4.1 dBTP, LRA 4.8, black/freeze outside the
end 0, mixcheck lag 0.00 ms, music+SFX 42.7 dB under voice, spots under 10 dB: 0. Join through MPEG-TS, packets 59162.
Looked at: every part sheet (qc-part01–12.jpg), the whole-film sheet, a frame either side of all 11 joins (the scene
changes at 2:40 / 8:01 / 19:21 are the act changes in code, ACT1/2/5_END), black last frame.
4K parts: each rendered ONCE (10–13 min each, 12:49 → 15:50), all PASS. Per-part mixcheck spots 7.5–9.9 dB in parts
2, 3, 6, 7, 9–12 come from the per-part audio (0.31 ms lag); the film uses full-audio.wav, clean.
OPEN (user decides, nothing re-rendered): part 12 — the dark "11:42" wall-clock sign of the Apartment set is partly
covered at film 30:50 (chip "THE APPS: STILL HERE"), 31:11 (Lena's head + "YOU KNOW THE MACHINERY" chip) and 32:47 (closing
card "PHONE → ANOTHER ROOM, TONIGHT"). Picture: renders/part12-clock-issue.jpg. FIXED IN CODE: Apartment `clocks?: boolean`,
act8 `clocks={false}` (the 11:42 PM banner already gives the time; Act 1 unchanged); stills of the 3 moments checked.
If the user wants it: `bash renders/part-loop.sh 12 12` then `bash renders/join-full.sh` + film qc (≈ 20 min).
CLEANUP WAITING on that answer: media/videos/parts/ (851 MB), renders/part*-4K.log, qc-part*.*, part-loop.status;
src/SelfControl/qa-test.tsx; qa/ scratch. Thumbnails (thumb1–5-8K.png), cards (card1–4.png), Package.md: done.
Not committed (commit only when the user asks).

## (older) resume note — 2026-11-27 (session 2, user away: "finish the story … 4K movie, thumbnails, package, community post")
The user's newest instruction overrides "except the 4K render": finish everything (4K film + thumbnails + Package.md +
community cards). Commit only when asked.
DONE this session: all 8 acts written (src/SelfControl/act1…act8.tsx), compositions.tsx + entry.tsx (comps **SF-**: Story
11 already uses SC-), registered in src/Root.tsx (Story 13 ED- moved into ArchiveCompositions), lib/cards.tsx (StatCard,
BarCard, QuoteCard, Stamp, Seat, cue/mid), thumbs.tsx + thumbs-entry.tsx (SF-Thumb1–5, SF-Post1–4), scripts/check-sfx.tsx
("variety OK", heavy spacing OK). Stills at 0.25 every 3 s for every act looked at; fixes applied (see "Build log").
NEXT: layout-qa on the whole film (qa/full1) → fix flags → neon-scan → audio in chunks + mixcheck → 4K parts loop →
join → QC → thumbnails/cards/package → delete parts.

## (old) resume note — 2026-11-27 00:48 (user went to sleep; nothing is running)
Paste this in a NEW session started in `Remotion/BazingaReality/`:
```
Continue Bazinga Reality Story 14 "Psychology of Self-Control". Read BazingaReality/CLAUDE.md, then
Stories/14 PsychologyOfSelfControl/START-PROMPT.md and plan.md (start at "RESUME HERE"). Do everything except the 4K
render (same instruction as before). Long-form only. Commit only when I ask.
```
DONE: Step 1 script (story script.txt / voiceover script.txt, review.md, research.md) · Step 2 voiceover (32:49, gate
numbers below) · Step 3 look sheet (media/images/preview/, user's rules applied: host smaller HOST_S 0.5, characters
bigger CAST_S 1.85, Story 12 neon on every set) · Step 4 layout-QA tool built and validated · real photos
(media/images/archive/ + credits.tsv: Baumeister, Mischel, Brewer, Epictetus; hard links in public/archive/sc/).
CODE (src/SelfControl/, tsc + eslint clean at 00:47): lib/ (qa.tsx, cast.tsx, props.tsx, sets.tsx — 10 sets with neon,
plus Story 13 copies: beats, bits, kit, scene, transitions, ui, view, words, host, neon, places), sfx.ts (rotate14),
voice.ts, preview.tsx (look sheet), qa-comp.tsx (makeQa), qa-test.tsx (tool validation, not in the film),
act1.tsx (WRITTEN, NOT YET RENDERED OR CHECKED — 0:00–2:40).
NEXT, in order:
1. Write compositions.tsx (pattern src/Detach/compositions.tsx: SCENES/ALL_SFX from act1…act8, FILLER cues, rotate14,
   PART_LEN 165 auto part edges, SC-Part1…N + SC-Full) and entry.tsx registering them + SC-QA
   (`makeQa(SCENES)`, durationInFrames = ceil(FILM_END / QA_STEP), defaultProps {qaLayer:"all", start:0, step:QA_STEP}).
   Register SC- comps in src/Root.tsx (move ED- to ArchiveCompositions).
2. Act 1: stills at 960 px of every new card/caption/prop + camera key (scripts/stills.cjs pattern), fix; then
   `node ../tools/layout-qa.mjs src/SelfControl/entry.tsx SC-QA "Stories/14 …/qa/act1" --from 0 --to 161` → 0 flags.
3. Acts 2–8 the same way (act times: 2 BIG LIE 160.58 · 3 HIJACK 481.71 · 4 TRAPS 675.18 · 5 ANATOMY 1077.51 ·
   6 LAWS 1305.15 · 7 COST 1730.58 · 8 FREEDOM 1842.61 · end 1969.06). Use CAST_S/HOST_S, sets from lib/sets.tsx
   (Lab corridor for Act 2–3 studies, Brainscape for wanting/liking + value desk, Casino, Corridor of 4 doors,
   Factory, Beach, Park, Street; Apartment again in Act 6 Law 1 and Act 8 with boots="sneakers"). PersonIntro for
   Baumeister (2:52), Mischel, Brewer, Epictetus with credits from credits.tsv. Every drawing inside <L kind=…>.
4. SFX: check-sfx (copy Story 13 scripts/check-sfx.tsx) "variety OK"; neon laps: copy Story 12 scripts/neon-scan.sh
   (SC-Full, src/SelfControl/lib/neon-shots.json).
5. Steps 6–7 of START-PROMPT (audio chunks exact samples + mixcheck; whole-film layout-qa 0 flags; contact sheet;
   show the user) — then STOP before the 4K render. Thumbnails + 4 community cards + Package.md can be made before.
Still to delete when the story is done: src/SelfControl/qa-test.tsx (tool validation only).

## Step time log
| Step | Start | End | Notes |
|---|---|---|---|
| 1 Script (extract, research, review, cut to 33.5 min) | 00:00 | 00:09 | 7,142 → 5,101 spoken words; hook 62 → 92; facts list research.md (38 rows) |
| 2 Voiceover (build-vo.py) | 00:09 | 00:30 | 15 segs; seg11 dropped "audit."/"it." 5× → merged with next line (pad-joins JOINS) |
| 3 Look sheet | 00:12 | 00:30 | media/images/preview/: cast-sheet, close-up, set-00…14 (looked at; boots + close-up fixed) |

| 4K parts 1–12 (+ 2.5-min rests, per-part QC) | 12:49 | 15:52 | 10–13 min/part render |
| Join + film QC + join stills | 15:52 | 16:25 | PASS |
| 4 Layout-QA tool | 00:31 | 00:40 | tools/layout-qa.mjs + lib/qa.tsx (L kind) + qa-comp.tsx; validated on src/SelfControl/qa-test.tsx |

## STEP 4 — layout QA (validated 00:40)
- `node ../tools/layout-qa.mjs <entry|bundle> SC-QA <outDir> --from s --to s` (from BazingaReality/): renders cast /
  overlay / props / all at 0.25 scale, one sample per 0.25 s, writes flags.txt + sheet-NN.png (offenders red).
- Validation (qa-test.tsx, 4 planted mistakes + 1 clean card) → exactly: R1-head (card on face), R2 (card on card),
  R5 (phone cut by the right edge; its R4 is merged into the R5, no duplicate), R4 (caption 4 px from the bottom).
  Clean card: not flagged. W (unlayered pixels): none.
- Rule for scene code: every drawn thing is inside <L kind="cast|overlay|props|bg"> (cast.tsx / props.tsx / UI
  helpers are already wrapped; sets draw inside BG). Props of a later station stay hidden until the camera arrives.

## GATE 1 — script (numbers)
- Final script: `story script.txt` (tagged paragraphs, ACT banners) → `voiceover script.txt` (15 SEGs, one sentence per line).
- Words: 5,101 spoken. Estimate: 33.5 min at 152 wpm (Story 13 measured rate). Target 30–35 min.
- Hook: 92 STRONG (hookscore.py). Story review 63 → 86 (review.md).
- Facts: research.md — 38 claims with sources; 21 original claims cut/corrected (listed there).

## GATE 2 — voiceover (numbers, 00:30)
- media/audio/voiceover.wav: 1968.94 s = **32:49** (user target 30–35 min), 5,090 Azure words, **155 wpm**.
- Dropouts: 0 (build-vo.py: "dropout check: all segments clean"). Zero-length words: 0.
- Word list = script word list, token for token (5,156 = 5,156, difflib: no differences).
- Sentence ends: all keep a pause; 3 with tight word timings (119.2, 507.6, 1155.3 s) have 0.48–0.77 s of digital
  silence in the audio (measured).
- Manual merge in `voiceover script.txt` (gen-vo.py would undo it): "You outlived it. Law four." and "Run the
  disenchantment audit. This one comes from…" (pad-joins: both joins already had a pause).
- Hard links: public/audio/selfcontrol-voice.wav, src/SelfControl/lib/voiceover.json.

## Decisions
- User 00:36: "show our host more smaller and characters bigger" → HOST_S 0.5, CAST_S 1.85 (lib/cast.tsx); seats via
  seatTop(CAST_S). Saved as a standing rule (memory host-small-characters-big + BazingaReality/CLAUDE.md).
- User 00:28: "follow story 12 neon thing" → every set gets 2–4 neon props (lib/neon.tsx NeonGroup), laps planned by
  scripts/neon-scan.sh once the timing is final. Saved as the standard for future stories (memory + BazingaReality/CLAUDE.md).
- No music bed (channel rule). Host Trump in about half the time. Lead LENA (raspberry dress, bun, glasses, STEEL
  BOOTS until Act 8 → coral sneakers). COUNSEL = the defense attorney. Kids + lab mouse for the studies.

## Status
- 00:09 VO build started in background: `python -I -X utf8 scripts/build-vo.py` (log media/audio/build-vo.log).
  If it stopped: re-run the same command from the story folder (re-uses finished segments). On a dropout that
  survives 5 tries: merge that line with the next one in `voiceover script.txt` (same words), re-run with --redo segNN.

## Build log (session 2)
- Act stills (0.25 scale, every 3 s) reviewed for every act; fixed: Act 1 couch clock cut at frame edges (removed), cards
  over the window, floating magnet (post added), gauge vs Lena, Lena's head in the round window (Workshop win={false}),
  board text moved into world space + bigger; Act 2 cards over the lab sign, Rochester panels vs the kid's head, host vs
  mice/Lena; Act 3 chips over the test-room sign, screen tags under the immune list; Act 4 black strips at the corridor
  ends (end-room camera), arms reaching away (rightArm is always screen-right), overlapping chips; Act 5 overlays on
  Lena's/Counsel's heads, cards over the surfing Lena, Brewer's arm cut at the edge; Act 6 next-station Lenas/props in
  view (one Lena now walks station to station, props only in their window); Act 7 labels on the queue figures, cushion
  text under Lena; Act 8 lower giant phone (520) + smaller field so the closing cards clear it.
- SFX: aura-hum + slam families added to STORY14_GROUPS; door-light (1 file) used once (others → squeak); heavy cues
  respaced (shine → whoosh-soft, true price → clank). check-sfx: 713 cues, variety OK, spacing OK.

## Layout QA (session 2)
- qa/full1 (10:52–11:17, whole film, 7889 samples): 217 events (R1-head 65, R1 11, R2 17, R3 36, R4 81, R5 7).
  Every sheet looked at. Fixed in one batch: era badge / act cards / clock banners inside the 60 px margin, act cards
  shortened (bottom 168) so they clear Lena's bun, bottom captions/chips raised (≤ 1020), speech tails no longer end in
  heads, chip+strike and card+list pairs merged into one overlay element, ~40 individual placements (see fixqa batch).
  Accepted (explained, not bugs): the colour-fill transitions (MatchFill) and the real-photo intros (PersonIntro) cover
  the frame by design (flagged R1/R3/R4 and "W" in their 0.7–3.4 s windows); the beach sea (Wave) runs off both edges
  by design (R5 20:08–20:34).
- qa/full2: re-run after the fixes (running).
- qa/full2 (11:24–11:45, whole film): 91 events → fixed the real ones (stat cards vs era badge, Rochester panels, WEAK
  chip+cross merged, clock banner after Lena sits, speech tails/bubbles vs Counsel's hair and Lena's raised hand, Wilson
  tag vs badge, Bowen card fades before its chips, quote card vs Brewer, Counsel gone before the 91-studies card, …).
- qa/full3–full5 (changed windows only): 0 flags left except the accepted kinds: colour-fill transitions (1:18, 6:39,
  9:15, 16:57, 19:35), real-photo intros (2:59, 4:49, 20:37, 25:58), the beach sea off both edges (R5 19:36–20:34),
  single samples while a card/banner slides in or out (R4) or a chip's pop overshoot, one bubble-tail tip (moved back).
- Neon laps (scripts/neon-scan.sh, 12:01–12:04): 34 scenes, 30 laps → src/SelfControl/lib/neon-shots.json.
- Audio (renders/full-audio.sh): 4 chunks, each trimmed to frames × 1600 → 94,659,200 samples = 59,162 × 1600 (exact).
  mixcheck round 1: 4 spots under 10 dB (power-downs at 15:22, 17:08, 19:26 at 8.5 dB; a zap at 18:36, 9.8 dB) →
  power-down family 0.18 → 0.12, neuron-zap 0.3 → 0.24. Round 2 (12:28): **spots under 10 dB: 0 (clean)**, loudest
  10.4 dB under; I −23.7 LUFS, LRA 4.8, true peak −4.1 dBFS.
- Dense 3-s sweep of the whole film (0:01.5–32:49.5, 657 stills, 19 sheets, all looked at) after the QA fixes: fixed the
  parked "impulse" train on Lena's boots (Law 2: train fades in at "decide in advance") and Counsel's briefcase on Lena
  (Act 8). Nothing else found.
- Thumbnails 1–5 (8K 7680×4320) + community cards 1–4 (2160×2160) rendered to media/images/ and looked at; fixed a
  pull line through Lena's face (thumb 5) and the source line on the islands (card 2).
- 12:49 4K part loop started: renders/part-loop.sh 1 3 (then 4–6, 7–9, 10–12; each batch < 2 h). Status lines in
  renders/part-loop.status. After all 12: renders/join-full.sh → qc-video.sh on the film → delete parts/.
