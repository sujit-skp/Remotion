# Story 12: What Overthinking Does to Your Brain (plan + status)

No user draft: the user asked (2026-11-20) to "follow the same path" as Quill & Kingdom — real research, write the script,
score it, create the preview and prepare ALL parts, **but don't render**. Code: `src/Overthink/` (comps `OT-`).
Process: research.md → script-beats.md (master) → story-review (review.md, hooks.txt) → voiceover → look sheet
(media/images/preview/) → build chapter by chapter + stills checks → package → (render: NOT YET, user's instruction).

## ▶ NEW SESSION — paste this prompt (run Claude Code from `Remotion/exp_vids/`)
```
Continue exp_vids Story 12 "What Overthinking Does to Your Brain".
Read exp_vids/CLAUDE.md, then Stories/12 WhatOverthinkingDoesToYourBrain/plan.md (start at "RESUME HERE").
Everything is prepared (research, script, VO, look sheet, all 8 parts coded + stills-checked, Package.md,
8K thumbnails, community cards) but NOTHING is rendered yet.
Open questions for me first: (1) keep the 13 Flow "place" inserts in the film (ai-content: yes) or drop them?
(2) add a music bed or keep voice + SFX only? (3) any look changes from media/images/preview/?
Then: SFX loudness check against the voice (audio render of OT-Full in chunks), the 0.2 s motion/overlap QA,
and the 4K part loop OT-Part1 → OT-Part8 (QC each part, 5-min GPU rest), then join with a 2 s fade.
Commit only when I ask.
```

## Open items (in order)
1. **User decisions** — Flow inserts in the film (yes/no), music bed (yes/no), any change to the look sheet
   (`media/images/preview/Cast.png`, `Close.png`, `set-0…9.png`; not explicitly OK'd — built because the user asked
   for all parts prepared).
2. **SFX loudness vs voice** — render the audio only (`npx remotion render OT-Full … --codec=wav` in ~10-min chunks,
   `--frames=a-b`), measure each cue (400 ms RMS): bells/chimes ≥ 18 dB under the voice, other cues ≥ 10 dB; lower the
   `gain` of any loud cue in the chapter file. Pattern: `Stories/10 …/scripts/dump-cues.tsx` + `sfx-levels.py`.
3. **SFX density** — 416 cues = one per 2.8 s (channel likes 1.5–2 s); add cues on camera moves / pops if the user wants.
4. **Motion/overlap QA** (memory motion-overlap-qa): frame strips around the transitions, skits, the bell montage,
   the knotting tree, Loop climbing off the wheel.
5. **4K part loop** + join (below) → ffprobe + ebur128 + whole-film frame check on the final file.
6. Shorts (only if the user asks) · commit (only when asked; code + docs, never media).

## File map
- Story folder: `script-beats.md` (master) → `scripts/gen-scripts.py` → `voiceover script.txt`, `skits.txt`,
  `Story Script.txt`; `research.md`, `review.md`, `hooks.txt`, `beats.tsv`, `voiceover.json/.srt`, `Package.md`,
  `prompts.txt` (the 20 Flow prompts, all made), `archive-list.tsv`.
- Scripts: `scripts/build-vo.py` (`--redo segN skitN`), `scripts/vo-check.py` (VO gate + beats.tsv),
  `scripts/check-sfx.tsx` (`npx tsx …` from exp_vids/), `scripts/tile.py` (contact sheets).
- Media: `media/audio/voiceover.wav` (+ `vo-parts/`), `media/images/{preview,archive,flow,thumbnails,community-post}/`.
- Code `src/Overthink/`: `hook.tsx`, `ch1.tsx`…`ch8.tsx` (one file per chapter; header comment lists every scene),
  `inserts.tsx` (Flow place cards), `compositions.tsx` (PART_ENDS, SFX filler), `sfx.ts`, `voice.ts`, `entry.tsx`
  (OT- comps only, for fast stills), `preview.tsx` (look sheet), `thumbs.tsx` + `thumbs-entry.tsx`;
  `lib/` = cast (Noah, Loop, Dana, Guard, WhiteBear, HeartGuy, NoahLying), sets (Flat, Headroom, MindLab, LabBays,
  DanaOffice, ParkRoad, Glow, SeatChair), kit (ClockBanner, NightStrip, BigNum, Tally, Bars, Cycle, VsPanels, Sticky,
  Src ≥ 30 px, BrainSide, ToolCard, PhoneBig, WordPill), scene (mkScene, Inset, skit speaker bounce), LoopBrain, plus
  copies of Story 10's bits/host/places/transitions/ui/view/words.
- Public (hard links): `public/audio/overthink-voice.wav`, `public/overthink/` (dostoevsky.jpg, loma_prieta.jpg),
  `public/overthink/flow/` (f09–f20, thumb8), `public/overthink/thumbs/`.
- Stills: `npx remotion bundle src/Overthink/entry.tsx --out-dir=<tmp>` →
  `SCALE=0.5 OFFSET=0 node scripts/stills.cjs <tmp> OT-Full <dir> t1 t2 …` →
  `python -X utf8 "Stories/12 WhatOverthinkingDoesToYourBrain/scripts/tile.py" <dir>`.

## ▶ RESUME HERE — STATUS 2026-11-20 (session 1): EVERYTHING PREPARED, NOTHING RENDERED
Next step when the user says go: the 4K part loop (memory quill-4k-part-loop / gpu-cooldown-between-parts), from exp_vids/:
`node ../tools/render-parts.mjs OT-Part1 "Stories/12 WhatOverthinkingDoesToYourBrain/media/videos/parts/part01-4K.mp4" --4k`
→ QC (ffprobe 3840×2160 30 fps + loudness ≈ −23/−24 LUFS + frames every 3 s + both sides of the join) → 5 min GPU rest →
OT-Part2 … OT-Part8 → join (pattern `Stories/10 …/renders/join-full.sh`: full audio from OT-Full in ~10-min chunks, concat
parts `-c:v copy`, 2 s fade at the end) → `media/videos/What Overthinking Does to Your Brain - FULL-4K.mp4` (the name
Package.md expects). Still open before/at render: **SFX loudness vs voice** (needs the audio render: bells/chimes ≥ 18 dB
under the voice, other cues ≥ 10 dB — `Stories/10 …/scripts/sfx-levels.py` pattern) and the 0.2 s motion/overlap QA.

## Decisions (made without stopping, per the no-approval-stops rule)
- Length 19:37 + 2.5 s tail (2,859 narrator words + 7 skits): between the channel's 10–15 min rule and the 30–40 min films
  of Stories 09–11; more minutes would have needed unverified material.
- Spine: one night, hour by hour (10:47 PM text "Can we talk tomorrow?" → 9:00 AM meeting: she offers him the pitch).
- Cast: NOAH (new lead: cobalt shirt, curly dark hair, no beard), LOOP (his lavender brain, hamster wheel), DANA (boss),
  the GUARD (ironic monitor), the white bear, the heart in a tie; named scientists as figures with name tags; host Trump.
- Sets (own): Noah's flat (living · bedroom · kitchen; evening/night/dawn), the Head Room (projector, wheel, eye windows,
  UNFINISHED cabinet, worry desk), Trump's Mind Lab (board, gilt frame, scanner), four Lab Bays, Dana's office, park/road.
