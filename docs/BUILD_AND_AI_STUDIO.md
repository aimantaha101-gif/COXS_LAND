# COX'S LAND — Build and Google AI Studio Handoff

## Current project type
This prototype is a React + TypeScript + Three.js web game. It is not a native Kotlin game project. Google AI Studio should import it as a web app if you want to continue editing this exact codebase.

## Import into Google AI Studio
1. Open Google AI Studio and enter Build mode.
2. In the prompt box, open the Add files (+) menu.
3. Choose Import from GitHub.
4. Select the repository `aimantaha101-gif/COXS_LAND`.
5. If branch selection is offered, choose `prototype/first-playable`.
6. Wait for the import and preview to finish before asking Gemini to edit anything.

If the importer only offers the default branch and does not offer branch selection, stop and do not overwrite or merge branches. Ask for help before changing the repository's main branch.

## Prompt to give Google AI Studio after import
Continue the existing COX'S LAND project. Do not replace it with a new app and do not convert it to a different game engine.

This is a mobile-first 3D tropical island survival game built with React, TypeScript, Three.js, Vite and Capacitor. Preserve the existing architecture and all working code. First inspect every existing file and run the available build/type checks. Fix only verified errors.

Keep the first playable prototype lightweight and suitable for low-end Android devices. The current milestone is a third-person island exploration prototype with an ocean, sandy/grass island, palms, rocks, player character, smooth follow camera, touch joystick and run control.

Do not claim a feature works unless you have run and verified it. Do not remove existing features, replace the project structure, or add large assets/dependencies without explaining the performance and size impact. Do not start inventory, crafting, wildlife, multiplayer or advanced survival systems until the current prototype builds and runs reliably on mobile.

When finished, report exactly:
- files changed
- build/typecheck results
- mobile preview/device test results
- known issues
- next smallest milestone

Do not create or expose signing keys, passwords, API keys or other secrets.

## Build an Android debug APK with GitHub Actions
The workflow is at `.github/workflows/android-apk.yml`.

1. Open the repository's Actions tab.
2. Select **COX'S LAND Android APK**.
3. Select **Run workflow** if the branch is available in the branch selector.
4. Wait for the workflow to finish.
5. Open the successful run and download the `coxs-land-debug-apk` artifact.

The artifact is a debug APK for testing only. It is not a Play Store release APK and is not signed with a production release key.

## Important
The workflow has been added but has not yet been executed. Therefore APK creation is not yet verified.