#!/usr/bin/env bash
# Join check before rendering part N: bash join-check.sh <N> <bundle> <work dir>. Compares the end of rendered part N-1 with the first frames of N.
S="$(cd "$(dirname "$0")/.." && pwd)"; N=$1; B=$2; J=$3; P=$(printf %02d $((N-1))); rm -rf "$J"; mkdir -p "$J/b"
npx esbuild "$S/scripts/part-start.tsx" --bundle --platform=node --outfile="$J/ps.cjs" --log-level=error; F0=$(node "$J/ps.cjs" $N 2>/dev/null | grep START | cut -d" " -f2); echo "part $N starts at $F0 s"
ffmpeg -v error -hwaccel cuda -sseof -0.3 -i "$S/media/videos/parts/part$P-4K.mp4" -vf scale=1920:1080 "$J/a%02d.png"
npx remotion render "$B" IQ-QA "$J/b" --sequence --image-format=png --frames=0-5 --gl=angle --concurrency=3 --props="{\"qaLayer\":\"all\",\"start\":$F0,\"step\":0.0333333333}" --log=error
python -X utf8 "$S/scripts/join-measure.py" "$J"
