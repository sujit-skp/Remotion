#!/usr/bin/env bash
# Story 18.3 (copied from 17.3): render ONE part in 4K (GPU path) from a frozen bundle, then QC it (tools/qc-video.sh).
# Part loop (user, 2026-11-30): part N renders while part N+1 is prepared; QC N → start N+1 → prepare N+2.
#   bash "Stories/18.3EightLevelsOfHallucinationYourBrainCreatesWithoutDrugs/renders/part.sh" <N> <bundleDir> [last]     (run from BazingaReality/)
# The bundle comes from: npx remotion bundle src/Halluc/entry.tsx --out-dir=<bundleDir>  (code edits after that
# cannot change this render). Status lines go to renders/part-loop.status.
set -u
N=$1; B=$2; LAST=${3:-0}
S="Stories/18.3EightLevelsOfHallucinationYourBrainCreatesWithoutDrugs"
R="$S/renders"; P="$S/media/videos/parts"; ST="$R/part-loop.status"
VOICE="public/audio/halluc-voice.wav"
mkdir -p "$P"
NN=$(printf "%02d" "$N")
# frames of every HL-PartK from the bundle → this part's start (s) and length (frames)
mapfile -t FR < <(npx remotion compositions "$B" 2>/dev/null | grep -E "^HL-Part[0-9]+ " | sort -t t -k2 -n | awk '{print $1, $4}')
start=0; frames=0
for line in "${FR[@]}"; do
  id=${line%% *}; f=${line##* }; k=${id#HL-Part}
  if [ "$k" -lt "$N" ]; then start=$((start + f)); elif [ "$k" -eq "$N" ]; then frames=$f; fi
done
[ "$frames" -gt 0 ] || { echo "$(date +%H:%M:%S) part $NN: HL-Part$N not in bundle" >> "$ST"; exit 1; }
startS=$(python -c "print(round($start/30, 3))")
echo "$(date +%H:%M:%S) START part $NN (frames $frames, film ${startS}s)" >> "$ST"
t0=$(date +%s)
# keep the render processes at below-normal priority (laptop stays usable); stops when the render ends
( while [ ! -f "$R/.part$NN.done" ]; do
    powershell -NoProfile -Command "Get-Process chrome-headless-shell,ffmpeg -ErrorAction SilentlyContinue | ForEach-Object { try { \$_.PriorityClass = 'BelowNormal' } catch {} }" >/dev/null 2>&1
    sleep 20
  done; rm -f "$R/.part$NN.done" ) &
if ! node ../tools/render-parts.mjs "HL-Part$N" "$P/part$NN-4K.mp4" --4k --max 200 --force --bundle "$B" -- --concurrency=3 > "$R/part$NN-4K.log" 2>&1; then
  touch "$R/.part$NN.done"
  echo "$(date +%H:%M:%S) RENDER FAILED part $NN (see part$NN-4K.log)" >> "$ST"; exit 1
fi
touch "$R/.part$NN.done"
echo "$(date +%H:%M:%S) RENDERED part $NN in $(( ($(date +%s) - t0) / 60 )) min" >> "$ST"
endok=0; [ "$LAST" = "1" ] && endok=2.5
line=$(bash ../tools/qc-video.sh "$P/part$NN-4K.mp4" "$VOICE" "$startS" "$frames" "$R/qc-part$NN.txt" "$R/qc-part$NN.jpg" --label "part$NN" --lufs -23.5 --end-ok "$endok" | tail -1)
echo "$(date +%H:%M:%S) $line" >> "$ST"
echo "$line"
# GPU rest: 2 min after every render + QC (user, 2026-12-29). The script only ends after it, so "finished" also means "GPU rested".
sleep 120
echo "$(date +%H:%M:%S) GPU RESTED 2 min after part $NN" >> "$ST"
