@echo off
rem Pishpirik - ndertimi i skedarit .aab per Google Play (dy-klik ketu)
cd /d "%~dp0"
if not defined JAVA_HOME (
  if exist "%ProgramFiles%\Android\Android Studio\jbr\bin\java.exe" set "JAVA_HOME=%ProgramFiles%\Android\Android Studio\jbr"
)
if not exist local.properties (
  if exist "%LOCALAPPDATA%\Android\Sdk" (
    > local.properties echo sdk.dir=%LOCALAPPDATA:\=\\%\\Android\\Sdk
  )
)
if not exist keystore.properties (
  echo GABIM: mungon keystore.properties ^(celesi i nenshkrimit^).
  pause
  exit /b 1
)
call gradlew.bat clean bundleRelease
if errorlevel 1 (
  echo.
  echo GABIM: ndertimi deshtoi. Dergoja Claude-it tekstin me lart.
  pause
  exit /b 1
)
copy /y "app\build\outputs\bundle\release\app-release.aab" "Pishpirik-1.0.0.aab" >nul
echo.
echo GATI: Pishpirik-1.0.0.aab  (ne kete dosje)
pause
