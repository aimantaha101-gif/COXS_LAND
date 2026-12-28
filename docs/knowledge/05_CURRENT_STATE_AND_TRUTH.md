# Current State, Source Mismatch and Verification Record

## Repository snapshot
Documentation branch: `docs/knowledge-base`.
Base code branch at creation: `prototype/first-playable`.
Base commit: `a2979cbba0d245264a598545c85ee1b625ad1a27`.
Latest documentation commit before the current documentation expansion: `7aa5ebed35f29de159f78f11139a23c53b3c94ed`.
This branch is not `main`. No change to `main` is authorized.

## What the GitHub base branch source contains
At the base commit, inspection of `src/App.tsx` and `src/game.ts` showed:
- a Three.js world with a water plane, generated terrain, palm-like props and rocks;
- a placeholder capsule/head/backpack player;
- a joystick UI and RUN toggle in `src/App.tsx`;
- movement driven by joystick input in `src/game.ts`;
- a smoothed follow camera;
- no separate right-side camera-look control;
- no complete survival, inventory, crafting, wildlife or building systems.

This is source-code inspection of that branch, not proof of successful visual or physical-device testing.

## Google AI Studio import report supplied by the owner (2026-12-28)
Gemini reported that it unpacked `coxs-land/` from `COXS_LAND_v1.zip` into the project root, edited two files for Node 22 / Vite host compatibility, and passed:
- `npm run typecheck`;
- `npm run typecheck:core`;
- production build;
- preview server HTTP 200.

In a later preview review, Gemini reported a different apparent code state:
- flat sand-colored plane and sky/fog/lights only;
- static capsule player;
- no joystick or RUN button;
- no player movement because PlayerRoster.update() was empty.

Gemini also said it could not visually inspect the rendered iframe, so those preview conclusions were based on code inspection, not direct visual testing.

## Later Package 02 implementation report supplied by the owner (2026-12-28)
Gemini subsequently reported implementing Package 02 in its Google AI Studio workspace:
- PlayerSystem movement, walk/run acceleration, turning, jump/gravity/landing, basic swim state, collision and world bounds;
- joystick input helpers and mobile joystick, RUN and JUMP controls;
- third-person follow/orbit camera, desktop keyboard controls and input reset handling;
- documentation and seven new PlayerSystem tests.

Gemini reported these checks as passing in that workspace:
- `npm run typecheck`;
- `npm run typecheck:core`;
- production build;
- `npm test`: 17 passed, 0 failed;
- dev server HTTP 200.

A later focused verification reported:
- Browser visual and pointer interaction: NOT TESTED (no browser automation or visual iframe inspection available).
- Joystick direction math, walk/run speeds and jump/land behavior: PASS by Node logic checks only.
- Camera smoothness, keyboard interaction and simultaneous multitouch: NOT TESTED in a live browser/device.
- Live browser console: NOT TESTED.
- Physical Android touch, low-end 30 FPS performance and APK build/install: NOT TESTED.
- Code-inspection issue: blur handling may leave RUN toggle or local control visual state uncleared if pointer cancellation does not fire.
- Lint: no lint script defined.

These are Gemini-reported results from the owner's pasted AI Studio session. They have not been independently reproduced against a confirmed repository commit.

## Important unresolved mismatch
The AI Studio preview reports and GitHub source snapshot do not yet establish one identical code revision. The exact AI Studio workspace commit and file hashes have not been provided. Do not assume the workspace and repository contain the same version.

**Required action before any sync:** compare the Google AI Studio workspace's current branch/commit and relevant files against GitHub. Preserve both copies and resolve differences before syncing. Do not overwrite either copy until the differences are understood.

## Verification labels
- PASS: command/test was executed and evidence is available.
- FAIL: command/test was executed and failed; include exact error.
- NOT RUN: not executed.
- NOT VERIFIED: insufficient evidence or only code inspection.
- BLOCKED: required tool/device/permission unavailable.

## Current evidence record
- Gemini-reported typecheck and production build: PASS as reported; independent logs not provided here.
- Gemini-reported 17/17 unit tests: PASS as reported; independent logs not provided here.
- Gemini-reported preview HTTP 200: PASS as reported; proves server response, not correct gameplay.
- Player/joystick/RUN/JUMP visual interaction in browser: NOT VERIFIED.
- Live camera behavior and keyboard interaction: NOT VERIFIED.
- Real Android touch behavior: NOT VERIFIED.
- Android APK artifact and install: NOT VERIFIED.
- 30 FPS low-end Android performance: NOT VERIFIED.
- GitHub Actions successful run: NOT VERIFIED in this record.

## Update rule
Append new evidence with date, branch/commit, exact command/device and outcome. Do not erase historical discrepancies; mark them resolved only after comparing actual files and evidence.
