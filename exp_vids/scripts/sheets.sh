#!/usr/bin/env bash
# Tile stills into labelled 2x3 contact sheets (sheet0.png, sheet1.png, ...) for quick review.
# usage: bash scripts/sheets.sh <dir> <CompositionId>
# Needs a full ffmpeg build on PATH (e.g. `winget install Gyan.FFmpeg`).
cd "$1" || exit 1
FONT="${SHEET_FONT:-C\:/Windows/Fonts/arial.ttf}"
ls "$2"-*.png | sort -t- -k3 -g > list.txt
rm -f sheet*.png
n=0
while mapfile -t -n 6 batch && ((${#batch[@]})); do
  args=()
  for f in "${batch[@]}"; do args+=(-i "$f"); done
  k=${#batch[@]}
  filt=""
  for ((j = 0; j < k; j++)); do
    lab=${batch[$j]#"$2"-}
    lab=${lab%.png}
    filt+="[$j:v]scale=800:450,drawtext=fontfile='$FONT':text='$lab':x=10:y=10:fontsize=30:fontcolor=white:box=1:boxcolor=black@0.6[v$j];"
  done
  for ((j = k; j < 6; j++)); do filt+="color=black:s=800x450[v$j];"; done
  filt+="[v0][v1][v2][v3][v4][v5]xstack=inputs=6:layout=0_0|800_0|0_450|800_450|0_900|800_900[out]"
  ffmpeg -hide_banner -loglevel error -y "${args[@]}" -filter_complex "$filt" -map "[out]" -frames:v 1 "sheet$n.png"
  n=$((n + 1))
done < list.txt
ls sheet*.png
