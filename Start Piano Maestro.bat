@echo off
REM Serves Piano Maestro over http://localhost so the MICROPHONE works.
REM (Browsers block mic access on file:// — that's why this exists.)
cd /d "%~dp0"
echo Starting Piano Maestro...
start "" "%LOCALAPPDATA%\Programs\Python\Python312\python.exe" -m http.server 7920
REM give the server a moment, then open it
ping -n 2 127.0.0.1 >nul
start microsoft-edge:http://localhost:7920/index.html
echo.
echo   Piano Maestro is running at http://localhost:7920/
echo.
echo   To play your Hammond: click the input chip in the top bar
echo   until it says "Microphone", and allow mic access.
echo   Then tune it in Settings -^> How you play.
echo.
echo   Keep this window open while you practise. Close it to stop the server.
echo.
pause >nul
