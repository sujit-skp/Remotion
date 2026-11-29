# The Girl Who Sailed in a Walnut Shell

When a crooked dollhouse roof floods the garden lawn, Nell sets sail in a walnut shell to rescue Millie the ladybird on a runaway kitchen spoon, using bath-time hand paddling, Millie's tablecloth signal from the top of the mast, and the heel of a spare shoe as a lever to reunite two lost froglets with Father Frog and bring every missing slipper, shoe, and spoon safely home.

## STATUS (2026-11-29 20:59): DELIVERED — media/videos/WalnutShell-4K.mp4 (5:58, 357.7 s, 3840x2160, 10729/10729 frames), film QC PASS
(-14.4 LUFS, -1.7 dBTP, music+SFX 21.6 dB under the voice). Package.md (checked) + 4K thumbnails A/B (small transparent logo).
Parts, 720p copies, per-part QC, logs and qa/ deleted. Not committed (waiting for the user).
User (19:45): "i am going out so finish the story dont wait" → no script/look approval stops this time; finished the Story 16 way.
Known, left as is: single-frame QA flags inside the page-turn (290.8 s) and book-close (349.4 s) overhead moves; spread B cast is
medium-size (boat + riders ~25–30 % of the frame) because the tall grass/wall set needs the wider framing; the spare-shoe lever
(lines 61–63) reads only lightly; thumbnail B shows a mouse that is not in the story (user art).

## Step times

| Step | Start | End | Minutes |
|---|---|---|---|
| Story review + script (Gemini 4m24s; Claude: hook rewritten 84-but-garbled → 75 STRONG, shoe/Mister Frog logic, merged line) | 19:43 | 19:49 | 6 |
| Voiceover (cast.mjs 75 lines, 4:49; Father Frog recast to en-GB-Ryan) + timeline (357.64 s, holds 27 s, --gap .8,1.5 --tail 4.4) + music (96 bpm, key 5, seed 17) + new croak/croak-small SFX | 19:49 | 19:53 | 4 |
| Cast + set art + look sheets (Gemini strong 19 min, in parallel with script/VO; 5 sheets in media/images/preview) | 19:43 | 20:02 | 19 |
| Package.md (Gemini fastHigh ~5 min, parallel) + Claude fact-check (gardener not a character, "doll captain", wave/root wording) ; 4K thumbs A/B + logo | 20:03 | 20:10 | |
| Staging main.js (Gemini strong 8m19s; 2 permission stops on reading BazingaReality/src first) | 20:03 | 20:13 | 10 |
| QA 58 → 0 (Claude): boat no longer floats mid-air (waits at the doorstep for lines 1–11), spread B boat moved back (z .155→.142) + framings retuned, WALL/DAND shots replaced by WIDE_B, Father Frog seat/hops/landing visible, signs/pointer/count-up moved, pot frames + spoon depths, bubble placement (speaker's own card ignored, up-tail, 10+ words wrap wide, logo corner), Millie stays on the mast through line 54 | 20:13 | 20:33 | 20 |
| Stills every 1.5 s (238) looked at, fixes re-checked | 20:24 | 20:33 | |
| Events + mix (croak/croak-small wired into mix.py; music -31.6 dB under speech, -24.4 between; loudest effect -18 dB) | 20:33 | 20:37 | 4 |
| 720p parts 1–3 (35–37 s each) + QC PASS ×3; contact sheets looked at → big hop cropped at the top → lower hop, line 54 WIDE_B, part 3 720p again PASS | 20:37 | 20:43 | 6 |
| 4K parts 1–3 (GPU wcvideo, 160/209/181 s) + QC PASS ×3 + join + film QC PASS + clean-up | 20:43 | 21:00 | 17 |
| **Total** | 19:43 | 21:00 | **77 (1 h 17 min)** |
