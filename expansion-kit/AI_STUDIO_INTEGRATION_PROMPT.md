# Gemini Integration Prompt — COX'S LAND World + Mobile Controls

The owner has added modular TypeScript systems in GitHub branch `expansion/vehicles-building-world-kit`, under `expansion-kit/`.

## Mandatory source handling
- Work in the currently open COX'S LAND AI Studio workspace and preserve its exact source version.
- Import/copy only the `expansion-kit/` directory from this branch. Do not replace current game files with the older prototype branch.
- Keep React + TypeScript + Vite + Three.js + Capacitor. Do not modify GitHub `main`.
- Preserve Package 02 player movement and Package 03 island/ocean. Extend through small adapters.
- Do not perform repeated broad audits. Inspect only files needed to connect terrain, scene, input and PlayerSystem, then implement in one focused pass.

## A. Required world
The island is currently too small. Expand the actual playable landmass (initial target 2.8x width and 2.5x depth, or largest measured safe scale). This is not a camera zoom. Update terrain resolution, world/collision bounds, spawn, camera limits and resource positions consistently.
- Broad beach belt around a large interior.
- Dense central, west and east tropical jungle, with clearings and road corridors.
- Rolling hills and two inland highland ridges.
- Coastal asphalt road, jungle dirt track, gravel mountain roads and winding switchbacks.
- A separate distant volcano with summit crater and dark rock bands.
- A much farther Japanese alpine-style snow-capped mountain on the opposite horizon, with rocky lower slopes and atmospheric fade.
- A visible sun disc with halo/glow and matching directional light.
- Preserve ocean/coastline quality and player movement/collision.

## B. Add the central freshwater canal
- Use `getIslandCanals(currentBounds)` from `world/canalNetwork.ts`.
- Create a visible freshwater canal crossing the island interior, plus a narrower jungle creek.
- Build low-cost water ribbon meshes with shallow banks, grass/mud edges and gentle ripples.
- Add bridges at the planned crossing points. Bridge decks must sit above water and connect to walkable land.
- The canal is not the ocean. Keep water material and shoreline distinct.
- Integrate existing player swim/wade behavior: shallow edge should be wadeable if supported; deeper middle should trigger existing swim state. Do not break current collision.

## C. Fix RUN button / mobile movement (high priority)
There is a real bug: pressing RUN currently does not move the character unless the joystick is also pushed. Fix the existing input pipeline; do not merely change the button appearance.
Required Free-Fire-style behavior:
1. Tap RUN once: persistent auto-forward begins immediately, without touching/holding the joystick.
2. While auto-run is active, the character keeps moving when the joystick is released.
3. Joystick left/right steers or strafes relative to the camera while auto-forward remains active. User should not need to push the joystick forward.
4. Pull joystick fully backward to intentionally reverse.
5. Tap RUN again: auto-forward stops. Normal joystick movement continues to work.
6. Jump, swimming, gravity, collisions, camera follow and pause/resume must continue using the existing PlayerSystem.
7. Reset auto-run on death/respawn/game-over and handle pause consistently with the existing lifecycle.
8. The RUN control must be a persistent toggle, not a one-frame keydown event, not dependent on joystick movement, and not reset every render frame.

Implementation:
- Read `controls/README.md` and import `toggleAutoRun` and `resolveAutoRunMovement`.
- Keep autoRun state in the existing input/controller owner.
- On RUN click, toggle persistent state.
- Every simulation tick, combine auto-forward and joystick axes using camera yaw, then pass the resulting world-space movement vector into the existing PlayerSystem before its normal physics/collision step.
- Check whether current PlayerSystem expects local axes or world-space direction; adapt correctly. Avoid double-applying camera yaw.
- Ensure RUN alone works on touch devices; ensure joystick X steers without cancelling forward; ensure manual joystick works when auto-run is off.
- Do not create a parallel player controller and do not bypass collision.

## D. Existing kit
Vehicles, roads, building placement, tropical vegetation, coastal materials, expanded island layout, terrain sampler, distant mountains/sun, canal network and auto-run movement helper.

## E. Work discipline
- Do not spend credits on repeated plans, audits or speculative tests.
- Implement the actual integration in one focused pass.
- Run one consolidated typecheck, test and production build.
- Report exact files changed, test/build result, visual preview result and any unverified Android behavior.
- Do not claim success unless the feature was actually tested.
- Do not create final character models or vehicle art; the owner will direct those separately.

## Gameplay direction
COX'S LAND is a team-based survival game. Teams build and defend camps; enemy teams raid for food and supplies. Preserve this design.
