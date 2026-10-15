#!/usr/bin/env bash
# Story 04: join the six 4K parts into the full film with one continuous audio track (run from exp_vids/).
set -e
R="Stories/04 WhyIgnoringWorks/renders"
OUT="$R/Why Ignoring Works - FULL-4K.mp4"
npx remotion render WI-Full "$R/full-audio.wav" --codec=wav
( cd "$R" && for i in 1 2 3 4 5 6; do echo "file 'Why Ignoring Works - Part$i-4K.mp4'"; done > list.txt )
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$R/full-audio.wav")
FS=$(python -c "print(round($D-2.3,3))")
ffmpeg -y -v error -f concat -safe 0 -i "$R/list.txt" -i "$R/full-audio.wav" -map 0:v -map 1:a -c:v copy -af "afade=t=out:st=$FS:d=2" -c:a aac -b:a 320k -shortest -movflags +faststart "$OUT"
rm -f "$R/list.txt"
echo "done: $OUT"
