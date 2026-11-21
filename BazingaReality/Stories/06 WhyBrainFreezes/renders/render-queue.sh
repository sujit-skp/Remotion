#!/usr/bin/env bash
# Story 06: render the given parts in 4K one after another (run from BazingaReality/):
#   bash "Stories/06 WhyBrainFreezes/renders/render-queue.sh" 1 2 3
R="Stories/06 WhyBrainFreezes/renders"   # logs
V="Stories/06 WhyBrainFreezes/media/videos"   # part MP4s
for n in "$@"; do
  echo "=== Part $n $(date +%T)" >> "$R/render-queue-log.txt"
  node ../tools/render-parts.mjs "BF-Part$n" "$V/Brain Freezes - Part$n-4K.mp4" --4k --force > "$R/part$n-render-log.txt" 2>&1
  echo "    exit $? $(date +%T)" >> "$R/render-queue-log.txt"
done
