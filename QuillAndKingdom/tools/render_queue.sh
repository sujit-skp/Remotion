#!/usr/bin/env bash
# Render 4K parts one after another, only once each is marked ready (stills-checked).
# A part N starts when: N is a line in <videos>/ready.txt AND part N-1 finished ("Part N-1 complete with audio" in its log).
# Parts already complete are skipped; a failed part is retried once. Run from QuillAndKingdom/.
# Usage: bash tools/render_queue.sh <first> <last>
set -u
V=Stories/01_Russia/media/videos
for ((n = $1; n <= $2; n++)); do
  log="$V/render-p$n.log"
  if [ -f "$log" ] && grep -q "Part $n complete with audio" "$log"; then echo "part $n already done"; continue; fi
  until grep -qx "$n" "$V/ready.txt" 2>/dev/null; do sleep 30; done
  p=$((n - 1))
  if ((p >= 1)); then until grep -q "Part $p complete with audio" "$V/render-p$p.log" 2>/dev/null; do sleep 20; done; fi
  for try in 1 2; do
    echo "$(date '+%H:%M:%S') part $n start (try $try)"
    rm -f "$V/parts/Russia-4K-$(printf %02d $n).mp4"
    node ../tools/render-parts.mjs RU-Film "$V/Russia-4K.mp4" --4k --only "$n" > "$log" 2>&1
    if grep -q "Part $n complete with audio" "$log"; then echo "$(date '+%H:%M:%S') part $n done"; break; fi
    echo "$(date '+%H:%M:%S') part $n FAILED (try $try): $(grep -iE 'error' "$log" | tail -1)"
  done
done
echo "queue finished"
