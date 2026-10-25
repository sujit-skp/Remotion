@echo off
setlocal
title sUjIt P - Render Community Post (Jai Jai Jai Bajrangbali)
cd /d "%~dp0..\..\DevKathaHQ"

echo ============================================================
echo   sUjIt P (@skpsd) : 02 JaiJaiJaiBajarangBali - Community Post
echo   Composition  : CommunityPost-JaiJaiJai
echo   Resolution   : 2048x2048 1:1 Square
echo   Output Target: %~dp0media\images\community_post.png
echo ============================================================
echo.

call npx remotion still src/index.ts CommunityPost-JaiJaiJai "%~dp0media\images\community_post.png"

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ============================================================
    echo   SUCCESS: Community Post rendered to media/images/community_post.png
    echo ============================================================
) else (
    echo.
    echo [ERROR] Community Post render failed.
)

pause
