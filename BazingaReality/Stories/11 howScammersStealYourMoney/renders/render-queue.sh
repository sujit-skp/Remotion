#!/usr/bin/env bash
# Render Story 11 parts one after another (from BazingaReality/): bash "Stories/11 howScammersStealYourMoney/renders/render-queue.sh" 1 2 3
S="Stories/11 howScammersStealYourMoney"
for n in "$@"; do
  nn=$(printf "%02d" "$n")
  echo "== part $nn start $(date +%H:%M)" >> "$S/renders/queue.log"
  node ../tools/render-parts.mjs "SC-Part$n" "$S/media/videos/parts/part$nn-4K.mp4" --4k --max 400 --force > "$S/renders/part$nn.log" 2>&1
  echo "== part $nn exit $? $(date +%H:%M)" >> "$S/renders/queue.log"
done
