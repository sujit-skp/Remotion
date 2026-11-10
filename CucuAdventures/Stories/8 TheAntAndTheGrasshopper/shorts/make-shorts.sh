#!/usr/bin/env bash
# The three Shorts (≤ 31 s each) in 4K vertical (2160×3840), loudness -14 LUFS. Run from anywhere. Numbers render only some (e.g. 2 3).
# Voice: node ../tools/cast.mjs "Stories/8 TheAntAndTheGrasshopper/shorts/<short>/script.txt" (its own cast.json with short pauses),
#   then move the WAV to media/audio/shorts/<short>/voiceover.wav and hard-link it to public/ants/shortN.wav. Code: src/Ants/Shorts.tsx.
set -e
cd "$(dirname "$0")/../../.."
MV="Stories/8 TheAntAndTheGrasshopper/media/videos/shorts"
mkdir -p "$MV"
files=(Short1-SuperBoing Short2-SleepyOwl Short3-Share)
for n in ${@:-1 2 3}; do
  f=${files[$((n-1))]}
  npx remotion render src/ants.ts AN-Short$n "$MV/$f-raw.mp4" --scale=2 --gl=angle --image-format=jpeg --jpeg-quality=95 --crf=16 --x264-preset=medium --log=error
  ffmpeg -v error -y -i "$MV/$f-raw.mp4" -c:v copy -af "loudnorm=I=-14:TP=-1.5:LRA=11" -ar 48000 -c:a aac -b:a 192k "$MV/$f-4K.mp4"
  rm -f "$MV/$f-raw.mp4"
  echo "rendered $f"
done
echo "ALL DONE"
