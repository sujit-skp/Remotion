#!/usr/bin/env bash
# Story 09: join the fifteen 4K parts into the full film with one continuous audio track (run from BazingaReality/).
# The last 2 s fade to black in the picture (TI-Part15 has fade=true); the audio fades with it here. Copied from Story 07.
set -e
V="Stories/09 WhatTotalIsolationActuallyDoes/media/videos"
A="Stories/09 WhatTotalIsolationActuallyDoes/media/audio"
OUT="$V/What Total Isolation Actually Does to Your Brain - FULL-4K.mp4"
npx remotion render TI-Full "$A/full-audio.wav" --codec=wav
( cd "$V" && for i in 01 02 03 04 05 06 07 08 09 10 11 12 13 14 15; do echo "file 'parts/part$i-4K.mp4'"; done > list.txt )
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$A/full-audio.wav")
FS=$(python -c "print(round($D-2.0,3))")
ffmpeg -y -v error -f concat -safe 0 -i "$V/list.txt" -i "$A/full-audio.wav" -map 0:v -map 1:a -c:v copy -af "afade=t=out:st=$FS:d=2" -c:a aac -b:a 320k -shortest -movflags +faststart "$OUT"
rm -f "$V/list.txt" "$A/full-audio.wav"
echo "done: $OUT"
