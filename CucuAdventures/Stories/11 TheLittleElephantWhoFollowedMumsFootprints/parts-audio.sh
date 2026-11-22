#!/bin/sh
# Put the matching slice of the final mix (loudnorm -14 LUFS, AAC) into a finished part so it can be reviewed with sound.
# finish.sh joins only the parts' video (-map 0:v), so this doesn't change the final film.   sh parts-audio.sh 2
set -e
P=media/videos/parts; A=media/audio/film-mix.m4a
[ -f $A ] && [ $A -nt media/audio/film-mix.wav ] || ffmpeg -v error -y -i media/audio/film-mix.wav -af "loudnorm=I=-14:TP=-2.0:LRA=11" -ar 48000 -c:a aac -b:a 192k $A
FROM="0 97 194"; TO="97 194 290.434"
pick() { echo $1 | cut -d' ' -f$2; }
a=$(pick "$FROM" $1); b=$(pick "$TO" $1)
ffmpeg -v error -y -i $P/part$1.mp4 -ss $a -t $(awk "BEGIN{print $b-$a}") -i $A -map 0:v -map 1:a -c copy $P/part$1.tmp.mp4   # audio copied (one AAC encode only: a second encode raised the true peak to -0.9 dBTP)
mv -f $P/part$1.tmp.mp4 $P/part$1.mp4; echo "part$1: audio added"
