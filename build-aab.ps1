# ═══════════════════════════════════════════════════════════════════
#  SiteSathi — Play Store release (App Bundle / AAB) builder
#
#  Usage:
#    .\build-aab.ps1
#
#  Produces:
#    android/app/build/outputs/bundle/release/app-release.aab
#
#  What it does (in order):
#    1. Build the web app        (npm run build -> dist/)
#    2. Sync it into Android    (npx cap sync android)
#    3. Build the release AAB   (gradlew assembleRelease)
#
#  Requires the upload keystore to exist at the repo root:
#    play-upload-keystore.jks
#  (See PUBLISH.md — one-time keystore creation.)
# ═══════════════════════════════════════════════════════════════════

$ErrorActionPreference = 'Stop'

# ── Toolchain (JDK 17 for the Android build) ──────────────────────
$Jdk = "G:\Site App\sitesathi\jdk-17\jdk-17.0.21.1+2"
if (-not (Test-Path "$Jdk\bin\java.exe")) {
    Write-Warning "Bundled JDK 17 not found at $Jdk. Using JAVA_HOME=$env:JAVA_HOME"
} else {
    $env:JAVA_HOME = $Jdk
}
$env:PATH = "$env:JAVA_HOME\bin;" + $env:PATH

# ── Sanity: keystore present? ──────────────────────────────────────
if (-not (Test-Path "play-upload-keystore.jks")) {
    Write-Error "play-upload-keystore.jks not found at repo root. Create it first — see PUBLISH.md (Section 1)."
}

Set-Location "G:\Site App\sitesathi"

Write-Host "`n[1/3] Building web app (dist/)..." -ForegroundColor Cyan
npm run build
if ($LASTEXITCODE -ne 0) { throw "npm build failed" }

Write-Host "`n[2/3] Syncing into Android (cap sync)..." -ForegroundColor Cyan
npx cap sync android
if ($LASTEXITCODE -ne 0) { throw "capacitor sync failed" }

Write-Host "`n[3/3] Building release AAB..." -ForegroundColor Cyan
Set-Location "G:\Site App\sitesathi\android"
& ".\gradlew.bat" assembleRelease --no-daemon
if ($LASTEXITCODE -ne 0) { throw "gradle assembleRelease failed" }

$Out = "G:\Site App\sitesathi\android\app\build\outputs\bundle\release\app-release.aab"
Write-Host "`n✅ Release bundle ready:" -ForegroundColor Green
Write-Host "   $Out"
Write-Host "`nNext: upload it in Play Console → Create app release. See PUBLISH.md (Section 4)."
