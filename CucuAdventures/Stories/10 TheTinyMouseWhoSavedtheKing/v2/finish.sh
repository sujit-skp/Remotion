#!/bin/sh
# Join the 4K parts, mux the final mix (loudnorm -14 LUFS), QC. Run from this folder after render-all.sh.
# All parts are NVENC with the same settings, so the join copies them (no re-encode).
set -e
V=media/videos; OUT=$V/TinyMouse-v2-4K.mp4
RFF=../../../../node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe   # has NVENC (system ffmpeg needs driver 610+)
printf "file 'part1.mp4'\nfile 'part2.mp4'\nfile 'part3.mp4'\n" > $V/parts/list.txt
ffmpeg -v error -y -i media/audio/film-mix.wav -af "loudnorm=I=-14:TP=-1.5:LRA=11" -ar 48000 -c:a aac -b:a 192k media/audio/film-mix.m4a
$RFF -v error -y -f concat -safe 0 -i $V/parts/list.txt -i media/audio/film-mix.m4a -map 0:v -map 1:a \
  -c:v copy -c:a copy -movflags +faststart $OUT
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,nb_frames:format=duration,size -of compact $OUT
ffmpeg -hide_banner -i $OUT -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I|LRA|Peak):" | tail -3
ffmpeg -hide_banner -i $OUT -vf "blackdetect=d=0.3:pix_th=0.08" -an -f null - 2>&1 | grep blackdetect || echo "no black gaps"
mkdir -p media/images/preview/final4k
for t in 3 13 20 33 60 88 104 118 131 147 172 185 201 215 232 245 263 278 290 302 318 333 350 361; do ffmpeg -v error -y -ss $t -i $OUT -frames:v 1 -vf scale=1280:-1 media/images/preview/final4k/t_$(printf %06.2f $t).jpg; done
echo FINISHED
