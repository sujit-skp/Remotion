#!/usr/bin/env bash
# 004 Kaliningrad: render ONE 1080p part on the GPU (render-parts.mjs, NVENC, 3 Chrome workers, below-normal priority), then QC it.
# Its own bundle is built first, so code edits for the next part cannot break a running render. One render at a time.
# Usage (from QuillAndKingdom/): bash Stories/004_KaliningradWhereDidEveryoneGo/render-part.sh <N>  → media/videos/Kaliningrad-PartN.mp4, qcN.txt/.jpg
set -uo pipefail
n="${1:?part number}"
S=Stories/004_KaliningradWhereDidEveryoneGo; V=$S/media/videos; mkdir -p "$V"
VOICE=public/stories/004_KaliningradWhereDidEveryoneGo/voiceover.wav
TOTAL=72270   # FILM_SECONDS 2409 × 30
# the shot list must reach past this part (placeholder NEXT_BEAT in shots/index.ts), or its last shot gets a wrong length
python -X utf8 tools/kaliningrad_cues.py --covers "$n" || exit 1
B="$(cygpath -m "${TEMP:?}")/qk-kaliningrad-bundle-p$n"
touch "$V/render.lock"
trap 'rm -f "$V/render.lock"' EXIT
fail() { rm -f "$V/render.lock"; echo "$(date +%H:%M) part $n: $1 (see $V/render-p$n.log)" | tee -a "$V/chain.log"; exit 1; }
t0=$(date +%s); echo "$(date +%H:%M) part $n: render start"
node $S/bundle.mjs "$B" > "$V/render-p$n.log" 2>&1 || fail "BUNDLE FAILED"
node ../tools/render-parts.mjs KG-Film "$V/Kaliningrad.mp4" --only "$n" --no-join --bundle "$B" -- --concurrency=3 >> "$V/render-p$n.log" 2>&1 &
pid=$!
wpid=$(cat /proc/$pid/winpid 2>/dev/null)
[ -n "$wpid" ] && powershell -NoProfile -Command "(Get-Process -Id $wpid).PriorityClass = 'BelowNormal'" > /dev/null 2>&1
wait $pid
grep -q "Part $n complete" "$V/render-p$n.log" || fail "RENDER FAILED"
node $S/bundle.mjs "$B" --clean >> "$V/render-p$n.log" 2>&1
mv "$V/Kaliningrad-Part$n-4K.mp4" "$V/Kaliningrad-Part$n.mp4"   # render-parts names every preview -4K; this one is 1080p
s0=$(( (n - 1) * 4500 )); e0=$(( n * 4500 )); (( e0 > TOTAL )) && e0=$TOTAL
endok=0; (( e0 == TOTAL )) && endok=6
bash ../tools/qc-video.sh "$V/Kaliningrad-Part$n.mp4" "$VOICE" $(( (n - 1) * 150 )) $(( e0 - s0 )) "$V/qc$n.txt" "$V/qc$n.jpg" --label "part$n" --size 1920x1080 --lufs -16.6 --end-ok $endok --every 3 --under 18 > /dev/null 2>&1
rm -f "$V/render.lock"
echo "$(date +%H:%M) part $n: rendered + QC in $(( ($(date +%s) - t0) / 60 )) min — $(tail -1 "$V/qc$n.txt")" | tee -a "$V/chain.log"
