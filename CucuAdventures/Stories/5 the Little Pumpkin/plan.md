**Uploaded + cleaned (2026-10-17):** removed the part videos (media/videos/parts), look-sheet previews, vo-cache and the th*.jpg copies (3.1 GB). Kept: film, 5 Shorts, 8K thumbnails, pins, voiceover, music, scripts. A re-render now renders the whole film (parts are gone) and the voiceover would be regenerated from Azure (no cache).

# Toby the Little Pumpkin Who Saved Halloween — status

## Done (2026-10-14)
- Story review: 88/100 (review.md). Edited script = Story Script.txt.
- Voiceover: `node ../tools/cast.mjs "Stories/5 the Little Pumpkin/Story Script.txt"` (cast.json) → voiceover.wav/json/srt, 15:17, 137 lines.
  Narrator Aria (fresh vs Jenny), Toby Jason (+12% pitch, -10% rate), Flicker Ana, Bella Nancy, Roundy Tony, Mayor Davis,
  Tickles Ryan (GB), Hiccup Maisie, Goldie Sara; groups PUMPKINS / CHILDREN / HEDGEHOGS. No `sad` style anywhere.
  Narrator 149 wpm average; Toby's two fast lines slowed with [[pauses]].
- Music: music.mp3 (kidsmusic.py, 925 s, bpm 100, key 5, seed 31).
- Look sheet: preview/ (cast-sheet, toby-poses, set-01…07, sets-overview). Code: src/Pumpkin/{theme,cast,world,sets,castSheet}.tsx
  Re-render: `npx remotion still src/Pumpkin/castSheet.tsx PK-Cast|PK-Toby|PK-Set1..7 <out.png> --frame=15`

- Look sheet approved 2026-10-14 (after hands + shoes fix, ported from Last Drop).
- Part 1 (0:00–1:40, shots A–H in src/Pumpkin/scenes/Part1.tsx) built; review render renders/review/Pumpkin-Part1-720p.mp4.
  Render: `npx remotion render src/pumpkin.ts Pumpkin-Part1 <out> --scale=0.6667 --image-format=jpeg --gl=angle`

