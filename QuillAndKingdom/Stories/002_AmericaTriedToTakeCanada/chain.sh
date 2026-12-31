#!/usr/bin/env bash
# 002 Canada: render parts <from>..<to> one after another, taking turns with 001 Cuba on the one GPU: after each of our parts we
# let Cuba start its next one first (its render.lock appears), or carry on when it has not started one for 12 minutes.
# Stops when a part fails its render or QC. Usage: bash Stories/002_AmericaTriedToTakeCanada/chain.sh 1 11
set -uo pipefail
S=Stories/002_AmericaTriedToTakeCanada; CV=Stories/001_WhyUsaAttackedCuba/media/videos
for ((n = $1; n <= $2; n++)); do
  bash $S/render-part.sh "$n" || exit 1
  tail -1 "$S/media/videos/qc$n.txt" | grep -q ': PASS' || { echo "part $n did not pass QC: chain stopped"; exit 2; }
  if ((n < $2)); then for ((i = 0; i < 72; i++)); do [ -f "$CV/render.lock" ] && break; sleep 10; done; fi
done
echo "chain done: parts $1-$2"
