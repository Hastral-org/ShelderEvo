@echo off
::%1 holds the full path of whatever file was dropped onto this .bat
set "DROPPED_FILE=%~1"

::check if the user just double-clicked it without dropping a file
if "%DROPPED_FILE%"=="" (
  echo ============================================================
  echo [ERROR] invalid CSV file
  echo ============================================================
  pause
  exit /b
)

echo ============================================================
echo [PROCESS] File detected: %DROPPED_FILE%
echo [PROCESS] Launching Node...
echo ============================================================
::spawn a dedicated, persistent window that calls Node and passes the file
:: 'cmd /k' keeps the window open even if Node crashes completely
:: CRITICAL FIX: %~dp0 directly resolves to your project folder (ShelderEvo\)
cmd /k "node "%~dp0..\js/plugins/app/tool_notion_skills.js" ^"%DROPPED_FILE%^""


pause