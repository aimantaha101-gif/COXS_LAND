# Gemini Integration Prompt — COX'S LAND World, Match Clock + Mobile Controls

The owner has added modular TypeScript systems in GitHub branch `expansion/vehicles-building-world-kit`, under `expansion-kit/`.

## Mandatory source handling
- Work in the currently open COX'S LAND AI Studio workspace and preserve its exact source version.
- Import/copy only the `expansion-kit/` directory from this branch. Do not replace current game files with the older prototype branch.
- Keep React + TypeScript + Vite + Three.js + Capacitor. Do not modify GitHub `main`.
- Preserve Package 02 player movement and Package 03 island/ocean. Extend through small adapters.
- Do not perform repeated broad audits. Inspect only files needed to connect terrain, scene, input, match clock and PlayerSystem, then implement in one focused pass.

## A. Required island world
The island is currently too small. Expand the actual playable landmass (initial target 2.8x width and 2.5x depth, or largest measured safe scale). This is not a camera zoom. Update terrain resolution, world/collision bounds, spawn, camera limits and resource positions consistently.
- Broad beach belt around a large interior.
- Dense central, west and east tropical jungle, with clearings and road corridors.
- Rolling hills and two inland highland ridges.
- Coastal asphalt road, jungle dirt track, gravel mountain roads and winding switchbacks.
- A separate distant volcano with summit crater and dark rock bands.
- A much farther Japanese alpine-style snow-capped mountain on the opposite horizon, with rocky lower slopes and atmospheric fade.

## B. Central jungle freshwater river — visual quality is mandatory
- Use `getIslandCanals(currentBounds)` from `world/canalNetwork.ts`.
- The main freshwater river/canal must visibly pass through the middle of the jungle, with a narrower creek as a secondary feature.
- Water must be clear turquoise/green freshwater, not opaque blue ocean water. Use layered shallow/deep color, restrained transparency and subtle refraction.
- The riverbed must be visible through shallow water: place natural varied stones/pebbles, sand patches and a few submerged plants on the bottom. Stones must be visibly below the water surface, not floating on top. Riverbed visibility should fade naturally with depth.
- Add gentle flowing current and small ripples. Keep river banks irregular with grass, damp mud, sand, exposed roots, pebbles, reeds and ferns.
- Build at least one real bridge across the river; preferably render all bridge positions from `bridgesAt`. It must connect both banks, sit above the water, include visible support piers and guard rails, have a proper walkable deck, and have collision so the player and vehicles can cross. Do not create a decorative bridge that cannot be crossed.
- Follow `RIVER_RENDER_PROFILE` from `world/riverRenderProfile.ts`. Keep mobile performance: instanced riverbed stones, no real-time reflection pass, no expensive screen-space refraction.

## C. Detailed tropical trees and ground cover
- Follow `VEGETATION_DETAIL_PROFILE` from `environment/vegetationDetailProfile.ts`.
- Coconut palms: curved/ringed trunks, visible root flare, detailed individual fronds with leaflets, visible clusters of 2–6 coconuts, varied height and lean. Avoid simple green spheres on straight poles.
- Broadleaf trees: irregular layered canopy clusters, branch silhouettes, varied heights and multiple natural green tones. Avoid identical round blobs.
- Grass: actual visible 3D blades or small clumps, with varied heights, direction and green/yellow-green colors. Ground must show soil, sand and dirt patches between clumps. No flat uniform green carpet.
- Add ferns, tropical shrubs, occasional vines, exposed roots, leaf litter and fallen branches. Density should change by biome and preserve gameplay clearings/paths.
- Use deterministic placement, instancing, LOD and limited near-field shadows. Keep draw calls and overdraw appropriate for Android.

## D. Visible sun and complete day/night cycle
- Use `getMatchClockState(elapsedSeconds, selectedDurationMinutes)` from `world/matchClock.ts`.
- The sun must be a visible disc with a soft halo, not merely a directional light. Make its direction obvious through sunlight, shadows and sky gradient.
- Animate sun azimuth and elevation continuously from match clock state. The sun must visibly rise, travel across the sky and set; at sunset, transition sky and lighting through warm orange/red tones. Night must become visibly dark with a cool blue sky and reduced ambient/directional light. Do not abruptly switch day/night.
- Update sky, sun disc, directional light, ambient light, fog/atmosphere, water tint and foliage lighting together. Keep time deterministic and pause-aware.

## E. Match length and time split
- Match duration is selectable from 10 through 20 minutes; default is 15 minutes. Never allow a round to exceed 20 minutes.
- One selected match duration represents one full solar cycle. It starts at night, sunrise occurs at 25% elapsed, daytime occupies the middle 50%, sunset occurs at 75%, then night returns. Thus total daytime = 50% and total nighttime = 50% of the round.
- The clock must use simulation delta and stop while paused.
- A match may end before its selected duration only after minute 10 and only when a decisive condition occurs (one team remains, or a decisive objective is completed). Otherwise continue to the selected duration.
- At the selected duration (hard cap at 20 minutes), end the match and determine the winner by survival first, objective progress second, team supplies third. Show a clear end-of-match result.
- Do not force every match to last exactly 20 minutes; default 15, selectable 10–20, with 10 minutes as earliest possible finish and 20 as absolute maximum.

## F. Fix RUN button / mobile movement (high priority)
There is a real bug: pressing RUN currently does not move the character unless the joystick is also pushed. Fix the existing input pipeline; do not merely change the button appearance.
Required Free-Fire-style behavior:
1. Tap RUN once: persistent auto-forward begins immediately, without touching/holding the joystick.
2. While auto-run is active, the character keeps moving when the joystick is released.
3. Joystick left/right steers or strafes relative to the camera while auto-forward remains active. User should not need to push the joystick forward.
4. Pull joystick fully backward to intentionally reverse.
5. Tap RUN again: auto-forward stops. Normal joystick movement continues to work.
6. Jump, swimming, gravity, collisions, camera follow and pause/resume must continue using the existing PlayerSystem.
7. Reset auto-run on death/respawn/game-over and handle pause consistently with the existing lifecycle.
8. RUN must be a persistent toggle, not a one-frame keydown event, not dependent on joystick movement, and not reset every render frame.

Implementation:
- Read `controls/README.md` and import `toggleAutoRun` and `resolveAutoRunMovement`.
- Keep autoRun state in the existing input/controller owner.
- Every simulation tick, combine auto-forward and joystick axes using camera yaw, then pass the resulting movement vector into the existing PlayerSystem before its normal physics/collision step.
- Check whether current PlayerSystem expects local axes or world-space direction; adapt correctly. Avoid double-applying camera yaw.
- Ensure RUN alone works on touch devices; ensure joystick X steers without cancelling forward; ensure manual joystick works when auto-run is off.
- Do not create a parallel player controller and do not bypass collision.

## G. Gameplay direction
COX'S LAND is a team-based survival game. Teams build and defend camps; enemy teams raid for food and supplies. Preserve this design.

## H. Work discipline
- Do not spend credits on repeated plans, audits or speculative tests.
- Implement the actual integration in one focused pass.
- Run one consolidated typecheck, test and production build.
- Report exact files changed, test/build result, visual preview result and any unverified Android behavior.
- Do not claim success unless the feature was actually tested.
- Do not create final character models or vehicle art; the owner will direct those separately.
