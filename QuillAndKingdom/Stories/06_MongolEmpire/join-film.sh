#!/usr/bin/env bash
# Join the 28 Mongol 4K parts into the film + whole-film QC.   Run from the repo root:  bash QuillAndKingdom/Stories/06_MongolEmpire/join-film.sh
# Video: each part -> MPEG-TS -> concat (Story 12: the mp4 concat demuxer dropped frames).
# Audio: each part's AAC decoded and cut/padded to exactly frames x 1600 samples (48 kHz / 30 fps), concatenated, 2 s fade at the end.
set -eu
ST="QuillAndKingdom/Stories/06_MongolEmpire"
V="$ST/media/videos"; P="$V/parts"; OUT="$V/MongolEmpire-4K.mp4"
T="${TMPDIR:-/tmp}/mn-join"; rm -rf "$T"; mkdir -p "$T"
RANGES="1 0 3873|2 3874 7988|3 7989 12525|4 12526 16961|5 16962 21348|6 21349 25262|7 25263 29258|8 29259 33109|9 33110 37599|10 37600 41495|11 41496 45868|12 45869 49273|13 49274 53582|14 53583 57631|15 57632 61975|16 61976 66452|17 66453 70790|18 70791 75157|19 75158 79655|20 79656 83921|21 83922 88051|22 88052 92107|23 92108 96599|24 96600 100767|25 100768 105114|26 105115 108780|27 108781 113212|28 113213 117747"
LIST=""; : > "$T/audio.txt"; TOTAL=0
IFS='|'; for r in $RANGES; do
  IFS=' ' read -r n a b <<< "$r"
  f="$P/MongolEmpire-Part$n-4K.mp4"
  [ -f "$f" ] || { echo "MISSING part $n"; exit 1; }
  grep -q "PASS" "$ST/qa/qc-part$n.txt" || { echo "part $n has no QC PASS"; exit 1; }
  frames=$((b - a + 1)); TOTAL=$((TOTAL + frames))
  got=$(ffprobe -v error -select_streams v:0 -count_packets -show_entries stream=nb_read_packets -of csv=p=0 "$f" | tr -dc "0-9")
  [ "$got" = "$frames" ] || { echo "part $n: $got frames, want $frames"; exit 1; }
  ffmpeg -v error -y -i "$f" -map 0:v -c copy -bsf:v h264_mp4toannexb -f mpegts "$T/p$n.ts"
  ffmpeg -v error -y -i "$f" -map 0:a -af "apad,atrim=end_sample=$((frames * 1600))" -ar 48000 -ac 2 -c:a pcm_s16le "$T/a$n.wav"
  LIST="$LIST${LIST:+|}$T/p$n.ts"; echo "file '$T/a$n.wav'" >> "$T/audio.txt"
done; IFS=' '
ffmpeg -v error -y -i "concat:$LIST" -c copy "$T/video.mp4"
ffmpeg -v error -y -f concat -safe 0 -i "$T/audio.txt" -c copy "$T/audio.wav"
D=$(python -c "print(round($TOTAL/30,4))"); FS=$(python -c "print(round($TOTAL/30-2,3))")
ffmpeg -v error -y -i "$T/video.mp4" -i "$T/audio.wav" -map 0:v -map 1:a -c:v copy -af "afade=t=out:st=$FS:d=2" -c:a aac -b:a 320k -t "$D" -movflags +faststart "$OUT"
rm -rf "$T"
echo "joined: $OUT ($TOTAL frames, $D s)"
bash tools/qc-video.sh "$OUT" "QuillAndKingdom/public/stories/06_MongolEmpire/voiceover.wav" 0 "$TOTAL" "$ST/qa/qc-film.txt" "$ST/qa/qc-film.jpg" --label film --lufs -16.6 --end-ok 2.5 > /dev/null 2>&1 || true
tail -1 "$ST/qa/qc-film.txt"
