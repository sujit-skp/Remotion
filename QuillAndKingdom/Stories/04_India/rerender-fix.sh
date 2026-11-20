#!/usr/bin/env bash
# 2026-11-20 14:30: the metro set's auto-rickshaws were cut off by the frame bottom and crossed figures (sets.tsx fixed:
# parked at x 150 / 1560). Re-render the parts that use the set (16 17 18) with QC + mix check + 5-min rests, re-join,
# then whole-film QC. Run from QuillAndKingdom/. Log: media/videos/render-fix.log
set -uo pipefail
V=Stories/04_India/media/videos
OUT=$V/India-4K.mp4
VO=public/stories/04_India/voiceover.wav
mix() { py -3.11 -I tools/mixcheck.py "$1" "$VO" "$2" 2>&1 | grep -E "under voice|loudest" | tr '\n' ' '; }
for n in 16 17 18; do
  log="$V/render4k-p$n.log"
  echo "$(date +%H:%M) part $n: render start"
  node ../tools/render-parts.mjs IN-Film "$OUT" --4k --only "$n" --no-join > "$log" 2>&1
  grep -q "Part $n complete" "$log" || { echo "$(date +%H:%M) part $n: RENDER FAILED (see $log)"; exit 1; }
  bash tools/qc_part.sh "$V/India-Part$n-4K.mp4" "$V/qc$n.jpg" > "$V/qc$n.txt" 2>&1
  echo "$(date +%H:%M) part $n: $(grep -oE 'width=[0-9]+|height=[0-9]+|duration=[0-9.]+' "$V/qc$n.txt" | head -3 | tr '\n' ' ') $(grep -oE 'I: -?[0-9.]+ LUFS' "$V/qc$n.txt" | head -1)"
  echo "$(date +%H:%M) part $n mix: $(mix "$V/India-Part$n-4K.mp4" $(( (n - 1) * 150 )))"
  [ "$n" = 18 ] || { echo "$(date +%H:%M) GPU cool-down 5 min"; sleep 300; }
done
echo "$(date +%H:%M) re-joining"
bash Stories/04_India/join.sh
echo "$(date +%H:%M) == WHOLE FILM QC"
bash tools/qc_part.sh "$OUT" "$V/qc-film-first.jpg"
ffmpeg -v error -y -i "$OUT" -vf "fps=1/60,scale=480:-2,tile=6x8:padding=4" -frames:v 1 "$V/qc-film.jpg" && echo "sheet: $V/qc-film.jpg"
echo "film mix: $(mix "$OUT" 0)"
echo "$(date +%H:%M) FILM DONE (fixed)"
