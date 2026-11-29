#!/usr/bin/env bash
# GPU version of render-part.sh (user, 2026-11-28: "use the gpu"): Chrome draws 4K JPEG frames (--gl=angle), then NVENC encodes
# them (same settings as tools/render-parts.mjs: p4, VBR cq 18, spatial AQ) — no CPU x264 fighting Chrome for the CPU.
# Audio, remux, QC and flicker check exactly as render-part.sh.
#   bash "QuillAndKingdom/Stories/06_MongolEmpire/render-part-gpu.sh" <N> <fromFrame> <toFrame>     (run from the repo root)
set -u
N=$1; FROM=$2; TO=$3
ROOT="$(pwd)"; QK="$ROOT/QuillAndKingdom"; ST="$QK/Stories/06_MongolEmpire"
PARTS="$ST/media/videos/parts"; QA="$ST/qa"; mkdir -p "$PARTS" "$QA"
TMP="${TMPDIR:-/tmp}/mn-p$N"; mkdir -p "$TMP"
OUT="$PARTS/MongolEmpire-Part$N-4K.mp4"; STATUS="$QA/part$N.status"
NV="$ROOT/node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe"
say() { echo "$(date +%H:%M) $*" | tee -a "$STATUS"; }
cd "$QK"
say "part$N start GPU ($FROM-$TO)"
rm -rf "$TMP/bundle" "$TMP/frames"; npx remotion bundle src/index.ts --out-dir="$TMP/bundle" > "$TMP/bundle.log" 2>&1 || { say "bundle FAILED"; exit 1; }
say "bundled; rendering frames"
npx remotion render "$TMP/bundle" MN-Film "$TMP/frames" --frames=$FROM-$TO --sequence --image-format=jpeg --jpeg-quality=95 --scale=2 --gl=angle > "$TMP/video.log" 2>&1 || { say "frame render FAILED (see $TMP/video.log)"; exit 1; }
FIRST=$(ls "$TMP/frames" | grep '\.jpeg$' | sort -V | head -1)
PRE=$(echo "$FIRST" | sed -E 's/[0-9]+\.jpeg$//'); NUM=$(echo "$FIRST" | sed -E 's/^.*[^0-9]([0-9]+)\.jpeg$/\1/; s/^([0-9]+)\.jpeg$/\1/')
COUNT=$(ls "$TMP/frames" | grep -c '\.jpeg$')
say "frames done ($COUNT); NVENC encode"
"$NV" -hide_banner -loglevel error -y -framerate 30 -start_number $((10#$NUM)) -i "$TMP/frames/$PRE%0${#NUM}d.jpeg" -c:v h264_nvenc -preset p4 -rc vbr -cq 18 -spatial-aq 1 -b:v 0 -pix_fmt yuv420p "$TMP/video.mp4" || { say "NVENC encode FAILED"; exit 1; }
rm -rf "$TMP/frames"
say "video done; rendering audio"
npx remotion render "$TMP/bundle" MN-Film "$TMP/audio.wav" --frames=$FROM-$TO --codec=wav > "$TMP/audio.log" 2>&1 || { say "audio render FAILED"; exit 1; }
ffmpeg -y -v error -i "$TMP/video.mp4" -i "$TMP/audio.wav" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -shortest "$OUT" || { say "remux FAILED"; exit 1; }
rm -f "$TMP/video.mp4" "$TMP/audio.wav"
say "remuxed -> $OUT; QC"
cd "$ROOT"
START=$(python -c "print(round($FROM/30,6))")
bash tools/qc-video.sh "$OUT" "$QK/public/stories/06_MongolEmpire/voiceover.wav" "$START" $((TO-FROM+1)) "$QA/qc-part$N.txt" "$QA/qc-part$N.jpg" --label part$N --lufs -16.6 --end-ok 0 > /dev/null 2>&1
say "$(tail -1 "$QA/qc-part$N.txt")"
python -X utf8 QuillAndKingdom/tools/flickercheck.py "$OUT" "$QA/flick-p$N" --start "$START" > "$QA/flick-p$N.txt" 2>&1
say "flicker check: $(tail -1 "$QA/flick-p$N.txt")"
rm -rf "$TMP/bundle"
say "part$N DONE"
