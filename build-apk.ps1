$env:JAVA_HOME = "G:\Site App\sitesathi\jdk-17\jdk-17.0.21.1+2"
$env:PATH = "$env:JAVA_HOME\bin;" + $env:PATH
$env:GRADLE_HOME = "C:\Users\Admin\.gradle\wrapper\dists\gradle-8.9-bin\abc123def456"
$env:PATH = "$env:GRADLE_HOME\bin;" + $env:PATH

Set-Location "G:\Site App\sitesathi\android"
Write-Host "Building APK with JDK 17 + Gradle 8.9..."
& gradle.bat assembleDebug --no-daemon 2>&1 | Select-Object -Last 15
