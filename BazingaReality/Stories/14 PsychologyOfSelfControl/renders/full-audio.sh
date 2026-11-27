#!/usr/bin/env bash
# Story 14: render SF-Full's audio (voice + SFX, no music) in 4 chunks of ~8 min (edges = part starts 1/4/7/10, which sit
# in pauses), trim/pad every chunk to EXACTLY frames × 1600 samples (Story 13 bug: chunks came out 16 samples short),
# join losslessly -> media/audio/full-audio.wav. Run from BazingaReality/. One render at a time (8 GB laptop).
set -e
S="Stories/14 PsychologyOfSelfControl"
A="$S/media/audio"
mkdir -p "$A"
# chunk edges in frames (scripts/parts.tsx, 2026-11-27: 12 parts, 59162 frames)
EDGES=(0 14442 29648 44398 59162)
rm -f "$A"/audio-chunk-*.wav
for k in 0 1 2 3; do
  a=${EDGES[$k]}; b=$(( ${EDGES[$((k+1))]} - 1 ))
  n=$(( (b - a + 1) * 1600 ))
  echo "$(date +%H:%M:%S) audio chunk $k: frames $a-$b ($n samples)"
  npx remotion render src/SelfControl/entry.tsx SF-Full "$A/audio-raw-$k.wav" --codec=wav --frames=$a-$b --log=error
  ffmpeg -v error -y -i "$A/audio-raw-$k.wav" -af "apad=whole_len=$n,atrim=end_sample=$n" -c:a pcm_s16le -ar 48000 "$A/audio-chunk-$k.wav"
  rm -f "$A/audio-raw-$k.wav"
done
( cd "$A" && for k in 0 1 2 3; do echo "file 'audio-chunk-$k.wav'"; done > chunks.txt && ffmpeg -y -v error -f concat -safe 0 -i chunks.txt -c copy full-audio.wav && rm -f chunks.txt audio-chunk-*.wav )
python -X utf8 -c "import wave; w=wave.open(r'$A/full-audio.wav'); print('samples', w.getnframes(), 'want', 59162*1600, 'rate', w.getframerate(), 'ch', w.getnchannels())"
echo "$(date +%H:%M:%S) done: $A/full-audio.wav"
