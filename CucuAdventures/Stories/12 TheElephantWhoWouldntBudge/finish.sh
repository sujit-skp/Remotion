#!/bin/sh
# Join the 4K parts (stream copy), mux the final mix (loudnorm -14 LUFS), QC. Run from this folder after render-all.sh.
set -e
V=media/videos; OUT=$V/ElephantWouldntBudge-4K.mp4
RFF=../../../node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe   # has NVENC (system ffmpeg needs driver 610+)
printf "file 'part1.mp4'\nfile 'part2.mp4'\nfile 'part3.mp4'\n" > $V/parts/list.txt
[ -f media/audio/film-mix.m4a ] && [ media/audio/film-mix.m4a -nt media/audio/film-mix.wav ] || ffmpeg -v error -y -i media/audio/film-mix.wav -af "loudnorm=I=-14:TP=-2.0:LRA=11" -ar 48000 -c:a aac -b:a 192k media/audio/film-mix.m4a
$RFF -v error -y -f concat -safe 0 -i $V/parts/list.txt -i media/audio/film-mix.m4a -map 0:v -map 1:a -c:v copy -c:a copy -movflags +faststart $OUT
rm -f $V/parts/list.txt
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,nb_frames:format=duration,size -of compact $OUT
mkdir -p media/images/preview/final4k
for t in 3 9 20 33 47 62 78 96 110 125 140 155 170 186 200 214 226 240 256 270 284 290 300 309; do ffmpeg -v error -y -ss $t -i $OUT -frames:v 1 -vf scale=1280:-1 media/images/preview/final4k/t_$(printf %06.2f $t).jpg; done
echo FINISHED
