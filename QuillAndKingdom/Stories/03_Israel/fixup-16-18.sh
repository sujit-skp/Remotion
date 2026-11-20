#!/usr/bin/env bash
# 2026-11-20: the settlement labels in parts 16 and 18 were cut at the left edge (fixed in ch15/ch16).
# Wait for the first join, rest, re-render 16 and 18 (QC each), then join again. Run from QuillAndKingdom/.
set -uo pipefail
V=Stories/03_Israel/media/videos
OUT=$V/Israel-4K.mp4
until grep -qE "FILM DONE|FAIL|not continuing|STOP|exit" "$V/render-rest.log" 2>/dev/null; do sleep 30; done
grep -q "FILM DONE" "$V/render-rest.log" || { echo "$(date +%H:%M) main chain did not finish — not continuing"; exit 1; }
for n in 16 18; do
  echo "$(date +%H:%M) GPU rest 5 min"; sleep 300
  echo "$(date +%H:%M) part $n: re-render"
  node ../tools/render-parts.mjs IL-Film "$OUT" --4k --only "$n" --no-join > "$V/render4k-p$n-fix.log" 2>&1
  grep -q "Part $n complete" "$V/render4k-p$n-fix.log" || { echo "$(date +%H:%M) part $n RE-RENDER FAILED"; exit 1; }
  bash tools/qc_part.sh "$V/Israel-Part$n-4K.mp4" "$V/qc$n.jpg" > "$V/qc$n.txt" 2>&1
  echo "$(date +%H:%M) part $n: $(grep -oE 'width=[0-9]+|height=[0-9]+|duration=[0-9.]+' $V/qc$n.txt | head -3 | tr '\n' ' ') $(grep -oE 'I: -?[0-9.]+ LUFS|Peak: -?[0-9.]+' $V/qc$n.txt | tr '\n' ' ')"
done
echo "$(date +%H:%M) re-joining"
bash Stories/03_Israel/join.sh
echo "$(date +%H:%M) FIXUP DONE"
