#!/usr/bin/env bash
# QC one rendered video (a part preview or the joined film): ffprobe facts, EBU R128 loudness + true peak,
# black/frozen stretches, and a contact sheet with a frame every 10 s.
# Usage: bash tools/qc_part.sh <video.mp4> <sheet.jpg> [every_seconds=10]
set -euo pipefail
in="$1"; sheet="$2"; every="${3:-10}"
echo "== ffprobe"
ffprobe -v error -show_entries stream=codec_type,codec_name,width,height,r_frame_rate,sample_rate,channels -show_entries format=duration,size -of compact=p=0:nk=0 "$in"
echo "== loudness (target ≈ −16.6 LUFS, peak < −1 dBTP)"
ffmpeg -hide_banner -nostats -i "$in" -map 0:a -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I:|Peak:|LRA:)" | tr -s ' '
echo "== black frames (≥ 0.5 s) / frozen video (≥ 4 s), on a 480p copy"
ffmpeg -hide_banner -nostats -i "$in" -map 0:v -vf "scale=480:-2,blackdetect=d=0.5:pix_th=0.06,freezedetect=n=0.001:d=4" -f null - 2>&1 | grep -E "black_start|freeze_start|freeze_duration" | head -20 || true
echo "== contact sheet: $sheet"
ffmpeg -v error -y -i "$in" -vf "fps=1/$every,scale=480:-2,tile=4x4:padding=4" -frames:v 1 "$sheet"
