#!/usr/bin/env bash
# Story 13: render ED-Full's audio (voice + SFX, no music) in 4 chunks of ~9 min (edges = part boundaries, which sit in
# pauses), join losslessly -> media/audio/full-audio.wav (8 GB laptop: never one 35-min audio render). Run from BazingaReality/.
set -e
S="Stories/13 PsychologyOfEmotionalDetachment"
A="$S/media/audio"
# part starts: parts 1, 4, 8, 11 → chunk edges in frames
EDGES=(0 15229 34890 49278 63692)
rm -f "$A"/audio-chunk-*.wav
for k in 0 1 2 3; do
  a=${EDGES[$k]}; b=$(( ${EDGES[$((k+1))]} - 1 ))
  echo "audio chunk $k: frames $a-$b"
  npx remotion render src/Detach/entry.tsx ED-Full "$A/audio-chunk-$k.wav" --codec=wav --frames=$a-$b --log=error
done
( cd "$A" && for k in 0 1 2 3; do echo "file 'audio-chunk-$k.wav'"; done > chunks.txt && ffmpeg -y -v error -f concat -safe 0 -i chunks.txt -c copy full-audio.wav && rm -f chunks.txt audio-chunk-*.wav )
ffprobe -v error -show_entries format=duration -of csv=p=0 "$A/full-audio.wav"
echo "done: $A/full-audio.wav"
