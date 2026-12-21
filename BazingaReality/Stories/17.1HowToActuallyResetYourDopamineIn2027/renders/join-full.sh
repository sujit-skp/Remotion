#!/usr/bin/env bash
# Story 17.1 (copied from Story 17): join the 4K parts into the film with one continuous audio track (run from BazingaReality/).
#   bash Stories/17.1HowToActuallyResetYourDopamineIn2027/renders/join-full.sh [parts=12]
# Audio = media/audio/full-audio.wav (renders/full-audio.sh). The last 2 s fade to black inside the last part (FILM_COMPLETE
# in compositions.tsx); the audio fades with it here. Video joined through MPEG-TS (Story 12: the mp4 concat demuxer dropped frames).
set -e
NP=${1:-12}
S="Stories/17.1HowToActuallyResetYourDopamineIn2027"
V="$S/media/videos"
A="$S/media/audio"
OUT="$V/How to Actually Reset Your Dopamine in 2027 - FULL-4K.mp4"
T="$V/join-tmp"
mkdir -p "$T"
LIST=""; WANT=0
for i in $(seq -w 1 "$NP"); do
  P="$V/parts/part$i-4K.mp4"
  [ -f "$P" ] || { echo "missing $P"; exit 1; }
  n=$(ffprobe -v error -select_streams v:0 -count_packets -show_entries stream=nb_read_packets -of csv=p=0 "$P" | tr -dc 0-9)
  WANT=$((WANT + n))
  ffmpeg -v error -y -i "$P" -map 0:v -c copy -bsf:v h264_mp4toannexb -f mpegts "$T/p$i.ts"
  LIST="$LIST${LIST:+|}$T/p$i.ts"
done
ffmpeg -v error -y -i "concat:$LIST" -c copy "$T/video.mp4"
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$A/full-audio.wav")
FS=$(python -c "print(round($D-2.0,3))")
ffmpeg -v error -y -i "$T/video.mp4" -i "$A/full-audio.wav" -map 0:v -map 1:a -c:v copy -af "afade=t=out:st=$FS:d=2" -c:a aac -b:a 320k -shortest -movflags +faststart "$OUT"
rm -rf "$T"
GOT=$(ffprobe -v error -select_streams v:0 -count_packets -show_entries stream=nb_read_packets -of csv=p=0 "$OUT" | tr -dc 0-9)
echo "video frames: $GOT (want $WANT, the sum of the parts)"
echo "done: $OUT"
