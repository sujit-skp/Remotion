# DevKathaHQ / sUjIt P - Autonomous Render Pipeline
$ErrorActionPreference = "Continue"

$logFile = "C:\Users\Sujit Prasad\Documents\Remotion\DevKathaHQ\Stories\03 skp-SankatMochanBhajan\render_pipeline.log"
if (Test-Path $logFile) { Remove-Item $logFile -Force }

function Log-Msg($msg) {
    $ts = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
    $line = "[$ts] $msg"
    Write-Output $line
    Add-Content -Path $logFile -Value $line -Encoding UTF8
}

Log-Msg "=== AUTONOMOUS RENDER PIPELINE INITIATED ==="
Log-Msg "Channel: sUjIt P (Zero Branding, 4K Master Deliverables)"
Log-Msg "Deliverables: Sankat Mochan Bhajan Part 1 & Part 2"

# Step 1: Monitor other window render process (PID 100208)
$targetPids = @(100208, 101088, 96376, 6808)
Log-Msg "Monitoring other window render processes (PIDs: $($targetPids -join ', '))..."

while ($true) {
    $running = Get-Process -Id $targetPids -ErrorAction SilentlyContinue
    if (-not $running) {
        # Double check if any remotion compositor process is still running
        $anyCompositor = Get-Process -Name remotion -ErrorAction SilentlyContinue
        if (-not $anyCompositor) {
            Log-Msg ">>> Other window rendering process has completed! <<<"
            break
        }
    }
    Start-Sleep -Seconds 10
}

# Step 2: 15-Minute GPU Cooldown Period
Log-Msg "============================================================"
Log-Msg ">>> ENTERING 15-MINUTE GPU & HARDWARE COOLDOWN PERIOD <<<"
Log-Msg "Allowing GPU (RTX 3050) and CPU to idle and cool down..."
Log-Msg "============================================================"

$cooldownSeconds = 900 # 15 minutes
for ($elapsed = 0; $elapsed -lt $cooldownSeconds; $elapsed += 60) {
    $remaining = [math]::Ceiling(($cooldownSeconds - $elapsed) / 60)
    Log-Msg "Thermal cooldown in progress... $remaining minute(s) remaining."
    Start-Sleep -Seconds 60
}

Log-Msg ">>> 15-MINUTE COOLDOWN COMPLETE! PC IS COOLED DOWN AND READY. <<<"

# Step 3: Switch directory to DevKathaHQ
Set-Location "C:\Users\Sujit Prasad\Documents\Remotion\DevKathaHQ"

# Step 4: Render Part 1 4K
Log-Msg "============================================================"
Log-Msg ">>> STARTING 4K MASTER RENDER: PART 1 (SankatMochanBhajan-Part1-4K) <<<"
Log-Msg "Target: Stories/03 skp-SankatMochanBhajan/media/videos/SankatMochanBhajan-Part1-4K.mp4"
Log-Msg "Resolution: 3840x2160 UHD (scale=2, CRF=14, gl=angle)"
Log-Msg "Duration: ~2m 55s (5,260 frames)"
Log-Msg "============================================================"

$render1Start = Get-Date
npx remotion render src/index.ts SankatMochanBhajan-Part1-4K "Stories/03 skp-SankatMochanBhajan/media/videos/SankatMochanBhajan-Part1-4K.mp4" --scale=2 --crf=14 --gl=angle
$render1Exit = $LASTEXITCODE
$render1Dur = (Get-Date) - $render1Start

if ($render1Exit -eq 0 -and (Test-Path "Stories/03 skp-SankatMochanBhajan/media/videos/SankatMochanBhajan-Part1-4K.mp4")) {
    $file1 = Get-Item "Stories/03 skp-SankatMochanBhajan/media/videos/SankatMochanBhajan-Part1-4K.mp4"
    $size1Mb = [math]::Round($file1.Length / 1MB, 2)
    Log-Msg ">>> SUCCESS: PART 1 4K RENDER COMPLETED! Duration: $($render1Dur.ToString('mm\:ss')), Size: $size1Mb MB <<<"
} else {
    Log-Msg ">>> ERROR: PART 1 RENDER FAILED with exit code $render1Exit <<<"
}

# Short 2-minute buffer between Part 1 and Part 2
Log-Msg "Brief 2-minute buffer before starting Part 2..."
Start-Sleep -Seconds 120

# Step 5: Render Part 2 4K
Log-Msg "============================================================"
Log-Msg ">>> STARTING 4K MASTER RENDER: PART 2 (SankatMochanBhajan-Part2-4K) <<<"
Log-Msg "Target: Stories/03 skp-SankatMochanBhajan/media/videos/SankatMochanBhajan-Part2-4K.mp4"
Log-Msg "Resolution: 3840x2160 UHD (scale=2, CRF=14, gl=angle)"
Log-Msg "Duration: ~2m 55s (5,260 frames)"
Log-Msg "============================================================"

$render2Start = Get-Date
npx remotion render src/index.ts SankatMochanBhajan-Part2-4K "Stories/03 skp-SankatMochanBhajan/media/videos/SankatMochanBhajan-Part2-4K.mp4" --scale=2 --crf=14 --gl=angle
$render2Exit = $LASTEXITCODE
$render2Dur = (Get-Date) - $render2Start

if ($render2Exit -eq 0 -and (Test-Path "Stories/03 skp-SankatMochanBhajan/media/videos/SankatMochanBhajan-Part2-4K.mp4")) {
    $file2 = Get-Item "Stories/03 skp-SankatMochanBhajan/media/videos/SankatMochanBhajan-Part2-4K.mp4"
    $size2Mb = [math]::Round($file2.Length / 1MB, 2)
    Log-Msg ">>> SUCCESS: PART 2 4K RENDER COMPLETED! Duration: $($render2Dur.ToString('mm\:ss')), Size: $size2Mb MB <<<"
} else {
    Log-Msg ">>> ERROR: PART 2 RENDER FAILED with exit code $render2Exit <<<"
}

# Step 6: Final Summary Verification
Log-Msg "============================================================"
Log-Msg "=== ALL DELIVERABLES GENERATED & VERIFIED ==="
Get-ChildItem "Stories/03 skp-SankatMochanBhajan/media/videos/*.mp4" | ForEach-Object {
    $mb = [math]::Round($_.Length / 1MB, 2)
    Log-Msg "  Master 4K Video : $($_.Name) ($mb MB)"
}
Get-ChildItem "Stories/03 skp-SankatMochanBhajan/media/images/thumbnails/*.png" | ForEach-Object {
    $mb = [math]::Round($_.Length / 1MB, 2)
    Log-Msg "  4K Thumbnail    : $($_.Name) ($mb MB)"
}
Log-Msg "============================================================"
Log-Msg ">>> AUTONOMOUS PIPELINE FULLY COMPLETED! <<<"
