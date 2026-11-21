#!/usr/bin/env bash
# Story 11 v2 — render the remaining parts one after another (user, 2026-11-19: part loop; GPU rests 5 min between parts).
# Waits for any running render-parts.mjs to finish, then for each part: 4K render (--cq 13) → automatic QC log
# (ffprobe + EBU R128 + expected length) → 5-min rest. Visual QC (a frame every 3 s) is still done by hand afterwards.
# Run from BazingaReality/:  bash "Stories/11 howScammersStealYourMoney/scripts/v2-render-queue.sh" 7 8 9 10 11
# Log: Stories/11 howScammersStealYourMoney/mediav2/queue.log
set -u
cd "$(dirname "$0")/../../.." || exit 1   # → BazingaReality/
S="Stories/11 howScammersStealYourMoney"
LOG="$S/mediav2/queue.log"
# part ends (absolute s), from src/ScamV2/print-stars.tsx
declare -A A=([6]=813.553 [7]=982.601 [8]=1150.380 [9]=1318.026 [10]=1474.766 [11]=1626.486)
declare -A B=([6]=982.601 [7]=1150.380 [8]=1318.026 [9]=1474.766 [10]=1626.486 [11]=1807.870)
log() { echo "[$(date '+%F %T')] $*" | tee -a "$LOG"; }

busy() { powershell.exe -NoProfile -Command "(Get-CimInstance Win32_Process -Filter \"Name='node.exe'\").CommandLine" 2>/dev/null | grep -q "render-parts.mjs"; }
while busy; do sleep 30; done
log "queue start: parts $*"
log "GPU rest 5 min before the first part (the previous render may have just finished)"; sleep 300
for n in "$@"; do
  out="$S/mediav2/part$(printf %02d "$n")-v2-4K.mp4"
  log "part $n: render → $out"
  ok=0
  for try in 1 2; do   # Chrome sometimes crashes mid-render (Part 1); a retry has always gone through
    if node ../tools/render-parts.mjs "SCV2-Part$n" "$out" --4k --max 400 --cq 13 > "$S/mediav2/render-part$n.log" 2>&1; then ok=1; break; fi
    log "part $n: render failed (try $try)"
  done
  [ $ok = 1 ] || { log "part $n: FAILED twice — stopping"; exit 1; }
  dur=$(ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 "$out")
  exp=$(python -c "print(round(${B[$n]} - ${A[$n]}, 3))")
  res=$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate -of csv=p=0 "$out")
  loud=$(ffmpeg -hide_banner -nostats -i "$out" -map 0:a -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I:|Peak:)" | tr -s ' ' | paste -sd' ')
  log "part $n: QC $res dur=$dur (exp $exp) $loud"
  rm -f "$S/mediav2/render-part$n.log"
  [ "$n" != "${@: -1}" ] && { log "part $n: GPU rest 5 min"; sleep 300; }
done
log "queue done"
