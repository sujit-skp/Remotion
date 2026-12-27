#!/usr/bin/env bash
# Dense stills check of a film range (RU-Check: a frame every `step` s plus every shot boundary, with the time burnt in),
# tiled into 4×5 contact sheets <out>/sheet_0.jpg, sheet_1.jpg …  Run from QuillAndKingdom/.
# Usage: bash tools/stills_sheet.sh <from s> <to s> <out dir> [step=2] [frames=105]
set -euo pipefail
comp="${COMP:-RU-Check}"  # COMP=FR-Check for 02 France
from="$1"; to="$2"; out="$3"; step="${4:-2}"; n="${5:-105}"
rm -rf "$out"; mkdir -p "$out"
npx remotion render src/index.ts "$comp" "$out/f" --sequence --props="{\"from\":$from,\"to\":$to,\"step\":$step}" \
  --frames=0-$((n - 1)) --scale=0.5 --image-format=jpeg --gl=angle --log=verbose > "$out/render.log" 2>&1 || true
grep -E "Rendered $n/$n|^ *(Type|Reference|Syntax)?Error" "$out/render.log" | head -5 || true
# kit/LayoutGuard.tsx (wrap the *-Check comp in it): texts that spill out of their box or touch the frame edge
grep -oE "LAYOUT [0-9]+:.*" "$out/render.log" | sed -E "s/\x1b.*//; s/\", source.*//" | sort -u > "$out/layout.txt" || true
grep -q "layout guard" "$out/render.log" && echo "layout guard: $(wc -l < "$out/layout.txt") finding(s)" || echo "layout guard: NOT USED — wrap $comp in <LayoutGuard>"
cat "$out/layout.txt"
cd "$out/f"
cnt=$(ls | wc -l)
first=$(ls | sort | head -1)
digits=$(echo "$first" | sed -E 's/element-([0-9]+)\.jpeg/\1/' | tr -d '\n' | wc -c)
for ((i = 0; i * 20 < cnt; i++)); do
  ffmpeg -v error -y -start_number $((i * 20)) -i "element-%0${digits}d.jpeg" -frames:v 1 -vf "scale=480:-2,tile=4x5:padding=4" "../sheet_$i.jpg"
done
ls ../sheet_*.jpg
