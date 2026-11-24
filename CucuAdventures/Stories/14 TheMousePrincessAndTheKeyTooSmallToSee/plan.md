# Story 14 — The Mouse Princess and the Key Too Small to See (paper pop-up film)

Made the Story 13 way (`popup/milo` template). The user started it on 2026-11-24 at 13:43 and went out for 4–5 hours ("finish the film"), so the two WAIT points (script OK, look OK) were taken as given; the script, look sheets and 720p film are kept for review.

## STATUS (2026-11-24 17:18): DELIVERED — `media/videos/MousePrincessKey-4K.mp4` (5:15, 315.3 s, 3840×2160, 9457/9457 frames), film QC PASS (−14.4 LUFS, −1.8 dBTP, music+SFX 19.9 dB under the voice). Package.md + branded 4K thumbnails A/B done. Not committed (waiting for the user).
Known small things left as they are: the cold open's nursery → hall change and line 4's hall → nursery are cuts (a glide there swung past the page); the stairs move at line 54 passes close to the breakfast table; Dot stands near the right edge in the cushion scenes (inside the frame, QA 0).

## Film
- Code: `popup/dot/` (main.js set + choreography + camera + signs + sound events, art.js rigged cast + set, hud.js speakers DOT / GRANDFATHER / GUARD); cast/poses/set sheets `popup/dot-cast/` (`?res=1.0001` poses, `?res=1.0002` set).
- Voiceover 4:12 (74 lines; narrator Andrew HD, Dot = Ana, Grandfather = Ryan en-GB, Guard = Guy; rate 0, no sad style). Film 315.22 s (`timeline.py --gap .8,1.5 --tail 4.4`, holds in `popup/dot/holds.json`). Music: `kidsmusic.py --seconds 325 --bpm 92 --key 7 --seed 14` (own bed). Mix: `MUSIC_GAIN=.08`.
- Parts: 0–105, 105–210, 210–315.22 s (3150 + 3150 + 3157 = 9457 frames). Output `media/videos/MousePrincessKey-4K.mp4`.

## Set (one spread + a page turn)
- The palace cut away like a doll's house (`A.palace()`, back card z .05): downstairs the breakfast hall wall (arched windows, the King's portrait); upstairs the nursery (starry wallpaper, round window, toy shelf, crib, clockwork moon on a music box, rocking horse), the partition wall with the nursery door (swinging piece), the landing, and the grand staircase down to the right. The upstairs floor is a wooden shelf (box) on the palace card.
- Hall floor (ground page): pink checker tiles, the red carpet (soft), the blue rug (the whisker), the toy railway oval round the tea table and under the breakfast table. Pop-ups: tea table + silver tray (3 cups, the scratched spoon), breakfast table, velvet cushion, wooden step, plants, lamp.
- Evening and night = light changes on the same set; the next morning = a page turn (`TM`, holds.json `"68": 3.6`).
- The key's journey is shown (kids can follow it): locksmith's paw → tray (ting) → spoon → flour wagon of the toy train (soft puff); the train laps until it stops beside the tray after the jingle; Dot rolls the wagon to the cushion; the flour hill has teeth; up the stairs into the lock; then on a hook with a red ribbon.

## Notes
- Cast drawn in code as rigged puppets (one mouse rig, outfits per character), Character/V2 PNGs used only as reference: Princess Dot (lilac gown, crown, satin slippers), the King (red robe, ermine), the Locksmith (green shirt, apron with the blue-stitched pocket, key ring), the Tallest Guard (blue cap + tunic), Grandfather (glasses, long silver whiskers, mustard cardigan), the Royal Baby (yellow romper, bib), the Rocking Horse (seasick → sleepy).
- Join-in signs (not spoken): Tap cloth, wood, a spoon! · Trace the milk trail! · Eyes down to the floor! · Tap fast… freeze! · Turn the key slowly! · Tell the key's journey!
- Engine changes this film made (shared, careful): `mix.py` got two sound types (`jingle`, `musicbox` = the clockwork lullaby with a tempo ramp). Film-only rules in `popup/dot/main.js`: keepOnPage never puts the camera under the page; a glide that would swing off the page stays a cut; the wagon draws over the engine (polygon offset) where the two cars meet.

## Time log (2026-11-24, from real clock times)
| Step | From → to | Minutes |
|---|---|---|
| Read rules + Story 13 template + refs | 13:43 → 13:45 | 2 |
| Story review (hooks scored, review.md, Story Script.txt) | 13:45 → 13:45 | (with the above) |
| Voiceover (cast.mjs, 74 lines) + pace check | 13:45 → 13:47 | 2 |
| Timeline + own music bed | 13:47 → 13:50 | 3 |
| Read engine + Milo code; art.js rigged cast + set; cast / poses / set sheets | 13:50 → 14:02 | 12 |
| main.js (set, choreography, camera, signs, sound events) + page load | 14:02 → 14:10 | 8 |
| QA rounds 1–5 (64 → 0 issues): z-depths, front-of-page staging moved back ~3 cm, camera never under the page, off-page glides kept as cuts, headroom for signs/bubbles | 14:10 → 15:02 | 52 |
| Stills every 1.5 s (211) looked at → staging fixes (baby in front of the crib, locksmith/grandfather spots, guard leaves before the evening, hall figures out of the picture upstairs, ribbon hook beside the door) | 14:53 → 15:14 | 21 |
| Second stills pass found Grandfather's shots framed on the bare wall (keepOnPage fallback) → new QA checks SPEAKER OFF SCREEN + EMPTY FRAME; cushion scene moved toward the centre; QA rounds → 0 | 15:14 → 16:05 | 51 |
| Stills of the changed stretch looked at; events + mix (music −30.3 dB under the voice in speech, −23.1 dB between lines; loudest effect −12 dB) | 16:05 → 16:10 | 5 |
| 720p round 1 (264 / 271 / 189 s per part; part 1 mix 17.2 dB → FAIL) | 16:09 → 16:23 | 14 |
| Speed fix (tail sway stepped at 5 fps: every mouse was redrawn every frame) + QA 0 | 16:23 → 16:31 | 8 |
| 720p round 2 (79 / 79 / 69 s per part) + remix (SFX_UNDER=6, MUSIC_GAIN=.06; music box 25 dB under) → all 3 PASS (18.5 / 19.8 / 21.6 dB) | 16:31 → 16:41 | 10 |
| Joined 720p looked at: 1 frame/s (11 sheets) + 0.1 s strips across 56 shot changes (7 sheets) — clean | 16:41 → 16:49 | 8 |
| 4K run-final.sh: part 1 599 s, part 2 608 s, part 3 443 s, QC PASS each; join + film QC PASS | 16:43 → 17:16 | 33 |
| Film QC sheet + final 4K stills looked at; 720p copies, parts, per-part QC/logs and thumbnail sources deleted; look sheets re-rendered | 17:16 → 17:18 | 2 |
| **Total** | 13:43 → 17:18 | **~215 (3 h 35 min)** |

Where the time went: QA + stills rounds ~2 h (staging near the page edges; see "SPEED" in CucuAdventures/CLAUDE.md for the rules that prevent it next time).
