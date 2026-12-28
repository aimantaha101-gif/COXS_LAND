# Milestones and Current Status

## Canonical package order
Use `docs/knowledge/02_PACKAGE_ROADMAP.md` as the detailed 12-package plan:
01 Foundation; 02 Player movement and mobile controls; 03 Island environment; 04 Character and animation; 05 Inventory; 06 Survival; 07 Crafting/cooking/fishing; 08 Wildlife/combat; 09 Shelter/building; 10 World systems; 11 UI/save/settings; 12 Integration and release QA.

Do not skip a package's acceptance gate. A package is complete only when its criteria are tested and evidence is recorded.

## Current source snapshot
The base code snapshot for documentation branch `docs/knowledge-base` is commit `a2979cbba0d245264a598545c85ee1b625ad1a27` from `prototype/first-playable`. Source inspection at that commit found an island/ocean/terrain scene, placeholder player, joystick and RUN control, movement code and a follow camera. It did not contain a right-side camera-look control or the later survival systems.

## Important workspace discrepancy
The owner supplied a Google AI Studio Gemini report that described a flat plane, static player and no joystick/RUN button after extracting `coxs-land/` from the ZIP. That report does not match the source files inspected at the GitHub base commit. See `docs/knowledge/05_CURRENT_STATE_AND_TRUTH.md`. Compare the imported workspace and GitHub branch before syncing or implementing another package.

## Verification status
Gemini reported typecheck, core typecheck, production build and preview HTTP 200 as successful in its workspace. Those are user-supplied reported results, not independently inspected logs. Visual rendering, real Android touch behavior, APK artifact/install and physical-device performance remain NOT VERIFIED in this record.

## Next gate
1. Identify the exact branch/commit and files in Google AI Studio.
2. Compare its `src/App.tsx`, `src/game.ts`, `package.json` and docs with the GitHub branch.
3. Preserve both copies and resolve differences before any sync.
4. Once source is aligned, complete only the currently approved package and record test evidence.
