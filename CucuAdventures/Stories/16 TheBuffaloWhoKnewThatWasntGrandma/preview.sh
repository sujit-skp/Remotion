#!/bin/sh
# 720p review copy of one part BEFORE its 4K render (user, 2026-11-23): 1280x720 picture (WebCodecs, render.mjs wcvideo) + the
# part's slice of the mix, then the same QC as the 4K parts (size checked as 1280x720). Fix anything found, run this again, and
# only render the 4K part (render-all.sh <n>) when the 720p copy is clean. Times go to render-times.txt.
#   sh preview.sh 2   → media/videos/preview/part2-720p.mp4 + media/videos/qc/prev2.txt / prev2-sheet.jpg
set -e
E=../../popup/engine; O=media/videos/preview; mkdir -p $O media/videos/qc; A=media/audio/film-mix.m4a
FROM="0 120 240"; TO="120 240 354.86"; FR="3600 3600 3446"
pick() { echo $1 | cut -d' ' -f$2; }
n=$1; a=$(pick "$FROM" $n); b=$(pick "$TO" $n)
node $E/render.mjs buffalo events
s=$(date +%s); echo "720p part$n  start $(date +%H:%M:%S)" >> render-times.txt
node $E/render.mjs buffalo wcvideo $O/part$n.tmp.mp4 --fps 30 --res 0.6667 --mbps 12 --from $a --to $b
echo "720p part$n  render done $(date +%H:%M:%S)  ($(( $(date +%s) - s )) s)" >> render-times.txt
[ -f $A ] && [ $A -nt media/audio/film-mix.wav ] || ffmpeg -v error -y -i media/audio/film-mix.wav -af "loudnorm=I=-14:TP=-2.0:LRA=11" -ar 48000 -c:a aac -b:a 192k $A
ffmpeg -v error -y -i $O/part$n.tmp.mp4 -ss $a -t $(awk "BEGIN{print $b-$a}") -i $A -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k $O/part$n-720p.mp4
rm -f $O/part$n.tmp.mp4
endok=$([ "$n" = 3 ] && echo 7 || echo 0)
bash ../../../tools/qc-video.sh $O/part$n-720p.mp4 media/audio/film-voice.wav $a $(pick "$FR" $n) media/videos/qc/prev$n.txt media/videos/qc/prev$n-sheet.jpg --label "720p part$n" --lufs -14 --end-ok $endok --every 3 --size 1280x720 | tee -a render-times.txt || true
