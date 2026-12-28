#!/usr/bin/env bash
# 16 Baltic Fleet: render ONE 4K part on the GPU (render-parts.mjs, NVENC, 3 Chrome workers, below-normal priority), then QC
# it (tools/qc-video.sh) — the part loop (user, 2026-12-07): prepare part N+1 while N renders; QC N; start N+1 only
# when N passes.
# Usage (from QuillAndKingdom/): [W=<chrome workers, default 3>] bash Stories/16_BalticFleet1904/render-part.sh <N>   → media/videos/Baltic-PartN-4K.mp4, qcN.txt/.jpg
set -uo pipefail
n="$1"
S=Stories/16_BalticFleet1904; V=$S/media/videos; mkdir -p "$V"
OUT=$V/Baltic-4K.mp4
VOICE=public/stories/16_BalticFleet1904/voiceover.wav
TOTAL=72570   # FILM_SECONDS 2419 × 30
touch "$V/render.lock"
t0=$(date +%s); echo "$(date +%H:%M) part $n: render start"
node ../tools/render-parts.mjs BF-Film "$OUT" --4k --only "$n" --no-join -- --concurrency=${W:-3} > "$V/render4k-p$n.log" 2>&1 &
pid=$!
wpid=$(cat /proc/$pid/winpid 2>/dev/null)
[ -n "$wpid" ] && powershell -NoProfile -Command "(Get-Process -Id $wpid).PriorityClass = 'BelowNormal'" > /dev/null 2>&1
wait $pid
if ! grep -q "Part $n complete" "$V/render4k-p$n.log"; then rm -f "$V/render.lock"; echo "$(date +%H:%M) part $n: RENDER FAILED (see $V/render4k-p$n.log)"; exit 1; fi
s0=$(( (n - 1) * 4500 )); e0=$(( n * 4500 )); (( e0 > TOTAL )) && e0=$TOTAL
endok=0; (( e0 == TOTAL )) && endok=6
bash ../tools/qc-video.sh "$V/Baltic-Part$n-4K.mp4" "$VOICE" $(( (n - 1) * 150 )) $(( e0 - s0 )) "$V/qc$n.txt" "$V/qc$n.jpg" --label "part$n" --lufs -16.6 --end-ok $endok --every 3 --under 18 > /dev/null 2>&1
rm -f "$V/render.lock"
echo "$(date +%H:%M) part $n: rendered + QC in $(( ($(date +%s) - t0) / 60 )) min — $(tail -1 "$V/qc$n.txt")" | tee -a "$V/chain.log"
