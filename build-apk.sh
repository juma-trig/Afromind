#!/bin/bash
echo "=== Afrominds 5G Pro Android Build Helper (Linux/macOS) ==="
echo "Checking prerequisites..."

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js from https://nodejs.org/"
    exit 1
fi

# Check Java
if ! command -v java &> /dev/null; then
    echo "❌ Java (JDK) is not installed. Please install JDK 17 or later."
    exit 1
fi

echo "Installing npm dependencies..."
npm install

echo "Building web application..."
npm run build

echo "Syncing assets with Android platform..."
npx cap sync android

echo "Building Android APK..."
chmod +x ./android/gradlew
cd android
./gradlew assembleDebug

if [ $? -eq 0 ]; then
    echo "✅ APK generated successfully!"
    echo "📍 Your debug APK is located at: android/app/build/outputs/apk/debug/app-debug.apk"
else
    echo "❌ Gradle build failed. Please ensure you have configured your Android SDK/Studio environment correctly."
fi
