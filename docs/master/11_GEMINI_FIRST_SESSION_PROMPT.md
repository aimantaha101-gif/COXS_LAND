# Gemini First Session Prompt — COX'S LAND

Read `docs/master/00_MASTER_INSTRUCTIONS.md` first, then read every file in `docs/master/` and `docs/BUILD_AND_AI_STUDIO.md`.

You are continuing the existing COX'S LAND repository. Do not create a new project. Do not change frameworks or engines. Preserve React + TypeScript + Vite + Three.js + Capacitor. Work only on the imported branch `prototype/first-playable`; do not edit or merge into `main`.

## Phase A — Read-only audit first
1. List the repository files and confirm that `index.html`, `src/main.tsx`, `src/App.tsx`, `src/game.ts`, `src/style.css`, `package.json`, `capacitor.config.ts`, and `.github/workflows/android-apk.yml` exist.
2. Read the current source. Explain the current scene, player input, camera and limitations.
3. Check Node/npm versions available in your environment.
4. Install dependencies with npm and create/update `package-lock.json` if needed.
5. Run `npm run build`. Do not hide or paraphrase error messages.
6. Inspect Capacitor configuration and whether Android platform files are generated in the current environment.
7. Do not modify gameplay code during this audit unless a build-blocking defect is confirmed. If a fix is needed, describe it first and make only the smallest correction.

## Phase B — First acceptance task
The first goal is not to add new survival features. Make the existing island exploration prototype build reliably and run on mobile:
- island, ocean, beach, palms and rocks render;
- player can move with touch joystick;
- RUN control works;
- follow camera stays focused on player;
- no fatal console/runtime errors;
- app handles resize and touch cancellation safely.

Do not add inventory, crafting, animals, combat, building, weather, multiplayer or monetization yet.

## Constraints
- Do not remove existing features or files.
- Do not replace placeholder character with a random asset.
- Do not invent test results or claim physical-device testing unless a real device was used.
- Keep mobile performance in mind; avoid heavy assets, real-time shadows and unnecessary dependencies.
- Do not add secrets or request credentials.
- Do not edit `main`, change engine, or make destructive changes.
- If this environment cannot build APKs, state that clearly and leave Android packaging to GitHub Actions.

## Required report
Return:
1. Confirmed branch name and files found.
2. Exact dependency installation result.
3. Exact `npm run build` result.
4. Files changed, with reason for each.
5. What was tested in browser/emulator/physical Android device (separate these clearly).
6. Remaining errors and limitations.
7. The smallest next task.

Do not proceed to a second milestone until the owner reviews this report.
