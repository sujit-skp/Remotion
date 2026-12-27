#!/usr/bin/env bash
# QC one rendered video (a 4K part or the joined film) — the QuillAndKingdom QC (qc_part.sh + part_loop.sh gates +
# mixcheck.py), shared by every project. Prints a report, writes a contact sheet, ends with ONE line: "QC <label>: PASS|FAIL — …".
#
#   bash tools/qc-video.sh <video.mp4> <film-voice.wav> <start s in the film> <expected frames> <report.txt> <sheet.jpg> \
#        [--label part2] [--lufs -14] [--end-ok 7] [--every 3] [--under 18] [--size 960x540]
#
#   --size     expected WxH (default 3840x2160); low-res review copies before a 4K render use e.g. 960x540
#
#   --lufs     target integrated loudness (Cucu/Bazinga −14; Quill films use −16.6), window ±1.5 LU
#   --end-ok   black/frozen picture is allowed only in the last N seconds (closing card + fade); 0 for a middle part
#   --every    contact-sheet step in seconds (6 columns; a frame every 3 s is the house dense check)
#   --under    music+SFX must sit at least this many dB under the voice (median of speech windows, mixcheck.py)
# Gates: --size (3840x2160) · frame count == expected · an audio stream · loudness in window · true peak < −1 dBTP ·
#        no black ≥ 0.5 s / frozen ≥ 4 s outside the allowed end · music+SFX ≥ --under dB under the voice ·
#        no picture JUMP against the neighbouring parts already rendered next to it (join-check.py; user, 2026-12-27).
# Exit code 0 = PASS, 2 = FAIL. Look at the contact sheet yourself as well — the numbers can't see a cropped leaf.
set -uo pipefail
in="$1"; voice="$2"; start="$3"; want="$4"; out="$5"; sheet="$6"; shift 6
label=$(basename "${in%.*}"); lufs_t=-14; endok=0; every=3; minunder=18; size=3840x2160
while [ $# -gt 0 ]; do case "$1" in --label) label="$2";; --lufs) lufs_t="$2";; --end-ok) endok="$2";; --every) every="$2";; --under) minunder="$2";; --size) size="$2";; esac; shift 2; done
HERE="$(cd "$(dirname "$0")" && pwd)"
# Video decoding runs on the GPU (NVDEC + scale_cuda; user, 2026-12-03: "QC on GPU in all the projects"); only small,
# already-scaled frames are copied back for the CPU filters. Audio checks have no GPU path. Falls back to CPU without CUDA.
if ffmpeg -hide_banner -hwaccels 2>/dev/null | grep -qx cuda; then
  DEC=(-hwaccel cuda -hwaccel_output_format cuda); SCALE() { echo "scale_cuda=$1:-2,hwdownload,format=nv12"; }
else
  DEC=(); SCALE() { echo "scale=$1:-2"; }
fi
mkdir -p "$(dirname "$out")" "$(dirname "$sheet")"
{
echo "== $in"
echo "== ffprobe"
ffprobe -v error -show_entries stream=codec_type,codec_name,width,height,r_frame_rate,nb_frames,sample_rate,channels -show_entries format=duration,size -of compact=p=0:nk=0 "$in"
echo "== loudness (target $lufs_t LUFS, true peak < -1 dBTP)"
ffmpeg -hide_banner -nostats -i "$in" -map 0:a -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I:|Peak:|LRA:)" | tr -s ' '
echo "== black (>= 0.5 s) / frozen (>= 4 s), on a 480p copy"
ffmpeg -hide_banner -nostats "${DEC[@]}" -i "$in" -map 0:v -vf "$(SCALE 480),blackdetect=d=0.5:pix_th=0.06,freezedetect=n=0.001:d=4" -f null - 2>&1 | grep -oE "(black_start|black_end|freeze_start|freeze_duration):[0-9.]+" | paste -sd' ' - || true
echo "== mixcheck (music + SFX against the voice, measured in the rendered file)"
python -X utf8 "$HERE/mixcheck.py" "$in" "$voice" "$start"
echo "== joins with the neighbouring parts (JUMP = the same scene moved or resized)"
python -X utf8 "$HERE/join-check.py" "$in"
} > "$out" 2>&1
# enough rows for the WHOLE file (a fixed 6x6 tile kept only the first 36 frames = 108 s; fixed 2026-11-25)
dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$in")
rows=$(awk -v d="$dur" -v e="$every" 'BEGIN { n = int(d / e) + 1; r = int((n + 5) / 6); print (r < 1 ? 1 : r) }')
ffmpeg -v error -y "${DEC[@]}" -i "$in" -vf "fps=1/$every,$(SCALE 384),tile=6x${rows}:padding=4" -frames:v 1 "$sheet"
g() { grep -oE "$1" "$out" | head -1 | sed -E "s/$2//"; }
w=$(g 'width=[0-9]+' 'width='); h=$(g 'height=[0-9]+' 'height='); fr=$(g 'nb_frames=[0-9]+' 'nb_frames=')
aud=$(grep -c 'codec_type=audio' "$out"); lufs=$(g 'I: -?[0-9.]+' 'I: '); peak=$(g 'Peak: -?[0-9.]+' 'Peak: ')
dur=$(g 'duration=[0-9.]+' 'duration='); under=$(grep -oE 'under voice \(median\) -?[0-9.]+' "$out" | grep -oE '\-?[0-9.]+$')
endt=$(awk -v d="$dur" -v e="$endok" 'BEGIN{print d-e}')
bad=$(grep -oE "(black_start|freeze_start):[0-9.]+" "$out" | awk -F: -v e="$endt" -v ok="$endok" '{ if (!(ok > 0 && $2 >= e)) c++ } END{print c+0}')
jumps=$(grep -cE '^join [0-9]+\|[0-9]+: JUMP' "$out")
grep -qE '^join( [0-9]+\|[0-9]+)?: ' "$out" && ! grep -q '^join-check: no frame' "$out" || jumps="unchecked"  # a crashed check must not pass
ok=$(awk -v j="$jumps" -v w="$w" -v h="$h" -v f="$fr" -v want="$want" -v a="$aud" -v l="$lufs" -v t="$lufs_t" -v p="$peak" -v b="$bad" -v u="$under" -v mu="$minunder" -v sz="$size" \
  'BEGIN{print (w "x" h == sz && f==want && a>=1 && l>=t-1.5 && l<=t+1.5 && p<-1.0 && b==0 && u>=mu && j=="0") ? "PASS" : "FAIL"}')
line="$(date +%H:%M) QC $label: $ok — ${w}x${h}, ${fr}/${want} frames, ${dur}s, ${lufs} LUFS, peak ${peak} dBTP, black/freeze outside the end: ${bad}, music+SFX ${under} dB under voice, join jumps: ${jumps}"
echo "$line" >> "$out"; echo "$line"
[ "$ok" = PASS ] || exit 2
