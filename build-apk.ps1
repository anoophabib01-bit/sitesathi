# Debug APK builder (install-on-a-phone, NOT for the store).
# For the Play Store build use build-aab.ps1 instead.
#
# Usage:  .\build-apk.ps1
$ErrorActionPreference = 'Stop'

# Toolchain: Capacitor 9 in this repo compiles the app with Java 21 source level,
# so JDK 21 (JAVA_HOME) is required — the old bundled JDK 17 cannot build it.
if (-not $env:JAVA_HOME) {
    $env:JAVA_HOME = "D:\tools\jdk-21.0.13+9"
}
$env:PATH = "$env:JAVA_HOME\bin;" + $env:PATH

Set-Location "G:\Site App\sitesathi"
Write-Host "[1/2] Building web + syncing..." -ForegroundColor Cyan
npm run build
npx cap sync android

Write-Host "`n[2/2] Building debug APK..." -ForegroundColor Cyan
Set-Location "G:\Site App\sitesathi\android"
& ".\gradlew.bat" assembleDebug --no-daemon
if ($LASTEXITCODE -ne 0) { throw "gradle assembleDebug failed" }

Write-Host "`n✅ Debug APK: android\app\build\outputs\apk\debug\app-debug.apk" -ForegroundColor Green
