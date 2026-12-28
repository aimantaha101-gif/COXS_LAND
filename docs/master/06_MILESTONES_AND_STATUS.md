# Milestones and Current Status

## Milestone order
1. Foundation: source structure, dependencies, reproducible build, Android shell.
2. First playable: island scene, player movement, camera, mobile controls.
3. World quality: optimized terrain, props, collision, navigation landmarks.
4. Character: licensed rigged character, idle/walk/run animation.
5. Interaction and resource pickup.
6. Inventory and item definitions.
7. Survival meters: health, hunger, thirst, stamina.
8. Crafting, cooking and fishing.
9. Wildlife and simple AI.
10. Shelter/building.
11. Day/night, weather, audio and world polish.
12. Save/load, settings, accessibility, optimization and final QA.

Do not skip ahead if the current milestone has not passed acceptance tests.

## Current verified status (2026-12-28)
- Repository branch: `prototype/first-playable`.
- First prototype source was committed in commit `5f87814f6987064344c17948960c6d6f5f374cde`.
- A later build-system commit accidentally removed the prototype source paths from the branch tree. This was detected during repository audit and corrected by restoring the earlier source tree while retaining build files and adding this documentation set.
- Current prototype is still unbuilt/unverified in this workflow context. No successful CI run, Android APK, or physical-device test is claimed.
- Current player model is placeholder geometry.
- Current controls: basic joystick and run. No camera-look control, collision system, inventory or survival mechanics yet.

## Next acceptance gate
1. Confirm the branch tree contains all source/config/docs files.
2. Run CI and fix verified build errors.
3. Install and test debug APK on the owner's Android device.
4. Only then begin the next gameplay milestone.
