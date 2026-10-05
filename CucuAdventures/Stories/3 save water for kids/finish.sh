#!/usr/bin/env bash
# Waits for the running film render, re-renders the parts fixed after the stills check (1, 2, 5, 6), then the Shorts.
# Run from CucuAdventures/ (detached):  nohup bash "Stories/3 save water for kids/finish.sh" > "Stories/3 save water for kids/finish-log.txt" 2>&1 &
D="Stories/3 save water for kids"
until grep -q "ALL DONE (film)" "$D/film-log.txt"; do sleep 60; done
echo "[$(date +%H:%M:%S)] film run finished; re-rendering parts 1,2,5,6"
bash "$D/render-all.sh" film --only 1,2,5,6
bash "$D/render-all.sh" shorts
echo "[$(date +%H:%M:%S)] FINISH DONE"
