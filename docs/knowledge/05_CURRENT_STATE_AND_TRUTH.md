# Current State, Source Mismatch and Verification Record

## Repository snapshot
Documentation branch: `docs/knowledge-base`.
Base code branch at creation: `prototype/first-playable`.
Base commit: `a2979cbba0d245264a598545c85ee1b625ad1a27`.
The documentation branch is not `main`. No change to `main` is authorized.

## What the GitHub base branch source contains
At the base commit, inspection of `src/App.tsx` and `src/game.ts` showed:
- a Three.js world with a water plane, generated terrain, palm-like props and rocks;
- a placeholder capsule/head/backpack player;
- a joystick UI and RUN toggle in `src/App.tsx`;
- movement driven by joystick input in `src/game.ts`;
- a smoothed follow camera;
- no separate right-side camera-look control;
- no complete survival, inventory, crafting, wildlife or building systems.

This is a source-code inspection of that branch, not proof of successful visual or physical-device testing.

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

## Important unresolved mismatch
The Gemini preview report does not match the source files inspected on the GitHub base commit. Possible explanations include the imported ZIP overlaying the project, a different branch/revision, or a workspace-only change. None is confirmed.

**Required action before further implementation or sync:** compare the Google AI Studio workspace's current branch/commit and relevant files against GitHub. Do not assume the workspace and repository contain the same version. Do not overwrite either copy until differences are understood.

## Verification labels
- PASS: command/test was executed and evidence is available.
- FAIL: command/test was executed and failed; include exact error.
- NOT RUN: not executed.
- NOT VERIFIED: insufficient evidence or only code inspection.

## Current evidence record
- Gemini-reported typecheck and production build: PASS as reported by Gemini in the user's pasted session; independent logs were not provided here.
- Gemini-reported preview HTTP 200: PASS as reported; this proves server response, not correct gameplay.
- Visual inspection of rendered scene: NOT VERIFIED.
- Real Android touch testing: NOT VERIFIED.
- Android APK artifact and install: NOT VERIFIED.
- GitHub Actions successful run: NOT VERIFIED in this record.

## Update rule
When new evidence arrives, add its date, branch/commit, exact command/device and outcome. Do not erase historical discrepancies; mark them resolved only after comparing actual files and evidence.
