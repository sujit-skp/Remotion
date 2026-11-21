# The Pumpkin Who Couldn't Scare Anyone! — 3D Blender Short (30 s, 9:16)

Status 2026-10-30: v1 rendered, then a "shiny" look pass (bloom, DOF, glossy skin) was stopped at 233/720 frames — user did not like the stills.
All media deleted at the user's request (videos, frames, audio, vo-cache). The .blend still has the shiny-pass settings. Waiting for the user's direction.

Pipeline
- Scene: pumpkin_short.blend (Blender 5.2, EEVEE, 32 samples, Standard view, exposure -0.25). ~0.9 s/frame on the RTX 3050.
- Voice: `node tools/cast.mjs "Blender3D/PumpkinCantScare/Story Script.txt"` (Aria narrator, Jason +12 Pip, Ana ghost, Maisie bat; all rate 0)
  → move voiceover.wav to media/audio/.
- Music: `python -X utf8 tools/kidsmusic.py --seconds 31 --bpm 120 --key 2 --seed 31 --out media/audio/music.mp3` (120 bpm = dance beat every 12 frames).
- Mix: `python -X utf8 scripts/mix.py` (SFX from BazingaReality/public/sfx/norm, auto-levelled 13/16/19 dB under the voice, -14 LUFS).
- Render: `blender -b pumpkin_short.blend -o "//media/videos/frames/f_####" -F JPEG -s 1 -e 720 -a`, then ffmpeg (x264 crf 16 + mix.wav).
  Re-render only the changed frame range; delete frames after the MP4 is verified.

Scene map (frames): 1–197 mirror practice (porch, x=-4.5) · 198–203 whip pan · 203–240 BOO at cauldron (x=0) ·
240–346 ghost laughs · 346–519 sad + hug · 519–561 biggest smile · 562–590 crane swoop · 590–720 party (x=4.5).
Rig notes: each character = Root (travel) → BodyCtrl (squash/tilt; drivers on delta_* for float/breath) → face parts.
Mouths are shape keys (Boo, Frown, Scary, Laugh) keyed per frame from voiceover.json word timings.
Purple buddy (BuddyPlum) is hidden: no room for a 5th character in 9:16 without overlaps.
