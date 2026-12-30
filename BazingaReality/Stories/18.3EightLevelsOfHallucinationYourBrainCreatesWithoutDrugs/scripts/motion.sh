#!/usr/bin/env bash
# Motion frames of one part, one every 0.1 s (mNNNN.N.jpg = film time), for the dives and glides. bash motion.sh <N> <from> <to> <bundle>   (from BazingaReality/)
set -u
N=$1; A=$2; Z=$3; B=$4; S="Stories/18.3EightLevelsOfHallucinationYourBrainCreatesWithoutDrugs"; M="$S/renders/motion-p$N"; rm -rf "$M"; mkdir -p "$M"
npx remotion render "$B" HL-QA "$M" --sequence --image-format=jpeg --frames=0-$(python -c "print(int(($Z-$A)*10)-1)") --scale=0.2 --gl=angle --concurrency=3 \
  --props="{\"qaLayer\":\"all\",\"start\":$A,\"step\":0.1}" --log=error
python -X utf8 -c "
import sys,glob,os
for i,f in enumerate(sorted(glob.glob(sys.argv[1]+'/*.jp*g'))): os.replace(f, f'{sys.argv[1]}/m{float(sys.argv[2])+i*0.1:06.1f}.jpg')
print(len(glob.glob(sys.argv[1]+'/m*.jpg')),'motion frames')" "$M" "$A"
