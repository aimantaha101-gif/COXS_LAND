# Build, Test and Release

## Local web development
- Node.js 22
- `npm install`
- `npm run dev`
- `npm run build` (runs TypeScript project build and Vite production build)

## Android debug build
The repository workflow `.github/workflows/android-apk.yml` installs dependencies, builds the web app, generates/syncs the Capacitor Android project, runs Gradle assembleDebug, and uploads an APK artifact.

## CI acceptance
- Workflow completes successfully.
- TypeScript/build step succeeds.
- APK artifact exists and can be downloaded.
- Install APK on real Android device.
- Launch, rotate/orient as specified, move with touch, background/resume, and relaunch.
- Record crashes, visual defects, FPS and device details.

## Truth labels
PASS = executed and passed with evidence.
FAIL = executed and failed; include the error.
NOT RUN = not executed.
NOT VERIFIED = no reliable evidence.
A generated workflow file does not mean an APK has been built.

## Release safety
Debug APK is not a Play Store release. Release signing must use secure GitHub secrets or a secure local process. Never commit keystores, passwords or signing credentials. Do not create release signing setup without owner approval.