## Next
- Part 1 APPROVED 2026-10-14 (after straight houses + hero mask fix). Next: Part 2 (1:40–2:55, lines 11–21: glow practice, Bella, Roundy, Toby tries, Flicker's name), only when the user says go.
- 2026-10-14: user said render 4K one by one. Parts 1–2 4K done (re-rendered with stronger glow + bushes/flowers). Part 3 built (scenes/Part3.tsx), stills checked, 4K rendering. Part 2 built (scenes/Part2.tsx, stills checked). 4K renders: `node ../tools/render-parts.mjs Pumpkin-PartN "Stories/5 the Little Pumpkin/renders/4K/Pumpkin-PartN-4K.mp4" --4k --gpu` (Pumpkin registered in src/Root.tsx). Part 1 + Part 2 4K queued. Final film later: concat the part videos + audio rendered once from the full comp.
- Part plan (9): 1 hook+village · 2 glow practice (to 2:55) · 3 lights out · 4 forest/Tickles · 5 bridge/Hiccup · 6 Windmill Hill · 7 Toby glows · 8 Great Glow + parade · 9 star + goodbye.
- Then: timing.ts from voiceover.json, stage/camera, scenes per section (built in the main session one at a time, no parallel builders),
  SFX, Root + src/pumpkin.ts entry with withWatermark, stills check, 4K render in parts (GPU), Shorts, thumbnails, pins, Package.md.
- Halloween deadline: live by ~24–26 Oct.

## RESUME HERE (paused 2026-10-14 night, user: "rest for the day, continue tomorrow")
- Done in 4K (renders/4K/): Part 1 (0:00–1:40), Part 2 (1:40–2:55), Part 3 (2:55–5:23, re-rendered after the Mayor overlap fixes).
- Next: Part 4 "The Forest of Ticklish Trees" from S(4).start 322.85 s (lines 46+: forest at dusk, Tickles, leaf shower + A-CHOO,
  the wind story) up to the bridge (~6:45), then Part 5 (bridge, Hiccup, the sparkle) to S(5).start.
- Per part: build src/Pumpkin/scenes/PartN.tsx → add to Film.tsx SHOTS/CUES and timing.ts PARTS → tsc + eslint →
  DENSE stills check (a frame every ~3 s: `node ld-stills.mjs <dir> 0.3 <secs…> --entry src/pumpkin.ts --comp Pumpkin`) →
  fix + re-check → `node ../tools/render-parts.mjs Pumpkin-PartN "Stories/5 the Little Pumpkin/renders/4K/Pumpkin-PartN-4K.mp4" --4k --gpu --force`
  → ffprobe → show the user, wait for "go".
- Sets for later parts are already drawn for the look sheet (src/Pumpkin/sets.tsx: forest, bridge, windmill hill, town square).
- At the end: join the 9 parts (video concat + one audio pass of the full Pumpkin comp), then Shorts, thumbnails (8K PNG), pins, Package.md.
- FIX FIRST TOMORROW (user, 2026-10-14): Part 3 at 0:03 the bell "ding-dong" is inaudible. Cause: the cue plays public/sfx/bell-synth.mp3,
  which peaks at only -32 dB (11.7 s, soft swell), so it's lost under the voice and music. Fix: synthesise a real two-note
  village-bell "ding-dong" into the shared library (tools/synth.py → BazingaReality/public/sfx, add to SfxName, hard-link into
  CucuAdventures/public/sfx), use it in PART3_CUES at W(22, "dingdong") (and later for the Mayor's bell), then re-render Part 3 (--only not needed: one piece).

## 2026-10-15
- Bell fixed: new shared sound `dingdong` (tools/synth.py s_dingdong, peak -12 dB, two bright strikes) in BazingaReality/public/sfx
  (+ SfxName, + hard link in CucuAdventures/public/sfx); Part 3 cue uses it at full level. Part 3 re-rendering in 4K.
- Part 4 (5:23 – L(59).start-0.15 ≈ 6:51, scenes/Part4.tsx) built: one continuous forest scene. Tickles staged at x 1600, s 0.7 so
  his crown is always fully in frame (two-shots zoom ≤ 1.5). Dense stills check passed. 4K render queued after Part 3.
- Next: Part 5 = L(59) → S(5).start (bridge, Hiccup, the sparkle, "Did you see it too?").
- 2026-10-15 (2): user flagged spoken sound words. Script rewritten: no letter-stretched / all-caps words left in spoken lines
  (EEEEK→eek, A-CHOO→ah... ah... achoo, GLOOOOW→Glow, BUMP/POOF/PUSH/CRAAACK/WHOOOOSH/DING/BLINK/BRIGHTER/REALLY/VERY/TOBY → plain).
  Voiceover regenerated (21 lines, now 15:09). Part 1 unaffected. Tickles' trunk now joins his crown (cast.tsx).
  Part 2 Roundy close-up tightened (Toby was half in frame). Dense check of Parts 2–4 passed; Parts 2, 3, 4 re-rendering in 4K.
- Part boundaries now: P2 100.5 · P3 174.9 · P4 321.1 · P4 end 407.5 s.
- Part 5 (L(59)-0.15 ≈ 6:47 → S(5).start 7:53, scenes/Part5.tsx) built: side-view bridge over a stream channel between two banks,
  Hiccup stuck under a loose plank, push + creak + pop, hug (Hiccup drawn in front), sparkle on Toby's body (not his eye),
  repeat twinkle on "too?". Dense check passed after re-spacing. 4K rendering. Parts 1–4 approved in 4K.
- Next: Part 6 = section 5 "The Secret of Windmill Hill" (S(5).start → S(6).start).
- 2026-10-15 (3): user approved Part 5, asked to complete all parts carefully. Built Parts 6–9 (scenes/Part6–9.tsx), each with a
  dense stills check (every 2.5–3 s + key moments) and fixes before rendering. 4K: Parts 1–7 done, 8 and 9 rendering in sequence.
  Final join: `bash "Stories/5 the Little Pumpkin/join-film.sh"` (frame-exact trims per part, one NVENC pass CQ 16, audio rendered
  once) → renders/Toby the Little Pumpkin Who Saved Halloween-4K.mp4. Queued to run after Part 9.
- After the film: Shorts (4K 9:16, own covers), thumbnails (8K PNG), 3 Pinterest pins, Package.md (titles via title.py), community posts.

## Media layout (moved 2026-10-15, same as stories 2 and 3)
- media/audio/: voiceover.wav, music.mp3, shorts-hooks/ (vo caches, join leftovers and chunk files deleted 2026-10-15 to save space)
- media/videos/: the final film, parts/ (Pumpkin-PartN-4K.mp4, kept for re-joins), shorts/ (Short-n-*-4K.mp4)
- media/images/: thumbnails/ (4 main + 5 Short covers, 8K PNG), preview/ (look sheet)
- media/images/pinterest/: pin1–3.png (Pinterest pins)
- renders/ keeps only the *-list.txt files. public/pumpkin/*.wav|mp3 are hard links to media/audio (still linked).
- Re-rendering a part: write to media/videos/parts/ (not renders/4K/); join-film.sh already uses the new paths.
  A regenerated voiceover lands in the story root: move it to media/audio/ and re-link public/pumpkin/voiceover.wav.

## 2026-10-16: "Cucu" pronunciation fix
- The narrator said "chuchu Adventures" in the goodbye (line 135). Re-voiced that one line as "Koo koo" (tools/cast.mjs alias), spliced it into the original voiceover at the same start (all other timings and lip-sync unchanged), rebuilt the soundtrack and swapped it into the existing 4K film (no video re-render). Original voiceover backed up in media/audio/vo-backup-before-cucu/. The Shorts never say the name, so they are unchanged.
