#!/usr/bin/env bash
# Story 08 Shorts: render the 4K vertical Shorts (2160x3840), one at a time. Run from BazingaReality/. Pass numbers to render only some (e.g. 2 3).
# VO (ElevenLabs "Brian", Creator-plan key): node ../tools/tts.mjs --engine eleven --key-var ELEVENLABS_API_KEY2
#     --voice nPczCjzI2devNBz1zQrb --file "$D/<short>/script.txt" --out "$D/<short>/voiceover"; then mp3 → wav, word edges snapped
#     to the sound, scripts/cap-pauses.py --cap 0.15; WAV in media/audio/shorts/<short>/ hard-linked to public/audio/aw-shortN.wav,
#     voiceover.json hard-linked to src/Aware/shorts/voN.json.
set -e
MV="Stories/08 WhyBeingToAwareHurts/media/videos/shorts"
mkdir -p "$MV"
files=(Short1-RoomScan Short2-DoubleClick Short3-TiredLater)
for n in ${@:-1 2 3}; do
  f=${files[$((n-1))]}
  npx remotion render src/Aware/shorts/entry.tsx AW-Short$n "$MV/$f-4K.mp4" --scale=2 --gl=angle --crf=14 --audio-bitrate=320k
  echo "rendered $f"
done
echo "ALL DONE"
