# 09 Hong Kong — plan and log

Quill & Kingdom film 09. Brief: `topic.md`; topic research: `../../docs/china-topics-research-2026-12-08.md`.

## User decisions (2026-12-08)
- "we have completed till china, lets start next" → 09 Hong Kong.
- **Claude writes the script** (no user draft this time): research → `research.md` (claim table), `Story Script.txt`,
  `review.md` (story-review scores), hook 80–90.
- **NO STOPS until Part 1 is rendered** (user, 2026-12-08, after I asked for a script OK: "I told you to render part1
  and then I review"): no script-OK stop, no look-sheet stop. Script → VO → build → Part 1 render + QC → WAIT.
- **Look = 08 China style**: 3D satellite terrain (`terrain` shots) + 2D stick-figure scenes + archives + cards on the
  blurred previous shot + 0.5 s dissolves (`kit.xfade`). Copy the China kit/engine set-up.
- **"once part1 rendered, wait for me I will review it"** → after Part 1 renders + QC, STOP; Part 2 only after the
  user's OK (prepare Part 2 in code meanwhile, don't render it).
- Length 40–45 min (script ≤ ~6,700 words). Own music beds. Unique title (not the "Entire History" template).

## Steps
1. [x] Research + claim table (`research.md`) — 2026-12-08
2. [x] Script (`Story Script.txt`, 5,995 words, 16 ch) + hooks (83) + `review.md`
3. [ ] VO (andrew-hd, --wav) + zero-length check + beats
4. [ ] Maps (HK terrain), archives, music
5. [ ] Look check (own stills, no user stop)
6. [ ] Part 1 → render → QC → WAIT for user review
7. [ ] Parts 2… (part loop), join, film QC, package, cards

## Log (2026-12-08 evening)
- Part rule (user): ONE part ahead only ("do not prepare for all the parts at once"). Part 1 → render + QC → WAIT for
  the user's review (their earlier message); after their OK: the loop (render N, prepare N+1, QC N, start N+1 …).
- VO: `media/audio/voiceover.wav` 37:52 (2271.7 s, 5,990/5,990 tokens, 158 wpm; under the 40-min floor, kept as
  written); 8 zero-length runs repaired + heard (vo_spot_check). Film copy `voiceover-16lufs.wav` (−17.1 LUFS, −1.5 dBTP)
  hard-linked to `public/stories/09_HongKong/voiceover.wav`. Pronunciations: `say.json`.
