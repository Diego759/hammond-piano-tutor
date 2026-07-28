@echo off
REM Piano Maestro - Windows launcher.
REM Serves the folder over http://localhost so the MICROPHONE works.
REM (Browsers block mic access on file:// - that's the whole reason this exists.)
cd /d "%~dp0"
set PORT=7920

set PY=%LOCALAPPDATA%\Programs\Python\Python312\python.exe
if not exist "%PY%" set PY=python

echo Starting Piano Maestro...
start "" "%PY%" -m http.server %PORT%
ping -n 2 127.0.0.1 >nul
start "" "http://localhost:%PORT%/index.html"
echo.
echo   Piano Maestro is running at http://localhost:%PORT%/
echo.
echo   To play your Hammond: click the input chip in the top bar
echo   until it says "Microphone", and allow mic access.
echo   Then tune it in Settings -^> How you play.
echo.
echo   Keep this window open while you practise. Close it to stop the server.
echo.
pause >nul
