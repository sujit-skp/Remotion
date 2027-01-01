# 18.3 Eight Levels of Hallucination Your Brain Creates Without Drugs: plan

## CLOSED 2026-12-30 (user: "yes, do the cleanup and commit 18.3")
Film 4K 19:31, QC PASS; Package.md + 5 thumbnails. Parts, voiceover and per-part check files deleted (a re-render would need a new
voiceover; `voiceover.json` timings kept). Open: upload.

## RESUME HERE (2026-12-29, evening)
APPROVED by the user ("yes", 2026-12-29): look, hook, script. Voiceover done, film being built part by part (2-min GPU rest, one part ahead).
- VO: `media/audio/voiceover.wav` 19:29, 155 wpm, no dropouts; seg38 re-recorded ("but because" was swallowed); every segment checked with
  speech-to-text. Hard-linked to `public/audio/halluc-voice.wav` + `src/Halluc/lib/voiceover.json` (stray "<sub" removed from json + srt).
- Acts = parts (`src/Halluc/actN.tsx`, shared helpers `lib/stage.tsx`), planned cuts (s): 1 hook + climb 0-128.67 · 2 Level 1 -250.97 ·
  3 Level 2 -~370.6 · 4 Level 3 + McGill setup -~511.4 · 5 squirrels + Third Man -~631.5 · 6 Blanke -~741 · 7 Bonnet -~865 · 8 grief + voices
  -~988 · 9 Level 8 + outro -1168.6.
- Per part: `scripts/gate.sh N from to <bundle>` → look at stills, dives (`dive-strip.py`), qaN/flags → `renders/part.sh N <bundle>`.
  Live log: `renders/part-loop.status`.
- Lesson (Part 1): MaskedClip stills now mount per picture (`key={src}`); before, a swapped still could show the old picture.
- Stills notes: 15 has a faint star bottom-right (crop); 28 (marching eyeglasses) has no line any more; 11 is a US outlet; `tpj` credit is
  284 characters: shorten if shown; in set 7 re-check that no hand tip pokes out above the quilt.
- No community cards. Thumbnail 2 says "level 5" over the bedroom intruder, which is Level 2: fix at package time.
- ARCHIVE: `scripts/get-archive.py` → `media/images/archive/`, licences in `media/images/archival-credits.json` (re-run is safe).
  33 files, all looked at. Small, show them small: ganzfeld 216 px (reference only), crean 403 px, llanidloes 640 px, tpj 832 px.
  basalt-face is a microscope picture of basalt, say so. tpj has printed labels. shackleton is signed "Oct 1909" (not the 1916 trip).
  float-tank is modern, not the McGill cubicle. Llanidloes: check it is where Rees worked before showing it as his town.
  Nude nightmare paintings (Abildgaard, Schwimbeck) left out on purpose.
  No free photo found for: Donald Hebb, Woodburn Heron (not searched), Wolfgang Metzger, Nouchine Hadjikhani, W. Dewi Rees, Tanya
  Luhrmann → plain figures with name tags. Commons search was patchy, so one more look later is worth it.
- Ethan = the man on this story's thumbnails, DARK SLATE-GREY T-shirt (18.1 navy, 18.2 olive). Real people never go to Flow.

## Checked 2026-12-29: answers and sources are in review.md and prep-vo.py (list kept for reference)
- Hadjikhani 2009 (M170, face-like objects): I believe it was in NeuroReport, not NeuroImage. Check the journal and the 170 ms.
- Luhrmann 2014: as I recall, the people interviewed had a serious psychotic disorder. The script only says "people who heard voices": say it.
- "Controlled hallucination": the script says the phrase comes from Anil Seth. I believe it is older and he popularised it.
- McGill: "$20 a day", "almost none lasted more than 48–72 hours", and Heron's cinema line ("couldn't change the channel" sounds like TV).
- Rees 1971: number interviewed, 47 %, how many had told nobody, how many found it comforting ("vast majority").
- Blanke 2006 / 2014: left temporoparietal junction, the poses, the half-second delay, how many volunteers felt a presence.
- Shackleton: who said it and when; three men crossed South Georgia. "Guiding them" may be too strong.
- Lullin: 89 years old, 1760, cataracts. Metzger: 1930s; did his volunteers use a plain field without red light and noise?
- "Exploding head": the cause is a hypothesis, not settled. "Painless" is mostly true: check.
- Ganzfeld: not everybody sees something in ten minutes; "ten minutes" needs a source. The hook reads as instructions: add a line on
  a cool lamp and on skipping it with epilepsy or a history of psychosis (check the wording).