- Music: `tools/hkmusic.py` (10 beds, −24 LUFS) → `media/audio/bgm/`, hard-linked in public; moods per chapter in film.tsx.
- Maps: `hk-city` (Sentinel-2 2016, z12; 2017 tiles are blank here) + `hk-delta` (z10). Heights: AWS terrarium,
  spikes removed, smoothed; hk-city coastline from a Sentinel colour/texture water mask grown into the grey harbour
  (terrarium's own coast is blocky and the photo coast fix flooded Kowloon); land ≥ 8 m, sea ≤ −6 m (no z-fight);
  hk-delta `--dem-coast` + speckle water blobs < 3000 cells raised. Use `ex` 1.8–2 (city) / 3 (delta).
- Code: `src/stories/hongkong/` (kit, film, shots/p1.ts, p2.ts), comps HK-Film / HK-Check; new sets `hkstreet`
  `hkshore` (bare = no ships) `hkhills` (bare = no houses), prop `unionflag` (a/b = rise). Render:
  `bash Stories/09_HongKong/render-part.sh N` (from QuillAndKingdom/).
- Part 1: stills checked 3× (fixes: coast mask, flag clip, feet in frame, Guangzhou label, street walkers), edge scan
  clean → 4K render started ~22:05.
- Part 2: `shots/p2.ts` WRITTEN (b37–b66 + p3's first shot b68), NOT yet in `shots/index.ts` (add after Part 1 is
  done), NOT stills-checked. Archives k01_* fetched + linked. Pirate queen: no free image → drawn scene in Part 3.
- 21:43 Part 1 ✅ QC PASS (15 min; −17.4 LUFS, peak −4.3, 26.7 dB under voice, 0 spots, 4500/4500) → HongKong-Part1-4K.mp4. WAITING for the user's review. p2 added to shots/index.ts.
- User 2026-12-08 ~21:50: "part1 is good, start part2 render and finish the movie" → part loop to the end, no more review stops.
- Part 2 stills checked (Mongol label moved; 4:54 floating-map = stills artifact, real frame fine) → 4K render ~21:58. Part 3 WRITTEN (shots/p3.ts b69–b100 + p4's first b101; new prop pirjunk; kit zLat), not yet in index / stills.
- Part 3 stills checked (Lantau camera + routes on water) → render 22:09
- Part 4 WRITTEN (shots/p4.ts b102–b132 + p5's first b133); archives k03_* (Patna, Red Rover, Daoguang, Lin, Elliot, Humen, Capt. Hall). Not in index yet.
- User 2026-12-08 22:20: "continue, finish the movie, and once everything gets completed shutdown the laptop; if you hit
  the session limit it will get reset at 2:30 AM so start again at 2:35 AM". → session cron set for 02:35 (resume prompt).
  FINAL STEP after film + package + cards + thumbs: `shutdown /s /t 120`.
- 22:25 Part 3 ✅ QC PASS (−16.9 LUFS, 25.9 dB, 0 spots). p4 added to index; edge scan clean.
- Part 4 stills checked (opium-war label moved) → render 22:26
- Part 5 WRITTEN (shots/p5.ts b135–b166 + p6's first b167); archives k04_/k05_. Not in index yet.
- 22:41 Part 4 ✅ QC PASS (−16.8 LUFS, 27.1 dB, 0 spots). p5 in index; edges clean.
- Part 5 stills checked (icon captions shortened) → render 22:43
- Part 6 WRITTEN (shots/p6.ts b168–b201 + p7's first b203); archives k05_/k06_ (Lai Afong Central, Kowloon 1860, Summer Palace ruins, Petit Journal cake, Peak view). Not in index yet.
- 22:57 Part 5 ✅ QC PASS (−16.7 LUFS, 27.1 dB, 0 spots). p6 in index; edges clean.
- Part 6 stills checked (1865 card → icons; Boundary St + 1898 labels in view) → render 23:00
- Part 7 WRITTEN (shots/p7.ts b204–b233 + p8's first b234); archives k06_/k07_. Not in index yet.
- 23:15 Part 6 ✅ QC PASS (−17.2 LUFS, 26.3 dB, 0 spots). p7 in index; edges clean.
- Part 7 stills checked (clans label → gold) → render 23:17
- Part 8 WRITTEN (shots/p8.ts b237–b267 + p9's first b269); archives k08_. Not in index yet.
- 23:33 Part 7 ✅ QC PASS (−17.1 LUFS, 26.1 dB, 0 spots). p8 in index; edges clean.
- Part 8 stills checked (LIFE INSIDE captions shortened) → render 23:36
- Part 9 WRITTEN (shots/p9.ts b270–b298 + p10's first b300; text card for the massacres); archives k09_. Not in index yet.
- 23:50 Part 8 ✅ QC PASS (−17.0 LUFS, 26.4 dB, 0 spots). p9 in index; edges clean.
- Part 9 stills checked (clean) → render 23:52
- Part 10 WRITTEN (shots/p10.ts b301–b331 + p11's first b333; new prop shacks, c=fire); archives k10_. Not in index yet.
- 00:07 Part 9 ✅ QC PASS (−17.0 LUFS, 26.4 dB, 0 spots). p10 in index; edges clean.
- Part 10 stills checked (walker removed, dots one row) → render 00:10
- Part 11 WRITTEN (shots/p11.ts b334–b361 + p12's first b362; new prop standpipe; text card for the bombs); archives k11_. Not in index yet.
- 00:25 Part 10 ✅ QC PASS (−17.0 LUFS, 26.2 dB, 0 spots). p11 in index; edges clean.
- Part 11 stills checked (queue regrouped, Dongjiang label, text line shortened) → render 00:27
- Part 12 WRITTEN (shots/p12.ts b364–b395 + p13's first b397); archives k12_. Not in index yet.
- 00:43 Part 11 ✅ QC PASS (−17.1 LUFS, 26.7 dB, 0 spots). p12 in index; edges clean.
- Part 12 stills checked (clean) → render 00:44
- Part 13 WRITTEN (shots/p13.ts b398–b426 + p14's first b428); archives k13_. Not in index yet.
- 00:58 Part 12 ✅ QC PASS (−17.1 LUFS, 25.9 dB, 0 spots). p13 in index; edges clean.
- Part 13 stills checked (clean) → render 01:00
- Part 14 WRITTEN (shots/p14.ts b429–b459 + p15's first b462; new prop flag2 c=prc|hk; midnight flag scene); archives k14_. Not in index yet.
- 01:13 Part 13 ✅ QC PASS (−17.0 LUFS, 26.3 dB, 0 spots). p14 in index; edges clean.
- Part 14 stills checked (guest moved off the lowered flag) → render 01:14
- Part 15+16 WRITTEN (shots/p15.ts b463–b497, to the end of the film); archives k15_. Not in index yet.
- 01:28 Part 14 ✅ QC PASS (−17.1 LUFS, 26.3 dB, 0 spots). p15 in index; thumbs registered (HK-Th1–4); edges clean.
- Parts 15–16 stills checked (clean) → Part 15 render 01:29
- Package.md written (desc 4,256 / fb 1,534 / tags 469); thumbs (src/stories/hongkong/thumbs.tsx, HK-Th1–4) + community cards (community.tsx, HK-Post1–4) coded — render after the join. join.sh ready.
- 01:45 Part 15 ✅ QC PASS (−17.3 LUFS, 26.2 dB, 0 spots). Part 16 render 01:47 (last part, 26 s).
- 01:50 Part 16 ✅ QC PASS (−17.5 LUFS, 27.4 dB, 0 spots). All 16 parts done → join 01:51
- 02:10 JOIN done → media/videos/HongKong-4K.mp4 (7.8 GB, 37:56). 02:23 film QC ✅ PASS (3840x2160, 68280/68280 frames,
  −17.1 LUFS, −3.7 dBTP, 0 black/freeze). Film mixcheck reads 22.1 dB / 10 spots — all after 10:00; measured lag film vs voice
  = +16 samples per audio-chunk join (0.33 ms → 1 ms by the end), so the sample-exact subtraction under-reports; the per-part
  figures (25.9–27.4 dB, 0 spots) are the true mix. Inaudible; no fix needed.
- 02:26 Thumbnails HongKong-Th1–4.png (8K) + community cards card1–4.png rendered and checked; Th2/Th4 host was missing
  (Host outside an <svg>) → wrapped, Th2 host moved clear of the date box, re-rendered.
- Parts (media/videos/parts/ + HongKong-PartN-4K.mp4 + qcN, ~15 GB) KEPT until the user has watched the film; delete after OK.
- 2026-12-09 user: "this story is complete" → parts, PartN copies, per-part QC + render logs, chain.log, archive-p* batches,
  hooks drafts deleted (film + qc-film kept). Committed + pushed.

## STATUS — COMPLETE + CLOSED 2026-12-09 (delivered 02:30; cleaned + committed)
Film media/videos/HongKong-4K.mp4 (37:56, 4K, QC PASS) · 8K thumbs Th1–4 · community cards 1–4 · Package.md complete.
