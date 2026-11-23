#!/bin/sh
# Unattended run: wait until NO Story 11 render / join / QC process has run for 10 minutes in a row (the GPU is really free,
# including the 5-min gaps between Story 11's parts), then rebuild Story 12's sound events + mix, render the three 4K parts
# (QC after each, 5 min GPU rest between parts), join them and QC the film.      sh go.sh > go.log 2>&1
cd "$(dirname "$0")"
busy() { powershell -NoProfile -Command "@(Get-CimInstance Win32_Process | Where-Object { \$_.CommandLine -match 'render.mjs elephant|render.mjs budge|finish.sh|qc-part.sh|qc-video.sh|render-all.sh' -and \$_.CommandLine -notmatch 'go.sh|Get-CimInstance' }).Count" | tr -d '\r'; }
echo "$(date +%H:%M) waiting for the GPU (Story 11 render/join/QC)"
idle=0
while [ $idle -lt 20 ]; do
  if [ "$(busy)" = "0" ]; then idle=$((idle + 1)); else idle=0; fi
  sleep 30
done
echo "$(date +%H:%M) GPU free for 10 min — events + mix"
E=../../popup/engine
node $E/render.mjs budge events
python -X utf8 $E/mix.py ../../popup/budge/events.json media/audio/film-voice.wav media/audio/music.mp3 media/audio/film-mix.wav --report > mix-report.txt 2>&1
head -2 mix-report.txt
rm -f media/audio/film-mix.m4a
echo "$(date +%H:%M) rendering"
if sh render-all.sh && sh finish.sh && bash qc-part.sh film; then echo "$(date +%H:%M) GO-DONE"; else echo "$(date +%H:%M) GO-FAILED"; fi
