#!/bin/sh
# Put the matching slice of the final mix (loudnorm -14 LUFS, AAC) into each finished part, so parts can be reviewed with sound.
# finish.sh joins only the parts' video (-map 0:v), so this doesn't change the final film.
#   sh parts-audio.sh            → waits for render-all.log and does each part as it finishes
#   sh parts-audio.sh 2          → just part 2 (already rendered)
set -e
P=media/videos/parts; A=media/audio/film-mix.m4a
[ -f $A ] && [ $A -nt media/audio/film-mix.wav ] || ffmpeg -v error -y -i media/audio/film-mix.wav -af "loudnorm=I=-14:TP=-1.5:LRA=11" -ar 48000 -c:a aac -b:a 192k $A
mux() {   # part from to
  ffmpeg -v error -y -i $P/part$1.mp4 -ss $2 -t $(awk "BEGIN{print $3-$2}") -i $A -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k $P/part$1.tmp.mp4
  mv -f $P/part$1.tmp.mp4 $P/part$1.mp4; echo "part$1: audio added"
}
FROM="0 122 244"; TO="122 244 364.666"
pick() { echo $1 | cut -d' ' -f$2; }
if [ -n "$1" ]; then mux $1 $(pick "$FROM" $1) $(pick "$TO" $1); exit; fi
for n in 1 2 3; do
  until [ "$(grep -c '^done ' render-all.log)" -ge $n ]; do sleep 30; done
  mux $n $(pick "$FROM" $n) $(pick "$TO" $n)
done
