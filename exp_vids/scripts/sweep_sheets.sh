#!/usr/bin/env bash
cd "$1" || exit 1
rm -f sweep_sheet*.png
ls sweep-*.png | sort > sweep_list.txt
n=0
while mapfile -t -n 16 batch && ((${#batch[@]})); do
  args=()
  for f in "${batch[@]}"; do args+=(-i "$f"); done
  filt=""
  for ((j=0; j<${#batch[@]}; j++)); do
    filt+="[$j:v]"
  done
  filt+="concat=n=${#batch[@]}:v=1:a=0,tile=4x4[out]"
  ffmpeg -hide_banner -loglevel error -y "${args[@]}" -filter_complex "$filt" -map "[out]" -frames:v 1 "sweep_sheet$n.png"
  n=$((n+1))
done < sweep_list.txt
ls -lh sweep_sheet*.png