- Voices: narrator Andrew HD; skits NOAH = Adam HD, BRAIN = Tyler HD +6 %. No music bed (channel rule) — ask the user.
- Archive: Dostoevsky (Perov 1872, PD) + Loma Prieta 1989 (USGS, CC0) → `media/images/archive/credits.tsv`. No free
  photos of Raichle / Wegner / Nolen-Hoeksema → name tags.
- Flow (user: "put all possible prompts at once", 20 made 2026-11-20): cleaned with `tools/gemini-dewm.py --flow` →
  `media/images/flow/` (thumb1–8 + f09–f20). Film: 13 "place" inserts (`src/Overthink/inserts.tsx`, ~3 s framed cards,
  "Illustration · AI image") → package `ai-content: yes`. Originals still in `Downloads/DevKathaHQ/12 …` (user may delete
  them); extension reset + `story_data.js` restored.

## Done
- ✅ research.md (24 studies, web-checked 2026-11-20; "left out on purpose" list) · ✅ script-beats.md → gen-scripts.py
- ✅ review.md: 75 → 88.7; hook 87 STRONG ("You could lose a night to four words from your boss…")
- ✅ Voiceover 19:37 (1176.68 s), narrator 157 wpm, −23.8 LUFS, peak −1.8 dBFS; `scripts/vo-check.py` → VO GATE PASS
  (0 zero-length words; Adam HD dropped NOAH's line-final words → line rephrased + re-recorded; clip tails silent; one
  1.21 s pause inside skit 3 kept). Hard links `public/audio/overthink-voice.wav`, `src/Overthink/lib/voiceover.json`.
- ✅ Look sheet `media/images/preview/` (Cast, Close, set-0…9; fixes: bleed, glows, seat/table heights, beard, heart legs).
- ✅ All 8 chapters coded (hook.tsx, ch1–ch8.tsx + inserts.tsx); OT_COMPS registered in `src/Root.tsx` (OT-Part1…8, OT-Full).
  tsc + eslint clean. Parts (compositions.tsx PART_ENDS, cut in pauses):
  | Part | Window (s) | Content |
  |---|---|---|
  | 1 | 0 – 150.4 | hook, turn, Ch 1 DMN + Killingsworth |
  | 2 | 150.4 – 307.0 | Wilson 2014, skit 1, Ch 2 bear / guard / Masicampo |
  | 3 | 307.0 – 466.9 | Wells, Borkovec, skit 2, Ch 3 body, skit 3 |
  | 4 | 466.9 – 616.0 | Ch 4 sleep, skit 4, Ch 5 jam |
  | 5 | 616.0 – 766.8 | posters, choking, maximizers, Lyubomirsky, skit 5, Ch 6 start |
  | 6 | 766.8 – 931.7 | Loma Prieta, brooding/reflection, DMN–sgPFC, skit 6, tool 1 |
  | 7 | 931.7 – 1080.3 | tools 2–6, skit 7 |
  | 8 | 1080.3 – 1179.2 | the meeting, 91.4 %, recap, close |
- ✅ Stills: whole film every 2.5–3 s (0.5 scale), every finding fixed, then a 40-still re-check of the fixed moments
  (incl. inserts, chairs, caps, sleeping Loop): clean. Tool: `scripts/tile.py`.
- ✅ SFX: 416 cues (one per 2.8 s; incl. a sentence/clause-start filler of pop-small/click), `scripts/check-sfx.tsx` →
  variety OK, heavy cues spaced ≥ 30 s. New SFX family: `public/sfx/deskbell, deskbell1, deskbell2` (synth.py ding,
  matched to ding; SfxName updated; hard-linked into category/06-everyday-objects).
- ✅ Package.md (5 title+thumbnail pairs, description 4,044 chars, 7 timestamps, research, credits, tags 321 chars,
  pinned comment, 20 comments + 20 replies, community post + poll, notes) · ✅ thumbnails `media/images/thumbnails/
  thumb1–5-8K.png` (7680×4320) · ✅ community cards `media/images/community-post/card1–4.png` (2160²).
- NOT done (user's instruction): any video render. Shorts not made (not asked). Not committed (commit when asked).
