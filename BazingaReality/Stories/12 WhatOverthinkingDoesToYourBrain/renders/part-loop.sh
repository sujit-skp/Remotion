#!/usr/bin/env bash
# Story 12: 4K part loop (run from BazingaReality/): render OT-PartN in 4K (GPU path) → QC (tools/qc-video.sh) →
# 2.5-min GPU rest → next part (user, 2026-11-24). One status line per step in renders/part-loop.status.
#   bash "Stories/12 WhatOverthinkingDoesToYourBrain/renders/part-loop.sh" 2 8
S="Stories/12 WhatOverthinkingDoesToYourBrain"
R="$S/renders"
P="$S/media/videos/parts"
ST="$R/part-loop.status"
VOICE="public/audio/overthink-voice.wav"
# frames per part (compositions.tsx PART_ENDS, checked 2026-11-24: sum 35375 = OT-Full) and start frame in the film
FRAMES=(0 4512 4697 4797 4473 4525 4946 4458 2967)
first=${1:-2}; last=${2:-8}
for N in $(seq "$first" "$last"); do
  NN=$(printf "%02d" "$N")
  start=0; for k in $(seq 1 $((N - 1))); do start=$((start + FRAMES[k])); done
  startS=$(python -c "print(round($start/30, 3))")
  echo "$(date +%H:%M:%S) START part $NN (frames ${FRAMES[$N]}, film ${startS}s)" >> "$ST"
  t0=$(date +%s)
  if ! node ../tools/render-parts.mjs "OT-Part$N" "$P/part$NN-4K.mp4" --4k --max 200 --force > "$R/part$NN-4K.log" 2>&1; then
    echo "$(date +%H:%M:%S) RENDER FAILED part $NN (see part$NN-4K.log)" >> "$ST"; exit 1
  fi
  echo "$(date +%H:%M:%S) RENDERED part $NN in $(( ($(date +%s) - t0) / 60 )) min" >> "$ST"
  endok=0; [ "$N" = 8 ] && endok=2.5
  line=$(bash ../tools/qc-video.sh "$P/part$NN-4K.mp4" "$VOICE" "$startS" "${FRAMES[$N]}" "$R/qc-part$NN.txt" "$R/qc-part$NN.jpg" --label "part$NN" --lufs -23.5 --end-ok "$endok" | tail -1)
  echo "$(date +%H:%M:%S) $line" >> "$ST"
  if [ "$N" -lt "$last" ]; then
    echo "$(date +%H:%M:%S) REST 2.5 min" >> "$ST"; sleep 150
  fi
done
echo "$(date +%H:%M:%S) LOOP DONE parts $first-$last" >> "$ST"
