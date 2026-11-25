# Story 13: Psychology of Emotional Detachment (plan + status)

User (2026-11-25): "start this one, do not modify the story, start directly with VO, do everything just do not render."
So: NO story-review rewrite, the script is voiced word for word; build everything; NO video render (stills only).
Code: `src/Detach/` (comps `ED-`). Pattern: Story 12 (`src/Overthink/`, its plan.md).

## ▶ NEW SESSION — paste this prompt (run Claude Code from `Remotion/BazingaReality/`)
```
Continue Bazinga Reality Story 13 "Psychology of Emotional Detachment".
Read BazingaReality/CLAUDE.md, then Stories/13 PsychologyOfEmotionalDetachment/plan.md (start at "RESUME HERE").
The film must be 35 minutes. The script is already cut to 35 min (cuts.md) — I will review the cuts first / or: go ahead.
Then: re-voice with build-vo.py, VO gate, build all scenes act by act, stills checks, SFX, package. Do NOT render video.
Long-form only. Commit only when I ask.
```

## ✅ DELIVERED 2026-11-25 ~19:45 — Story 13 COMPLETE (not committed; commit only when the user asks)
- Film: media/videos/Psychology of Emotional Detachment - FULL-4K.mp4 — 35:23, 3840x2160, 63,692/63,692 frames,
  -23.7 LUFS, peak -4.6 dBTP, no black/freeze; renders/qc-film.txt + qc-film.jpg. QC PASS.
- Audio: loud families lowered story-wide (sfx.ts LOUD_FAMILY: power-down 0.18, neuron-zap 0.3, boom 0.28) + 3 light
  cues -2 dB; the user accepted 9 cues that stay 8.6–9.9 dB under the voice ("deliver as it is").
- Audio chunks come out 16 samples short → 0.33 ms shift per seam (1 ms total, inaudible); mixcheck shows the seams
  as fake "loud" spots (508 s, 1140–1176 s, 1643 s). Fix for the next story: pad/trim chunks to exact samples.
