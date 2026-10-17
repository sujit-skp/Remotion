"""Write a story's music plan (one mood per section, in video time) and render its music.mp3.

    py -3.11 DevKathaHQ/tools/music_plan.py "DevKathaHQ/Stories/<story>"           plan + render
    py -3.11 DevKathaHQ/tools/music_plan.py "DevKathaHQ/Stories/<story>" --plan-only

Moods come from the "# section | mood=…" lines in scenes.txt (via scenes.json). Times follow src/Katha/timeline.ts —
keep INTRO / TITLE_HOLD / END_HOLD in sync with it. Each new mood starts 1.5 s before its section so the crossfade lands on the cut.
"""
import json
import os
import subprocess
import sys
from pathlib import Path

INTRO, TITLE_HOLD, END_HOLD = 1.5, 3.6, 4.0  # = src/Katha/timeline.ts

story = Path(sys.argv[1]).resolve()
sc = json.loads((story / "scenes.json").read_text(encoding="utf-8"))
vo = json.loads((story / "voiceover.json").read_text(encoding="utf-8"))
title = next((s for s in sc["scenes"] if s["title"]), None)
cut = vo["sections"][title["n"] - 1]["end"] if title else None
video = lambda t: t + INTRO + (TITLE_HOLD if cut is not None and t >= cut - 1e-6 else 0)

segs = []
for i, s in enumerate(sc["scenes"]):
    if i == 0 or sc["scenes"][i - 1]["section"] != s["section"]:
        start = 0 if i == 0 else max(0, video(vo["sections"][i]["start"]) - 1.5)
        segs.append({"start": round(start, 2), "mood": sc["sections"][s["section"]]["mood"]})
plan = {"key": 2, "duration": round(video(vo["duration"]) + END_HOLD, 2), "segments": segs}
(story / "music-plan.json").write_text(json.dumps(plan, indent=1), encoding="utf-8")
print(f"music-plan.json: {plan['duration']} s, {len(segs)} segments")
if "--plan-only" not in sys.argv:
    tool = Path(__file__).resolve().parents[2] / "tools" / "kathamusic.py"
    env = {**os.environ, "PYTHONIOENCODING": "utf-8"}  # the story folder name is Hindi
    (story / "media" / "audio").mkdir(parents=True, exist_ok=True)
    subprocess.run([sys.executable, str(tool), "--plan", str(story / "music-plan.json"), "--out", str(story / "media" / "audio" / "music.mp3")], check=True, env=env)
