# Gemini First Session Prompt — COX'S LAND

Read `docs/master/00_MASTER_INSTRUCTIONS.md` first, then every file in `docs/master/` and `docs/BUILD_AND_AI_STUDIO.md`.

Continue the existing COX'S LAND repository. Do not create a replacement project or change frameworks/engines. Preserve React + TypeScript + Vite + Three.js + Capacitor. Work only on `prototype/first-playable`; never edit or merge into `main`.

## Phase A — Read-only audit
1. Confirm the branch and list repository files.
2. Confirm these files exist: `index.html`, `src/main.tsx`, `src/App.tsx`, `src/game.ts`, `src/style.css`, `package.json`, `capacitor.config.ts`, `.github/workflows/android-apk.yml`.
3. Read the source and explain current scene, player input, camera and limitations.
4. Report available Node/npm versions.
5. Install dependencies and create/update `package-lock.json` if needed.
6. Run `npm run build`; report the exact result and errors.
7. Do not change gameplay code during this audit unless a build-blocking defect is confirmed. If so, explain and make the smallest safe correction only.

## Phase B — First acceptance task
Make the existing island exploration prototype build reliably and run on mobile:
- island, ocean, beach, palms and rocks render;
- player moves with touch joystick;
- RUN control works;
- follow camera tracks the player;
- no fatal runtime errors;
- resize and touch cancellation are handled safely.

Do not add inventory, crafting, animals, combat, building, weather, multiplayer or monetization yet.

## Constraints
- Do not remove existing features/files.
- Do not replace the placeholder character with an unapproved random asset.
- Do not invent tests or claim physical-device testing unless performed on a real device.
- Keep Android performance in mind; avoid heavy assets and unnecessary dependencies.
- Never add secrets or request credentials.
- Do not edit `main`, change engine, or make destructive changes.
- If this environment cannot build APKs, say so; use GitHub Actions for Android packaging.

## Required report
1. Branch name and files confirmed.
2. Dependency installation result.
3. Exact `npm run build` result.
4. Files changed and why.
5. Browser, emulator and physical-device tests, clearly separated.
6. Remaining errors/limitations.
7. One smallest next task.

Stop after this report and wait for owner review before starting another milestone.
