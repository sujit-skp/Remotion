# 05 America — plan and log

## ✅ COMPLETE — 2026-11-24 10:45 (not committed; commit only when the user asks)
- FILM DONE 10:21: media/videos/America-4K.mp4 — 61:46, 3840×2160, 111,180/111,180 frames, −16.6 LUFS, peak −3.4 dBTP,
  no black/frozen stretches, QC PASS (qc-film.txt / qc-film.jpg). All 25 parts QC PASS, every sheet looked at.
  Re-rendered after fixes before the join: P2 (skin tones), P11 (1823 map), P12 (1845–48 maps), P14 (Emancipation highlight),
  P17 (jazz card).
- Thumbnails: media/images/thumbnails/America-Th1–5.png (8K, src/stories/america/thumbs.tsx, US-Th1–5), checked full size.
  11:15 user: Th5 = comic Biden left + comic Trump right; red glowing left eye on Trump in Th1, Th2, Th5 (EyeGlow).
- Community cards: media/images/community-post/card1–4.png (2160², community.tsx, US-Post1–4), checked full size.
- Package.md final (description 4,975 chars, FB 1,655, tags 408; ai-content: yes for Th1/Th2 — no if Th3/Th4 is chosen).
- Step times (this session): 22 parts × ~15 min 4K + 4 fix re-renders × ~20 min; join 09:21–09:53 (a power cut 09:19–09:45,
  ran on battery); film QC 09:53–10:21; thumbs + cards 10:22–10:40.

## ▶ STATUS 2026-11-24 02:35 (this session)
- Part 2 re-render ✅ QC PASS (02:19, qc2.jpg looked at: Native skin tones OK). Parts 1–6 sheets looked at: clean.
- Images: Oppenheimer (Commons "Attribution", LANL) + Willow Run (LOC FSA/OWI 8e11152, border cropped) + Rosa Parks linked;
  Parks caption fixed to the real photo (fingerprinted Feb 1956), focus on her. ready.txt now 1–18, 20–25.
  03:21 Rosie = the real "We Can Do It!" poster from NARA (NAID 535413; Commons still 429), caption says what it is; part 19
  marked ready → ready.txt = ALL 1–25. Jazz (P17) stays a caption card. A stills check of the 4 new archive shots (2728–3012 s)
  ran in the gap after part 10 (03:34–03:39) → CLEAN (Willow Run, Rosie, Oppenheimer, Parks: captions fit, nothing cropped).
- 03:56 Part 11 FIX: the 1823 Monroe map (extras.ts b303) showed today's usa48 + Mexico → now usa1783 + louisiana + florida
  (blue) and spainNA (gold); stills checked, re-render started 03:59 (rerender-p11.sh, holds stills.lock). Confirm
  "part 11 re-render: QC … PASS" in chain.log BEFORE the join; if missing: bash Stories/05_America/rerender-p11.sh, then touch
  media/videos/GO11 after looking at the stills.
- 04:34 Part 12 FIX: 1845 + 1846–47 maps now show Mexico with the (later) cession lands; 1848 cession goes green→red.
  Stills checked; re-render via rerender-part.sh 12 (confirm "part 12 re-render: QC … PASS" before the join).
- 05:30 Part 14 polish: Emancipation Proclamation (signature page) looked blank → highlight box on seal + signatures;
  re-render via rerender-part.sh 14 (confirm "part 14 re-render: QC … PASS" before the join).
- 06:40 Part 17 polish: the jazz caption-card fallback showed quote marks (looked like a quotation) → chain card
  (New Orleans → Harlem → the world); re-render via rerender-part.sh 17 (confirm PASS before the join).
