# Capture the emulator screen to a PNG: .\shot.ps1 <name>
param([string]$name)
$adb = "$env:LOCALAPPDATA\Android\Sdk\platform-tools\adb.exe"
$out = Join-Path (Split-Path $PSScriptRoot) "sources\app\$name.png"
& $adb shell screencap -p /sdcard/_cap.png
& $adb pull /sdcard/_cap.png $out *> $null
& $adb shell rm /sdcard/_cap.png
Write-Output $out
