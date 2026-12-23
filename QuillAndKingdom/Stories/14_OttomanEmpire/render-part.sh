#!/usr/bin/env bash
# 14 Ottoman Empire: render ONE 4K part on the GPU (render-parts.mjs, NVENC, 3 Chrome workers, below-normal priority), then QC
# it (tools/qc-video.sh) — the part loop (user, 2026-12-07): prepare part N+1 while N renders; QC N; start N+1 only
# when N passes.
# Usage (from QuillAndKingdom/): [W=<chrome workers, default 3>] bash Stories/14_OttomanEmpire/render-part.sh <N>   → media/videos/Ottoman-PartN-4K.mp4, qcN.txt/.jpg
set -uo pipefail
n="$1"
S=Stories/14_OttomanEmpire; V=$S/media/videos; mkdir -p "$V"
OUT=$V/Ottoman-4K.mp4
VOICE=public/stories/14_OttomanEmpire/voiceover.wav
TOTAL=83550   # FILM_SECONDS 2785 × 30
touch "$V/render.lock"
t0=$(date +%s); echo "$(date +%H:%M) part $n: render start"
node ../tools/render-parts.mjs OT-Film "$OUT" --4k --only "$n" --no-join -- --concurrency=${W:-3} > "$V/render4k-p$n.log" 2>&1 &
pid=$!
wpid=$(cat /proc/$pid/winpid 2>/dev/null)
[ -n "$wpid" ] && powershell -NoProfile -Command "(Get-Process -Id $wpid).PriorityClass = 'BelowNormal'" > /dev/null 2>&1
wait $pid
if ! grep -q "Part $n complete" "$V/render4k-p$n.log"; then rm -f "$V/render.lock"; echo "$(date +%H:%M) part $n: RENDER FAILED (see $V/render4k-p$n.log)"; exit 1; fi
s0=$(( (n - 1) * 4500 )); e0=$(( n * 4500 )); (( e0 > TOTAL )) && e0=$TOTAL
endok=0; (( e0 == TOTAL )) && endok=6
bash ../tools/qc-video.sh "$V/Ottoman-Part$n-4K.mp4" "$VOICE" $(( (n - 1) * 150 )) $(( e0 - s0 )) "$V/qc$n.txt" "$V/qc$n.jpg" --label "part$n" --lufs -16.6 --end-ok $endok --every 3 --under 18 > /dev/null 2>&1
rm -f "$V/render.lock"
echo "$(date +%H:%M) part $n: rendered + QC in $(( ($(date +%s) - t0) / 60 )) min — $(tail -1 "$V/qc$n.txt")" | tee -a "$V/chain.log"