- The outro promises "our next two videos" (dreaming; eight levels of dark manipulation): match it to the real upload order.
- Thumbnail 2 says "NOT REAL · LEVEL 5" over a bedroom intruder, but in the script the intruder is Level 2 (sleep paralysis).
- 2026-12-29 21:14 Part 2 rendered. QC: only "join jump 1" flagged; checked frame by frame = camera gliding through the cut (false alarm). Part 3 (act3.tsx) written, first stills fixed.

## RESUME HERE (2026-12-29, user: "once part3 render+qc done, stop")
- Parts 1 + 2 rendered (Part 2 QC flagged a join jump: checked frame by frame, false alarm). Part 3 rendering, see renders/part-loop.status.
- Part 4 (src/Halluc/act4.tsx, 370.69-511.46 s) written + registered, code/SFX checks pass; NO stills looked at yet.
- Next, only when the user says go: bundle -> stills of Part 4 -> fixes -> scripts/gate.sh 4 370.64 511.46 <bundle> -> dive strip + join check -> renders/part.sh 4 <bundle>; write Part 5 while it renders.
- Part 5 opens with the dive into the goggles: GOG_OUT, GOG_KEYS, GOG_GATE, CubicleG (act4.tsx).

### Update (2026-12-29, after Part 3): STOPPED on the user's order
- Parts 1–3 rendered (`media/videos/parts/part01..03-4K.mp4`), 0:00–6:10 of 19:29. GPU rested, nothing running.
- Part 3 QC: 3590/3590 frames, 3840x2160, −24.4 LUFS, −5.0 dBTP, no black/freeze. "FAIL" only for the 2|3 join jump; rendered frames looked at, even zoom = false alarm (same at 1|2).
- Two whooshes in Part 3 sit under 10 dB below the voice (8.2 dB at 1:31.2, 9.1 dB at 1:06.4): lower them in the full audio before the join.
- NEXT (only when the user says continue): Part 4 (370.64–511.46): code written, tsc/eslint/SFX clean, NO stills looked at. Bundle → stills → gate 4 → dives + join check → `renders/part.sh 4 <bundle>`; write Part 5 while it renders.
- 2026-12-30: user said continue; Part 4 stills looked at and fixed (hands apart, sign readable, boards never empty, wall lines), gate 4 running. Full credits for the description: McGill = David Wilson from Oak Park, Illinois, USA / Wikimedia Commons / CC BY 2.0; TPJ = John A Beal PhD (LSU Health Sciences Center Shreveport), colouring User:DavoO, labels User:Was_a_bee / CC BY 2.5.
- 2026-12-30: Part 4 gate passed (dives + join 3|4 looked at, clean; flags = moving neon, false alarms); 4K render started. All dive whooshes in acts 2-5 now gain 0.78 (Part 3's two loud spots get fixed by the final audio). Part 5 (511.46-631.53) written in act5.tsx and registered: tsc/eslint/SFX clean, NO stills looked at yet. Part 6 opens with FOURTH_OUT / FOURTH_KEYS / FOURTH_GATE / RidgeH.
- Part 4 rendered 10:17, QC 4225/4225 frames, 3840x2160, -24.3 LUFS, -6.7 dBTP, 0 black/freeze; "FAIL" only for join 3|4: rendered frames looked at, even zoom = false alarm. Two 9.4/10.0 dB spots lowered in code for the final audio.
- Full credits (description): Shackleton = George Charles Beresford / Adam Cuerden / PD; Worsley = unknown author / PD; Crean = Frank Hurley / PD.
- 2026-12-30: Part 5 gate passed (flags = moving neon, captions over floor, sea/pier reaching the edges by design = false alarms), dives + join 4|5 clean; 4K render started 10:3x. Part 6 (act6.tsx, 631.53 -> ACT6_END) registered, code checks only, NO stills looked at yet.
- More credits: Blanke = EPFL-MEDIACOM / Wikimedia Commons / CC BY 4.0; EPFL campus = Philippe / CC BY-SA 4.0.
- Part 5 rendered 10:38, QC 3602/3602 frames, 3840x2160, -25.0 LUFS, -8.2 dBTP, 0 black/freeze; "FAIL" only for join 4|5: rendered frames looked at, even zoom = false alarm. Four spots 7.1-9.7 dB under the voice lowered in code for the final audio (re-measure in the film QC).
- 2026-12-30: Part 6 stills looked at and fixed, gate 6 passed (0 real flags), dives + join 5|6 clean; 4K render started. Part 7 being written (act7.tsx).
- Part 6 rendered 10:56, QC 3284/3284 frames, 3840x2160, -23.8 LUFS, -5.2 dBTP, 0 black/freeze; "FAIL" only for join 5|6: rendered frames looked at, even zoom = false alarm. Two spots (7.6/9.7 dB) lowered in code for the final audio. Part 7 stills round 1 looked at, fixes in. More full credits: Bonnet = Jens Juel / Wikimedia Commons / PD; Sacks = Luigi Novi / Wikimedia Commons / CC BY 3.0; Sacks (TED) = Erik Charlton / Wikimedia Commons / CC BY 2.0.
- 2026-12-30 11:07: Part 7 gate passed (0 real flags; painted house moved onto the hill afterwards and looked at), dives + join 6|7 clean; 4K render started. Part 8 (act8.tsx, 865.29 -> ACT8_END) written + registered, code checks only, NO stills looked at yet. Part 9 opens with STORY_OUT / STORY_KEYS / BOOK / StoryJ. flow-ts.py now reads public/flow/halluc (it still pointed at 18.2's folder) and stills 53-55 are in.
- Part 7 rendered 9 min, QC 3729/3729 frames, 3840x2160, -24.5 LUFS, -7.4 dBTP, 0 black/freeze, 0 loud spots; effects present (53 starts counted). "41.4 dB under" is only a cleaner measurement: this part starts exactly on a sound sample, the others leak some voice into the figure. "FAIL" only for join 6|7 (camera mid-zoom).
- 2026-12-30: Part 8 stills fixed (heads/tag clear of the glowing boards, hearts gateway instead of the thin banner), gate 8 passed (flags = moving neon, captions over the rug, false alarms), join 7|8 smooth, sheets + dive strip looked at; 4K render started. Next: Part 9 = act9.tsx (last part, FILM_COMPLETE=true, part.sh 9 <bundle> 1).
- Part 9 (act9.tsx, 988.00 -> 1171.17, the last part, FILM_COMPLETE=true) written + registered while Part 8 renders: code checks only, NO stills looked at yet.
- Part 8 rendered 8 min, QC 3681/3681 frames, 3840x2160, -24.1 LUFS, -5.5 dBTP, 0 black/freeze, 0 loud spots; "FAIL" only for join 7|8 (camera mid-zoom, rendered frames looked at). Part 9 stills round 1 looked at, fixes in and looked at; gate 9 running. Full credit: Seth = Carlos Figueroa Rojas / Wikimedia Commons / CC BY-SA 4.0.
- Part 9: gate 9 passed (first overlap run died on a network drop, rerun clean; flags = moving neon), all 11 sheets + dives + join 8|9 looked at. Fixed: "PREDICTIVE PROCESSING" caption moved after the zoom, brains in the Seth pair scene 1.2, balloon board dive goes through the red ball. 4K render started (part.sh 9 <bundle> 1). NEXT: QC → join (full-audio.sh, join-full.sh) → film QC → thumbnails + Package.md → clean-up.
- Part 9 rendered 13 min, QC 5495/5495 frames, 3840x2160, -24.2 LUFS, -7.0 dBTP, 0 black/freeze, 0 loud spots; "FAIL" only for join 8|9 (mid-zoom, 1080p join frames measured and looked at before the render). ALL 9 PARTS DONE. Package.md written; thumbnails FT183-1..3 in src/FlowThumbs, gemini2 corrected to LEVEL 2. NEXT: full-audio.sh <bundle> 9 → join-full.sh 9 → film QC → render thumbnails → clean-up.
- 2026-12-30 12:35: FILM FINAL: media/videos/Eight Levels of Hallucination Your Brain Creates Without Drugs - FULL-4K.mp4, 19:31, QC PASS (3840x2160, 35135/35135 frames, -24.2 LUFS, -5.0 dBTP, 0 black/freeze, 0 loud spots, music+SFX 42 dB under the voice). Joins (4 frames each side view) and the whole 3 s sheet looked at, clean. Thumbnails: 2 Gemini (gemini2 corrected to LEVEL 2) + 3 Flow 8K. Package.md done (5 titles 98/100, 8 DOIs matched on Crossref). OPEN: user watches; then delete parts/, voiceover, per-part QC/gate files; commit when asked; upload.

## Older title ideas (moved out of Package.md on 2027-01-01: one title per film)
1. 8 Levels of Hallucination Your Healthy Brain Can Create
2. Why 1 Late Sleep Switch Puts a Stranger in Your Room
3. How a 0.5-Second Delay Made Healthy People Feel a Ghost
4. Paid $20 a Day to Do Nothing, One Saw Marching Squirrels
5. In 2006, Doctors Switched On a Ghost in a Woman's Brain
recommended: 1

Title + thumbnail pairs (1 and 2 = the user's Gemini designs; 3–5 = the film's own Flow stills, src/FlowThumbs FT183-1…3):
| # | Title | Thumbnail | Thumbnail text | Score |
|---|---|---|---|---|
| 1 ⭐ | 8 Levels of Hallucination Your Healthy Brain Can Create | media/images/thumbnails/gemini1-10-minutes-no-drugs-4K.png | 10 MINUTES NO DRUGS — the ping-pong ball face | 98 |
| 2 | Why 1 Late Sleep Switch Puts a Stranger in Your Room | media/images/thumbnails/gemini2-not-real-level-2-4K.png | NOT REAL LEVEL 2 — the shadow in the doorway | 98 |
| 3 | How a 0.5-Second Delay Made Healthy People Feel a Ghost | media/images/thumbnails/flow1-whos-there-8K.png | WHO'S THERE? — the blindfold and the robot arm | 98 |
| 4 | Paid $20 a Day to Do Nothing, One Saw Marching Squirrels | media/images/thumbnails/flow2-not-there-8K.png | NOT THERE — the squirrel parade | 98 |
| 5 | In 2006, Doctors Switched On a Ghost in a Woman's Brain | media/images/thumbnails/flow3-it-copies-her-8K.png | IT COPIES HER — the shadow sitting behind her | 98 |

Not kept: "Your Brain Hallucinates in 10 Minutes. No Drugs Needed" (80, repeats the thumbnail), "8 Levels of Hallucination Your Brain Creates
Without Drugs" (80, same reason), "There Is Someone in Your Room. Your Brain Put Them There" (80), "They Paid Students $20 a Day to Do Nothing.
Then Came Squirrels" (80, too long), "Everything You See Is a Controlled Hallucination" (66), "Why You See a Shadow in Your Room at 3 AM"
(98, but the film never says 3 AM).
A/B: upload with pair 1 and use "Test & compare" with thumbnails 2 and 3.
