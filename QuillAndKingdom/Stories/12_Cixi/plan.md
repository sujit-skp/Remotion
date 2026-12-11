# 12 Cixi — plan and log

Quill & Kingdom film 12. Brief: `topic.md`. Script: the user's `Cixi.md` (analysis + script, Part 2).
Process: copied from 11 Manchukuo (Bean figures, draw shots, host in every part, part loop, GPU 4K, qc-video.sh).

## ▶ RESUME HERE (keep this block current)
User 2026-12-11 00:25: "lets start this one, follow story 11,12 to avoid mistakes … I am going to sleep so do not stop …
start with VO directly, no approval needed, finish the movie in the same style as 11, proper QC, don't forget the host".
Limit resets 5:20 AM → auto-resume cron jobs set for 05:26 and 06:41 (session-only).
STATUS 2026-12-11 13:50: FILM COMPLETE — media/videos/"Cixi - The 47-Year Reign Behind the Yellow Silk.mp4" (46:26, 4K, film QC PASS −16.4 LUFS / −3.9 dBTP / 21.3 dB), parts deleted (user OK), Package.md filled (film check, title-named file, repeated sentences reworded), thumbs Th1–4 + cards 1–4 done. Known, accepted by the user: Part 15 NEW POLICIES card line 5 cut off at film 37:04–37:11 (no re-render). Committed + pushed 1ec8e52.
CX-CastA/B/Close). Film = 2786 s = 83,580 frames = 19 parts (P19 = 2700–2786 s). Render: `bash Stories/12_Cixi/render-part.sh N`
(from QuillAndKingdom/, ALWAYS via the Bash tool's run_in_background) → qcN.txt/.jpg. Stills: `COMP=CX-Check bash
tools/stills_sheet.sh <start-2> <end+2> <scratch>/cxN 3 90`. If render-parts.mjs dies mid-render: see 11_Manchukuo/plan.md
step 1 (finish by hand). After P19: `bash Stories/12_Cixi/join.sh`, then thumbs/cards/Package.

## User decisions
- No story-review rewrite / no approval stops (user). Only strict-gate fact fixes + trims for the length cap.
- The script stated "~6,200 words" but measured 8,255 (≈58 min) → trimmed to 6,707 (channel cap ≤ ~6,700, 40–45 min).

## Steps
1. [x] `prep_script.py` (FIXES = fact fixes) + `trims.py` (TRIMS) → `Story Script.txt` (11 chapters, 6,707 words) + `visuals.md`.
   Fact fixes: study 2003–08 announced Nov 2008, hair from Chongling (Western Qing Tombs); "poisoned" not "murdered";
   guiren stipend 100 taels (not 200); plaque ritual = later palace accounts (hedged, no strip detail); Xianfeng 18 in
   1850, 29 in Sept 1860; three rungs (not four); Yuanmingyuan ~150 years (not three centuries); seals not called jade;
   Prince Gong = younger brother; Ronglu not in 1861; Sushun's arrest per popular accounts; curtain rule "within weeks";
   Prince Gong 1865 (censor's charge, posts mostly restored, never Prince-Regent again); Tongzhi teenage (16) in 1873;
   Marble Boat = stone hull; navy-fund sums hedged, censors unnamed; Guangxu 23 in 1895; Yuan's account of Tan Sitong's
   proposal + timing debate; Cixi back from the Summer Palace on 19 Sept; heir apparent named early 1900; legation siege
   = 55 days (not "the war"); "illegitimate order"; Pearl Consort per eunuchs' testimony; foot-binding edict urged;
   Carl portrait given to the US; 2008 findings rewritten to what the team reported (stomach-area clothes, ~200 mg in
   samples, >2,000× in hair; conclusion acute arsenic poisoning); suspects hedged ("No document has ever proven it");
   Aiyuexuan Notes (not "Ai Yuxuan", not sold by eunuchs); 1928 looting per later accounts.
2. [x] VO andrew-hd `--wav --say say.json` → media/audio/voiceover.wav; vo_post.py; vo_spot_check; vo_beats; −16 LUFS copy
   → public/stories/12_Cixi/voiceover.wav. DONE: 46:22 (2782.4 s, 147 wpm), 6821/6821 tokens, 9 zero-length runs
   repaired + heard (Ci'an heard as 'two on' = the alias); film copy −16.4 LUFS / −1.3 dBTP (limiter). Chapters: 0:00 · 2:43 ·
   6:31 · 10:56 · 16:48 · 22:26 · 27:57 · 32:41 · 35:41 · 39:20 · 43:08.
3. [x] Look (CX-CastA/B checked; new Bean hat 'manchu', outfits 'manchu' + 'dress'): Bean cast for Qing court (Cixi, Ci'an, Xianfeng, Tongzhi, Guangxu, Prince Gong, Sushun, eunuchs, Li Lianying,
   Yuan Shikai, Kang Youwei, Ronglu, Boxers, foreign soldiers, Katharine Carl, Sun Dianying's soldiers, scientists 2008).
4. [x] Music `tools/ciximusic.py` (11 beds, −24 LUFS) → media/audio/bgm, hard-linked in public. Archive photos (Commons PD/CC,
   credits in media/images/archive/credits.tsv): cixi1903, cixi2, carl, guangxu, tomb (1928), marbleboat, ruins.
5. [ ] Parts 1…N (150 s each; part loop: stills → 4K render → QC; host in every part ~35–50 %).
6. [ ] join.sh → film QC → thumbnails Th1–4 (4K) + community cards 1–4 → Package.md.

## Log
- 2026-12-11 00:25 start. Script prep + fact pass + trims ~45 min. VO started ~01:10.
- 00:42 VO done; music, cast, sets, Part 1 code (20 shots); stills round 1 → fixes (captions, empty openings, icons, gate walk-in,
  night shot figures); ~01:10 Part 1 4K render started.
- 01:11 Part 1 ✅ QC PASS (−16.6 LUFS, −4.3 dBTP, 0 black/freeze, 26.5 dB) — 14 min. 01:28 Part 2 ✅ QC PASS (−16.6, −4.2, 26.4 dB) — 14 min.
- Shots coded through p14 (b284, 35:00) during renders. Lessons this film: Bean `lean` on a kneeling figure looks like
  falling over → kneel lean ≤ 6, standing lean ≤ 12 (capped in all shot files); `pose="sit"` needs a seat drawn;
  chapter-opening shots (first shot whose beat is the chapter's first beat) must keep the bottom-left (x<1060, y>900)
  clear for the engine's chapter label; never write `scale-={0}` (typo crept in 3×).
- ~01:50 Part 3 4K render started (after stills round + fixes: kneel leans, baby off Yi's face, ledger shot split at b54).
- ~01:55 Part 3 ✅ QC PASS (−16.5 LUFS, −4.2 dBTP, 26.9 dB) — 16 min. ALL SHOTS p1–p19 CODED (tsc clean) by ~01:50.
  Part 4 stills round (fixes: Elgin's tent looked like a pyramid, Palikao soldiers bunched, map label on BEIJING,
  Zeng tag on his feet, seat under Xianfeng, aristocrats spaced, negative leans capped −6 film-wide) → 4K render ~02:00.
- Thumbnails CX-Th1–4 (Th1/Th2 = user's thumb-A/B art; Th3 POISONED?, Th4 NO BATTLE drawn) + cards CX-Post1–4 coded and
  registered; Package.md drafted (titles researched + linted: ⭐ "Cixi: The 47-Year Reign Behind the Yellow Silk" + Th2;
  desc 4,524 chars, FB 1,356, tags 334). Film-check line to fill after the join. Stills of thumbs/cards after the join.
- 02:09 Part 4 ✅ QC PASS (−16.6 LUFS, −4.3 dBTP, 26.3 dB) — 13 min. Part 5 stills → fixes: look() no longer passes the
  cast's child scale (children were drawn adult-size when the shot set a smaller scale), Cixi name colour on the names
  card, eunuch path off Sushun, stool at the Go board, bow lean ≤ 8 → 4K render ~02:20.
- 02:27 Part 5 ✅ QC PASS (−16.7 LUFS, −4.4 dBTP, 26.6 dB) — 15 min. Part 6 stills → fixes (map label off REHE, THE PLAN
  sheet off the heads, fast convoy kept in frame). 02:46 Part 6 ❌ QC FAIL: 3,949/4,500 frames, no audio — one JPEG frame
  (26,449) was never written (intermittent file lock; the same run hit EPERM deleting the part's audio WAV), so the NVENC
  image-sequence encode stopped early. Deleted the bad files and re-rendered Part 6 (~02:50). If it happens again: check
  `ls parts/Cixi-4K-frames-NN | wc -l` before the encode, re-render only the missing frames.
- 03:04 Part 6 ✅ QC PASS on the re-render (−15.9 LUFS, −4.0 dBTP, 27.4 dB) — 16 min. Part 7 stills → fix: the curtain now hangs behind the boy's throne (it was drawn in front) → 4K render ~03:12.
- 03:22 Part 7 ✅ QC PASS (−16.2 LUFS, −4.3 dBTP, 27.1 dB) — 16 min. Part 8 stills → fixes (STRIPPED tag off the kneeling Gong, card title shortened, curtain behind Tongzhi's throne) → 4K render ~03:30.
- 03:41 Part 8 ✅ QC PASS (−16.2 LUFS, −4.0 dBTP, 27.2 dB) — 16 min. Part 9 stills → fixes (teahouse table instead of a bench through the gossipers, the toddler rides on the eunuch's back, Marble Boat photo smaller so the chapter-5 label clears it) → 4K render 03:50.
- 10:19 Part 9 render FAILED (Chrome session closed after ~1,150 frames, then browser setup timed out; 1.6 GB RAM free; session was paused by the usage limit). Code-only fixes for Parts 10–14 meanwhile: paraphrases no longer in quote marks (censors, "keep the foundations", "save the dynasty", forged note, "illegitimate order"), KOREA LOST → NO MORE SAY IN KOREA (suzerainty), tags moved off figures, Cixi on a stone terrace not in the lake, eunuch stops walking on arrival, Guangxu follows the mule cart. 10:20 Part 9 re-render started (no tsc/stills while it renders).
- 10:38 Part 9 ✅ QC PASS (−16.4 LUFS, −4.2 dBTP, 27.2 dB) — re-render after the sleep crash.
- 10:30 user: "prepare all the parts before 12:20 PM and parallely render one by one on GPU" → `render-queue.sh 10 19` (renders part N as soon as `media/videos/ready/N` exists; skips PASS parts; retries once; 150 s rest). If the queue task dies (2 h background cap), restart it: `bash Stories/12_Cixi/render-queue.sh 10 19` (run_in_background) — it skips parts whose qcN.txt says PASS.
- 10:53 Part 10 ✅ QC PASS (−16.6 LUFS, −4.3 dBTP, 26.2 dB) — 14 min.
- 11:10 Parts 10–19 stills checked + fixed, all marked ready. Fixes: Chun/eunuch off the water, admiralty zoom, silver-trail diagram bigger, 3 maps off the texture edge (fleets, escape → Liang route ends in western Japan, governors), Ronglu/Two-months labels moved, plea tag to the top, one-line close heading (ROAD TO RUIN), bridge workers end on shore, war tag on the empty flag card, porridge bowl in hand, Cixi in the train window (was on the roof), recreation frame clear of the chapter label, Carl tags off the frame, step labels fit, Puyi on the eunuch's back, card title HER REPORTED LAST WORDS, long Box/treasure labels fit, carver clear of the ramp labels.
- 12:14 Part 15 ✅ QC PASS (−16.5 LUFS, −4.1 dBTP, 26.1 dB) — but the NEW POLICIES card's 5th line ("a nine-year path to a constitution") runs past the card bottom (Part 15 2:04–2:11, film 37:04–37:11). Engine fixed (kit list card: 5+ items → 50 px, tighter spacing). USER: do NOT re-render Part 15 (the film keeps it) — "dont make this type of mistakes in future" → rule in QuillAndKingdom/CLAUDE.md + memory card-text-fits. End-of-shot card/label stills for Parts 16–19 checked: all fit.
- 13:11 Parts 16–19 ✅ PASS; queue done. 13:33 join done, 13:48 film QC PASS. User: delete parts, fill package, unique title/metadata, rename file to the title → done 13:50.
