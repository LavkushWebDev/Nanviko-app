# Nanviko on another Windows laptop

Extract the ZIP fully to a short path such as C:\Apps. Open the extracted Nanviko folder containing package.json and open PowerShell there. Install Node.js 22.x (22.13 or higher) with npm first. The first installation needs internet access.

## Browser preview

```powershell
node -v
npm.cmd ci
npx.cmd expo start --web --localhost
```

Open the URL printed by Expo. Stop with Ctrl+C. For another session, run only the last command. The web preview saves progress in that browser. No learner history or signing keys are in this ZIP.

## Android development on Windows

Use JDK 17 and Android Studio with SDK Platform 36, Build Tools 36.0.0, Platform Tools, NDK 27.1.12297006 and CMake installed. Set JAVA_HOME to the JDK directory. Start an emulator or connect an authorized USB debugging phone. The commands assume Android Studio's default SDK location. Run npm.cmd ci first if you skipped the browser setup.

```powershell
$env:ANDROID_HOME = "$env:LOCALAPPDATA\Android\Sdk"
$env:Path = "$env:JAVA_HOME\bin;$env:ANDROID_HOME\platform-tools;$env:Path"
java -version
adb devices
npx.cmd expo prebuild --platform android --no-install
npm.cmd run test:android
npm.cmd run android
```

Expo regenerates android from app.json. Rive and Nitro require a native development build. Expo Go cannot run the full application.

## Optional checks

```powershell
npm.cmd run check
npm.cmd test
npx.cmd expo install --check
npx.cmd --yes expo-doctor@latest
npm.cmd run bundle
npm.cmd run test:bundle
```

For a standalone APK, see README.md. The ZIP contains source code. Android device testing, TalkBack, final permissions and Families compliance remain pending. Ads are disabled.

