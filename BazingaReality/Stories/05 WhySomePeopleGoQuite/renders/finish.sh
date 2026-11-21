#!/usr/bin/env bash
# Wait for the running Part 6 render, then render Part 7 and join the full film (run from BazingaReality/).
R="Stories/05 WhySomePeopleGoQuite/renders"
while ! grep -q "exit" <(sed -n '/=== Part 6/,$p' "$R/render-queue-log.txt"); do sleep 20; done
bash "$R/render-queue.sh" 7
bash "$R/join-full.sh" > "$R/join-log.txt" 2>&1
echo "=== JOIN exit $? $(date +%T)" >> "$R/render-queue-log.txt"
