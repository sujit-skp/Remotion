"""SFX loudness vs the voice (user rule 2026-10-29): each cue's loudest 400 ms RMS (file level × gain) against the
voice's speech RMS. Bells/chimes/shimmers ≥ 18 dB under, other SFX ≥ 10 dB under.

  npx tsx "Stories/12 …/scripts/dump-cues.tsx" > cues.json
  py -3.11 -X utf8 "Stories/12 …/scripts/sfx-levels.py" cues.json      (from BazingaReality/)
"""
import json, re, subprocess, sys
import numpy as np

STORY = "Stories/12 WhatOverthinkingDoesToYourBrain"
BELLS = ("ding", "sparkle-twinkle", "heavenly-shimmer", "dingdong", "cash-register", "divine-hit", "singing-bowl", "temple-bell", "gong")
SR = 16000
# playback trims in ExtremeWealth/lib/sfx.tsx FILE_LEVEL (un-mixed files) count too
_fl = re.search(r"FILE_LEVEL[^=]*=\s*\{([^}]*)\}", open("src/ExtremeWealth/lib/sfx.tsx", encoding="utf8").read()).group(1)
FILE_LEVEL = {k: float(v) for k, v in re.findall(r'"([^"]+)":\s*([0-9.]+)', _fl)}

def load(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32)

def rms_db(x):
    return 20 * np.log10(max(1e-9, float(np.sqrt(np.mean(x * x)))))

voice = load(f"{STORY}/media/audio/voiceover.wav")
win = int(0.4 * SR)
frames = voice[: len(voice) // win * win].reshape(-1, win)
levels = np.array([rms_db(f) for f in frames])
speech = levels[levels > levels.max() - 30]
v = 20 * np.log10(np.mean(10 ** (speech / 20)))
print(f"voice speech RMS {v:.1f} dB")
bad = 0
seen = {}
for c in json.load(open(sys.argv[1], encoding="utf8")):
    name = c["name"]
    if name not in seen:
        x = load(f"public/sfx/{name}.mp3")[: int(c.get("len", 2.2) * SR)]
        seen[name] = max(rms_db(x[i : i + win]) for i in range(0, max(1, len(x) - win + 1), win // 4)) if len(x) >= win else rms_db(x)
    lvl = seen[name] + 20 * np.log10(c.get("gain", 1) * FILE_LEVEL.get(name, 1))
    need = 18 if name.startswith(BELLS) else 10
    under = v - lvl
    flag = "" if under >= need else "  <-- TOO LOUD"
    bad += bool(flag)
    print(f"{c['at']:7.2f}  {name:24s} {lvl:6.1f} dB  {under:5.1f} under (need {need}){flag}")
print("OK" if not bad else f"{bad} cue(s) too loud")
