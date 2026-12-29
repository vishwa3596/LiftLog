# LiftLog

LiftLog is an Expo / React Native workout tracker. It stores workout data on the device and caches its exercise catalog locally.

## Requirements

- Node.js (LTS recommended) and npm
- Expo Go on a physical phone, or Xcode for the iOS Simulator, or Android Studio for an Android emulator
- An internet connection the first time the exercise catalog is loaded

This project currently uses Expo SDK `~57.0.17`. For a physical iPhone using Expo Go, install an Expo Go version compatible with the project's SDK. Expo Go and the Expo CLI must be signed in to the same Expo account on iOS.

## Get the project

If you have not cloned the repository yet:

```bash
git clone git@github.com:vishwa3596/LiftLog.git
cd LiftLog
```

If you already have the repository, open a terminal in its directory:

```bash
cd /path/to/LiftLog
```

Install the exact dependency versions from the lockfile:

```bash
npm ci
```

## Run on a physical phone with Expo Go

Start the development server:

```bash
npm start
```

1. Install **Expo Go** from the iOS App Store or Google Play.
2. Make sure the phone and computer are on the same Wi-Fi network.
3. On iPhone, sign in to Expo Go and the Expo CLI using the same Expo account. If the CLI is not signed in, run `npx expo login` and follow the prompts.
4. Scan the QR code shown in the terminal with the phone camera (iPhone) or Expo Go (Android), then open the project in Expo Go.

Keep the terminal running while using the app. Changes saved in the project should refresh on the phone automatically.

### If the QR code cannot connect

Some Wi-Fi networks block the local connection. Stop the server with `Ctrl+C`, then start it through Expo's tunnel:

```bash
npm run start:tunnel
```

Scan the new QR code. Tunnel mode works across more network setups, though reloads can be slower. If Metro is showing stale files, restart with a cleared cache:

```bash
npx expo start --clear
```

## Run in a simulator or emulator

### iOS Simulator (macOS only)

Install Xcode from the Mac App Store, open it once, and install an iOS Simulator runtime from Xcode settings. Then run:

```bash
npm run ios
```

This starts Expo and opens the iOS Simulator. You can also run `npm start` and press `i` in the Expo terminal.

### Android emulator

Install Android Studio, create and start a virtual device in Device Manager, then run:

```bash
npm run android
```

This starts Expo and opens the running emulator. You can also run `npm start` and press `a` in the Expo terminal.

## Other useful commands

```bash
npm run typecheck  # Check TypeScript types
npm run web        # Start the Expo web target
npx expo start -c  # Start Metro with its cache cleared
```

## Local data and exercise catalog

- Workout routines, workout history, and app state are saved on the device with AsyncStorage. The app enforces a 100 MB limit for the serialized workout state.
- The exercise catalog is fetched from the Free Exercise DB dataset on first launch (or refreshed when the app starts with a connection) and cached on the device for later use.
- Workout data is not synced to a server. Removing the app or clearing its app data may erase locally saved workouts. Expo Go is a development container; do not use it as the only copy of important workout data.

## Troubleshooting

- **`expo` is an unknown command:** use the project scripts above or `npx expo ...`; do not run `npm expo ...`.
- **Expo Go reports an SDK mismatch:** update Expo Go, or use an Expo Go version compatible with this project's SDK. The project currently specifies Expo SDK 57.
- **iPhone says you need to sign in:** sign in to Expo Go and run `npx expo login` on the computer with the same Expo account.
- **No device appears for `npm run ios` / `npm run android`:** start the corresponding simulator/emulator first, or use the physical-device QR workflow.
- **Exercise details are missing or not refreshing:** confirm the device has internet access, since the catalog is fetched from a remote dataset and cached locally.

## Project layout

- `App.tsx` - app shell, state, and navigation between workout and history views
- `src/screens/` - workout, history, routine, and dashboard screens
- `src/components/` - reusable exercise, set, modal, and swipe components
- `src/lib/` - workout, calendar, storage, and exercise catalog logic
- `src/hooks/` - reusable React hooks, including exercise catalog loading
- `src/data/` - initial seed data and exercise-related data
