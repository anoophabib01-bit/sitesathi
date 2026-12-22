# ═══════════════════════════════════════════════════════════════════
#  SiteSathi — live dev loop: code on PC, see it on the phone.
#
#  Usage:
#    .\dev-phone.ps1            # phone on Wi-Fi: dev server on LAN
#    .\dev-phone.ps1 -Capacitor # phone on USB: Capacitor live reload
#
#  What it does:
#    Browser mode  (default): starts `vite --host` and prints the LAN
#      URL to open in the phone's browser (or the installed app's
#      WebView if it's pointed there). Hot reload on save.
#    -Capacitor:    runs `npx cap run android --livereload` — builds a
#      debug app, installs it on the USB-connected phone, and live
#      reloads the WebView on every save.
# ═══════════════════════════════════════════════════════════════════

param([switch]$Capacitor)

$ErrorActionPreference = 'Stop'
Set-Location "G:\Site App\sitesathi"
$Adb = "C:\Users\Admin\AppData\Local\Android\Sdk\platform-tools\adb.exe"

if ($Capacitor) {
    & $Adb devices | Select-Object -First 2
    Write-Host "Starting Capacitor live reload on the USB-connected phone..." -ForegroundColor Cyan
    Write-Host "(First run builds + installs a debug APK; after that it's instant.)"
    npx cap run android --livereload
    exit $LASTEXITCODE
}

Write-Host "Starting Vite dev server on all interfaces..." -ForegroundColor Cyan
npm run dev -- --host
# When the prompt prints "Local: http://localhost:5173" also look for the
# "Network: http://192.168.x.x:5173" line — open THAT url in the phone's
# browser (phone and PC on the same Wi-Fi).
# For a phone on USB instead:  & $Adb reverse tcp:5173 tcp:5173
#   then open http://127.0.0.1:5173 from the phone's app/browser.
