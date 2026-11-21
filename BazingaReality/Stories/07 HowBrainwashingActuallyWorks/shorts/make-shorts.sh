#!/usr/bin/env bash
# Story 07 Shorts v2: render the 4K vertical Shorts (2160x3840). Run from BazingaReality/. Pass numbers to render only some (e.g. 2 3).
# VO (ElevenLabs "Brian", Creator-plan key): node ../tools/tts.mjs --engine eleven --key-var ELEVENLABS_API_KEY2
#     --voice nPczCjzI2devNBz1zQrb --file "$D/<short>/script.txt" --out "$D/<short>/voiceover"; voiceover.json hard-linked to
#     src/Brainwash/shorts/voN.json, the mp3 in media/audio/shorts/<short>/ hard-linked to public/audio/bw-shortN.mp3.
set -e
MV="Stories/07 HowBrainwashingActuallyWorks/media/videos/shorts"
mkdir -p "$MV"
files=(Short1-TheSwitch Short2-BabyAndRat Short3-WorldDidntEnd)
for n in ${@:-1 2 3}; do
  f=${files[$((n-1))]}
  npx remotion render src/Brainwash/shorts/entry.tsx BW-Short$n "$MV/$f-4K.mp4" --scale=2 --gl=angle --crf=14 --audio-bitrate=320k
  echo "rendered $f"
done
echo "ALL DONE"
