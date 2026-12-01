# Tap the first on-screen element whose text/content-desc matches a regex: .\tap_text.ps1 "Next"
param([string]$pattern)
$adb = "$env:LOCALAPPDATA\Android\Sdk\platform-tools\adb.exe"
& $adb shell uiautomator dump /sdcard/_ui.xml *> $null
$xml = (& $adb shell cat /sdcard/_ui.xml) -join ''
$nodes = [regex]::Matches($xml, '<node [^>]*?(?:text|content-desc)="([^"]*)"[^>]*?bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"')
foreach ($m in $nodes) {
  if ($m.Groups[1].Value -match $pattern) {
    $x = [int](([int]$m.Groups[2].Value + [int]$m.Groups[4].Value) / 2); $y = [int](([int]$m.Groups[3].Value + [int]$m.Groups[5].Value) / 2)
    & $adb shell input tap $x $y; Start-Sleep 2; Write-Output "tapped '$($m.Groups[1].Value)' at $x,$y"; exit 0
  }
}
Write-Output "not found: $pattern"
