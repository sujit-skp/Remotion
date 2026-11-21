#!/usr/bin/env bash
# Story 04: join the six 4K parts into the full film with one continuous audio track (run from BazingaReality/).
set -e
# Media lives in media/ (videos: parts + film; audio: full-audio.wav); logs stay in renders/.
R="Stories/04 WhyIgnoringWorks/renders"
V="Stories/04 WhyIgnoringWorks/media/videos"
A="Stories/04 WhyIgnoringWorks/media/audio"
OUT="$V/Why Ignoring Works - FULL-4K.mp4"
npx remotion render WI-Full "$A/full-audio.wav" --codec=wav
( cd "$V" && for i in 1 2 3 4 5 6; do echo "file 'Why Ignoring Works - Part$i-4K.mp4'"; done > list.txt )
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$A/full-audio.wav")
FS=$(python -c "print(round($D-2.3,3))")
ffmpeg -y -v error -f concat -safe 0 -i "$V/list.txt" -i "$A/full-audio.wav" -map 0:v -map 1:a -c:v copy -af "afade=t=out:st=$FS:d=2" -c:a aac -b:a 320k -shortest -movflags +faststart "$OUT"
rm -f "$V/list.txt"
echo "done: $OUT"
