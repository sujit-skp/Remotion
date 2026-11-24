#!/usr/bin/env bash
# Dense stills check of a film range for 05 America, never while a 4K part renders (render-chain.sh holds render.lock).
# Usage (from QuillAndKingdom/): bash Stories/05_America/stills.sh <from s> <to s> <out dir> [step=3]
set -uo pipefail
V=Stories/05_America/media/videos; mkdir -p "$V"
from="$1"; to="$2"; out="$3"; step="${4:-3}"
n=$(awk -v a="$from" -v b="$to" -v s="$step" 'BEGIN{print int((b-a)/s)+int((b-a)/5)+20}')
while true; do
  while [ -f "$V/render.lock" ]; do sleep 10; done
  touch "$V/stills.lock"; sleep 1
  [ -f "$V/render.lock" ] && { rm -f "$V/stills.lock"; sleep 5; continue; }
  break
done
COMP=US-Check bash tools/stills_sheet.sh "$from" "$to" "$out" "$step" "$n"
rm -f "$V/stills.lock"
