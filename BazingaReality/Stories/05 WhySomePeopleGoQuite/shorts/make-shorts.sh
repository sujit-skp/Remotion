#!/usr/bin/env bash
# Story 05 Shorts: render the three 4K vertical Shorts (2160x3840) from the existing voiceovers. Run from BazingaReality/.
# (VO redo: node ../tools/tts.mjs --file "$D/<short>/script.txt" --voice en-US-Andrew:DragonHDLatestNeural --wav --gap 150 --para-gap 150 --out "$D/<short>/voiceover"
#  then python -I -X utf8 scripts/cap-pauses.py "$D/<short>/voiceover" --cap 0.15, copy voiceover.json to src/GoQuiet/shorts/voN.json, move the wavs to media/audio/shorts/<short>/ and hard-link voiceover.wav to public/audio/gq-shortN.wav)
set -e
D="Stories/05 WhySomePeopleGoQuite/shorts"
MV="Stories/05 WhySomePeopleGoQuite/media/videos/shorts"
mkdir -p "$MV"
names=(short1-heart-rate short2-speech-center short3-silence-vacuum)
files=(Short1-HeartRateParadox Short2-BrocasShutdown Short3-SilenceVacuum)
for i in 0 1 2; do
  n=$((i+1))
  npx remotion render src/GoQuiet/shorts/entry.tsx GQ-Short$n "$MV/${files[$i]}-4K.mp4" --scale=2 --gl=angle --crf=14 --audio-bitrate=320k
  echo "rendered ${names[$i]}"
done
echo "ALL DONE"
