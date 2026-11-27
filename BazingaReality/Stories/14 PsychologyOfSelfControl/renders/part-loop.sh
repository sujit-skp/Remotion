#!/usr/bin/env bash
# Story 14: 4K part loop (run from BazingaReality/): render SF-PartN in 4K (GPU path) → QC (tools/qc-video.sh) →
# 2.5-min GPU rest → next part (Story 13 pattern). One status line per step in renders/part-loop.status.
#   bash "Stories/14 PsychologyOfSelfControl/renders/part-loop.sh" 1 12
S="Stories/14 PsychologyOfSelfControl"
R="$S/renders"
P="$S/media/videos/parts"
ST="$R/part-loop.status"
VOICE="public/audio/selfcontrol-voice.wav"
mkdir -p "$P"
# frames per part (scripts/parts.tsx, 2026-11-27: sum 59162 = SF-Full)
FRAMES=(0 4808 4978 4656 5115 5131 4960 5176 4321 5253 5109 4969 4686)
LAST_PART=12
first=${1:-1}; last=${2:-12}
for N in $(seq "$first" "$last"); do
  NN=$(printf "%02d" "$N")
  start=0; for k in $(seq 1 $((N - 1))); do start=$((start + FRAMES[k])); done
  startS=$(python -c "print(round($start/30, 3))")
  echo "$(date +%H:%M:%S) START part $NN (frames ${FRAMES[$N]}, film ${startS}s)" >> "$ST"
  t0=$(date +%s)
  if ! node ../tools/render-parts.mjs "SF-Part$N" "$P/part$NN-4K.mp4" --4k --max 200 --force > "$R/part$NN-4K.log" 2>&1; then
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
