#!/usr/bin/env bash
# Overnight chain (2026-11-20): wait for the 4-5-6 batch, then render parts 7..19 in 4K one by one with QC and a 5-min
# GPU rest after each, never auto-joining (--no-join), then join with the audio in 10-min chunks (join.sh).
# Stops at the first failed render or failed QC number. `touch media/videos/STOP` stops cleanly between parts.
# Run from QuillAndKingdom/:  bash Stories/03_Israel/render-rest.sh <log of the 4-5-6 batch>
set -uo pipefail
V=Stories/03_Israel/media/videos
OUT=Stories/03_Israel/media/videos/Israel-4K.mp4
PREV="$1"
until grep -qE "batch done|FAIL|STOP" "$PREV" 2>/dev/null; do sleep 30; done
grep -q "batch done" "$PREV" || { echo "$(date +%H:%M) previous batch did not finish cleanly — not continuing"; exit 1; }
echo "$(date +%H:%M) batch 4-6 done; GPU rest 5 min"; sleep 300
for n in $(seq 7 19); do
  if [ -f "$V/STOP" ]; then rm -f "$V/STOP"; echo "$(date +%H:%M) STOP file — not starting part $n"; exit 0; fi
  log="$V/render4k-p$n.log"
  echo "$(date +%H:%M) part $n: render start"
  node ../tools/render-parts.mjs IL-Film "$OUT" --4k --only "$n" --no-join > "$log" 2>&1
  prev="$V/Israel-Part$n-4K.mp4"
  grep -q "Part $n complete" "$log" || { echo "$(date +%H:%M) part $n: RENDER FAILED (see $log)"; exit 1; }
  bash tools/qc_part.sh "$prev" "$V/qc$n.jpg" > "$V/qc$n.txt" 2>&1
  w=$(grep -o 'width=[0-9]*' "$V/qc$n.txt" | head -1 | cut -d= -f2)
  h=$(grep -o 'height=[0-9]*' "$V/qc$n.txt" | head -1 | cut -d= -f2)
  dur=$(grep -o 'duration=[0-9.]*' "$V/qc$n.txt" | head -1 | cut -d= -f2)
  lufs=$(grep -oE 'I: -?[0-9.]+' "$V/qc$n.txt" | head -1 | awk '{print $2}')
  peak=$(grep -oE 'Peak: -?[0-9.]+' "$V/qc$n.txt" | head -1 | awk '{print $2}')
  ok=$(awk -v w="$w" -v h="$h" -v d="$dur" -v l="$lufs" -v p="$peak" 'BEGIN{print (w==3840 && h==2160 && d>=60 && l<=-15.0 && l>=-18.0 && p<-1.0) ? "ok" : "FAIL"}')
  echo "$(date +%H:%M) part $n: QC $ok — ${w}x${h}, ${dur}s, ${lufs} LUFS, peak ${peak}"
  [ "$ok" = ok ] || exit 2
  echo "$(date +%H:%M) part $n: GPU cool-down 5 min"; sleep 300
done
echo "$(date +%H:%M) all parts rendered — joining"
bash Stories/03_Israel/join.sh
echo "$(date +%H:%M) FILM DONE"
