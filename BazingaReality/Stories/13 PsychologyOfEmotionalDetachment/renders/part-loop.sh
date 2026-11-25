#!/usr/bin/env bash
# Story 13: 4K part loop (run from BazingaReality/): render ED-PartN in 4K (GPU path) → QC (tools/qc-video.sh) →
# 2.5-min GPU rest → next part (Story 12 pattern). One status line per step in renders/part-loop.status.
#   bash "Stories/13 PsychologyOfEmotionalDetachment/renders/part-loop.sh" 1 13
S="Stories/13 PsychologyOfEmotionalDetachment"
R="$S/renders"
P="$S/media/videos/parts"
ST="$R/part-loop.status"
VOICE="public/audio/detach-voice.wav"
mkdir -p "$P"
# frames per part (compositions.tsx PART_ENDS, 2026-11-25: sum 63692 = ED-Full)
FRAMES=(0 4587 5716 4926 4536 5033 4547 5545 4172 5287 4929 5387 4265 4762)
LAST_PART=13
first=${1:-1}; last=${2:-13}
for N in $(seq "$first" "$last"); do
  NN=$(printf "%02d" "$N")
  start=0; for k in $(seq 1 $((N - 1))); do start=$((start + FRAMES[k])); done
  startS=$(python -c "print(round($start/30, 3))")
  echo "$(date +%H:%M:%S) START part $NN (frames ${FRAMES[$N]}, film ${startS}s)" >> "$ST"
  t0=$(date +%s)
  if ! node ../tools/render-parts.mjs "ED-Part$N" "$P/part$NN-4K.mp4" --4k --max 200 --force > "$R/part$NN-4K.log" 2>&1; then
    echo "$(date +%H:%M:%S) RENDER FAILED part $NN (see part$NN-4K.log)" >> "$ST"; exit 1
  fi
  echo "$(date +%H:%M:%S) RENDERED part $NN in $(( ($(date +%s) - t0) / 60 )) min" >> "$ST"
  endok=0; [ "$N" = "$LAST_PART" ] && endok=2.5
  line=$(bash ../tools/qc-video.sh "$P/part$NN-4K.mp4" "$VOICE" "$startS" "${FRAMES[$N]}" "$R/qc-part$NN.txt" "$R/qc-part$NN.jpg" --label "part$NN" --lufs -23.5 --end-ok "$endok" | tail -1)
  echo "$(date +%H:%M:%S) $line" >> "$ST"
  if [ "$N" -lt "$last" ]; then
    echo "$(date +%H:%M:%S) REST 2.5 min" >> "$ST"; sleep 150
  fi
done
echo "$(date +%H:%M:%S) LOOP DONE parts $first-$last" >> "$ST"
