$ErrorActionPreference = 'Stop'
$projectPath = $PSScriptRoot
if (-not $projectPath.StartsWith('D:\'.Replace('\\','\'), [System.StringComparison]::OrdinalIgnoreCase)) { throw 'Đặt dự án trên ổ D: theo yêu cầu.' }
$env:TEMP = Join-Path $projectPath '.private/tmp'
$env:TMP = $env:TEMP
$nodePath = 'D:/AGENT-HARNESS-TOOLS/node-v24.24.0-win-x64/node.exe'
if (-not (Test-Path -LiteralPath $nodePath)) { throw 'Chưa có Node.js tại đường dẫn D: đã cấu hình. Cài Node.js portable vào D: và cập nhật START.ps1.' }
& $nodePath (Join-Path $projectPath 'scripts/serve.mjs')

