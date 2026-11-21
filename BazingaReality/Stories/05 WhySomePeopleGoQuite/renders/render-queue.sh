#!/usr/bin/env bash
# Story 05: render the given parts in 4K one after another (run from BazingaReality/):
#   bash "Stories/05 WhySomePeopleGoQuite/renders/render-queue.sh" 1 2 3 4 5
R="Stories/05 WhySomePeopleGoQuite/renders"   # logs
V="Stories/05 WhySomePeopleGoQuite/media/videos"   # part MP4s (render-parts keeps its pieces in $V/parts)
for n in "$@"; do
  echo "=== Part $n $(date +%T)" >> "$R/render-queue-log.txt"
  node ../tools/render-parts.mjs "GQ-Part$n" "$V/Go Quiet - Part$n-4K.mp4" --4k --force > "$R/part$n-render-log.txt" 2>&1
  echo "    exit $? $(date +%T)" >> "$R/render-queue-log.txt"
done
