# 07 Japan — plan and log

"The Entire History of Japan in 44 Minutes" — Quill & Kingdom film 07. Format: same as 01–05 (2D Quill style:
illustrated stick-figure scenes, host v4 explainer cards + close-ups, satellite maps with period borders, framed
archival with tape captions; NOT the 2.5D kit3d of 06 Mongol). Rules: `QuillAndKingdom/CLAUDE.md`,
`docs/VIDEO-RULES.md`, root STRICT quality gate. User (2026-12-03): "make it similar as 01,02,03,04,05 · we need
archivals and if needed we will generate some images from Flow · you can start with VO".

## ▶ RESUME HERE (written 2026-12-03 ~18:50 for a new session)

### 1. Check the GPU first
PowerShell: `Get-CimInstance Win32_Process | ? { $_.CommandLine -match 'JP-Film|render-part|Japan-4K' }`.
Read `media/videos/chain.log` (one line per part: render time + QC PASS/FAIL). Remove a stale
`media/videos/render.lock` only if nothing is running.

### 2. Part status (parts are straight 150-s cuts: part N = 150(N−1)…150N s; 18 parts, film 2656 s = 79,680 frames)
| Part | Film time | Shots in code | Rendered + QC |
|---|---|---|---|
| 1 | 0:00–2:30 | ch00, ch01 b32–34 | ✅ RE-RENDERED again 22:46 (Korea fix, user OK), QC PASS; earlier 18:34 QC PASS (16 min; -16.9 LUFS, 26.2 dB); qc1.jpg checked: ch1 card holds, Hokkaido labelled |
| 2 | 2:30–5:00 | ch01, ch02 → b67 | ✅ RE-RENDERED 18:50 PASS (15 min); qc2.jpg checked |
| 3 | 5:00–7:30 | ch02, ch03 → b95 | ✅ 17:09 PASS |
| 4 | 7:30–10:00 | ch03, ch04 → b125 | ✅ 17:27 PASS |
| 5 | 10:00–12:30 | ch04, ch05 → b155 | ✅ 17:44 PASS — short ch5 card KEPT (user 2026-12-03: "keep them, don't make similar mistakes in future parts") |
| 6 | 12:30–15:00 | ch06, ch07 → b185 | ✅ 18:01 PASS — short ch6 card KEPT (user decision, as Part 5) |
| 7 | 15:00–17:30 | ch07, ch08 → b215 | ✅ 19:11 PASS (15 min, -16.8 LUFS, 26.2 dB); qc7.jpg checked |
| 8 | 17:30–20:00 | ch08, ch09 → b244 | stills checked 19:15 (3 s); Korea map fixed; ✅ 19:30 PASS (14 min, -16.7 LUFS, 26.2 dB) |
| 9 | 20:00–22:30 | ch09 → b274 | stills checked (3 s); JAPAN label (21:36–21:41) moved inside the frame; ✅ 19:46 PASS (14 min, -16.7 LUFS, 26.2 dB); qc9.jpg checked |
| 10 | 22:30–25:00 | ch09, ch10 → b301 | stills checked (3 s), clean; ch10 card 4.27 s; ✅ 20:02 PASS (14 min, -16.7 LUFS, 26.0 dB); qc10.jpg checked |
| 11 | 25:00–27:30 | ch10, ch11 → b330 | stills checked; fixed British India fill (new `britishIndia` region = India+Pakistan+Bangladesh merged) + cropped the MET colour bar off c11_railway.jpg; ✅ 20:20 PASS (15 min, -16.4 LUFS, 26.6 dB); qc11.jpg checked |
| 12 | 27:30–30:00 | ch11 b331–351, ch12 b352–357 | stills checked; Baltic Fleet map (28:12–28:21) + India/Egypt map (28:42) re-framed, label inside; ✅ 20:40 PASS (16 min, -16.8 LUFS, 26.4 dB); qc12.jpg checked |
| 13 | 30:00–32:30 | ch12 b357–387 | stills checked; Mukden pin was under the Manchuria fill → fills now listed before pins (also ch13 b394 Singapore); ✅ 20:59 PASS (16 min, -16.5 LUFS, 27.2 dB); qc13.jpg checked |
| 14 | 32:30–35:00 | ch12 b388–390, ch13 b391–414 | stills checked; fixed DUTCH EAST INDIES label, Midway map framing, island-war camera (Guadalcanal in frame), Soviet label; ✅ 21:16 PASS (14 min, -16.5 LUFS, 26.9 dB); qc14.jpg checked |
| 15 | 35:00–37:30 | ch13 b415–422, ch14 b423–443 | stills clean; ✅ 21:32 PASS (15 min, -17.0 LUFS, 26.2 dB); qc15.jpg checked |
| 16 | 37:30–40:00 | ch14 b444–460, ch15 b461–471 | stills clean; ✅ 21:48 PASS (14 min, -16.5 LUFS, 26.9 dB); qc16.jpg checked |
| 17 | 40:00–42:30 | ch15 b472–499, ch16 b500 (card) | stills checked; India map moved to the world map; ✅ 22:06 PASS (15 min, -16.6 LUFS, 26.2 dB); qc17.jpg checked |
| 18 | 42:30–44:16 | ch16 b500–521 (ending + 'Next time: China' map) | stills checked; China map → world map + pin box; ✅ 22:19 PASS (11 min, 3180/3180, -17.1 LUFS, 25.7 dB); qc18.jpg checked |

