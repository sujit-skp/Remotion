# 06 — The Entire History of the Mongol Empire (Quill & Kingdom)

**2026-12-02 (user): film accepted as is — fix list CLOSED (no Part 2 re-render, no re-voice, captions stay). media/videos/parts/ (28 parts, 11 GB) and the per-part qa files deleted; kept MongolEmpire-4K.mp4 + qa/qc-film.txt.**

**Style (user, 2026-11-27): the new 2.5D way** — low-poly three.js sets rendered inside Remotion + flat 2D cut-out
puppets projected into them (Rover-Explains-type look; style test: `Stories/00_RoverStyleTest`). No Blender, no AI video.
Code: `src/kit3d/` (shared: prims, stage, toon, horse, animals, shots) + `src/stories/mongol/` (cast, sets, film, preview).
Compositions: `MN-Film` (whole film, 1920×1080 @30, render 4K with `--scale=2`), `MN-Cast` (puppet sheet still).

## ▶▶ NEXT SESSION — START HERE (written 2026-11-28 17:16, end of session 4)
**UPDATE 20:35: ALL 28 PARTS DONE, FILM JOINED + QC PASS (`media/videos/MongolEmpire-4K.mp4`, 65:25). Steps 1–5 are DONE.
Start at step 6 (community cards), then 7 (Package.md), then 8 (ask the user the fix list in "19:45 update" below).**
**State (17:16):** Parts **1–18 rendered in 4K, all QC PASS** (`media/videos/parts/MongolEmpire-PartN-4K.mp4`). Part 19 started
17:11 on the GPU queue (Parts 8–28, `render-part-gpu.sh`, 150 s rest, BelowNormal). GPU path = ~12–16 min per part
(+2.5 min rest) → Part 28 expected ≈ 19:45 if the queue survived the session end.
**GPU only — never render on the CPU** (user, 2026-11-28; `render-part.sh` / `render-queue.sh` are retired).

1. **Check what is running** first: `tasklist | grep -i "node\|ffmpeg\|chrome"` and the bash loop
   (`Get-CimInstance Win32_Process | ? CommandLine -match "render-part-gpu"`). Never start a second render beside one.
2. **Which parts are DONE:** `grep -l DONE qa/part*.status`; each DONE part has a PASS line in `qa/qc-partN.txt`.
   A part whose status has no DONE (died mid-way) → delete its half-written mp4 (if any) and re-run it.
3. **Re-run missing parts one at a time** (repo root, 2.5 min rest between, BelowNormal priority):
   `export TMPDIR=<scratchpad>; bash QuillAndKingdom/Stories/06_MongolEmpire/render-part-gpu.sh N FROM TO`
   Ranges: 19 75158 79655 · 20 79656 83921 · 21 83922 88051 · 22 88052 92107 · 23 92108 96599 · 24 96600 100767 ·
   25 100768 105114 · 26 105115 108780 · 27 108781 113212 · 28 113213 117747.
4. **After each part:** read `qa/qc-partN.txt` (PASS) + `qa/flick-pN.txt` (gallop legs / blinks / lip-sync / label pops /
   fire / arrows are expected) and look at `qa/qc-partN.jpg`. Problems in a rendered part → table (part · m:ss · issue) +
   picture to the user, **never re-render on my own**.
5. **After Part 28:** `TMPDIR=<scratchpad> bash QuillAndKingdom/Stories/06_MongolEmpire/join-film.sh` (repo root) →
   `media/videos/MongolEmpire-4K.mp4` + `qa/qc-film.{txt,jpg}` (look at the whole sheet).
6. **Community cards:** `npx tsc --noEmit` (QuillAndKingdom/) → `npx remotion still src/mn-community.tsx MN-PostN
   "Stories/06_MongolEmpire/media/images/community-post/cardN.png" --scale=2 --frame=15 --image-format=png` (N = 1–4) →
   full-size check of each (nothing on faces, nothing cropped, text readable).
