#!/usr/bin/env bash
# Renders every part of "How To Trick Your Brain" in top-quality 4K, one at a time, then the full audio
# mix, then joins everything into one MP4. Progress: render-log.txt in this folder.
cd "/c/Users/Sujit Prasad/Documents/Remotion/BazingaReality" || exit 1
R="Stories/03 How To Trick Your Brain/renders"
LOG="$R/render-log.txt"
echo "start $(date)" > "$LOG"
for i in 1 2 3 4 5 6; do
  if [ -f "$R/TB-Part$i-4K.mp4" ]; then echo "skip part $i (exists)" >> "$LOG"; continue; fi
  echo "part $i start $(date)" >> "$LOG"
  npx remotion render TB-Part$i "$R/TB-Part$i-4K.mp4" --scale=2 --image-format=png --crf=12 --x264-preset=slow --color-space=bt709 --audio-bitrate=320k --log=error >> "$LOG" 2>&1 || { echo "part $i FAILED $(date)" >> "$LOG"; exit 1; }
  echo "part $i done $(date)" >> "$LOG"
done
echo "audio start $(date)" >> "$LOG"
npx remotion render TB-Full "$R/full-audio.wav" --codec=wav --log=error >> "$LOG" 2>&1 || { echo "audio FAILED" >> "$LOG"; exit 1; }
: > "$R/parts.txt"
for i in 1 2 3 4 5 6; do echo "file 'TB-Part$i-4K.mp4'" >> "$R/parts.txt"; done
(cd "$R" && ffmpeg -y -loglevel error -f concat -safe 0 -i parts.txt -i full-audio.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k "How To Trick Your Brain-FULL-4K.mp4") >> "$LOG" 2>&1 || { echo "join FAILED" >> "$LOG"; exit 1; }
echo "ALL DONE $(date)" >> "$LOG"
