#!/usr/bin/env bash
# 15 Persia re-render (user, 2026-12-23): Parts 3 5 6 8 10 with the late real photos / filled cards, one at a time with
# QC and a 2.5-min GPU rest; stops at the first QC FAIL; then re-join + whole-film QC. Run from QuillAndKingdom/.
set -uo pipefail
V=Stories/15_Persia/media/videos
for n in 3 5 6 8 10; do
  bash Stories/15_Persia/render-part.sh $n
  tail -1 "$V/qc$n.txt" | grep -q "PASS" || { echo "STOP: part $n QC did not pass"; exit 1; }
  sleep 150
done
bash Stories/15_Persia/join.sh > "$V/join.log" 2>&1
tail -1 "$V/join.log"