7. **Package.md:** film path `media/videos/MongolEmpire-4K.mp4`, cards rendered (EXTRAS), check SOURCES; fill Step times.
8. **Ask the user** (keep `media/videos/parts/` until answered — re-renders need them for the re-join):
   (1) Part 2 rug flicker at 2:11 / 3:47 — re-render? (2) re-voice "the Soviet Union collapsed in 1990" (USSR ended Dec 1991)?
   (3) Part 1 rider half off the left edge at 2:07–2:09 — fix? (4) Part 8: fallen body half off the left edge ~0:50;
   a turbaned bystander maybe cut by the right edge ~0:51–0:56 (full-size 0:53 looked fine); map label "jin (jurchens)"
   white on pale parchment ~1:24–1:30 (readable but faint). Each part re-render ≈ 12–15 min on the GPU, then re-join.
9. Once the user is done with fixes and the film passes QC: delete `media/videos/parts/`, per-part QC copies/logs (keep
   `qc-film.*`). Commit only when asked.

**Render times (GPU, BelowNormal, 3 workers):** P7 13 min · P8 12 · P9 14 · P10 11 · P11 13 · P12 10 · P13 12 · P14 12 ·
P15 16 · P16 17 · P17 16 · P18 13. (CPU x264 had been ~75 min per part.)
**Flicker windows flagged:** P9 27 · P10 32 · P11 30 · P12 17 · P13 35 · P14 25 · P15 26 · P16 37 · P17 31 · P18 30 ·
P19 33 · P20 46 · P21 29 · P22 19 · P23 29 · P24 32 · P26 33 · P27 24 · P28 29 (flicker frames themselves not opened for 9–28).

### 19:45 update — queue finished 19:30; Part 25 failed, re-running
- Parts 19–24 + 26–28 DONE, all QC PASS (19 at 17:24 … 28 at 19:30). **Part 25 FAILED** at 18:46: 404 on
  `public/stories/06_MongolEmpire/sfx/sword-swish-synth1.mp3` (part25.tsx:464 uses the variant; only the base file was
  hard-linked). Fixed: hard-linked `sword-swish-synth1/2.mp3` from `BazingaReality/public/sfx`. Checked: no other referenced
  SFX is missing. Part 25 re-launched 19:31 alone (GPU, BelowNormal) — first render, not a re-render.
- **Contact sheets 9–28 looked at (19:35–19:45).** Nothing broken; findings for the user (no re-render without their OK):
  | Part | ~m:ss | Issue |
  |---|---|---|
  | 9, 12, 13, 14, 15, 16, 17, 18, 21, 22, 23, 24 | map/snow/sea shots | **white captions on pale parchment / snow / pale sky are faint** (e.g. P12 "400,000 troops, spread thin", P13 "the most absurd raid ever", P16 "frozen rivers = highways", "spring 1241", P17 "late 1241", "the road to the atlantic: open", P23 "1274: the first invasion", P24 "a modern twist") — systemic: map captions need a dark shade or ink colour |
  | 10 | ~0:54, ~1:24 | a big brown yurt pillar fills the foreground (camera behind the centre post) |
  | 15 | ~0:15 | same yurt pillar in the foreground |
  | 19 | ~0:54 | "the stars" tag sits on a scholar's turban (House of Wisdom) |
  | 20 | ~1:51 | a rider cut by the right edge (moving column) |
  | 24 | ~1:30 | "mathematics" tag lands on top of the "noodles" tag |
  | 26, 27 | ~0:45 / ~0:48 | crossed-out khanate cards: the X hides the names (by design, readable as "crossed out") |
  | 25 | ~1:45 | "print more money!" banknotes cover the emperor's face |
- 19:43 **Part 25 DONE** (12 min): QC PASS 4347/4347, −16.8 LUFS, 31.7 dB; 30 flicker windows; sheet looked at.
  **All 28 parts rendered + QC PASS.** 19:46 `join-film.sh` started (background) → film + `qa/qc-film.*`.
