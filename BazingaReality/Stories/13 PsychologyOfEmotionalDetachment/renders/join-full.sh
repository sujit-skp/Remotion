#!/usr/bin/env bash
# Story 13: join the thirteen 4K parts into the film with one continuous audio track (run from BazingaReality/).
# Audio = media/audio/full-audio.wav (renders/full-audio.sh). The picture's last 2 s already fade to black inside
# ED-Part13; the audio fades with it here. Video joined through MPEG-TS (Story 12: the mp4 concat demuxer dropped frames).
set -e
S="Stories/13 PsychologyOfEmotionalDetachment"
V="$S/media/videos"
A="$S/media/audio"
OUT="$V/Psychology of Emotional Detachment - FULL-4K.mp4"
T="$V/join-tmp"
mkdir -p "$T"
LIST=""
for i in 01 02 03 04 05 06 07 08 09 10 11 12 13; do
  ffmpeg -v error -y -i "$V/parts/part$i-4K.mp4" -map 0:v -c copy -bsf:v h264_mp4toannexb -f mpegts "$T/p$i.ts"
  LIST="$LIST${LIST:+|}$T/p$i.ts"
done
ffmpeg -v error -y -i "concat:$LIST" -c copy "$T/video.mp4"
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$A/full-audio.wav")
FS=$(python -c "print(round($D-2.0,3))")
ffmpeg -v error -y -i "$T/video.mp4" -i "$A/full-audio.wav" -map 0:v -map 1:a -c:v copy -af "afade=t=out:st=$FS:d=2" -c:a aac -b:a 320k -shortest -movflags +faststart "$OUT"
rm -rf "$T"
ffprobe -v error -select_streams v:0 -count_packets -show_entries stream=nb_read_packets -of csv=p=0 "$OUT" | sed 's/^/video frames (want 63692): /'
echo "done: $OUT"
