#!/usr/bin/env bash
# Story 18.3 (copied from 18.1): render HL-Full's audio (voice + SFX, no music) from a frozen bundle in chunks of
# 3 parts (~7 min; edges = part starts, all in sentence pauses), pad/trim each chunk to EXACTLY frames × 1600 samples,
# join losslessly -> media/audio/full-audio.wav. Frame counts are read from the bundle, so they always match the parts.
#   bash Stories/18.3EightLevelsOfHallucinationYourBrainCreatesWithoutDrugs/renders/full-audio.sh <bundleDir> [parts=11]   (run from BazingaReality/)
set -e
B=$1; NP=${2:-11}
S="Stories/18.3EightLevelsOfHallucinationYourBrainCreatesWithoutDrugs"
A="$S/media/audio"
mkdir -p "$A"
mapfile -t FR < <(npx remotion compositions "$B" 2>/dev/null | grep -E "^HL-Part[0-9]+ " | sort -t t -k2 -n | awk '{print $4}')
[ "${#FR[@]}" -eq "$NP" ] || { echo "expected $NP parts, got ${#FR[@]}"; exit 1; }
CUM=(0); for f in "${FR[@]}"; do CUM+=($(( ${CUM[-1]} + f ))); done
TOTAL=${CUM[$NP]}
EDGES=(); for ((i=0; i<NP; i+=3)); do EDGES+=(${CUM[$i]}); done; EDGES+=($TOTAL)
NC=$(( ${#EDGES[@]} - 1 ))
echo "parts: ${FR[*]}  total $TOTAL frames; chunk edges ${EDGES[*]}"
rm -f "$A"/audio-chunk-*.wav
for ((k=0; k<NC; k++)); do
  a=${EDGES[$k]}; b=$(( ${EDGES[$((k+1))]} - 1 ))
  n=$(( (b - a + 1) * 1600 ))
  echo "$(date +%H:%M:%S) audio chunk $k: frames $a-$b ($n samples)"
  npx remotion render "$B" HL-Full "$A/audio-raw-$k.wav" --codec=wav --frames=$a-$b --gl=angle --log=error
  ffmpeg -v error -y -i "$A/audio-raw-$k.wav" -af "apad=whole_len=$n,atrim=end_sample=$n" -c:a pcm_s16le -ar 48000 "$A/audio-chunk-$k.wav"
  rm -f "$A/audio-raw-$k.wav"
done
( cd "$A" && for ((k=0; k<NC; k++)); do echo "file 'audio-chunk-$k.wav'"; done > chunks.txt && ffmpeg -y -v error -f concat -safe 0 -i chunks.txt -c copy full-audio.wav && rm -f chunks.txt audio-chunk-*.wav )
python -X utf8 -c "import wave; w=wave.open(r'$A/full-audio.wav'); print('samples', w.getnframes(), 'want', $TOTAL*1600, 'rate', w.getframerate(), 'ch', w.getnchannels())"
echo "$(date +%H:%M:%S) done: $A/full-audio.wav"
