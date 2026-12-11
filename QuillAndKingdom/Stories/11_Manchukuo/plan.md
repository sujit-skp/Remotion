# 11 Manchukuo — plan and log

Quill & Kingdom film 11. Brief: `topic.md`. Script: the user's `Manchukuo.md` (analysis + script, Part 2).
Process: copied from 10 Taiping (Bean figures, draw shots, part loop, GPU 4K, qc-video.sh).

## ✅ CLOSED 2026-12-11 — user: "this story is finished, do the cleanup"
Film accepted as is (the open items below were not re-rendered). Cleanup done 2026-12-11: parts/, Manchukuo-PartN-4K.mp4,
qcN.*, render4k-p*.log, chain.log, music.log, vo.log, vo-zero-check.json deleted (~11.7 GB). Kept: Manchukuo-4K.mp4 +
qc-film.*, VO WAVs (voiceover-16lufs.wav = hard link in public/), bgm, thumbs, cards, look stills. Not committed yet.
2026-12-11: user art thumb-A/B upscaled to 4K PNG → Manchukuo-Th5 (PUPPET EMPEROR) / Th6 (MANCHUKUO 1932–1945).
Titles re-researched (user: "make sure titles are unique do real research"): new #1 "The Last Emperor's Last Throne:
Manchukuo 1932–1945" + Th5 ("Second Throne" was wrong — Manchukuo was Puyi's third enthronement); full set in Package.md.

## FILM DELIVERED (2026-12-11 00:15)
- **Film**: media/videos/Manchukuo-4K.mp4 — 47:57, 3840×2160, 86,310 frames; join 23:22–23:41 + film QC → 23:57 ✅ PASS
  (−16.3 LUFS, −3.9 dBTP, 0 black/freeze outside the end fade; mixcheck 21 "spots" = alignment drift, proven: film audio at
  19:40 = Part 8 audio, diff −57 dBFS). Joins checked frame-by-frame at all 19 part boundaries.
- **Stills**: media/images/Thumbnails/Manchukuo-Th1–4.png (3840×2160) + community-post/card1–4.png (2160×2160), checked
  full size. card4: removed the 35 % gold "ghost emperor" (read as a smudge).
- **Package.md**: Film check line filled. Old thumb-A.jpg / thumb-B.jpg in media/images/Thumbnails were left untouched.
- **Open for the user** (NOT re-rendered — rule: ask first):
  | part file | at | what |
  |---|---|---|
  | Manchukuo-Part2-4K.mp4 / film 5:00.0 | last 0.4 s of Part 2 | hard cut Russian street → Harbin instead of the 0.5 s dissolve (P2 was rendered before a shot-timing change; current code dissolves from 4:59.6). Fix = re-render P2 (~12 min) + re-join (~35 min). |
  | Part 5 ~0:26–0:30 | | fortress walls empty before COAL pops in (minor) |
  | Part 1 ~1:28–1:30 | | blueprint empty ~2 s before the first builder (minor) |
- **Close** after the user OKs: delete media/videos/parts/ + Manchukuo-PartN-4K.mp4 + qcN.* + render4k-p*.log + chain.log
  (keep the film + qc-film.*). Commit only when asked.

