#!/usr/bin/env bash
# V2 (story-review rewrite) final render: TB-Full in 4K through tools/render-parts.mjs (GPU when NVENC
# works, else CPU), then ffprobe, then the v2 film replaces the v1 renders. Progress: render-v2-log.txt.
# Re-run after a fix: parts that already exist are skipped (delete renders/v2/parts/<part> to redo one).
cd "/c/Users/Sujit Prasad/Documents/Remotion/BazingaReality" || exit 1
R="Stories/03 How To Trick Your Brain/renders"
OUT="$R/v2/How To Trick Your Brain-FULL-4K.mp4"
LOG="$R/render-v2-log.txt"
echo "start $(date)" > "$LOG"
node ../tools/render-parts.mjs TB-Full "$OUT" --4k >> "$LOG" 2>&1 || { echo "RENDER FAILED $(date)" >> "$LOG"; exit 1; }

# 3840x2160, audio present, duration = the composition (~641 s: voiceover 637.4 s + tail)
W=$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0 "$OUT" | tr -d "[:space:]" | sed "s/,$//")
A=$(ffprobe -v error -select_streams a:0 -show_entries stream=codec_name -of csv=p=0 "$OUT" | tr -d "[:space:]" | sed "s/,$//")
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT" | tr -d "[:space:]" | sed "s/,$//")
echo "check: $W audio=$A duration=$D" >> "$LOG"
if [ "$W" != "3840,2160" ] || [ -z "$A" ] || [ "$(printf '%.0f' "$D")" -lt 637 ]; then echo "CHECK FAILED, v1 kept" >> "$LOG"; exit 1; fi

# Replace v1 (no extra copies kept)
rm -f "$R"/TB-Part?-4K.mp4 "$R/full-audio.wav" "$R/parts.txt" "$R/How To Trick Your Brain-FULL-4K.mp4"
mv "$OUT" "$R/How To Trick Your Brain-FULL-4K.mp4"
echo "ALL DONE $(date)" >> "$LOG"
