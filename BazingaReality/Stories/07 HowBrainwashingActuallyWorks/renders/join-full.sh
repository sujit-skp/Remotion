#!/usr/bin/env bash
# Story 07: join the thirteen 4K parts into the full film with one continuous audio track (run from BazingaReality/).
# The last 2 s fade to black in the picture (BW-Part13 has fade=true); the audio fades with it here.
set -e
V="Stories/07 HowBrainwashingActuallyWorks/media/videos"
A="Stories/07 HowBrainwashingActuallyWorks/media/audio"
OUT="$V/How Brainwashing Actually Works - FULL-4K.mp4"
npx remotion render BW-Full "$A/full-audio.wav" --codec=wav
( cd "$V" && for i in 1 2 3 4 5 6 7 8 9 10 11 12 13; do echo "file 'How Brainwashing - Part$i-4K.mp4'"; done > list.txt )
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$A/full-audio.wav")
FS=$(py -3.11 -c "print(round($D-2.0,3))")
ffmpeg -y -v error -f concat -safe 0 -i "$V/list.txt" -i "$A/full-audio.wav" -map 0:v -map 1:a -c:v copy -af "afade=t=out:st=$FS:d=2" -c:a aac -b:a 320k -shortest -movflags +faststart "$OUT"
rm -f "$V/list.txt" "$A/full-audio.wav"
echo "done: $OUT"
