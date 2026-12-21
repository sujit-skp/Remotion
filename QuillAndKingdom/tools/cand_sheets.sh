#!/usr/bin/env bash
# Numbered contact sheets (6×5) of candidate thumbnails (commons_category.py's <dir>/cand/NNN.jpg), built with ffmpeg
# (no PIL needed). Usage: bash tools/cand_sheets.sh <cand dir> <out dir>
set -uo pipefail
src="$(cd "$1" && pwd)"; out="$2"; mkdir -p "$out/t"
rm -f "$out"/t/*.jpg "$out"/sheet-*.jpg
cp /c/Windows/Fonts/arial.ttf "$out/font.ttf"; cd "$out"; out=.
font=font.ttf   # relative: ffmpeg's filter parser chokes on the drive colon
for f in "$src"/*.jpg; do
  n=$(basename "$f" .jpg)
  ffmpeg -v error -y -i "$f" -vf "scale=376:262:force_original_aspect_ratio=decrease,pad=384:300:(ow-iw)/2:34:white,drawtext=fontfile=$font:text='$n':x=6:y=4:fontsize=26:fontcolor=black,format=yuvj420p" -frames:v 1 "$out/t/$n.jpg"
done
mapfile -t tiles < <(ls "$out"/t/*.jpg | sort)
per=30; k=0
for ((i = 0; i < ${#tiles[@]}; i += per)); do
  args=(); lay=""; m=0
  for t in "${tiles[@]:i:per}"; do args+=(-i "$t"); lay="$lay|$(( (m % 6) * 384 ))_$(( (m / 6) * 300 ))"; m=$((m + 1)); done
  ffmpeg -v error -y "${args[@]}" -filter_complex "xstack=inputs=$m:layout=${lay#|}:fill=gray" -frames:v 1 "$out/sheet-$k.jpg"
  k=$((k + 1))
done
ls "$out"/sheet-*.jpg
