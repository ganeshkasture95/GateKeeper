@echo off
:: Load .env and start the Spring Boot app
:: Usage (from gatekeeper\ directory):  run.cmd

if not exist "%~dp0.env" (
    echo ERROR: .env not found. Copy .env.example to .env and fill in your credentials.
    exit /b 1
)

:: Parse .env  (skip blank lines and lines starting with #)
for /f "usebackq eol=# tokens=1,* delims==" %%A in ("%~dp0.env") do (
    if not "%%A"=="" set "%%A=%%B"
)

echo Loaded environment from %~dp0.env
echo   DB_URL      = %DB_URL%
echo   DB_USERNAME = %DB_USERNAME%

"%~dp0mvnw.cmd" spring-boot:run ^
    "-Dspring.datasource.url=%DB_URL%" ^
    "-Dspring.datasource.username=%DB_USERNAME%" ^
    "-Dspring.datasource.password=%DB_PASSWORD%" ^
    "-Dapp.jwt.secret=%JWT_SECRET%"
