# run.ps1 — Load .env and start the Spring Boot app
# Usage (from the gatekeeper\ directory):  .\run.ps1

$envFile = Join-Path $PSScriptRoot ".env"

if (-not (Test-Path $envFile)) {
    Write-Error ".env not found. Copy .env.example to .env and fill in your credentials."
    exit 1
}

$vars = @{}
Get-Content $envFile |
    Where-Object { $_ -notmatch '^\s*#' -and $_ -match '=' } |
    ForEach-Object {
        $name, $value = $_ -split '=', 2
        $n = $name.Trim()
        $v = $value.Trim()
        Set-Item -Path "env:$n" -Value $v
        $vars[$n] = $v
    }

Write-Host "Loaded environment from $envFile" -ForegroundColor Cyan
Write-Host "  DB_URL     = $($vars['DB_URL'])" -ForegroundColor DarkGray
Write-Host "  DB_USERNAME= $($vars['DB_USERNAME'])" -ForegroundColor DarkGray
Write-Host "  JWT_SECRET = $( if ($vars['JWT_SECRET'].Length -gt 8) { $vars['JWT_SECRET'].Substring(0,8) + '...' } else { '(too short!)' } )" -ForegroundColor DarkGray

& "$PSScriptRoot\mvnw.cmd" spring-boot:run `
    "-Dspring.datasource.url=$($vars['DB_URL'])" `
    "-Dspring.datasource.username=$($vars['DB_USERNAME'])" `
    "-Dspring.datasource.password=$($vars['DB_PASSWORD'])" `
    "-Dapp.jwt.secret=$($vars['JWT_SECRET'])"
