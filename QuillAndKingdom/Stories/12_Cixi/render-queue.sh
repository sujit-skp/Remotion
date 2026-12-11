#!/usr/bin/env bash
# 12 Cixi: render parts one at a time on the GPU as they are marked ready (user, 2026-12-11: "prepare all the parts
# and in parallel render one by one on the GPU"). Mark a part checked with: touch Stories/12_Cixi/media/videos/ready/N
# Skips parts whose qcN.txt already says PASS; retries a failed render once; 150 s GPU rest between parts.
# Usage (from QuillAndKingdom/, via run_in_background): bash Stories/12_Cixi/render-queue.sh <first> <last>
set -uo pipefail
V=Stories/12_Cixi/media/videos; mkdir -p "$V/ready"
for ((n = $1; n <= $2; n++)); do
  if grep -q "PASS" "$V/qc$n.txt" 2>/dev/null; then echo "part $n already PASS — skip"; continue; fi
  while [ ! -f "$V/ready/$n" ]; do sleep 20; done
  # wait for any other render (e.g. one started by hand) to finish
  while [ -f "$V/render.lock" ]; do sleep 20; done
  for try in 1 2; do
    rm -rf "$V/parts/Cixi-4K-frames-$(printf %02d $n)"
    bash Stories/12_Cixi/render-part.sh "$n" && break
    echo "$(date +%H:%M) part $n: try $try failed" | tee -a "$V/chain.log"
  done
  [ "$n" -lt "$2" ] && sleep 150
done
echo "$(date +%H:%M) queue $1-$2 done" | tee -a "$V/chain.log"
