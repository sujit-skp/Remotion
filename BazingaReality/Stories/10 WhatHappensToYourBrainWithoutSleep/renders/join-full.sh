#!/usr/bin/env bash
# Story 10: join the thirteen 4K parts into the full film with one continuous audio track (run from BazingaReality/).
# Audio rendered in 4 chunks (CLAUDE.md step 4: long films in ~10-min chunks; edges at part boundaries, which sit in pauses),
# concatenated losslessly, then muxed. The picture's last 2 s fade to black (Part 13); the audio fades with it here.
set -e
S="Stories/10 WhatHappensToYourBrainWithoutSleep"
V="$S/media/videos"
A="$S/media/audio"
OUT="$V/What Happens to Your Brain Without Sleep - FULL-4K.mp4"
EDGES=(0 14500 33660 47432 60923)
rm -f "$A"/audio-chunk-*.wav
for k in 0 1 2 3; do
  a=${EDGES[$k]}; b=$(( ${EDGES[$((k+1))]} - 1 ))
  echo "audio chunk $k: frames $a-$b"
  npx remotion render src/NoSleep/sample.tsx NS-Full "$A/audio-chunk-$k.wav" --codec=wav --frames=$a-$b
done
( cd "$A" && for k in 0 1 2 3; do echo "file 'audio-chunk-$k.wav'"; done > chunks.txt && ffmpeg -y -v error -f concat -safe 0 -i chunks.txt -c copy full-audio.wav )
( cd "$V" && for i in 01 02 03 04 05 06 07 08 09 10 11 12 13; do echo "file 'parts/part$i-4K.mp4'"; done > list.txt )
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$A/full-audio.wav")
FS=$(python -c "print(round($D-2.0,3))")
ffmpeg -y -v error -f concat -safe 0 -i "$V/list.txt" -i "$A/full-audio.wav" -map 0:v -map 1:a -c:v copy -af "afade=t=out:st=$FS:d=2" -c:a aac -b:a 320k -shortest -movflags +faststart "$OUT"
rm -f "$V/list.txt" "$A/chunks.txt" "$A"/audio-chunk-*.wav "$A/full-audio.wav"
echo "done: $OUT"