- Package.md DRAFTED (description 4,975 chars, FB 1,655, tags 408). Code written, NOT registered yet (would break the running
  chain's bundle if wrong): src/stories/america/thumbs.tsx (UsTh1–4) + community.tsx (UsPost1–4). After FILM DONE: add to
  Root.tsx like IN-Th/IN-Post (US-Th1–4 1920×1080; US-Post1–4 1080×1080), render thumbs --scale=4 → media/images/thumbnails/
  America-Th1–4.png and cards --scale=2 --frame=15 → media/images/community-post/card1–4.png; look at each full size.

## ▶ RESUME HERE — NEW SESSION (updated 2026-11-24 02:15)
1. Check what is running: PowerShell `Get-CimInstance Win32_Process | ? { $_.CommandLine -match 'render-chain|render-parts|rerender-p2|commons_fetch' }`
   and read `media/videos/chain.log` (one line per part: render time + QC PASS/FAIL). Parts 1–6 done + PASS at 02:05.
2. The 4K chain (`render-chain.sh`, detached) renders parts listed in `media/videos/ready.txt` in order, QCs each, rests 2.5 min,
   and after part 25 runs `join.sh` + whole-film QC → `media/videos/America-4K.mp4` ("FILM DONE" in chain.log).
   If it died: remove stale `media/videos/render.lock` / `stills.lock`, then restart from the next part DETACHED via PowerShell:
   Start-Process "C:\Program Files\Git\usr\bin\bash.exe" -ArgumentList @('-lc','"cd \"/c/Users/Sujit Prasad/Documents/Remotion/QuillAndKingdom\" && exec bash Stories/05_America/render-chain.sh N >> Stories/05_America/media/videos/chain.log 2>&1"') -WindowStyle Hidden
3. ready.txt = 1–18, 22–25. Parts 19–21 wait for images (retry 3 → `media/images/archive/fetch-retry3.log`): Rosie + Willow Run (P19),
   Oppenheimer (P20), Rosa Parks (P21). From QuillAndKingdom/: `bash Stories/05_America/update-index.sh` links new files and lists
   MISSING; eyeball new images; then `echo 19 >> Stories/05_America/media/videos/ready.txt` (20, 21). Deadline ~05:15: mark them
   ready even with the fallback caption cards so the chain never stalls.
4. Part 2 re-render (skin tones) started 02:05 (`rerender-p2.sh`, holds stills.lock so the chain waits). Confirm
   "part 2 re-render: QC … PASS" in chain.log BEFORE the join; if missing, run `bash Stories/05_America/rerender-p2.sh` again.
5. Every QC line must say PASS; look at each `media/videos/qcN.jpg` sheet. All dense stills of the film were checked (00:00–61:46).
6. After FILM DONE: check `qc-film.txt`, then Package.md (VIDEO-RULES §6; title "…in 61 Minutes"), thumbnails from the user's
   sample `media/images/Thumbnails/AmericaSampleTH.jpg` + the 3 Trump images (AI-looking PNGs → ai-content: yes if used),
   community cards. Credits: `media/images/archive/credits.tsv` + `user-credits.tsv`; sources: `research.md`.
7. Rules: 2.5-min GPU rest after each part; never stills/QA while a part renders (stills.sh waits for render.lock);
   never two renders at once; don't commit until the user asks.

## Earlier notes (2026-11-24 00:15)
- **USER ASLEEP (00:10): "finish the story… same way as 1,2,3,4… after each rendering part give GPU rest for 2.5 minutes
  and then render next part"; session limit resets 1:10 AM → resume 1:15 AM** (cron one-shot 1:15 + hourly heartbeat :47).
- **00:35 status:** ALL 25 chapters of shots written (src/stories/america/shots/ch00–ch24, index via
  `bash Stories/05_America/update-index.sh`, which also hard-links new archive images and lists MISSING ones).
  Render chain RUNNING detached (bash Stories/05_America/render-chain.sh 1 → media/videos/chain.log): waits for each part
  number in media/videos/ready.txt, renders 4K, QC (qc-video.sh), 2.5-min rest. ready.txt = 1–5 so far.
  NOTE: the chain's film-frame lookup came back empty, so its QC frame-count gate is wrong (shows FAIL) — check frames with
  ffprobe yourself; join.sh has a fallback (111180). Don't edit render-chain.sh while it runs (bash reads it live).
- Dense stills: ch00–ch06 checked (0–750 s). Next: stills 745–1430 (job running), then 1430+ in 2.5-min rests
  (`bash Stories/05_America/stills.sh <from> <to> <dir> 3` waits for render.lock; holds stills.lock).
  After each stills check is clean: `echo N >> media/videos/ready.txt` for every part fully covered (part N = 150(N−1)…150N s).
- Missing archive images fall back to a caption card (film.tsx ArchiveView + getStaticFiles), so renders never crash.
  The Commons fetch (archive-list.tsv) is rate-limited; retry missing ones, then re-render the parts that used a fallback
  (`node ../tools/render-parts.mjs US-Film Stories/05_America/media/videos/America-4K.mp4 --4k --only N --no-join`) BEFORE the join.
  Revere's portrait failed: ch06 b150 uses his engraving instead.
## Steps
1. [x] Story review → `Story Script.txt`, `review.md`, hooks.
2. [x] Voiceover andrew-hd --wav: media/audio/voiceover.wav **61:42** (3702.2 s), 153 wpm, 9,421/9,421 tokens (ratio 1.0);
   12 zero-length runs (23 words) repaired, all heard (vo_spot_check). Film copy voiceover-16lufs.wav (−16.6 LUFS, peak −1.5)
   hard-linked to public/stories/05_America/voiceover.wav. beats.json (695) / words.json / chapters.txt. **Title minutes: 61.**
3. [x] Music: `tools/americamusic.py` (own beds: colonial fife/fiddle, frontier, industry brass, dark, hope) → media/audio/bgm/*.wav (−24 LUFS loops, spectrograms checked), hard-linked to public/stories/05_America/bgm/.
4. [~] Maps DONE: us-world/beringia(155..225)/atlantic/europe/pacific(118..210)/eurasia/na (crop_map Blue Marble), us-conus/east/carib
   (crop_s2 --gibs), us-corridor (EOX 2017 z9, Yorktown–Boston). Outlines tools/america_outlines.py → outline-us.json + outline-us-land.json.
   Kit DONE: film.tsx card bodies dots/bars/scroll; People hats capotain/tophat/stetson/fedora/forage/gi/feather/bonnet; sets colony/cotton/factory/suburb; props bison/wagon/car/flagUS.
   (crop_s2.py), outlines (states/countries), archive downloads (archive-list.tsv), research.md claim table.
5. [ ] Kit additions (new hats/sets/props, Ziro-style stat card + chapter scroll), look sheet stills.
6. [ ] Shots ch00–ch24, dense stills per part.
7. [ ] 4K part loop (back to back, QC each part), join, whole-film QC.
8. [ ] Package.md, thumbnails, community cards (LAST).

## Log
- 23:40 VO started (9,421 words, 695 beats).
- 00:41 ✅ PART 1 4K QC PASS: 3840×2160, 4500/4500 frames, −17.1 LUFS, peak −3.8, music+SFX 25.8 dB under voice; qc1.jpg looked at, clean. Chain relaunched 00:35 from part 2 (first chain died after part 1 render).
- 00:55 Skin tones added (Person.skin; feather hat → Native tone by default). RE-RENDER PART 2 before the join (it shows Native figures with the old default tone). Fixed: Royal Navy/French fleet scenes (coast bare), ch08 host/label overlaps, '+ the Dutch' edge, riders.
- 00:52 ✅ PART 2 QC PASS (−16.6 LUFS, mix 26.2 dB under) — but RE-RENDER Part 2 later (Native skin tone).
- 01:00 Stills st3 (12:25–25:00) reviewed; fixes: fleet scenes (coast bare), ch08 overlaps, Dutch label, Yorktown + Massachusetts
  map framing, 1803 Atlantic map widened, skin tones, +2 scenes ch10 (b255, b273). Re-check st4 (600–1420 s) queued for the
  01:12 rest. After it's clean: echo 6..9 >> media/videos/ready.txt (part 10 waits for the Napoleon image retry or accepts fallback).
- Extra scenes live in shots/extras.ts (merged by time via shotkit.byTime). Mix now: scenes 10%, cards 34%, close-ups 12%.
- 01:15 Part 3 ✅ QC PASS (−17.0 LUFS, mix 26.2 dB under). ready.txt = 1–9. Stills checked through 35:00.
  Parts 10–14 hold fallback cards for images being retried (archive-retry.tsv → fetch-retry.log): Napoleon (P10),
  Lewis&Clark (P11), young Lincoln (P12), Stowe + Dred Scott (P13), Emancipation + Appomattox + Ford's (P14).
  When the retry ends: bash update-index.sh (links new files), spot-check those shots, then echo 10..14 >> ready.txt
  (by ~02:45 at the latest, even with fallbacks, so the chain never idles). Wrong images removed: obama (retrying exact
  file), saigon/birmingham/bell (shots changed to cards/text). Biden cropped from a Biden+Trump composite.
- 01:36 Part 4 ✅ QC PASS (−16.4 LUFS, mix 26.6 dB under). Stills checked through 48:20 (fixes: Chinese workers' hats →
  straw stetsons, Philippines map, bar-label width in film.tsx bars, captions Maine/suffrage/Berlin Wall).
  ready.txt = 1–11, 13, 15, 16. Waiting on retry 2 (archive-retry2.tsv → fetch-retry2.log) for: young Lincoln (P12),
  Ford's (P14), jazz (P17), WPA (P18), Willow Run + Rosie (P19), Oppenheimer (P20), Rosa Parks (P20/21), Khrushchev (P21), Revere (P6 — already
  rendered with the engraving; leave). Mark those parts ready when the image lands OR by ~03:40 with the fallback card.
  Next stills: 2895–3710 (ch19 end → ch24).
- 01:55 ALL STILLS CHECKED (whole film). ready.txt = 1–18, 22–25. Parts 19–21 wait for retry 3 (Rosie + Willow Run → P19,
  Oppenheimer → P20, Rosa Parks → P21; fetch-retry3.log). Mark 19–21 ready when they land or by ~05:15 regardless
  (fallback caption cards are acceptable for jazz/Willow Run; Oppenheimer/Parks/Rosie should be real photos if possible —
  last resort: curl the Commons thumbnail directly after a cool-down).
  Also still to do before the join: RE-RENDER PART 2 (Native skin tone):
  node ../tools/render-parts.mjs US-Film Stories/05_America/media/videos/America-4K.mp4 --4k --only 2 --no-join (+ QC), after part 25.
