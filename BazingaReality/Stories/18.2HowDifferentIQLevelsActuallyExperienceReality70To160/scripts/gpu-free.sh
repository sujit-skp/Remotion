#!/usr/bin/env bash
# Exit 0 when no other render or video check is using the GPU (no Remotion render, no headless Chrome, no ffmpeg).
n=$(powershell -NoProfile -Command "@(Get-CimInstance Win32_Process | Where-Object { \$_.Name -in 'chrome-headless-shell.exe','ffmpeg.exe' -or (\$_.Name -eq 'node.exe' -and \$_.CommandLine -match 'render|remotion') }).Count" | tr -dc 0-9)
[ "${n:-1}" = "0" ]