- 19:51 **FILM JOINED: `media/videos/MongolEmpire-4K.mp4`** (11 GB). First join attempt stopped on a script bug (ffprobe csv
  printed "3874," → fixed with `tr -dc 0-9` in join-film.sh line 17).
- 20:28 **Whole-film QC PASS** — 3840x2160, 117748/117748 frames, 3924.9 s (65:25), −16.7 LUFS, peak −4.2 dBTP,
  black/freeze 0, music+SFX 30.8 dB under the voice. The whole-film contact sheet was stopped (decoding 65 min of 4K
  pinned the CPU at 99 % and the user needed the laptop); instead the 27 join points were checked (frame before/after each
  join, one sheet): all seamless. Future QC runs: start them at BelowNormal priority.
- 20:35 **Cleanup (user: "remove duplicates and other unnecessary stuff")**: deleted `media/audio/voiceover.wav` (unused raw
  copy; the film uses `voiceover-16lufs.wav`), the 27 `qa/flick-pN/` frame dumps (~1.2 GB; the `.txt` reports stay), the retired
  CPU scripts `render-part.sh` + `render-queue.sh`, the scratchpad part folders, and ~870 MB of Remotion temp assets in %TEMP%.
  **Kept on purpose:** `media/videos/parts/` (11 GB) — needed to re-join if the user picks any fixes below; delete it (and
  `qa/qc-partN.*`, `partN.status`, `flick-pN.txt`) once the user says the film is final.
- **Still to do:** community cards (tsc → 4 stills → full-size check), Package.md final pass, user's answers on the fix list.

## ▶ SESSION 4 (2026-11-28 12:54) — user: "finish the movie, I will be going out"
- Part 6 flicker hits checked (sheet of the 12 biggest): gallop legs, blinks/lip-sync, label pop-ins only → clean.
- **Queue running since 12:54:** Parts 5, 7–28 in one queue (`render-queue.sh`, TMPDIR = session scratchpad). Progress:
  `qa/partN.status`. If it died: re-launch the not-DONE parts with the command below (ranges unchanged).
- **After Part 28:** `bash QuillAndKingdom/Stories/06_MongolEmpire/join-film.sh` (repo root) → checks every part (file,
  QC PASS, exact frame count), joins (MPEG-TS video + per-part audio trimmed to frames×1600 samples), whole-film QC →
  `media/videos/MongolEmpire-4K.mp4`, `qa/qc-film.{txt,jpg}`.
