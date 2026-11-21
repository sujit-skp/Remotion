#!/usr/bin/env bash
# Story 12: render OT-Full's audio (voice + SFX + ducked music) in 3 chunks (~8/8/4 min; edges = part boundaries, which
# sit in pauses), join losslessly -> media/audio/full-audio.wav. Used for the mix check AND the final join (run from BazingaReality/).
set -e
S="Stories/12 WhatOverthinkingDoesToYourBrain"
A="$S/media/audio"
EDGES=(0 14006 27950 35375)
rm -f "$A"/audio-chunk-*.wav
for k in 0 1 2; do
  a=${EDGES[$k]}; b=$(( ${EDGES[$((k+1))]} - 1 ))
  echo "audio chunk $k: frames $a-$b"
  npx remotion render src/Overthink/entry.tsx OT-Full "$A/audio-chunk-$k.wav" --codec=wav --frames=$a-$b --log=error
done
( cd "$A" && for k in 0 1 2; do echo "file 'audio-chunk-$k.wav'"; done > chunks.txt && ffmpeg -y -v error -f concat -safe 0 -i chunks.txt -c copy full-audio.wav && rm -f chunks.txt audio-chunk-*.wav )
ffprobe -v error -show_entries format=duration -of csv=p=0 "$A/full-audio.wav"
echo "done: $A/full-audio.wav"
