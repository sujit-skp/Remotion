#!/usr/bin/env bash
# 07 Japan: render ONE 4K part on the GPU (render-parts.mjs, NVENC), then QC it (tools/qc-video.sh) — the part loop
# (user, 2026-12-03): prepare part N+1 while N renders; QC N; start N+1 only when N passes.
# Usage (from QuillAndKingdom/): bash Stories/07_Japan/render-part.sh <N>   → media/videos/Japan-PartN-4K.mp4, qcN.txt/.jpg
set -uo pipefail
n="$1"
S=Stories/07_Japan; V=$S/media/videos; mkdir -p "$V"
OUT=$V/Japan-4K.mp4
VOICE=public/stories/07_Japan/voiceover.wav
TOTAL=79680   # FILM_SECONDS 2656 × 30
touch "$V/render.lock"
t0=$(date +%s); echo "$(date +%H:%M) part $n: render start"
node ../tools/render-parts.mjs JP-Film "$OUT" --4k --only "$n" --no-join > "$V/render4k-p$n.log" 2>&1
if ! grep -q "Part $n complete" "$V/render4k-p$n.log"; then rm -f "$V/render.lock"; echo "$(date +%H:%M) part $n: RENDER FAILED (see $V/render4k-p$n.log)"; exit 1; fi
s0=$(( (n - 1) * 4500 )); e0=$(( n * 4500 )); (( e0 > TOTAL )) && e0=$TOTAL
endok=0; (( e0 == TOTAL )) && endok=6
bash ../tools/qc-video.sh "$V/Japan-Part$n-4K.mp4" "$VOICE" $(( (n - 1) * 150 )) $(( e0 - s0 )) "$V/qc$n.txt" "$V/qc$n.jpg" --label "part$n" --lufs -16.6 --end-ok $endok --every 3 --under 18 > /dev/null 2>&1
rm -f "$V/render.lock"
echo "$(date +%H:%M) part $n: rendered + QC in $(( ($(date +%s) - t0) / 60 )) min — $(tail -1 "$V/qc$n.txt")"
