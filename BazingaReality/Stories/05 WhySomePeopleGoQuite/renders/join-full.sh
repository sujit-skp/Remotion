#!/usr/bin/env bash
# Story 05: join the seven 4K parts into the full film with one continuous audio track (run from BazingaReality/).
# The last 2 s fade to black in the picture (Part 7); the audio fades with it here.
set -e
# Media lives in media/ (videos: parts + film; audio: full-audio.wav); logs stay in renders/.
R="Stories/05 WhySomePeopleGoQuite/renders"
V="Stories/05 WhySomePeopleGoQuite/media/videos"
A="Stories/05 WhySomePeopleGoQuite/media/audio"
OUT="$V/Why Some People Go Quiet - FULL-4K.mp4"
npx remotion render GQ-Full "$A/full-audio.wav" --codec=wav
( cd "$V" && for i in 1 2 3 4 5 6 7; do echo "file 'Go Quiet - Part$i-4K.mp4'"; done > list.txt )
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$A/full-audio.wav")
FS=$(python -c "print(round($D-2.0,3))")
ffmpeg -y -v error -f concat -safe 0 -i "$V/list.txt" -i "$A/full-audio.wav" -map 0:v -map 1:a -c:v copy -af "afade=t=out:st=$FS:d=2" -c:a aac -b:a 320k -shortest -movflags +faststart "$OUT"
rm -f "$V/list.txt"
echo "done: $OUT"
