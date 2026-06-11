@echo off
echo === Afrominds 5G Pro Android Build Helper (Windows) ===
echo Checking prerequisites...

where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed. Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

where java >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Java (JDK) is not installed. Please install JDK 17 or later.
    pause
    exit /b 1
)

echo Installing npm dependencies...
call npm install

echo Building web application...
call npm run build

echo Syncing assets with Android platform...
call npx cap sync android

echo Building Android APK...
cd android
call gradlew.bat assembleDebug

if %errorlevel% equ 0 (
    echo [SUCCESS] APK generated successfully!
    echo [PATH] Your debug APK is located at: android\app\build\outputs\apk\debug\app-debug.apk
) else (
    echo [ERROR] Gradle build failed. Please ensure you have configured your Android SDK/Studio environment correctly.
)
pause
