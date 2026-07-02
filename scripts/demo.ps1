$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
Set-Location $root

$mode = if ($args.Count -gt 0) { $args[0] } else { "cockpit" }

function Test-DevServer {
  param([int]$Port)

  try {
    Invoke-WebRequest -Uri "http://localhost:$Port" -UseBasicParsing -TimeoutSec 2 | Out-Null
    return $true
  } catch {
    return $false
  }
}

function Get-RunningDevBaseUrl {
  $lockPath = Join-Path $root ".next\dev\lock"

  if (Test-Path $lockPath) {
    try {
      $lock = Get-Content $lockPath -Raw | ConvertFrom-Json
      if ($lock.port -and $lock.pid) {
        $proc = Get-Process -Id $lock.pid -ErrorAction SilentlyContinue
        if ($proc -and (Test-DevServer -Port $lock.port)) {
          return @{
            BaseUrl = "http://localhost:$($lock.port)"
            Pid = $lock.pid
            FromLock = $true
          }
        }
      }
    } catch {
      # lock invalido - tenta portas comuns
    }
  }

  foreach ($port in 3000..3005) {
    if (Test-DevServer -Port $port) {
      return @{
        BaseUrl = "http://localhost:$port"
        Pid = $null
        FromLock = $false
      }
    }
  }

  return $null
}

function Wait-ForDevServer {
  param([int]$TimeoutSeconds = 45)

  $deadline = (Get-Date).AddSeconds($TimeoutSeconds)
  while ((Get-Date) -lt $deadline) {
    $running = Get-RunningDevBaseUrl
    if ($running) {
      return $running
    }
    Start-Sleep -Seconds 1
  }

  throw "Servidor nao respondeu em $TimeoutSeconds segundos."
}

function Open-Demo {
  param(
    [string]$BaseUrl,
    [string]$Mode
  )

  $url = "$BaseUrl/seed?mode=$Mode"
  Start-Process $url
  Write-Host "Demo aberta em $url" -ForegroundColor Green
}

$existing = Get-RunningDevBaseUrl

if ($existing) {
  $pidLabel = if ($existing.Pid) { " (PID $($existing.Pid))" } else { "" }
  Write-Host "Servidor ja rodando em $($existing.BaseUrl)$pidLabel - abrindo demo ($mode)..." -ForegroundColor Cyan
  Open-Demo -BaseUrl $existing.BaseUrl -Mode $mode
  exit 0
}

Write-Host "Nenhum servidor encontrado. Subindo dev e abrindo demo ($mode)..." -ForegroundColor Yellow

$dev = Start-Process npm -ArgumentList "run", "dev" -PassThru -WindowStyle Hidden

try {
  $running = Wait-ForDevServer
  Open-Demo -BaseUrl $running.BaseUrl -Mode $mode
  Write-Host "Servidor PID $($dev.Id). Use Ctrl+C neste terminal para encerrar." -ForegroundColor DarkGray
  Wait-Process -Id $dev.Id
} catch {
  if (-not $dev.HasExited) {
    Stop-Process -Id $dev.Id -Force
  }
  throw
}