- Thumbnails: thumb1–5 (ours, 8K) + thumb6–9 (user's ChatGPT art, upscaled 8K, logo added). Cards 1–4. Package.md updated.
- Parts 04–12 kept as rendered with known layout slips (user watched and accepted); code has the fixes.
- Parts, per-part QC, logs and full-audio.wav deleted.

## ▶▶▶ 17:27 — ALL 13 PARTS RENDERED (QC PASS). User watched the listed spots and accepted parts 04–12 AS RENDERED:
NO re-render. (The code has the layout fixes, so a future re-render would differ in those spots — that's fine.)
Now: full-audio.sh (running) → join-full.sh → qc-video.sh on the film → thumbnails + cards → delete parts.

## ▶▶ RESUME HERE (older) — 2026-11-25 16:12, stopped for a power cut
State: parts 01–03 FINAL. Parts 04–10 rendered + QC PASS but 04–09 are STALE (layout fixes made after they rendered,
listed below). Part 10 is final. Part 11 was cut mid-render (broken file deleted). Nothing is running.
Code fixes already in (tsc + eslint clean): ch2 glass captions; ch3 Honest Test / info / facts / Bowen book / sentence
cards, "low differentiation" caption, pause-beat hook chips, "five laws" caption; ch4 Dials/Corner/Thermo fade in at
their own law, Corner x LAWS[2]-480 s 0.75.
Next, from BazingaReality/ (check no render/ffmpeg processes first; one render at a time):
1. `(nohup bash "Stories/13 PsychologyOfEmotionalDetachment/renders/part-loop.sh" 11 13 > "Stories/13 PsychologyOfEmotionalDetachment/renders/part-loop.out" 2>&1 &)`
   → after each part: read renders/qc-partNN.jpg + a few full-size frames (ffmpeg -ss) for text over faces/labels/crops.
   UPDATE 17:05: tools/qc-video.sh sheet only showed the first 108 s of every part (fixed tile 6x6) → fixed (rows
   from the duration). Tails of 04–10 checked by hand → more fixes: ch3 ✗ slides fan left (touched Kai's hood), "their
   mood = your oxygen" moved off the hook line; ch4 SIGNAL card shorter (met the ANGER case), KEPT PROMISE coin
   smaller/higher (touched THERMOSTAT label); ch5 megaphone now in Kai's hand by the handle (was gripped at the bell).
   → parts 10 and 11 are stale too. Part 12 (17:11): the stage zoom (1.15) cut the audience heads at the top → ch6
   STAGE_KEYS zoom 1.08 at fy 500 (before part 13 started). → re-render 04–12 (`… part-loop.sh 4 12`, ~2 h 15).
   Picture of the 12 mistakes for the user: scratchpad story13-mistakes.jpg.
   Extra stills: 615–625 (p4 ✗ slides), 650 (p4 caption), 1430–1460 (p9 funnel), 1580–1600 (p10 coin), 1800 (p11 megaphone).
2. Stills check of the fixed moments (film s): 565, 600 (p4); 671, 721, 775 (p5); 827, 835, 925 (p6);
   985, 1000, 1010, 1060, 1105 (p7); 1175 (p8); 1300, 1330, 1400, 1440 (p9). Fix anything, then
   re-render 04–09 with the same command but `4 9` (~90 min).
3. `bash renders/full-audio.sh` → `bash renders/join-full.sh` → `tools/qc-video.sh` on the film (63,692 frames, 35:21);
   check the SFX level near 529 s.
4. Thumbs ED-Thumb1–5 (--scale=4 --frame=15) + cards ED-Post1–4 (--scale=2) from src/Detach/thumbs-entry.tsx, check each.
5. After the film passes QC: delete media/videos/parts/, per-part QC files + logs; final status here. Commit only if asked.

## ▶ RESUME HERE (older) — status 2026-11-25 session 2 (user: "finish the movie, you can render now")
- VO DONE: `media/audio/voiceover.wav` 35:21 (2121.35 s), 5,355 words, 152 wpm, dropout check clean (stricter rule
  added to build-vo.py: a sentence-final word < 80 ms after digital silence = dropout; caught "…behind it."). Three lines
  merged with the next (same words) to stop dropouts: "behind it. In real life", "in the room. The exact opposite",
  "or fight it. When a stressed coworker"; `scripts/pad-joins.py` (run AFTER build-vo.py) gives two of them their 0.3 s
  sentence pause back. Cut-script fix: "The blood pressure of the person…" (the trim had dropped "The"; cuts.md updated).
  Hard links: public/audio/detach-voice.wav, src/Detach/lib/voiceover.json.
- CODE DONE: `src/Detach/` hook.tsx + ch1–ch6.tsx (one per act), lib/beats.tsx (Chain/fills, TextPhone, Panel, ListRows,
  Gauge, ActCard), compositions.tsx (13 parts, edges auto-picked in pauses, ~2.3–3.2 min), entry.tsx, sfx.ts (rotate13;
  new shared SFX family knock/knock1/knock2 from synth.py thud), thumbs.tsx + thumbs-entry.tsx (5 thumbs, 4 cards),
  ED- comps registered in src/Root.tsx. tsc + eslint clean.
- PACKAGE: Package.md written (5 title+thumb pairs linted 94–98, description ~3.7k chars, ai-content: no).
- QA DONE: dense sweep (707 stills, every 3 s) → ~35 fixes (text over faces, crops, floating cup, legs under the dock,
  study slides on an opaque backdrop, …) → fixed times re-rendered at 960 px and checked. SFX: check-sfx.tsx "variety OK",
  heavy cues spaced; new shared families (synth.py, matched): notification-v*, clink-v*, splash-v, splat-v,
  phone-buzz-v*, knock* (SfxName + CucuAdventures hard links).
- RENDER PAUSED 13:05 (user: stop after part 3). Parts 01–03 rendered in 4K, all QC PASS (media/videos/parts/).
  RESUME: from BazingaReality/ run `bash "Stories/13 PsychologyOfEmotionalDetachment/renders/part-loop.sh" 4 13` (~15 min a part).
- RESUMED 14:11 (user: "continue"): loop running parts 04–13. Part 04 QC PASS, but two captions in the glass scene
  sat on the glass's top frame → ch2.tsx captions moved up/smaller (y 86/112). AFTER the loop: stills check at
  ~57 s and ~92 s into part 4, then re-render part 04 alone (`bash renders/part-loop.sh 4 4`), before full-audio/join.
  Part 05 QC PASS, but THE HONEST TEST card covered Marco's head + the hook tag, and the INFORMATION PROBLEM / "facts ·
  once" cards cut the LAST WORD tag → ch3.tsx cards moved right (x ≥ 1220) and smaller. Re-check stills at film
  ~671 s, ~721 s, ~775 s, then re-render part 05 too.
  Part 06 QC PASS, but "low differentiation of self" sat on Sam's hair, the Bowen book card hid the storm cloud, and the
  SENTENCE B card covered the OUTCOME tag → caption split in two lines right of Sam, book card narrower (x 1395),
  sentence cards shorter (h 190). Stills at film ~827 s, ~835 s, ~925 s.
  Part 07 QC PASS, but the law-2 gauge board sat cut off at the right edge under every law-1 card ("ninety seconds."
  written over it), and the pause-beat HOOK chips covered the OUTCOME tag; "five laws" crossed the hook line → Dials
  only fade in as the camera glides to law 2 (ch4), chips smaller in two pairs around the hook (y 150), "five laws"
  caption at the bottom. Stills at film ~985 s, ~1000 s, ~1010 s, ~1060 s, ~1105 s. Part 08+ already has the fixes.
  Part 08 QC PASS, but the same thing one station later: the law-3 corner box sat under "CALM DOWN!" and the INSIDE IT
  card → Corner fades in at law 3, Thermo (law 5) at law 5 (ch4, before part 09 started). Stills at film ~1175 s, ~1300 s.
  Part 09 QC PASS, but the law-3 corner box was cut at the left edge → Corner x LAWS[2]-480, s 0.75 (before part 10).
  Stills at film ~1300 s (zoom), ~1330 s, ~1400 s, ~1440 s.
  → re-render parts 4–9: `bash renders/part-loop.sh 4 9` (~90 min) after the loop, before full-audio/join.
- RENDERING (started 12:16): `renders/part-loop.sh 1 13` running detached (nohup) → status lines in
  `renders/part-loop.status`, QC per part `renders/qc-partNN.txt/.jpg`. If it stopped: `bash renders/part-loop.sh <next> 13`
  from BazingaReality/.
- THEN: `bash renders/full-audio.sh` (4 chunks) → `bash renders/join-full.sh` → qc-video.sh on the film → thumbnails
  (ED-Thumb1–5 at --scale=4 --frame=15) + cards (ED-Post1–4 at --scale=2) from src/Detach/thumbs-entry.tsx → delete
  media/videos/parts/ once the film passes QC.

## (older) status 2026-11-25 end of session 1 (user went to sleep)
- **Length fixed to 35 min** (user: "it was supposed to be 35 minutes"): `scripts/cut-35.py` turned the word-for-word
  script (now saved as `voiceover script (full 48 min).txt`) into `voiceover script.txt`: 7,477 → 5,376 words ≈ 35.1 min
  at the measured 153 wpm. Deletions only (141 lines cut, 9 clauses trimmed, nothing reworded); most fact-flagged lines
  removed by the cuts (see list below). Every cut is in `cuts.md` → **show the user cuts.md first** and adjust if asked.
- **Voiceover must be re-made**: the old `media/audio/vo-parts/` (segments 00–17 of the 48-min script) are STALE —
  delete `media/audio/vo-parts/*` then run `python -I -X utf8 scripts/build-vo.py` (≈ 30–40 min, 28 segments, retries
  dropouts; if a segment fails 5×, merge the failing line with the next one in `voiceover script.txt`, same words).
  The SEG 5 "…behind it. In real life," merge is kept in the cut script.
- Still open in the VO after the cuts: Bowen "gave it a sharper name" (302), LeDoux high road via prefrontal (108),
  Bolte Taylor 90 s + "adrenaline and norepinephrine" (391–392), Mischkowski method lines (cut), Rotter fixed, Epictetus fixed.
- Look sheet done (media/images/preview/); last re-render (hoodie, narrower stage, one-frame brain map, café chairs)
  finished — look at set-00/02/05/13 + close-up once before building.
- Nothing built in scenes yet. Code so far: `src/Detach/lib/` (cast, props, sets + Story 12 copies), `src/Detach/preview.tsx`.

## (older) status 2026-11-25 session 1
1. ✅ `scripts/gen-vo.py` → `voiceover script.txt` (28 segments, 518 tagged lines, 7,477 words). Story text unchanged;
   only pronunciation (dACC → "D A C C", 10:42 → "ten forty-two", em dashes → commas, f M R I, Ozlem). ⚠ Re-running
   gen-vo.py undoes one manual merge in SEG 5 ("…behind it. In real life," is one line so Azure stops dropping "it.").
2. ⏳ `scripts/build-vo.py` (Andrew HD, dropout check, 5 tries, pause cap 0.6 s) → media/audio/voiceover.wav +
   voiceover.json + .srt. Log: media/audio/build-vo.log. If it stopped on a dropout: merge that line with the next one
   in `voiceover script.txt` (same words) and re-run `python -I -X utf8 scripts/build-vo.py` (re-uses finished segments).
   Then: VO gate (zero-length words, wpm, gaps), hard links → `public/audio/detach-voice.wav`, `src/Detach/lib/voiceover.json`
   (currently a placeholder `{"words": []}` — replace with a hard link).
3. ✅ Look sheet (media/images/preview/: cast-sheet, close-up, set-00…13). Kai's hood + new core Toon `body="hoodie"`
   (new branch only). Stage narrowed to 2400 and brain map to 1920 so each fits one frame; café chairs added.
   Re-render of the changed stills was running at the end of session 1 (check set-00/02/05/13 + close-up).
4. NEXT: build chapters (one file per act in `src/Detach/`), parts of ~2.5–3 min cut in pauses, stills checks,
   SFX (`check-sfx`), package (Package.md, 4+ thumbnails 8K, 4 community cards). No video render.

## Length
7,477 spoken words ≈ 47–49 min (the blueprint estimated 35 min / ~5,000 words). The script says "Over the next
thirty-five minutes" — will be wrong by ~13 min. Kept (user: don't modify). ASK the user: cut that phrase at the
silences (seg splice) or keep.

## Fact flags (research.md, sources checked 2026-11-25) — kept in the VO per the user's instruction; on-screen labels stay accurate
1. Cyberball dACC "the exact same" alarm as a hot stove / broken bone → paper says "very similar" to pain studies.
2. "the exact same right ventral prefrontal region … you strengthen" (Law Two) → unsupported (nearby regions, no training tested).
3. LeDoux high road goes via sensory cortex (script adds prefrontal). "12 ms" (visual cue only) not used on screen.
4. Butler et al. 2003: only blood pressure measured (not "stress hormones"); one partner per pair, all women; "surprised
   even the researchers" wrong (it was their prediction); "spiked sharply"/"destroyed rapport" overstated.
5. Bowen did not rename emotional contagion (differentiation of self is his own concept).
6. Bolte Taylor's 90 s = her claim, not a measurement; she doesn't name adrenaline/norepinephrine.
7. Lieberman 2007: participants labelled emotions on faces they saw (script fine), not their own feelings.
8. Mischkowski 2012: three groups incl. control, not "half and half".
9. Kross & Ayduk: lab studies, ~1-week follow-up, not "longitudinal … weeks later".
10. Kross 2014 did not measure "brain chemistry".
11. Rotter: "most widely studied", not "most heavily validated".
12. Epictetus: born a slave; "decades as a slave" undocumented.
→ ASK the user whether to fix these by re-voicing just those sentences (cheap: build-vo.py --redo segNN).

## Real photos (media/images/archive/credits.tsv)
lieberman.jpg (CC BY 2.0, TEDx StLouis), taylor.jpg (Jill Bolte Taylor, CC BY 2.0, Steve Jurvetson), epictetus.jpg (PD
engraving 1715). Everyone else: name-tagged cartoon (no free photo).

## Decisions (made without stopping)
- Narrator Andrew HD (always). No music bed (channel rule; Story 12 had one only because the user asked) — offer it.
- No neon (only on request). Host Trump in about half the time.
- Cast: KAI (lead, charcoal hoodie hood up, cyan drawstrings + calm field), AMY (amygdala), PAT (prefrontal), pressers
  GARY boss, JESS partner, REX troll, MARCO coworker, JUNE relative, SAM friend; scientists name-tagged; Epictetus.
- Sets: Kai's flat (night), Puppet Stage (leash/remotes; Act VII), Trump's Studio (screen/model/board), Brain Map,
  Gallery of fake calm (armour, hatch, locker room, glass), Pier of four hooks (dusk), Dojo of five laws, City strip
  (office, street, café).
- Look-sheet approval stop skipped: user said "do everything"; the sheet is in media/images/preview/ for review.