- **Community cards written** (not rendered/type-checked yet — no Chrome/tsc beside the 4K renders):
  `src/stories/mongol/community.tsx` via its own entry `src/mn-community.tsx` (MN-Post1..4; NOT in Root.tsx so the
  queue's bundle is untouched). After the queue: `npx tsc --noEmit` → `npx remotion still src/mn-community.tsx MN-PostN
  "Stories/06_MongolEmpire/media/images/community-post/cardN.png" --scale=2 --frame=15 --image-format=png` → full-size check.
- 13:45 user: laptop unusable during the render → render processes set to BelowNormal priority, and
  `QuillAndKingdom/remotion.config.ts` now `setConcurrency(3)` (from Part 8 on; ~45–50 min per part).
- 13:55 user: "after part 7 stop and wait for my confirmation" → watcher kills the queue once Part 7 is DONE (before Part 8).
  Offered: Parts 8–28 via the GPU/NVENC path (like Stories 01–05) instead of Remotion's CPU x264 — waiting for the user's OK.
  Restart command above minus parts 5 and 7.
- 13:59 user: "use the gpu to finish part7 faster" → CPU queue killed (Part 7 was at 1556/3996), Part 7 restarted alone with
  the new `render-part-gpu.sh` (4K JPEG frames → NVENC p4 cq18, like render-parts.mjs). Nothing queued after it: wait for the
  user's OK before Part 8. Restart: `bash QuillAndKingdom/Stories/06_MongolEmpire/render-part-gpu.sh N FROM TO` (repo root).
- 14:12 Part 7 DONE on the GPU path in 13 min (frames 8 min, NVENC 1 min, audio/QC 4 min): QC PASS (3996/3996, −17.2 LUFS,
  30.5 dB), flicker hits = gallop legs/talking/labels/arrows, sheet `qa/qc-part7.jpg` looked at: clean. **Done: 1–7.**
  Waiting for the user's OK for Parts 8–28 (GPU queue, ~17.5 min per part incl. rest → ~6 h).
- 14:15 user: "never render anything on CPU in any project, now render each part one by one on GPU only" → GPU queue for
  Parts 8–28 running (inline loop over `render-part-gpu.sh`, 150 s rest, log `$TMPDIR/gpuqueue.log`, BelowNormal priority).
  `render-part.sh` (CPU) is retired (exits with an error). If the queue died: re-run the not-DONE parts with
  `render-part-gpu.sh N FROM TO`, one at a time, 2.5 min apart.
- **Keep `media/videos/parts/` until the user answers the 3 questions below** (a Part 2 re-render needs them for the re-join).

## ▶ (session 3) NEXT SESSION — START HERE (written 2026-11-27 ~23:30; user stopped the renders after Part 6 to rest the laptop)
- **Rendered in 4K (QC PASS):** Parts 1, 2, 3, 4, 6. Part 6 (23:25): 3914/3914 frames, −16.3 LUFS, −4.3 dBTP, music+SFX 31.5 dB
  under the voice; flicker check flagged 41 windows — **not yet looked at**: view frames at the non-label hits in `qa/flick-p6.txt` first.
  All queues stopped ~23:35. **Lesson:** stopping the Claude background task did NOT end the Windows processes (the queue
  started Part 7 anyway) — to stop renders, `taskkill //F //T //PID` the `render-queue.sh` / `render-part.sh` bash processes
  (find them with `Get-CimInstance Win32_Process | ? CommandLine -match "render-queue|render-part"`). The half-started
  Part 7 was cleaned up (no file was written).
- **Still to render (24 parts):** 5 (died of Chrome out-of-memory at 22:55 while a stills run shared the RAM), 7–28.
  Everything is written, wired, cue-checked, type-checked and stills-checked — just render.
- **Restart** (from the repo root, nothing else running; check `tasklist | grep -i "node\|ffmpeg\|chrome"` first):
  `export TMPDIR=<scratchpad>; bash QuillAndKingdom/Stories/06_MongolEmpire/render-queue.sh "5 16962 21348" "7 25263 29258" "8 29259 33109" "9 33110 37599" "10 37600 41495" "11 41496 45868" "12 45869 49273" "13 49274 53582" "14 53583 57631" "15 57632 61975" "16 61976 66452" "17 66453 70790" "18 70791 75157" "19 75158 79655" "20 79656 83921" "21 83922 88051" "22 88052 92107" "23 92108 96599" "24 96600 100767" "25 100768 105114" "26 105115 108780" "27 108781 113212" "28 113213 117747"`
  (one queue only — never two at once; ~45 min per part incl. the 2.5-min rest → ~18 h. Split into batches if the user wants rests.)
- **Laptop health (23:18):** GPU 75 °C, CPU 100 % for hours, free RAM 0.56 GB (8 GB machine). CPU temp can't be read without an admin
  tool. **Never run stills/QA/bundles beside a 4K render** (that is what killed Part 5).
- After each part: read `qa/qc-partN.txt` (PASS line) and `qa/flick-pN.txt` (label pops / gallop legs / fire are expected).
- After the last part: join all parts (MPEG-TS concat), whole-film `tools/qc-video.sh` (`--lufs -16.6`), delete `media/videos/parts/`
  once the film passes; render the 4 community-post cards; Package.md is already drafted (`Package.md`, check SOURCES).
- **Ask the user:** (1) re-render Part 2 for the rug flicker at 2:11 / 3:47? (2) re-voice "the Soviet Union collapsed in 1990"
  (USSR = Dec 1991)? (3) Part 1 rider half off the left edge at 2:07–2:09 (known).
- **New rule (user, 2026-11-27):** Quill films are **40–45 min max** — count the script's words (≤ ~6,700) before any voiceover
  (this film is 65 min because the 10,200-word script was voiced as is). In VIDEO-RULES §1/§5, CLAUDE.md and memory.

## RESUME HERE (2026-11-27 ~23:00, session 3)
**All 28 parts are written, wired, cue-checked, type-checked and stills-checked.** Only rendering + Package.md remain.
Each part renders with `render-part.sh N FROM TO` (own bundle → 4K video → WAV audio → remux → qc-video.sh →
flickercheck; progress in `qa/partN.status`), several in a row with `render-queue.sh [--after N] "N FROM TO" …`
(2.5-min rest between). Run both from the repo root with `TMPDIR` = the scratchpad. ~45 min per part.

| Part | Frames | Status |
|---|---|---|
| 1 | 0–3873 | ✅ 4K v2 (raid rider half off the left edge at 2:07–2:09 — told user) |
| 2 | 3874–7988 | ✅ 4K — QC PASS; rug contact-shadow z-fight at 2:11, 3:47 (kit fixed since) → **told user, not re-rendered** |
| 3 | 7989–12525 | ✅ 4K — QC PASS |
| 4 | 12526–16961 | ✅ 4K 22:34 — QC PASS (−16.7 LUFS, 30.4 dB); flicker hits = gallop legs, fire, pyramid card only |
| 5–9 | 5 16962–21348 · 6 21349–25262 · 7 25263–29258 · 8 29259–33109 · 9 33110–37599 | queue 2 (`--after 4`). **Part 5 FAILED 22:55** (Chrome out of memory: my stills run ran beside it) → re-queued `--after 28` |
| 10–23 | 10 37600–41495 · 11 41496–45868 · 12 45869–49273 · 13 49274–53582 · 14 53583–57631 · 15 57632–61975 · 16 61976–66452 · 17 66453–70790 · 18 70791–75157 · 19 75158–79655 · 20 79656–83921 · 21 83922–88051 · 22 88052–92107 · 23 92108–96599 | queue 3 (`--after 9`) |
| 24–28 | 24 96600–100767 · 25 100768–105114 · 26 105115–108780 · 27 108781–113212 · 28 113213–117747 (film end = VO + 2 s, fade to black) | queue 4 (`--after 23`) |

If the queues died (reboot / usage limit): check `qa/partN.status` for the last DONE part and re-launch the rest with
`render-queue.sh --after <last done> "N FROM TO" …` (ranges above). Check each part's `qa/qc-partN.txt` + `qa/flick-pN.txt`.
After the last part: join the parts (MPEG-TS concat, not the concat demuxer — it dropped frames on Story 12), whole-film
QC (`tools/qc-video.sh`, `--lufs -16.6`), then Package.md (VIDEO-RULES §6 + `## FACEBOOK · Post` ≤ 2,200 chars).
Open with the user: Part 2 rug flicker (re-render?), VO line "the Soviet Union collapsed in 1990" (USSR = 1991; the on-screen
label says "1990: mongolia's democratic revolution").
**No stills/QA runs while a 4K part renders** (8 GB RAM: Part 5 died of Chrome OOM, 2026-11-27).
Watch-outs learned this session: `cue("phrase")` without an `after` returns the FIRST match in the whole VO — "Back in
Mongolia" matched 2304 s (Part 27's end now uses "Back in Mongolia itself"); scratch `cuecheck.py` flags any such cue
outside its part (all of Parts 4–27 clean). Exported for reuse: Khanbaliq (part22), Boat/Banknote/Beach/Book (part23),
KhanateRow (part25), Taj (part27); CityWall `smashed` (broken right tower).

**Never edit render-part.sh / render-queue.sh while a queue runs** (bash reads scripts as it goes). Type-check a new partN.tsx BEFORE wiring it into film.tsx (a broken wired file fails the next bundle).
Cue gotcha list (Azure merged tokens): "In 1209," "In 1211," "In 1218," "In 1219," "In 1223," "By 1205," "By 1215,"
"in 1218—" "February 1220," "December 1220," → cue them without the space ("In1219", "In December1220").
Dusk sky turns the CityWall a muddy brown — use day/desert light for wall shots (fires still read).

- Shared kit fix (21:01): contact-shadow decals raised from +0.04 to +0.07 m (`kit3d/prims.tsx` Shadows) — they z-fought
  with the ger rug layers (0.02–0.04). Parts 3+ have it; Parts 1–2 were rendered before.
- New shared set: `CityWall` (sets.tsx; 12 m wall, gate leaves `open`, white `flags`, `burned`; defenders stand at
  `y: CITY_WALL_TOP`). Part 9 adds DamSite, EarthRampart, Pass (Badger's Mouth) locally; `ChinaMap` exported from part8.

- Every part file exports SHOTS_Pn, PARTn_END, Pn_MUSIC (last entry capped by the NEXT part's first cue), Pn_SFX; wire
  them in film.tsx (imports, PART_ENDS, SHOTS, MUSIC, sfx). New cast in cast.ts: toghrul, jamukha, jamukhaKid, noble, smith.
- Tools: `tools/mn_shotmids.py <part.tsx> "<first>" "<next first>"` (cue check + shot mid-frames),
  `tools/mn_stills.mjs <bundle> <out> <frames…>` (one-browser stills → 3×4 sheets; `--tile-only` re-tiles).
- Cue gotcha: Azure merges some words into one token ("By 1205," → cue "By1205").

## (previous) RESUME HERE (2026-11-27 ~20:45, session ended on the usage limit)
- **Part 1** (0 → 129.1 s): DONE v2 — `media/videos/parts/MongolEmpire-Part1-4K.mp4`, QC PASS, flicker check clean.
  User's review notes applied (throne cushion z-fight fixed; bodies lying in both burned-palace shots). Only open item:
  raid rider half off the left edge at 2:07–2:09 (told the user; not fixed unless they ask).
- **Part 2** (129.1 → 266.3 s, `src/stories/mongol/part2.tsx`, 40 shots): built; stills checked once; second round of fixes
  applied (new Fist close-up, crops, Tatar close-up aim, "three days later" label off Hoelun's head, lighter "vanished"
  wash, bigger lift/archery shots). NEXT: re-check those shots' stills (frames 3951 4144 4219 4882 5040 5260 5389 6078
  6430 6561 6768), then render 4K: frames 3874–7988 (`--frames=3874-7988 --scale=2 --gl=angle --crf=16`) to
  `media/videos/parts/MongolEmpire-Part2-4K.mp4`, then **render the audio separately** (`--codec=wav` same frames) and
  remux (`-c:v copy -c:a aac -b:a 320k -shortest`) — Remotion's built-in audio fails mixcheck (≈34 ms offset) —
  then `tools/qc-video.sh` (start 129.133, expected frames = 7988−3874+1, `--lufs -16.6 --end-ok 0`) and
  `QuillAndKingdom/tools/flickercheck.py` (label pops / gallop legs / fire are expected hits).
- **Part 3** (266.3 → "As a young man" ≈417.5 s, `src/stories/mongol/part3.tsx`, ~35 shots incl. the wool-cart skit with
  lip-sync): WRITTEN but NOT yet wired into film.tsx and not type-checked. Wire like Part 2 (import SHOTS_P3, PART3_END;
  add to SHOTS and PART_ENDS), add SFX, validate cues with the scratch `shotmids.py` logic (hyphen/dash tokens!), stills.
- Then Part 4+ (from line 35 "As a young man…", 417.8 s) in `part4.tsx`, … same pattern; package after all parts.
- Bundle note: render each part from a COPY of the bundle (`cp -r mnbundle mnbundle-pN`) so later edits can't change it.

## Inputs / decisions
- Script: `The ENTIRE History of the Mongol Empire.md` (user's blueprint; Part 3 = the spoken script). User: "create the VO
  directly" → no story-review pass. Converted to `voiceover script.txt` (cast.mjs format, 333 lines, ~10,200 words).
  **Note:** the blueprint says ~6,100 words / 43 min, but the real script is ~10,200 words ≈ 68 min. Kept as written.
- Script edits for speech only: "ALL FIVE" → "all five"; "100%" → "a hundred percent"; "Muhammad II / Bela IV /
  Innocent IV" → "the Second / the Fourth"; "World War II" → "World War Two". VIP/DNA/HR left as letters
  (`--allow-sound-words` on purpose).
- Voices (`cast.json`): narrator Andrew HD; skit characters on HD voices where possible (Brian, Davis, Steffan, Adam,
  Alloy, en-GB Ollie) + neural (Eric, Roger, Christopher, Jason, Tony, Guy, en-GB Ryan/Elliot/Alfie/Ethan). All rate 0.
- Thumbnails: the user's 4 ChatGPT images (1672×941) → `media/images/thumbnails/MongolEmpire-Th1..4.png`, 3840×2160
  (Lanczos + light unsharp; no AI upscaler). Originals deleted after the check.
- Music (own score): `QuillAndKingdom/tools/mongolmusic.py` → `media/audio/bgm/{steppe,court,dark,war}.wav` (−24 LUFS
  loops), hard-linked to `public/stories/06_MongolEmpire/bgm/`. Music by chapter in film.tsx `MUSIC`.
- New shared SFX: `gallop` and `sword-swish` added to `tools/synth.py` (3 variants each in BazingaReality/public/sfx +
  norm copies). Story SFX hard-linked in `public/stories/06_MongolEmpire/sfx/`.
- Globe texture: `public/maps/earth-4k.jpg` (from the Blue Marble 21600 image). Empire outline = approximate c.1279 extent.

## Parts (≤ 2.5 min, cut on line boundaries; `PART_ENDS` in film.tsx)
| Part | Covers | Status |
|---|---|---|
| 1 | Cold open + Act 1 steppe (0 → 129.1 s, frames 0–3873, 36 shots) | ✅ 4K done 19:27 (22 min render) + audio remixed 19:33; QC PASS (−17.1 LUFS, −4.3 dBTP, music+SFX 29.6 dB under voice); sheet `qa/qc-part1.jpg` — **sent for the user's review** |

## Step times
- 2026-11-27 18:16 start · VO 18:20–18:46 (65:23, 158 wpm, 0 zero-length words; normalised −16.7 LUFS / −1.5 dBTP
  → `media/audio/voiceover-16lufs.wav`, hard-linked as `public/stories/06_MongolEmpire/voiceover.wav`)
- thumbnails 18:22 · kit3d + sets + Part 1 shots 18:24–18:50 · stills check + fixes 18:50–19:05 (4 rounds)
- Part 1 4K render 19:05–19:27 (≈10 s per film second, CPU x264 crf 16); first mix QC FAIL (music+SFX 14 dB under) →
  MUSIC_VOL 0.065 + SFX_GAIN 0.55, audio-only re-render + remux (no picture re-render) → PASS 19:33
- Known small issue (not fixed, waiting for review): last shot (raid, ~2:07–2:09) the leftmost rider is cut by the frame edge

## Lessons from the Part 1 stills (keep for later parts)
- Cues: hyphen/dash-joined words are ONE token in the timings ("customer-service", "1162—with") — cue on a neighbour.
- Never use the "storm" sky for story beats: dark and dull. Ruins/destruction = "dusk" + warm charred colours + fires.
- Moving shots: put actors where the camera looks (x ≈ camera x + a few m), spread groups across the frame.
- three.js textures in Remotion: create the texture up front, then on load `advance()` the canvas and only then
  `continueRender` (@remotion/three draws only on frame changes) — see sets.tsx `useTex`.
- Ship sails are broadside only when the camera looks ~40–50° off the keel.
