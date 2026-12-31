#!/usr/bin/env bash
# 004 Kaliningrad: check stills. Output: $TEMP/kgq
#   sheet <part>       contact sheets of part N, with the last QC line, types and cues checked at the same time
#   at <s,s,…> [N]     full-size stills tiled 3 wide; with N also the join check between part N-1 and the first of those stills
#   both wait for the rest of the 2-minute GPU rest first, and refuse to run during a render
#   bundled <part>     returns as soon as part N's own bundle is built (from then on the code may be edited), instead of a fixed sleep
rest() { # the user's 2-minute GPU rest, counted from the last QC (chain.log); reviewing the QC sheet meanwhile costs nothing
  local left=$((120 - $(date +%s) + $(date -r "$V/chain.log" +%s))); [ -f "$V/render.lock" ] && { echo "a render is running: no stills now"; exit 1; }
  if [ $left -gt 0 ]; then echo "GPU rest: $left s left"; sleep $left; fi; }
cd "$(dirname "$0")/.."; Q="$TEMP/kgq"; mkdir -p "$Q"; export QK_ENTRY=src/stories/kaliningrad/entry.tsx
V=Stories/004_KaliningradWhereDidEveryoneGo/media/videos
case "$1" in
sheet) n=$2; e=$((n * 150)); [ $e -gt 2409 ] && e=2409
  tail -1 $V/chain.log; rest
  bash tools/kaliningrad_check.sh > "$Q/check.txt" 2>&1 & c=$!
  node tools/check_stills.mjs KG-Check "$Q/p$n" $(((n - 1) * 150)) $e 4 2>&1 | grep -v "Tab "
  wait $c; r=$?; cat "$Q/check.txt"; exit $r;;
at) rest; node tools/check_stills.mjs KG-Check "$Q/a" --at "$2" 2>&1 | grep -v "Tab "
  python -P -X utf8 tools/tile_stills.py "$Q/a" "$Q/a.jpg" 3 & t=$!; j=
  if [ -n "${3:-}" ]; then python -X utf8 ../tools/join-check.py "$V/Kaliningrad-Part$(($3 - 1)).mp4" "$(ls "$Q"/a/f/* | head -1)" & j=$!; fi
  wait $t; r=$?; if [ -n "$j" ]; then wait $j || r=1; fi; exit $r;;
bundled) for _ in $(seq 1 120); do grep -qa "Rendered [0-9]" "$V/render-p$2.log" 2>/dev/null && [ -f "$V/render.lock" ] && { echo "part $2 is rendering from its own bundle"; exit 0; }; sleep 0.5; done; echo "no frames of part $2 after 60 s"; exit 1;;
esac
