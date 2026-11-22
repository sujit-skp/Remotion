#!/usr/bin/env bash
# Waits on render-all.log and QCs each part as soon as its sound is added; after part 3 joins the film (finish.sh) and QCs it.
cd "$(dirname "$0")"
for n in 1 2 3; do until grep -q "^part$n: audio added" render-all.log 2>/dev/null; do sleep 20; done; bash qc-part.sh $n; done
until grep -q "ALL-PARTS-DONE" render-all.log; do sleep 10; done
sh finish.sh > finish.log 2>&1 && bash qc-part.sh film
