#!/usr/bin/env bash
# Story 15 neon laps (copied from Story 14) (copied from Story 12) (user, 2026-11-21: one slow lap per scene, a different prop each time). Run from BazingaReality/ after any
# change to which shot plays when. Two quick scans of SF-Full (0.1 scale, one frame per 0.5 s, {"neonScan":true}):
#   1. NeonCam logs "NEONSHOT t shot"  → each shot's on-screen windows;
#   2. NeonGroup logs "NEONSCENES shot [...]" → per scene, the start times at which each prop's lap stays fully on screen;
# then this script picks the laps film-wide (one per scene, never the same prop as the lap before, ≥ 3 s apart, the
# biggest prop on screen first) → src/Teeth/lib/neon-shots.json {windows, laps}.
set -e
SRC="${SRC:-src}"   # SRC=.snap/src scans a frozen snapshot
OUT=$SRC/Teeth/lib/neon-shots.json
TMP="${TEMP:-/tmp}/nb-neon-scan"
mkdir -p "$TMP"
scan() { npx remotion render "$SRC/Teeth/entry.tsx" NB-Full "$TMP/scan.mp4" --props='{"neonScan":true}' --every-nth-frame=15 \
  --scale=0.1 --muted --image-format=jpeg --log=verbose 2>&1 | grep -a "Tab .*$1" | sed 's/\x1b\[[0-9;]*m//g' > "$TMP/$1.log" || true; }
echo '{"windows":{},"laps":{}}' > "$OUT"
scan NEONSHOT
python -X utf8 - "$TMP/NEONSHOT.log" "$OUT" <<'PY'
import json, re, sys
seen = {}
for line in open(sys.argv[1], encoding="utf8", errors="ignore"):
    m = re.search(r"NEONSHOT ([0-9.]+) (\w+)", line)
    if m:
        seen.setdefault(m.group(2), set()).add(round(float(m.group(1)), 2))
win = {}
for sid, ts in seen.items():
    ts = sorted(ts); w = []; a = b = ts[0]
    for t in ts[1:]:
        if t - b > 0.75:
            w.append([a, round(b + 0.25, 2)]); a = t
        b = t
    w.append([a, round(b + 0.25, 2)])
    win[sid] = w
json.dump({"windows": win, "laps": {}}, open(sys.argv[2], "w", encoding="utf8"))
print(f"pass 1: {len(win)} shots, {sum(len(v) for v in win.values())} on-screen windows")
PY
scan NEONSCENES
python -X utf8 - "$TMP/NEONSCENES.log" "$OUT" <<'PY'
import json, re, sys
data = json.load(open(sys.argv[2], encoding="utf8"))
scenes = {}
for line in open(sys.argv[1], encoding="utf8", errors="ignore"):
    m = re.search(r"NEONSCENES (\w+) (\[.*\])", line)
    if not m:
        continue
    for sc in json.loads(m.group(2)):
        scenes[(m.group(1), sc["s"])] = sc
laps, prev, free = {}, "", -1e9
for (sid, s), sc in sorted(scenes.items(), key=lambda kv: kv[0][1]):
    ok = [o for o in sc["opts"] if o["id"] != prev and o["t"] >= free + 3]
    if not ok:
        continue
    first = {}
    for o in sorted(ok, key=lambda o: o["t"]):
        first.setdefault(o["id"], o)          # each prop's earliest possible start in this scene
    pick = max(first.values(), key=lambda o: (o["size"], -o["t"]))
    laps.setdefault(sid, []).append([pick["t"], round(pick["t"] + pick["d"], 2), pick["id"]])
    prev, free = pick["id"], pick["t"] + pick["d"]
data["laps"] = laps
json.dump(data, open(sys.argv[2], "w", encoding="utf8"))
allL = sorted((l[0], l[1], l[2], sid) for sid, v in laps.items() for l in v)
for a, b, pid, sid in allL:
    print(f"  {a:7.1f}-{b:7.1f}  {pid:10s} ({sid})")
print(f"pass 2: {len(scenes)} scenes, {len(allL)} laps")
PY
rm -rf "$TMP"