## ▶ UPDATE 22:55 (2026-12-10)
Part 17: wrapper died again; frames finished and completed by hand (encode → audio → mux) → QC 22:45 ✅ PASS (−16.6 LUFS,
−4.0 dBTP, 26.1 dB under voice). Part 18 stills: fixed the 1949 card (falsely credited "— Mao Zedong" → "1 October 1949 ·
the People's Republic of China is proclaimed"), plane/officer-cap overlap + plane nearer the right edge (b305), stacked
paratroopers (b306). **Part 18 4K render started ~22:55** (render-part.sh 18). Part 19/20 on-screen facts re-checked OK.
Next: QC 18 → stills 19 → render 19 → QC → stills 20 → render 20 → join (step 3 below).
23:00 P18 ✅ PASS (11 min). P19 stills: garden bench/pot moved off Puyi's chest; Forbidden City tourists now enter from the
left (were walking through the host). 23:16 P19 ✅ PASS (12 min). P20: ghost outline scaled 0.86 (was under both tags).
23:21 P20 ✅ PASS (2 min, 810 frames, −18.1 LUFS with the fade). **23:22 join.sh started** → then step 4 (stills) + 5 (Package).

## ▶ RESUME HERE — NEXT SESSION (written 2026-12-10 22:40)
**State**: Parts 1–16 rendered in 4K + QC PASS (media/videos/Manchukuo-PartN-4K.mp4 + parts/Manchukuo-4K-NN.mp4).
**Part 17 4K render was running** (started 22:32, ~frame 3100/4500 at 22:38; render-part.sh 17 as a tracked background task).
**ALL shots p1–p20 are coded** (src/stories/manchukuo/shots/, all in index.ts, tsc clean, every wf() cue checked).
Package.md drafted; thumbnails MK-Th1–4 + cards MK-Post1–4 coded, registered in Root and checked at half size only.

**1. Check Part 17 first** (from QuillAndKingdom/): `tail -1 Stories/11_Manchukuo/media/videos/qc17.txt`.
   - PASS → go on. Missing: list processes (render-part / render-parts.mjs / remotion-cli render / ffmpeg).
   - If remotion is still drawing frames but render-part.sh/render-parts.mjs died (happened to Part 9): let the frames
     finish, then by hand: NVENC-encode `parts/Manchukuo-4K-frames-17/element-%05d.jpeg` (start 72000) with
     `../node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe -framerate 30 -start_number 72000 -i … -c:v h264_nvenc
     -preset p4 -rc vbr -cq 18 -spatial-aq 1 -b:v 0 -pix_fmt yuv420p parts/Manchukuo-4K-17.mp4`; audio
     `npx remotion render MK-Film parts/Manchukuo-4K-17-audio.wav --frames=72000-76499 --codec=wav --gl=angle`; mux with
     ffmpeg (-c:v copy -c:a aac -b:a 320k -shortest) → media/videos/Manchukuo-Part17-4K.mp4; delete frames + wav; then
     `bash ../tools/qc-video.sh <part> public/stories/11_Manchukuo/voiceover.wav 2400 4500 qc17.txt qc17.jpg --label part17
     --lufs -16.6 --end-ok 0 --every 3 --under 18`; rm media/videos/render.lock.
   - Nothing running and no frames → just re-run `bash Stories/11_Manchukuo/render-part.sh 17`.
   - ALWAYS start renders with the Bash tool's run_in_background (never a plain `&`, it dies with the shell).
**2. Part loop for 18, 19, 20** (Part N = (N-1)*150 … N*150 s; Part 20 = 2850–2877 s, ~3 min render, end-ok 6 is automatic):
   QC N (qcN.txt + look at qcN.jpg) → stills N+1: `COMP=MK-Check bash tools/stills_sheet.sh <start-2> <end+2> <scratch>/mkN 3 80`,
   read every tile, fix (overlaps, crops, text on heads, empty frames, labels under the top tag), spot-check fixes from one
   bundle (`npx remotion bundle src/index.ts --out-dir=<scratch>/bundle`, then `npx remotion still <bundle> MK-Film out.jpg
   --frame=F --scale=0.5 --image-format=jpeg --gl=angle`; F = seconds × 30) → `bash Stories/11_Manchukuo/render-part.sh N+1`.
   Watch-outs found this session: Plane defaults gear={true} (pass gear={false} when flying); Tags at y=150 collide with
   in-scene labels near the top; MANCHUKUO outline helpers (MX/MY/ring/BORDER) live in shots/p13.tsx.
**3. After Part 20**: `bash Stories/11_Manchukuo/join.sh` (written: 20 parts via MPEG-TS, audio in 10-min chunks, then film
   QC → qc-film.txt/.jpg, −16.6 LUFS target). Look at qc-film.jpg.
**4. Final stills** (GPU, after the join): thumbnails `npx remotion still src/index.ts MK-ThN
   Stories/11_Manchukuo/media/images/Thumbnails/Manchukuo-ThN.png --scale=2 --image-format=png --gl=angle` (N=1–4, 3840×2160);
   cards `… MK-PostN …/media/images/community-post/cardN.png --scale=2 --image-format=png --gl=angle` (2160×2160). Check full size.
**5. Package.md**: fill "Film check" in EXTRAS with the qc-film numbers + runtime; everything else is written (titles linted,
   ⭐ "The Last Emperor's Second Throne: Manchukuo 1932–1945" + Th1; description 4,126 chars; FB 1,596; tags 387).
**6. Close**: delete media/videos/parts/ + per-part QC copies/logs only after the user OKs the film (rule: parts go once the film is
   final); log times; commit only when the user asks (code/docs/package only).
Rules this film: host (v4) in every part ~35–50%; every figure acts; deaths told, never shown (Unit 731 and the 1945 collapse
are text/cards only); cn-asia terrain map: centre ≤ ~122°E/46°N, dist ≤ 2700; labels out of the host box (bottom-right).
Open for the user: P5 ~0:26–0:30 fortress walls empty before COAL pops in (minor); VO is 47:53 (user: keep it).
User 2026-12-10 ~20:42: "continue the loop through Part 20 … make it faster if possible" → non-GPU work done during renders.

## User decisions (2026-12-10)
- "start this story — you can directly start with VO; in the meantime draw previews characters and few scenes;
  follow story 10 to avoid mistakes" + "render part1 for the review".
- No story-review rewrite (the user's script is already the reviewed version); only strict-gate fact fixes + trims.

## Steps
1. [x] `prep_script.py` → `Story Script.txt` (9 chapters, 6,669 words) + `visuals.md`. Fact fixes (FIXES list):
   Mukden rail damage = ~1.5 m by most accounts (chapter renamed "Five feet of track", not 31 inches); Puyi waiting for
   the next plane (not "refuel"); sword-laying detail dropped; recognition = "most of the world refused" (≈20 states did
   recognise); ticket anecdote → "walked in as an ordinary visitor"; CER shortcut "hundreds of miles"; Japan had coal;
   Mantetsu "often compared to" the EIC; settlement ban crumbled before 1912; Huanggutun: Zhang died within hours;
   Ishiwara's age dropped; 240-mm guns "secretly installed"; barracks troops "several thousand"; Tianjin details trimmed
   to sourced ones (tennis, "Henry"); fruit-basket bombs + café waiter's call per Puyi's memoir; Lytton details hedged;
   the 1932 secret letter (not a 1934 protocol) handed control to the Kwantung Army; Xinjing numbers hedged; Asia Express
   Dalian–Xinjing 1934, to Harbin 1935, 586 mi in ~13.5 h, "rare luxury" not "world first"; flag hierarchy claim cut;
   white rice "in the war years"; Unit 731 figures as historians' estimates (Harris, Gold), 200,000+ field deaths
   "some scholarly estimates", no dissection detail; Kwantung tank count dropped (sources disagree); Molotov "evening of
   8 August"; Aug 10 evacuation = "within days … mostly officers' and officials' families"; Ishii's order "within days";
   12 Khabarovsk defendants; pardon (not "Mao granted"); Kishi "became" PM; "barely thirteen and a half years".
   Trims for the 6,700-word cap (soybeans line, radio line, Tokyo alleys, August Storm alt name, quota phrase, bus, 1935 trip).
2. [x] VO andrew-hd `--wav --say say.json` (16:26–16:40) → `media/audio/voiceover.wav` **47:53** (2873.2 s, 142 wpm —
   ~3 min over the 45-min cap at Andrew HD's pace although the words are 6,669; flagged to the user). vo_post: 6,777/6,778
   tokens (dash-normalised), 4 zero-length runs repaired + heard (vo_spot_check all ok). Film copy voiceover-16lufs.wav
   (−16.3 LUFS, −1.3 dBTP) → public/stories/11_Manchukuo/voiceover.wav. Chapters: 0:00 · 2:39 · 9:41 · 15:10 · 23:02 ·
   29:23 · 33:57 · 38:21 · 43:40.
3. [x] Look test: Bean kit extended for the 1930s–40s (src/kit/Bean.tsx: hats peaked/fieldcap/pilotka/steel/plumed/
   fedora/scarf/surgcap, outfits uniform/soviet/greatcoat/kangde/suit/qipao/labcoat/mao, hair bob/parted, glasses,
   props rifle/smg/suitcase/papers/gunto/pickaxe/hoe/wateringcan/clipboard/dynamite/newspaper/flags — all opt-in, Taiping
   unchanged). Cast `src/stories/manchukuo/cast.tsx` (30 looks), sets `sets.tsx`, sample scenes `scenes.tsx`;
   stills in `media/images/look/` (MK-CastA/B/Close, MK-Scene1–4).
4. [x] Music `tools/manchukuomusic.py` (9 beds: tarmac vacuum track emperor utopia settler pingfang august garden, −24 LUFS)
   → media/audio/bgm, hard-linked into public.
5. [x] Part 1 (0:00–2:30, shots/p1.tsx, 24 shots) — 2 stills rounds; 4K 16:53 → QC 17:05 ✅ PASS (3840×2160, 4500/4500,
   −16.1 LUFS, peak −4.1 dBTP, 0 black/freeze, music+SFX 25.6 dB under voice, 0 spots) — 12 min. **Waiting for the user's review.**
   Open (for the user): P1 ~1:28–1:30 the blueprint is empty for ~2 s before the first builder pops in (fix in code before a re-render).
   Open question: film is 47:53 (over 45) — trim ~450 words + re-voice, or keep?
6. [ ] Parts 2–20 (part loop), join, film QC, package, thumbs, cards.

## Log
- 2026-12-10 16:05 start. Script prep + fact pass ~20 min; VO 14 min; look test + Bean kit ~45 min (during VO);
  Part 1 code ~40 min; stills round 1 fixes: suitcase labels off the trunk lid, BOUND FOR JAPAN off the officer's head,
  paratroopers no longer run through each other, kowtowing officials clear of the throne base, map fill translucent +
  white MANCHUKUO label, diplomats raise a hand (refuse), Puyi lower under the gift icons, title box wider (text touched it).
- 17:10 user: "where is our host?" — Part 1 had no host. Added: host pointing on the Manchukuo map (b13), close-up "A REAL
  COUNTRY? MOST OF THE WORLD SAID NO" (b14, replaces the diplomats scene), card WHAT IT LEFT BEHIND (b21: League broken /
  dreams bankrupted / secret weapons), card THE END "11 days" (b22). Also: builders visible from the shot start (no empty
  blueprint), SECRET stamp moved off the card area (it showed through the card blur). Part 1 re-rendered in 4K.
  Rule for every later part: host on maps + close-ups + cards (~36%, VIDEO-RULES).

- 17:20 Part 1 re-render (with host) → 17:31 ✅ QC PASS (3840×2160, 4500/4500, −16.1 LUFS, peak −4.2 dBTP, 0 black/freeze, 25.7 dB under voice) — 11 min. Waiting for the user's review.
- 17:45 user: "host in the beginning at least 3–5 s and then throughout the film time to time" + map edge strip at 1:04
  ("what is this cropping?" = the terrain map's 140°E / 55°N edge). New `Narrator` (draw.tsx: host inside draw scenes,
  lip-synced, walks in from the side). Part 1: host in the opening airfield shot (0:00–0:09), studio, gifts; map camera
  near top-down (pitch 70–80) centred 119.5–121.5°E / 45–46°N, labels moved out of the host box. Re-render 18:01 →
  18:13 ✅ QC PASS (−16.1 LUFS, peak −4.2, 0 black/freeze, 25.7 dB). Waiting for the user's review.
  Terrain rule for this story: cn-asia ends at 140°E and 55°N — keep the view centre ≤ ~122°E and ≤ ~46°N at dist ≤ 2700.
- Part 2 (p2.tsx, 16 shots, host ~50%) coded + tsc clean; stills not yet run (waiting for the user's Part 1 review).
- Part 2 (2:30–5:00, 16 shots) — 1 stills round (fixes: bannermen staggered from the gate, migrants clear of the host, RUSSIA/JAPAN tags off the bottom edge, map labels off the edges) ✅ 4K 18:21 → QC 18:35 PASS (−17.1 LUFS, peak −4.1, 0 black/freeze, 25.9 dB) — 14 min. p3–p5 coded (user: 'prepare 4,5 as well').
- Part 3 (5:00–7:30, 17 shots) — 1 stills round + spot stills (fixes: Meiji panel titles moved below the smoke, officers off the TOKYO label, train clipped inside its panel, THOUSANDS OF STAFF off the trunk, planter clear of the host) ✅ 4K 18:41 → QC 18:53 PASS (−16.0 LUFS, peak −4.0, 0 black/freeze, 27.0 dB) — 12 min.
- Part 4 (7:30–10:00, 17 shots) — 1 stills round + spot stills (fixes: WITHOUT cards widened, NO COURT-MARTIAL box, generals + sappers spaced, chair under Ishiwara in Germany); 4K render started 18:57.
  ✅ Part 4 4K 18:57 → QC 19:09 PASS (−15.9 LUFS, peak −4.0, 0 black/freeze, 27.2 dB) — 11 min. p6 coded.
- Part 5 (10:00–12:30, 15 shots) — 1 stills round + spot stills (fixes: Depression panel from the shot start, wall map off the officers' heads, ~10,000 TROOPS off MUKDEN, lantern soldier clear of Kawamoto); 4K render started 19:13.
  ✅ Part 5 4K 19:13 → QC 19:25 PASS (−16.3 LUFS, peak −4.1, 0 black/freeze, 27.0 dB) — 12 min. Open (minor, for the user): P5 ~0:26–0:30 the fortress walls are empty before COAL pops in. p7 coded.
- Part 6 (12:30–15:00, 18 shots) — 1 stills round + 2 spot rounds (fixes: Stimson behind a lower desk, stamp box widened, map labels apart: CHINESE THREAT / JILIN / EVERY MAJOR CITY); 4K render started 19:30.
  ✅ Part 6 4K 19:30 → QC 19:43 PASS (−16.2 LUFS, peak −4.1, 0 black/freeze, 27.0 dB) — 13 min. p8 coded.
- Part 7 (15:00–17:30, 16 shots) — 1 stills round + 2 spot stills (fixes: racket off Puyi's face, eunuchs kowtow in turn clear of him, rioters with torches/fists not carrying poles); 4K render started 19:47.
  ✅ Part 7 4K 19:47 → QC 19:59 PASS (−16.2 LUFS, peak −4.0, 0 black/freeze, 27.1 dB) — 12 min. p9 coded.
- Part 8 (17:30–20:00, 16 shots) — 1 stills round + spot stills (fixes: 'NO QING DYNASTY' wording, PORT ARTHUR label off TIANJIN, stray head on the launch removed); 4K render started 20:02.
  ✅ Part 8 4K 20:02 → QC 20:14 PASS (−15.9 LUFS, peak −4.0, 0 black/freeze, 27.4 dB) — 12 min. p10 coded.
- Part 9 (20:00–22:30, 15 shots) — 1 stills round + spot stills (fixes: Lytton presents the report before the stamps (empty half-frame), Puyi clear of the guard at the throne); 4K render started 20:17.
- 2026-12-10 session 2: the Part 9 wrapper (render-part.sh + render-parts.mjs) had died with the old session while Remotion kept
  drawing frames → finished by hand (NVENC encode of the frames, audio render --gl=angle, mux, qc-video.sh).
  ✅ Part 9 → QC 20:29 PASS (−16.1 LUFS, peak −4.0, 0 black/freeze, 26.9 dB). p12 coded (b201–b215, 16 shots, host ~45%).
- Part 10 (22:30–25:00) — 1 stills round + spot stills (fixes: secret-letter items shown unticked from the start (5 s empty
  sheet), KWANTUNG ARMY COMMANDER label widened, blueprint draws from the shot start (empty 3 s), street-layer labels
  widened + pedestrians walk the same way (they crossed), plate behind STEEL + CONCRETE); 4K 20:33 → QC 20:47 ✅ PASS (−16.6 LUFS, peak −4.1, 0 black/freeze, 26.4 dB) — 14 min. join.sh written (20 parts, MK-Film).
  p13 coded (b216–b232, 17 shots, host ~45%; border map = drawn schematic of the MANCHUKUO outline, the terrain map ends before the Amur).
- Part 11 (25:00–27:30) — 1 stills round + spot stills (fixes: Five Races figures in within 2 s (empty poster), chain-of-command
  line off the office titles, torii plaque hung from the beam (it floated + touched the plume), Qing tablets stay in frame);
  4K render started 20:55. User 2026-12-10 ~20:42: "make it faster if possible" → package/thumbnail/card code written
  during renders so the tail after Part 20 is only join + QC + stills.
  During the P11 render: p14 coded (b233–b249: border villages, the draft, ~270,000 settlers card, women/children/elders,
  the wall south of Harbin, chapter 7 opening — puppet marionette, black box, Ishii, Geneva Protocol; nothing graphic).
  Package.md drafted (titles researched + linted: ⭐ "The Last Emperor's Second Throne: Manchukuo 1932–1945" + Th1
  NOT A REAL COUNTRY? = 98; description 4,126 chars, FB 1,596, tags 387); thumbnails MK-Th1–4 (thumbs.tsx) and community
  cards MK-Post1–4 (community.tsx, host pointing, n/4, royal-blue caption strip) coded + registered in Root — not rendered yet.
  ✅ Part 11 4K 20:50 → QC 21:03 PASS (−16.5 LUFS, peak −4.2, 0 black/freeze, 26.8 dB) — 13 min.
- Part 12 (27:30–30:00) — 1 stills round + spot stills (fixes: movers carry crates at the chest in step (crates floated above
  their heads, movers crossed), industry map closer + labels apart, tourist off the brochure text, engineer/general and the
  farm families spaced, left officer moved out from under the CHAPTER 6 card, walking family spaced). Thumbnails MK-Th1–4 and
  cards MK-Post1–4 checked at half size (Th1 orchid removed from behind the puppet bar, Th4 arrow redrawn); 4K render 21:12.
  p15 coded (b250–b264, Unit 731: name plate, Pingfang map, compound scale, lumber-mill cover, ledger 'maruta', secret file, frostbite/ceramic-bomb blueprint, historians' estimate cards, field attacks — no victims shown; host ~50%).
  ✅ Part 12 4K 21:09 → QC 21:21 PASS (−16.3 LUFS, peak −4.2, 0 black/freeze, 26.9 dB) — 12 min.
- Part 13 (30:00–32:30) — 1 stills round + spot stills (fixes: the anchor now drops into the plain (it sat off the top
  edge), EXCESS stamps at chest level (touched heads), MANCHUKUO label clear of the anchor); 4K render started 21:27.
  p16 coded (b265–b283: archives burned + 200,000+ card, the ultimate lie split screen, rebound, calendar; ch 8: quiet + pact, drained army, replacements, ~1M card, empty supply list, miscalculation, Molotov, August Storm night map; host ~45%).
  ✅ Part 13 4K 21:24 → QC 21:37 PASS (−17.1 LUFS, peak −3.9, 0 black/freeze, 26.8 dB) — 13 min.
- Part 14 (32:30–35:00) — 1 stills round + spot stills (fixes: drafted men + officer spaced (heads overlapped), the wall
  crack moved to the top of the wall (it crossed the mother's head) + its tag to the bottom, the two children apart);
  4K render started 21:44.
  p17 coded (b284–b299: Red Army + Vasilevsky, 'behind them' card, 6th Guards over the Khingan (schematic map), 'disintegrated' close, stage set falls, first trains for officers' families, bridge blown + settlers left, trek in rain, collapse + ~80,000 cards (told, not shown), Pingfang demolished (buildings only), special train, immunity bargain, Khabarovsk 12; host ~half).
  ✅ Part 14 4K 21:41 → QC 21:54 PASS (−16.5 LUFS, peak −4.1, 0 black/freeze, 27.5 dB) — 13 min.
- Part 15 (35:00–37:30) — 1 stills round + 2 spot rounds (fixes: name plate up from the shot start (blank wall), PINGFANG
  label apart from HARBIN on the map, MARUTA stamp text inside its box, redaction bars on the secret file until each line
  is read + line 3 inside the folder, aircraft raised with gear up (also p16's planes)); 4K render 22:03 (a first start
  was a plain `&` job, killed after ~1 min and restarted as a tracked background task).
  p18 coded (b300–b316: flight, blackout train, radio, abdication, Wanrong left behind, Shenyang paratroopers; ch 9: close, Khabarovsk detention, Tokyo tribunal, 1949 card, handover, Fushun No. 981, 'not executed', 'living proof'; host ~half).
  ✅ Part 15 4K 21:59 → QC 22:11 PASS (−16.3 LUFS, peak −4.1, 0 black/freeze, 27.9 dB) — 12 min.
- Part 16 (37:30–40:00) — 1 stills round + 2 spot rounds (fixes: lounge/compound labels moved off the top tag (then off the
  reporter's head), the 'can't steer' loop kept inside the frame, the firestorm glow low on the horizon, storm-map chip
  shortened (it covered the north tip) + 'JUST AFTER MIDNIGHT' in the bottom tag, USSR label clear); 4K render 22:19.
  p19 coded (b317–b332: Fushun classroom, chores, testimony, remorse close, 1959 pardon card, Botanical Garden, Li Shuxian 1962, memoir + 1967, Forbidden City visitor, 'never disappeared', factories dismantled, heartland to Mao's armies, planners home, Kishi PM 1957, 13½ years card, phantom; host ~half).
  ✅ Part 16 4K 22:14 → QC 22:27 PASS (−16.3 LUFS, peak −4.2, 0 black/freeze, 27.2 dB) — 13 min.
- Part 17 (40:00–42:30) — 1 stills round + 2 spot rounds (fixes: front rank no longer marches through Vasilevsky, the
  6TH GUARDS tag off the map's north tip, withdrawing soldiers stay in frame, the special train runs forwards (it ran
  backwards with DATA crates floating in its headlight) — crates now on the platform, Ishii boards); 4K render 22:35.
  p20 coded (b333–b334: the ghost outline over the dark map + host; blueprint · Asia Express · PARADISE poster, fade to
  black from FILM_SECONDS − 2.6 s). ALL SHOTS p1–p20 CODED.
