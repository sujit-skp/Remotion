#!/usr/bin/env bash
# Story 04 Shorts: Andrew HD voiceover (retries while Azure's HD voices are busy) -> 0.15 s pauses ->
# 4K vertical renders (2160x3840). Run from BazingaReality/:  bash "Stories/04 WhyIgnoringWorks/shorts/make-shorts.sh"
# A Short whose voiceover-original.wav already exists keeps its voiceover (delete it by hand to redo).
set -e
D="Stories/04 WhyIgnoringWorks/shorts"
MA="Stories/04 WhyIgnoringWorks/media/audio/shorts"
MV="Stories/04 WhyIgnoringWorks/media/videos/shorts"
mkdir -p "$MV"
names=(short1-painkiller short2-cyberball short3-fight-vs-silence)
files=(Short1-Painkiller Short2-Cyberball Short3-FightVsSilence)
for i in 0 1 2; do
  s=${names[$i]}; n=$((i+1))
  if [ ! -f "$MA/$s/voiceover-original.wav" ]; then
    ok=0
    for k in $(seq 1 120); do
      if node ../tools/tts.mjs --file "$D/$s/script.txt" --voice ${VOICE:-en-US-Andrew:DragonHDLatestNeural} --wav --gap 150 --para-gap 150 --out "$D/$s/voiceover" > "$D/$s/tts-log.txt" 2>&1; then
        echo "$s VO ok (try $k)"; ok=1; break
      fi
      echo "$s VO busy (try $k)"; sleep 90
    done
    [ $ok = 1 ] || { echo "$s VO never succeeded"; exit 1; }
    python -I -X utf8 scripts/cap-pauses.py "$D/$s/voiceover" --cap 0.15
    mkdir -p "$MA/$s" && mv -f "$D/$s/"voiceover*.wav "$MA/$s/"
  fi
  cp "$D/$s/voiceover.json" "src/WhyIgnoring/shorts/vo$n.json"
  ln -f "$MA/$s/voiceover.wav" "public/audio/wi-short$n.wav"
done
for i in 0 1 2; do
  n=$((i+1)); s=${names[$i]}
  npx remotion render src/WhyIgnoring/shorts/entry.tsx WI-Short$n "$MV/${files[$i]}-4K.mp4" --scale=2 --gl=angle --crf=14 --audio-bitrate=320k
  echo "rendered $s"
done
echo "ALL DONE"
