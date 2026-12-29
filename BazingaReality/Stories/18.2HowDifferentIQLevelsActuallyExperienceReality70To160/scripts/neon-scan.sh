#!/usr/bin/env bash
# Story 18.2 (copied from 17.3) neon laps (pattern: Story 15/14/12 neon-scan.sh; user 2026-11-21: one slow lap per scene, a different prop each
# time). Run from BazingaReality/ for ONE part before its render:
#     bash Stories/18.2HowDifferentIQLevelsActuallyExperienceReality70To160/scripts/neon-scan.sh <from s> <to s>
# Two quick passes over IQ-Full frames [from, to) at 0.1 scale, written as a JPEG SEQUENCE (no video encode — GPU-only
# rule; Chrome --gl=angle), with {"neonScan":true}: NeonCam logs "NEONSHOT t shot" → on-screen windows per shot;
# NeonGroup logs "NEONSCENES shot [...]" → per scene, the start times where each prop's lap stays fully on screen.
# The result is MERGED into src/IQLevels/lib/neon-shots.json: windows/laps outside [from, to) are kept as they are, so laps of
# rendered parts never move. Story 17 has laps from Part 1 on (user, 2026-12-09: "add neon in part1 too").
# Each pass bundles src/IQLevels/entry.tsx itself (pass 2 needs the windows pass 1 just wrote); re-bundle for stills/render after.
set -e
FROM=$1; TO=$2
OUT=src/IQLevels/lib/neon-shots.json
LOGS=Stories/18.2HowDifferentIQLevelsActuallyExperienceReality70To160/renders/neon-scan
mkdir -p "$LOGS"
F0=$(python -c "print(int(round($FROM*30)))"); F1=$(python -c "print(int(round($TO*30))-1)")
scan() { npx remotion render src/IQLevels/entry.tsx IQ-Full "$LOGS/frames-$1" --sequence --image-format=jpeg --frames=$F0-$F1 --every-nth-frame=15 \
  --scale=0.1 --gl=angle --concurrency=3 --props='{"neonScan":true}' --log=verbose > "$LOGS/$1.raw.log" 2>&1 || true
  grep -a "$1" "$LOGS/$1.raw.log" | sed 's/\x1b\[[0-9;]*m//g' > "$LOGS/$1.log" || true; }
scan NEONSHOT
python -X utf8 - "$LOGS/NEONSHOT.log" "$OUT" "$FROM" "$TO" <<'PY'
import json, re, sys
log, out, a0, a1 = sys.argv[1], sys.argv[2], float(sys.argv[3]), float(sys.argv[4])
data = json.load(open(out, encoding="utf8"))
seen = {}
for line in open(log, encoding="utf8", errors="ignore"):
    m = re.search(r"NEONSHOT ([0-9.]+) ([\w-]+)", line)
    if m and a0 <= float(m.group(1)) < a1:
        seen.setdefault(m.group(2), set()).add(round(float(m.group(1)), 2))
win = {sid: [w for w in ws if not (w[0] < a1 and w[1] > a0)] for sid, ws in data.get("windows", {}).items()}
for sid, ts in seen.items():
    ts = sorted(ts); w = []; a = b = ts[0]
    for t in ts[1:]:
        if t - b > 0.75:
            w.append([a, round(b + 0.25, 2)]); a = t
        b = t
    w.append([a, round(b + 0.25, 2)])
    win.setdefault(sid, []).extend(w)
data["windows"] = win
json.dump(data, open(out, "w", encoding="utf8"))
print(f"pass 1: {len(seen)} shots on screen in [{a0}, {a1})")
PY
scan NEONSCENES
python -X utf8 - "$LOGS/NEONSCENES.log" "$OUT" "$FROM" "$TO" <<'PY'
import json, re, sys
log, out, a0, a1 = sys.argv[1], sys.argv[2], float(sys.argv[3]), float(sys.argv[4])
PART1_END = 0.0  # Story 17.1: neon in Part 1 too (user, 2026-12-09)
data = json.load(open(out, encoding="utf8"))
scenes = {}
for line in open(log, encoding="utf8", errors="ignore"):
    m = re.search(r"NEONSCENES ([\w-]+) (\[.*\])", line)
    if not m:
        continue
    raw = m.group(2)
    for fix in ("", "}]", "]}]"):  # Chrome sometimes cuts the line's last brackets: repair them
        try:
            arr = json.loads(raw + fix); break
        except ValueError:
            arr = None
    if arr is None:
        print("skipped unreadable line:", raw[:80]); continue
    for sc in arr:
        if a0 <= sc["s"] < a1:
            k = (m.group(1), sc["s"])
            if k in scenes:  # chunks of one scene (and repeats of the same chunk from other frames): merge, no duplicates
                have = {(o["id"], o["t"]) for o in scenes[k]["opts"]}
                scenes[k]["opts"] += [o for o in sc["opts"] if (o["id"], o["t"]) not in have]
            else:
                scenes[k] = sc
# keep laps outside the range; continue the "different prop, ≥ 3 s apart" chain from the last lap before it
laps = {sid: [l for l in v if not (a0 <= l[0] < a1)] for sid, v in data.get("laps", {}).items()}
before = sorted((l for v in laps.values() for l in v if l[0] < a0), key=lambda l: l[0])
prev, free = (before[-1][2], before[-1][1]) if before else ("", -1e9)
for (sid, s), sc in sorted(scenes.items(), key=lambda kv: kv[0][1]):
    ok = [o for o in sc["opts"] if o["id"] != prev and o["t"] >= max(free + 3, PART1_END) and o["t"] + o["d"] <= a1]
    if not ok:
        continue
    first = {}
    for o in sorted(ok, key=lambda o: o["t"]):
        first.setdefault(o["id"], o)
    pick = max(first.values(), key=lambda o: (o["size"], -o["t"]))
    laps.setdefault(sid, []).append([pick["t"], round(pick["t"] + pick["d"], 2), pick["id"]])
    prev, free = pick["id"], pick["t"] + pick["d"]
data["laps"] = {k: sorted(v) for k, v in laps.items() if v}
json.dump(data, open(out, "w", encoding="utf8"))
new = sorted((l[0], l[1], l[2], sid) for sid, v in data["laps"].items() for l in v if a0 <= l[0] < a1)
for a, b, pid, sid in new:
    print(f"  {a:7.1f}-{b:7.1f}  {pid:10s} ({sid})")
print(f"pass 2: {len(scenes)} scenes in range, {len(new)} laps")
PY
# frames + logs stay in renders/neon-scan/ (overwritten by the next scan; the frames are tiny 0.1-scale JPEGs)
