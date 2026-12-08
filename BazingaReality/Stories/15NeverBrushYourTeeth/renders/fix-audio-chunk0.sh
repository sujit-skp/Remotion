#!/usr/bin/env bash
# Story 15: audio-only fix — re-render NB-Full audio frames 0..18512 (chunk 0), splice into full-audio.wav, remux the film
# (video copied, no picture re-render), then re-run the film QC. Run from BazingaReality/.
set -e
S="Stories/15NeverBrushYourTeeth"; A="$S/media/audio"; V="$S/media/videos"
B="$1"
FILM="$V/What Happens If You Never Brush Your Teeth Again - FULL-4K.mp4"
N0=$((18513*1600))
echo "$(date +%H:%M:%S) chunk 0 render"
npx remotion render "$B" NB-Full "$A/audio-raw-0.wav" --codec=wav --frames=0-18512 --log=error
ffmpeg -v error -y -i "$A/audio-raw-0.wav" -af "apad=whole_len=$N0,atrim=end_sample=$N0" -c:a pcm_s16le -ar 48000 "$A/chunk0.wav"
ffmpeg -v error -y -i "$A/full-audio.wav" -af "atrim=start_sample=$N0" -c:a pcm_s16le -ar 48000 "$A/rest.wav"
( cd "$A" && printf "file 'chunk0.wav'\nfile 'rest.wav'\n" > l.txt && ffmpeg -v error -y -f concat -safe 0 -i l.txt -c copy full-audio-new.wav && rm -f l.txt chunk0.wav rest.wav audio-raw-0.wav && mv full-audio-new.wav full-audio.wav )
python -X utf8 -c "import wave; w=wave.open(r'$A/full-audio.wav'); print('samples', w.getnframes(), 'want', 62868*1600)"
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$A/full-audio.wav")
FS=$(python -c "print(round($D-2.0,3))")
ffmpeg -v error -y -i "$FILM" -i "$A/full-audio.wav" -map 0:v -map 1:a -c:v copy -af "afade=t=out:st=$FS:d=2" -c:a aac -b:a 320k -shortest -movflags +faststart "$V/film-new.mp4"
mv -f "$V/film-new.mp4" "$FILM"
echo "$(date +%H:%M:%S) remuxed; film QC"
bash ../tools/qc-video.sh "$FILM" public/audio/teeth-voice.wav 0 62868 "$S/renders/qc-film.txt" "$S/renders/qc-film.jpg" --label film --lufs -23.5 --end-ok 2.5 | tail -1
