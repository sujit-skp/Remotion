@echo off
setlocal
title sUjIt P - 4K Master Render (Sankat Mochan Bhajan - Part 1)
cd /d "%~dp0..\.."

echo ============================================================
echo   sUjIt P: 03 skp-SankatMochanBhajan - Part 1 4K Master Render
echo   Composition : SankatMochanBhajan-Part1-4K
echo   Output Target: Stories/03 skp-SankatMochanBhajan/media/videos/SankatMochanBhajan-Part1-4K.mp4
echo   Resolution   : 3840x2160 True 4K UHD (--scale=2, CRF 14)
echo   Hardware     : NVIDIA NVENC GPU Accelerated (RTX 3050)
echo   Duration     : ~2m 55s (5,260 frames)
echo ============================================================
echo.

npx remotion render src/index.ts SankatMochanBhajan-Part1-4K "Stories/03 skp-SankatMochanBhajan/media/videos/SankatMochanBhajan-Part1-4K.mp4" --scale=2 --crf=14 --gl=angle

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ============================================================
    echo   SUCCESS: Part 1 4K Master Video Render Complete!
    echo   File: Stories\03 skp-SankatMochanBhajan\media\videos\SankatMochanBhajan-Part1-4K.mp4
    echo ============================================================
) else (
    echo.
    echo [ERROR] Render failed with exit code %ERRORLEVEL%.
)

pause