**STATUS 22:30: ALL 18 PARTS RENDERED + QC PASS. User (22:31): re-render Part 1, then join. Part 1 re-rendered 22:46 QC PASS (Korea one country, Manchukuo on the Yalu — checked at 1:14.9). JOIN done 23:28 → `media/videos/Japan-4K.mp4` (44:16, 5.9 GB). Film QC rerun on the GPU (user: QC on GPU, all projects) — 00:05 PASS: 3840×2160, 79,680/79,680 frames, −16.7 LUFS, peak −3.8 dBTP, black/freeze 0, music+SFX 21.9 dB under (898 s). All 17 part seams checked frame by frame: clean. Package.md, Japan-Th1–4, card1–4 done. Parts/ KEPT until the user OKs the film (then delete parts/, PartN copies, render logs, qcN files; keep the film + qc-film.*). Not committed.**

**Next actions, in order:** (a) ✅ Part 1 done; (b) render Part 2 (no new stills
needed except 2:30–2:32: the b33 map end + b34 card); (c) stills 16:05–16:25 for the ch8 card, render Part 7;
(d) ask/act on Parts 5 + 6 per the user's answer; (e) continue the PART LOOP for 8 → 18; (f) join + film QC;
(g) package. Time: ~15 min per part (14–18 measured) + ~1 min stills; ≈3.5–4 h of rendering left.

