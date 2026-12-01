# Dismiss a launcher "not responding" dialog if present, capture, then optionally tap x,y.
# .\app_step.ps1 <name> [tapX] [tapY]
param([string]$name, [int]$x = -1, [int]$y = -1)
$adb = "$env:LOCALAPPDATA\Android\Sdk\platform-tools\adb.exe"
for ($i = 0; $i -lt 3; $i++) {
  $f = (& $adb shell dumpsys window | Select-String "mCurrentFocus") -join ''
  if ($f -match 'Not Responding') {
    & $adb shell uiautomator dump /sdcard/_ui.xml *> $null
    $xml = (& $adb shell cat /sdcard/_ui.xml) -join ''
    if ($xml -match 'text="Wait"[^>]*bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"') {
      & $adb shell input tap ([int](([int]$matches[1] + [int]$matches[3]) / 2)) ([int](([int]$matches[2] + [int]$matches[4]) / 2))
    } else { & $adb shell input keyevent KEYCODE_BACK }
    Start-Sleep 2
  } else { break }
}
& "$PSScriptRoot\shot.ps1" $name | Out-Null
if ($x -ge 0) { & $adb shell input tap $x $y; Start-Sleep 2 }
