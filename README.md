# FlowFinance

FlowFinance is an Expo React Native personal finance app. It includes authentication,
expense tracking, dashboard metrics, monthly analytics, budget health insights, and a
profile screen. The current UI preview runs entirely with local demo data.

## Tech Stack

- Expo SDK 52 and React Native 0.76
- TypeScript
- React Navigation
- TanStack Query and Axios
- Zustand
- React Hook Form and Zod
- Expo Secure Store

## Prerequisites

Install the following before running the project:

- Node.js and npm
- Android Studio with the Android SDK
- An Android emulator created in Android Studio
- Expo Go compatible with Expo SDK 52

On Windows, the Android SDK is commonly installed at:

```text
%LOCALAPPDATA%\Android\Sdk
```

The Android Debug Bridge executable is commonly located at:

```text
%LOCALAPPDATA%\Android\Sdk\platform-tools\adb.exe
```

## Install Dependencies

From the project directory:

```powershell
npm install
```

If PowerShell blocks `npm.ps1` or `npx.ps1` because script execution is disabled, use
the Windows command shims:

```powershell
cmd /c npm.cmd install
cmd /c npm.cmd run typecheck
```

## Run On An Android Emulator

1. Start an Android virtual device from Android Studio.
2. Confirm that the emulator is connected:

```powershell
& "$env:LOCALAPPDATA\Android\Sdk\platform-tools\adb.exe" devices -l
```

3. Start Expo and open the app on the emulator:

```powershell
cmd /c npm.cmd run android
```

Expo starts Metro, installs or opens Expo Go, and launches FlowFinance on the active
Android emulator.

To start Metro without immediately opening Android:

```powershell
cmd /c npm.cmd run start
```

Then press `a` in the Expo terminal to open the Android app.

## Emulator Setup Notes

The initial emulator run for this checkout required:

- A running Android virtual device visible as `emulator-5554`
- Android SDK platform tools, because `adb` was installed but was not on `PATH`
- A clean dependency reinstall because the existing `node_modules` and lockfile
  contained incomplete package records
- `expo-asset` installed with the Expo-compatible SDK 52 version
- Expo Go `2.32.20` for Android, the client recommended for Expo SDK 52
- A standard Expo Metro config in `metro.config.js`
- `newArchEnabled: true` in `app.json` to match Expo Go behavior

If Expo Go is not already installed, Expo normally downloads it automatically. If
that download stalls, install the SDK 52 Android APK manually from Expo's official
release:

```text
https://github.com/expo/expo-go-releases/releases/download/Expo-Go-2.32.20/Expo-Go-2.32.20.apk
```

Install and open it with:

```powershell
$adb = "$env:LOCALAPPDATA\Android\Sdk\platform-tools\adb.exe"
& $adb install -r .\Expo-Go-2.32.20.apk
& $adb reverse tcp:8081 tcp:8081
& $adb shell am start -a android.intent.action.VIEW -d "exp://127.0.0.1:8081" host.exp.exponent
```

## Verification

Run the TypeScript check:

```powershell
cmd /c npm.cmd run typecheck
```

Run Expo's project checks:

```powershell
cmd /c npx.cmd expo-doctor
```

Verify that Metro is running:

```powershell
curl.exe http://127.0.0.1:8081/status
```

Expected response:

```text
packager-status:running
```

## Available Scripts

| Command | Purpose |
| --- | --- |
| `npm run start` | Start the Expo development server |
| `npm run android` | Start Expo and open the Android emulator |
| `npm run ios` | Start Expo and open the iOS simulator on macOS |
| `npm run web` | Start the web version |
| `npm run typecheck` | Run TypeScript validation |

## Demo Mode

The app currently runs without an API so the UI and navigation flow can be reviewed
offline. The login form is prefilled with demo credentials. Any valid email address
and non-empty password will work.

Expenses are seeded locally for the current month. Creating and deleting expenses
updates an in-memory store for the duration of the current app session.
