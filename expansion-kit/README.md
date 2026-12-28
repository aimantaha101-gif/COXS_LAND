# COX'S LAND Expansion Kit

Engine-independent TypeScript foundations for the next COX'S LAND world expansion. The kit stays isolated under `expansion-kit/` because the current GitHub prototype branch is older than the Package 02/03 workspace reported by Gemini. Never copy these files over existing game files blindly.

## Included systems
- Vehicle profiles, fixed-step vehicle motion, surface rules and damage helpers.
- Road path sampling, road surface metadata and normalized island road network.
- Grid-snapped building placement validation and construction costs.
- Tropical vegetation descriptors and coastal ground-material blending.
- Large-island normalized layout, jungle regions, highlands and camp clearing.
- Deterministic terrain height sampling and mountain-road network.
- Distant volcanic cone, far-away snow-capped alpine mountain and visible sun profile.
- Freshwater canal/creek routes with planned bridges and grassy/muddy banks.
- Persistent auto-run controller for Free-Fire-style mobile movement.

## Canal integration
Use `getIslandCanals(bounds)` to obtain the central freshwater canal and jungle creek. Generate shallow water ribbon meshes, visible bank geometry and bridge decks at the normalized bridge positions. Keep the canal separate from the ocean system; use a low-cost freshwater material and gentle surface motion. Confirm canal depth and player swim/wade rules against the current player controller.

## Auto-run integration
The RUN button must toggle persistent auto-forward, not send a one-frame movement event. With RUN enabled, the character moves forward without touching the joystick. Joystick X steers/strafe-controls; pulling the stick backward deliberately reverses. Releasing the joystick must not cancel auto-run. Feed `resolveAutoRunMovement` output into the existing PlayerSystem input before its current gravity, collision and movement logic. Do not create a second controller or bypass collision. See `controls/README.md`.

## World-generation integration
1. Adapt normalized positions to the current Package 03 bounds.
2. Expand actual terrain bounds (target 2.8x width, 2.5x depth) only after checking memory, terrain resolution, spawn, collision and mobile frame time.
3. Sample the height field into the existing terrain mesh; do not create competing terrain systems.
4. Render dense interior forest with InstancedMesh, preserving road/camp clearings.
5. Build roads and canals as efficient ribbons that conform to terrain.
6. Render volcano and snowy mountain as distant horizon silhouettes with atmospheric fade.
7. Render an actual sun disc/sprite plus halo and directional light.

## Not included / not verified
- Three.js meshes/materials, final art, character animation, networking, bot navigation, physics-engine collision, audio, UI or APK integration.
- New modules have not yet been compiled or tested inside the current AI Studio project.

## Constraints
- Keep React + TypeScript + Vite + Three.js + Capacitor; no new runtime dependencies.
- Do not replace current Package 02/03 files with older prototype files.
- Do not create final character or vehicle art; owner will direct those later.
- Mobile-first: instanced foliage, capped shadows, no real-time reflections, distance-based density.
