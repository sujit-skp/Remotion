#!/usr/bin/env bash
# usage: grid.sh <dir> <prefix>   -> <dir>/grid0.jpg, grid1.jpg … (4x4, labelled with the time)
cd "$1" || exit 1
rm -f grid*.jpg
mapfile -t F < <(ls "$2"-*.png | sed "s/^$2-//; s/\.png$//" | sort -t_ -k1,1n -k2,2n | sed "s/^/$2-/; s/$/.png/")
n=${#F[@]}; s=0; i=0
while [ $s -lt $n ]; do
  args=(); filt=""; k=0
  for ((j=s;j<s+16&&j<n;j++)); do
    args+=(-i "${F[$j]}"); lab=${F[$j]#"$2"-}; lab=${lab%.png}
    filt+="[$k:v]scale=480:270,drawtext=fontfile='C\:/Windows/Fonts/arial.ttf':text='$lab':x=6:y=6:fontsize=22:fontcolor=white:box=1:boxcolor=black@0.6[v$k];"
    k=$((k+1))
  done
  m=$k
  for ((;k<16;k++)); do filt+="color=black:s=480x270:d=1[v$k];"; done
  ins=""; for ((k=0;k<16;k++)); do ins+="[v$k]"; done
  ffmpeg -loglevel error -y "${args[@]}" -filter_complex "${filt}${ins}xstack=inputs=16:layout=0_0|w0_0|w0+w1_0|w0+w1+w2_0|0_h0|w0_h0|w0+w1_h0|w0+w1+w2_h0|0_h0+h4|w0_h0+h4|w0+w1_h0+h4|w0+w1+w2_h0+h4|0_h0+h4+h8|w0_h0+h4+h8|w0+w1_h0+h4+h8|w0+w1+w2_h0+h4+h8[o]" -map "[o]" -frames:v 1 "grid$i.jpg"
  i=$((i+1)); s=$((s+16))
done
ls grid*.jpg
