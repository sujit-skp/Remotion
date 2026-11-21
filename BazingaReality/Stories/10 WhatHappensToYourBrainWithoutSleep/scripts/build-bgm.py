"""Story 10 background music (copied from Story 09): the three docmusic loops laid out along the film by bgm-zones.txt -> one track.

    py -3.11 -X utf8 scripts/build-bgm.py          (re-run after the voiceover or the zones change)

Each zone starts ~0.8 s before its phrase and crossfades over 2.5 s; skits (voiceover.json `skits`) fade to
silence (0.4 s) and back; the end fades over 4 s. No ducking here: Remotion ducks the track under the voice
(src/NoSleep/music.tsx). Output: media/audio/bgm/bgm-full.wav (48 kHz stereo), hard-linked to
BazingaReality/public/audio/nosleep-bgm.wav.
"""
import json, os, re, wave
from pathlib import Path

import numpy as np

STORY = Path(__file__).resolve().parents[1]
EXP = STORY.parents[1]
SR = 48000
LEAD, XF, SKIT_F, TAIL = 0.8, 2.5, 0.4, 4.0

vo = json.loads((STORY / "voiceover.json").read_text(encoding="utf8"))
words = vo["words"]
total = vo["duration"] + 3.0
norm = lambda s: [t for t in re.split(r"[^a-z0-9]+", s.lower().replace("’", "").replace("'", "")) if t]
toks = [(t, i) for i, w in enumerate(words) for t in norm(w["word"])]

def find(phrase, after):
    want = norm(phrase)
    for k in range(len(toks) - len(want) + 1):
        if words[toks[k][1]]["start"] < after:
            continue
        if [toks[k + j][0] for j in range(len(want))] == want:
            return words[toks[k][1]]["start"]
    raise SystemExit(f"bgm-zones: phrase not found after {after:.1f}s: {phrase!r}")

zones, t = [], 0.0
for line in (STORY / "bgm-zones.txt").read_text(encoding="utf8").splitlines():
    if not line.strip() or line.startswith("#"):
        continue
    phrase, mood = [x.strip() for x in line.split("|")]
    t = find(phrase, t)
    zones.append((max(0.0, t - LEAD) if zones else 0.0, mood))

def load(mood):
    with wave.open(str(STORY / "media" / "audio" / "bgm" / f"{mood}.wav"), "rb") as w:
        return np.frombuffer(w.readframes(w.getnframes()), "<i2").reshape(-1, 2).astype(np.float32) / 32768

n = int(total * SR)
tt = np.arange(n) / SR
out = np.zeros((n, 2), np.float32)
for mood in ("drone", "pulse", "cello"):
    loop = load(mood)
    weight = np.zeros(n, np.float32)
    for k, (z0, m) in enumerate(zones):
        z1 = zones[k + 1][0] if k + 1 < len(zones) else total
        if m != mood:
            continue
        a = np.clip((tt - z0) / XF + (1 if k == 0 else 0), 0, 1)        # fade in (none at the very start)
        b = np.clip((z1 + XF - tt) / XF, 0, 1) if k + 1 < len(zones) else 1  # fade out into the next zone
        weight = np.maximum(weight, np.where((tt >= z0) & (tt < z1 + XF), a * b, 0))
    if weight.max() == 0:
        continue
    reps = -(-n // len(loop))
    out += np.tile(loop, (reps, 1))[:n] * weight[:, None]

gate = np.ones(n, np.float32)
for s in vo.get("skits", []):
    gate = np.minimum(gate, np.clip(np.maximum(s["start"] - tt, tt - s["end"]) / SKIT_F, 0, 1))
gate *= np.clip((total - tt) / TAIL, 0, 1) * np.clip(tt / 1.0, 0, 1)
out *= gate[:, None]

dst = STORY / "media" / "audio" / "bgm" / "bgm-full.wav"
with wave.open(str(dst), "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(out, -1, 1) * 32767).astype("<i2").tobytes())
link = EXP / "public" / "audio" / "nosleep-bgm.wav"
link.parent.mkdir(parents=True, exist_ok=True)
if link.exists():
    link.unlink()
os.link(dst, link)
print(f"{dst.name}: {total/60:.2f} min, {len(zones)} zones, {len(vo.get('skits', []))} skits muted -> {link}")
for z0, m in zones:
    print(f"  {int(z0//60)}:{z0%60:05.2f}  {m}")