### 2b. Part 1 Korea issue (2026-12-03 19:35) — user answered 22:31: re-render Part 1
- Part 1 · 1:14–1:16 (1941 Pacific map, b18): Korea showed the modern North/South line, and the hand-drawn Manchukuo
  overlapped Korea along the Yalu (orange strip + green gap). FIXED in code (`tools/japan_outlines.py`: `korea` = one
  merged outline; Manchukuo's SE edge = the real China–Korea border). Picture shown to the user. Part 1 NOT re-rendered.

### 3. PART LOOP (user, 2026-12-03 — must follow)
"Do not prepare all parts at once (session limit). While part N renders, prepare N+1 (code only). When N finishes:
QC N; if it passes, start N+1 and prepare N+2." Exact steps:
1. Part N renders: `bash Stories/07_Japan/render-part.sh N` (run from `QuillAndKingdom/`, background). It renders 4K
   on the GPU (render-parts.mjs `--4k --only N --no-join`, NVENC), then runs `tools/qc-video.sh` → `media/videos/
   qcN.txt` + `qcN.jpg`, and appends a PASS/FAIL line to `chain.log`. Output: `media/videos/Japan-PartN-4K.mp4`.
2. While it renders: write the shots for part N+2 (or the next unwritten part) — **only after the render has started
   writing frames** (`media/videos/parts/Japan-4K-frames-0N` not empty), so edits can't leak into its bundle.
3. When N is done: read the chain.log line, LOOK at `qcN.jpg` (every frame), then stills for N+1:
   `bash Stories/07_Japan/stills.sh <from> <to> <outdir in scratchpad> 3` (never while `render.lock` exists),
   look at every sheet, fix, re-check the fixed stretch, then start N+1.
4. Write shots up to and including the FIRST shot that starts after the part end (its start fixes the last shot's
   duration/camera move). Never change a shot that spans an already-rendered cut without re-rendering both parts.
5. Found a mistake in an already-rendered part → fix the code, show the user a table (part · m:ss · what) + a labelled
   frame, and WAIT (never re-render a finished part on your own).

### 4. User feedback 2026-12-03 (applied)
- Host smaller like Bazinga's latest stories → `kit.host = { map: 0.66, card: 0.7, close: 0.85 }` in
  `src/stories/japan/kit.ts` (engine option in `src/kit/film.tsx`; 01–06 unchanged).
- "Fix part 1, we can't have mistakes in part 1": the chapter-1 scroll card was on screen < 2 s (2:20). Every chapter
  card now stays ≥ ~3.7 s: ch1 card at b31 w6 (replaced the pull-back map), ch5 card → b132 at w3, ch6 Kublai at
  b155 w10, ch8 Tanegashima scene at b201 w7, ch9 card at b238 (close-up removed), ch10 Perry print moved to b290,
  ch11 constitution at b329 w9. **RULE for new chapters: the scroll card must stay ≥ 4 s** (the medallions take ~1.5 s
  to pop in). Islands map (ch01 b33): labels moved inside the frame; Hokkaido now labelled.

### 5. Lessons from the stills checks (apply when writing parts 12–18)
- The `jp` map (jp-japan, GIBS) can't zoom out past its width: it shows at most ~14° of latitude whatever zLat says.
  Keep labels/pins well inside lat ~31.5–44.5 when centred ~38; use the `as` map for wider views.
- The `ka` map (Tokyo Bay) ends at lat 35.17 (Uraga sits at its bottom edge): use city labels with dy, not pins.
- `paddy` set: always `bare: true` for Japan (hides the India palm + banyan; adds mountains + pines).
- Boats: use the `wasen` prop (East Asian ship; `c: "none"` = rowing boat) — `boat` is a Viking longship and `ship` a
  European three-master (only for the Portuguese/British).
- Card count-ups and fade-ins look like "0"/blank frames on the sheets: that's normal.
- Figures walking (`anim: "walk"`) move speed px/s: keep ≤ 30 so they don't walk into other figures or ponds.
- Check text/labels at the frame edges and over pin boxes on every map; check fills = the borders of that date
  (1941 map: Japan + Korea + Taiwan + Manchukuo).
- Grave moments → `kind: "text"` card, one or two lines, ≥ 3 s.
- Map layers draw in list order: put region fills BEFORE pins/labels, or the fill tints the pin box (Mukden, 2026-12-03).
- Historical one-country regions: `korea` (merged N+S), `britishIndia` (India+Pakistan+Bangladesh merged), `manchukuo` (SE edge = real Yalu/Tumen border); built in tools/japan_outlines.py.

### 6. Files
- Script `Story Script.txt` (6,666 words, 17 chapters), `voiceover script.txt`, `voiceover.json/srt`, `beats.json`
  (522 beats; `beats.tsv` = i, ch, start, end, …, text), `words.json`, `chapters.txt`, `research.md` (claim table),
  `review.md`, `archive-list*.tsv`.
- Code `src/stories/japan/`: `kit.ts` (maps, regions, places PL, YEARS, host size), `shotkit.ts` (wt, C colours,
  SAMURAI/FISHER), `film.tsx` (music moods per chapter, SFX, JP-Check), `shots/ch00…ch11.ts` + `index.ts`.
  Comps `JP-Film`, `JP-Check` in `src/Root.tsx`.
- Kit additions (shared): `src/kit/People.tsx` hats chonmage/kasa/jingasa/kabuto/eboshi + garments kamishimo/kimono/
  noragi/yoroi/kariginu; `src/kit/sets.tsx` sets edobay/yamatai/heian, props blackship/sakura/buddha/torii/pagoda/
  wasen, `paddy` `bare` option; `src/kit/film.tsx` `kit.host` sizes.
- Maps `public/maps/jp-asia`, `jp-japan`, `jp-kanto` (+ us-world, us-pacific reused); outlines
  `public/maps/outline-jp.json` (tools/japan_outlines.py; hand region `manchukuo`); land mask outline-us-land.json.
- Music `tools/japanmusic.py` → `media/audio/bgm/{ancient,court,war,edo,meiji,dark,modern,hope}.wav` (−24 LUFS),
  hard-linked into `public/stories/07_Japan/bgm/`. Voice: `public/stories/07_Japan/voiceover.wav` = hard link of
  `media/audio/voiceover-16lufs.wav`.
- Archive: `media/images/archive/` (79 images, `credits.tsv`); hard-link each one used into
  `public/stories/07_Japan/` (`ln -f`). Some are `.png` (c05_dannoura, c07_onin, c08_hideyoshi, c11_kagoshima,
  c11_satsuma, c12_togo).
- Scripts: `render-part.sh`, `stills.sh`, `vo_post.py`.

### 7. Parts 12–18: what's left of the script (beats from b331)
ch11 Empire (to 29:23): 1889 flaw (b331) → China 1894–95 → Russia, Tsushima 1905 (c12_tsushima Mikasa, c12_togo) →
Korea annexed 1910 (Korea's memory) → 1919 → 1920s Tokyo (c12_taisho Ginza) → "then the ground shook".
ch12 Road to war (29:23–32:48): Kanto 1923 (no free photo — draw a fire scene; the depot 38,000; Korean massacre,
"by many estimates thousands") → Depression → officers → the flaw again → Manchuria 1931 (manchukuo region) → 1932
Inukai (c13_inukai) → Feb 1936 (c13_226) → 1937 China → Nanjing (text card; attributed figures) → comfort women →
oil, 1940 alliance, 1941 embargo → Yamamoto (c13_yamamoto) → "They chose war".
ch13 Pacific War (32:48–35:49): Pearl Harbor (c14_pearl) → 1942 conquests map (period borders) → Midway (c14_midway)
→ island war → Saipan → kamikaze (c14_kamikaze; callback to 1281) → Tokyo raid (c14_tokyo_ruins) → Hiroshima
(c14_hiroshima_cloud, c14_hiroshima_dome) → Nagasaki (c14_nagasaki) + Soviet invasion → the debate + survivors →
3–3 split → broadcast (c14_broadcast = the rescript) → deaths (text card) → occupation ahead.
ch14 Ashes to bullet trains (35:49–38:58): MacArthur (c15_macarthur, c15_mac_hirohito) → humanity statement →
constitution (c15_constitution = 1946 GHQ memo — caption accurately) → Article 9 → Korea War boom, Toyota → miracle
~10%/yr → why → Shinkansen 1964 (no free 1964 photo — draw a 0-series train) + Olympics (c15_olympics) → 1968 No. 2
→ 1980s (c15_walkman, c15_famicom) → "the floor gave way".
ch15 The fifth test (38:58–42:37): bubble (Imperial Palace > California "by one estimate") → Nikkei 1989 (peak
regained 2024) → Kobe (c16_kobe) + sarin → 2011 (c16_tsunami, c16_fukushima) → queues → population (2008 peak,
2025 record-low births, ~1 in 3 over 65, diapers 2011, empty homes) → still a big economy → Takaichi (c16_takaichi;
Oct 2025 first woman PM; Feb 2026 LDP > 2/3 alone; Article 9 views both sides) → India / Modi G20 Johannesburg Nov
2025 (c16_takaichi_modi = G20 group photo, say so) → Naruhito + Reiwa (c16_naruhito, c16_reiwa) → 和 = Shotoku's
harmony (callback to 604).
ch16 The fifth reinvention (42:37–44:12): answer the question; borrowed list; each reinvention's price; both
memories side by side; back to the 1853 shore (edobay + blackship); the empty classroom; tease "China".
Music moods per chapter are set in film.tsx (ch12–13 dark, ch14–15 modern, ch16 hope).

### 8. After the last part
`bash Stories/07_Japan/join.sh` (written 2026-12-03: audio in 10-min chunks, parts joined via MPEG-TS, then film QC → qc-film.txt/jpg).
Join + whole-film QC like 05 America (`Stories/05_America/join.sh`: audio rendered in ~10-min chunks, parts joined
via MPEG-TS) → `media/videos/Japan-4K.mp4`, `qc-film.txt/jpg`. Then: Package.md (VIDEO-RULES §6; title "The Entire
History of Japan in 44 Minutes"; credits from `credits.tsv` + research.md sources), thumbnails from the user's refs
in `media/images/Thumbnails/` (Takaichi portrait = Kantei official CC BY 4.0; G20 photo source to check; ChatGPT
images = AI → `ai-content: yes` only if used), community cards, Facebook post. Delete `media/videos/parts/` + per-part
logs/QC copies once the film passes QC (keep the film + qc-film.*). Don't commit until the user asks.

## Package work (2026-12-03 ~21:40, during renders)
- `Package.md` drafted (titles linted, description 4,970 chars, tags, pinned, 20+20, community caption + poll, Facebook ~1,490).
- Thumbnails `src/stories/japan/thumbs.tsx` (JP-Th1–4) and community cards `src/stories/japan/community.tsx` (JP-Post1–4)
  RENDERED 22:20–22:30 and checked full size: thumbnails media/images/thumbnails/Japan-Th1–4.png (8K; Th4 host moved left,
  Japan-map seam softened), cards media/images/community-post/card1–4.png (2160²; labels on cards 2–3 moved off the frame).
  Thumbs: `npx remotion still src/index.ts JP-ThN media/images/thumbnails/Japan-ThN.png --scale=4 --frame=15`;
  cards: `JP-PostN … media/images/community-post/cardN.png --scale=2 --frame=15`.

## Done so far (2026-12-03)
1. [x] Story review → `Story Script.txt` (6,666 words, 17 chapters), `review.md` (61 → 85, hook 84 STRONG),
   `hooks.txt`/`hooks2.txt`, `research.md` (claim table; present day checked online 2026-12-03), `wry.txt`.
2. [x] Voiceover andrew-hd `--wav` (15:18–15:30): `media/audio/voiceover.wav` **44:12** (2652.3 s), 151 wpm,
   6,666/6,666 tokens (ratio 1.0); 12 zero-length runs (29 words) repaired (`voiceover.raw.json` kept), all heard
   (`vo_spot_check.mjs`). Film copy `voiceover-16lufs.wav` (−16.7 LUFS, peak −1.5).
3. [x] Archive: **79 images** (PD / CC0 / CC BY / CC BY-SA, `credits.tsv`), every image eyeballed. Removed wrong
   matches (Xavier = an Ontario church, Kanto 1923 = a modern sculpture, etc.). Captions must say:
   `c05_horse_archer` = modern yabusame festival; `c15_constitution` = 1946 GHQ (Rowell) memo; `c16_takaichi_modi` =
   G20 2025 group photo. Drawn instead (no free archival): Perry's steamships close up, the Mongol bomb scene, Xavier,
   the turtle ship, the 1923 Tokyo fire, the 1964 Shinkansen, the daimyo procession, Heian court life.
   **AI images: none used** (user asked; only if a key real moment has no free photo → Flow list + `ai-content: yes`).
4. [x] Music (8 beds), maps, outlines, kit additions, host size.
5. [~] Shots ch00–ch11 written (parts 1–11); parts 1–6 rendered (see §2); parts 12–18 to write.

## Log
- 15:18–15:30 VO. 16:11 part 1 render (18 min, battery). 16:34 p2 (16). 16:52 p3 (15). 17:12 p4 (15). 17:30 p5 (14).
  17:45 p6 (15). ~18:05 p7 started, stopped ~18:35 for the chapter-card fix. 18:18–18:34 part 1 re-rendered (16 min), QC PASS. Session ended here; GPU idle.
