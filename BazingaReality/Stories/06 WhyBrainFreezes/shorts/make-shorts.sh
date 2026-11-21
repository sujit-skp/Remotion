#!/usr/bin/env bash
# Story 06 Shorts: render the three 4K vertical Shorts (2160x3840) from the existing voiceovers. Run from BazingaReality/.
# (VO redo: node ../tools/tts.mjs --file "$D/<short>/script.txt" --voice en-US-Andrew:DragonHDLatestNeural --wav --gap 150 --para-gap 150 --out "$D/<short>/voiceover"
#  then python -I -X utf8 scripts/cap-pauses.py "$D/<short>/voiceover" --cap 0.15, hard-link voiceover.json to src/BrainFreeze/shorts/voN.json,
#  move the wavs to media/audio/shorts/<short>/ and hard-link voiceover.wav to public/audio/bf-shortN.wav)
set -e
MV="Stories/06 WhyBrainFreezes/media/videos/shorts"
mkdir -p "$MV"
files=(Short1-WhyYouArgue Short2-ComplimentSandwich Short3-PraisePressure)
for i in 0 1 2; do
  n=$((i+1))
  npx remotion render src/BrainFreeze/shorts/entry.tsx BF-Short$n "$MV/${files[$i]}-4K.mp4" --scale=2 --gl=angle --crf=14 --audio-bitrate=320k
  echo "rendered ${files[$i]}"
done
echo "ALL DONE"
