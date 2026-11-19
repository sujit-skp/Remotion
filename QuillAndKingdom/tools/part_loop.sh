#!/usr/bin/env bash
# 4K part loop for a Quill & Kingdom film (user rules, 2026-11-19): render part N → QC → 5-min GPU cool-down → next part.
# Stops at the first part whose QC numbers fail (size, duration, loudness, true peak) so a human can look.
# Usage (from QuillAndKingdom/): bash tools/part_loop.sh <Comp> <out.mp4 base> <videos dir> <part> [part …]
#   e.g. bash tools/part_loop.sh FR-Film Stories/02_France/media/videos/France-4K.mp4 Stories/02_France/media/videos 7 8 9 10
# Writes render4k-pN.log + qcN.txt + qcN.jpg (contact sheet) per part in <videos dir>; prints one status line per part.
set -uo pipefail
comp="$1"; out="$2"; vdir="$3"; shift 3
base="$(basename "${out%.mp4}")"   # e.g. France-4K → preview France-PartN-4K.mp4
stem="${base%-4K}"
for n in "$@"; do
  # clean stop between parts: `touch <videos dir>/STOP` (the loop removes it and exits before starting the next part).
  # Never kill the loop's `sleep` — that skips the cool-down and starts the next part at once.
  if [ -f "$vdir/STOP" ]; then rm -f "$vdir/STOP"; echo "$(date +%H:%M) STOP file found — not starting part $n"; exit 0; fi
  log="$vdir/render4k-p$n.log"
  echo "$(date +%H:%M) part $n: render start"
  node ../tools/render-parts.mjs "$comp" "$out" --4k --only "$n" > "$log" 2>&1
  prev="$vdir/$stem-Part$n-4K.mp4"
  if ! grep -q "Part $n complete" "$log"; then
    # the last part joins the film and skips the per-part preview: QC the joined film instead
    if grep -qiE "joined|final" "$log" && [ -f "$out" ]; then prev="$out"; else echo "$(date +%H:%M) part $n: RENDER FAILED (see $log)"; exit 1; fi
  fi
  bash tools/qc_part.sh "$prev" "$vdir/qc$n.jpg" > "$vdir/qc$n.txt" 2>&1
  w=$(grep -o 'width=[0-9]*' "$vdir/qc$n.txt" | head -1 | cut -d= -f2)
  h=$(grep -o 'height=[0-9]*' "$vdir/qc$n.txt" | head -1 | cut -d= -f2)
  dur=$(grep -o 'duration=[0-9.]*' "$vdir/qc$n.txt" | head -1 | cut -d= -f2)
  lufs=$(grep -oE 'I: -?[0-9.]+' "$vdir/qc$n.txt" | head -1 | awk '{print $2}')
  peak=$(grep -oE 'Peak: -?[0-9.]+' "$vdir/qc$n.txt" | head -1 | awk '{print $2}')
  ok=$(awk -v w="$w" -v h="$h" -v d="$dur" -v l="$lufs" -v p="$peak" 'BEGIN{print (w==3840 && h==2160 && d>=60 && l<=-15.5 && l>=-18.0 && p<-1.0) ? "ok" : "FAIL"}')
  echo "$(date +%H:%M) part $n: QC $ok — ${w}x${h}, ${dur}s, ${lufs} LUFS, peak ${peak}"
  [ "$ok" = ok ] || exit 2
  if [ "$n" != "${@: -1}" ]; then echo "$(date +%H:%M) part $n: GPU cool-down 5 min"; sleep 300; [ -f "$vdir/STOP" ] && { rm -f "$vdir/STOP"; echo "$(date +%H:%M) STOP file found — stopping after part $n"; exit 0; }; fi
done
echo "$(date +%H:%M) batch done: $*"
