#!/usr/bin/env bash
# Story 12: join the eight 4K parts into the full film with one continuous audio track (run from BazingaReality/).
# Audio = media/audio/full-audio.wav (renders/full-audio.sh: OT-Full in 3 chunks, mix-checked). The picture's last 2 s
# already fade to black inside OT-Part8; the audio fades with it here.
# Video is joined through MPEG-TS (stream copy, byte concat): the mp4 concat DEMUXER dropped 4 frames at part edges
# (35371 of 35375, 2026-11-25), the TS route keeps every frame. Check: nb_read_packets must be 35375.
set -e
S="Stories/12 WhatOverthinkingDoesToYourBrain"
V="$S/media/videos"
A="$S/media/audio"
OUT="$V/What Overthinking Does to Your Brain - FULL-4K.mp4"
T="$V/join-tmp"
mkdir -p "$T"
LIST=""
for i in 01 02 03 04 05 06 07 08; do
  ffmpeg -v error -y -i "$V/parts/part$i-4K.mp4" -map 0:v -c copy -bsf:v h264_mp4toannexb -f mpegts "$T/p$i.ts"
  LIST="$LIST${LIST:+|}$T/p$i.ts"
done
ffmpeg -v error -y -i "concat:$LIST" -c copy "$T/video.mp4"
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$A/full-audio.wav")
FS=$(python -c "print(round($D-2.0,3))")
ffmpeg -v error -y -i "$T/video.mp4" -i "$A/full-audio.wav" -map 0:v -map 1:a -c:v copy -af "afade=t=out:st=$FS:d=2" -c:a aac -b:a 320k -shortest -movflags +faststart "$OUT"
rm -rf "$T"
ffprobe -v error -select_streams v:0 -count_packets -show_entries stream=nb_read_packets -of csv=p=0 "$OUT" | sed 's/^/video frames: /'
echo "done: $OUT"
