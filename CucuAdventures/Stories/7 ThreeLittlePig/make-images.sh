#!/usr/bin/env bash
# Thumbnails (8K 7680×4320), Short covers (8K 4320×7680) and Pinterest pins (1000×1500) for story 7. Run from CucuAdventures/.
set -e
cd "$(dirname "$0")/../.."
TH="Stories/7 ThreeLittlePig/media/images/thumbnails"
PN="Stories/7 ThreeLittlePig/media/images/pinterest"
mkdir -p "$TH" "$PN"
names=(bless-you not-one-brick honey-tea just-a-sneeze)
for i in 1 2 3 4; do npx remotion still src/pigs.ts PG-Thumb$i "$TH/thumb-$i-${names[$((i-1))]}-8K.png" --frame=0 --scale=4 --gl=angle; done
covers=(Short-1-Straw-House Short-2-Jam-House Short-3-Brick-House)
frames=(580 560 694) # COVER_FRAMES in src/Pigs/Thumbs.tsx
for i in 1 2 3; do npx remotion still src/pigs.ts PG-Cover$i "$TH/${covers[$((i-1))]}-cover-8K.png" --frame=${frames[$((i-1))]} --scale=4 --gl=angle; done
for i in 1 2 3; do npx remotion still src/pigs.ts PG-Pin$i "$PN/pin$i.png" --frame=0 --gl=angle; done
echo "IMAGES DONE"
