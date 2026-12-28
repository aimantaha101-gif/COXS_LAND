# Gemini Integration Prompt — COX'S LAND Expansion Kit

The owner has prepared a modular TypeScript expansion kit in GitHub branch `expansion/vehicles-building-world-kit`, under `expansion-kit/`.

## Mandatory source handling
- First identify the currently open AI Studio workspace and its exact source version.
- Import/copy only the `expansion-kit/` directory from this branch.
- Do not replace existing files with older prototype-branch files.
- Do not change the locked stack (React + TypeScript + Vite + Three.js + Capacitor).
- Do not modify `main`.
- Keep the existing Package 02 movement and Package 03 island intact.

## What the kit provides
- Vehicle specs and engine-independent fixed-step driving simulation.
- Vehicle surface compatibility, seat occupancy checks and damage helper.
- Road centerline sampling and starter island road layout.
- Grid-snapped building placement validation, foundation requirement and resource costs.
- Tropical vegetation density/variation descriptors.
- Coastal ground material blending weights.

## Integration order
1. Read `src/types.ts` and `src/index.ts`.
2. Connect vehicle simulation to a fixed-step update loop; do not call it from React render.
3. Add vehicle interaction prompts and enter/exit controls, but use temporary primitive meshes only. Final models are owner-directed later.
4. Sample road definitions and build low-poly road meshes in Three.js; conform vertices to the existing IslandWorld height query.
5. Connect building placement validation to a preview/ghost placement mode. Commit placements only through the game state owner.
6. Render vegetation with InstancedMesh batches and near/far density tiers. Avoid one mesh per grass blade.
7. Apply coastal material weights to the terrain shader/material system without rebuilding the terrain every frame.

## Important constraints
- The kit is a foundation, not a complete playable feature.
- Do not claim online multiplayer, vehicle collisions, full physics, camp persistence, or final assets are complete.
- Do not create final character or vehicle art. The owner will provide visual direction.
- Use current IslandWorld bounds, height queries, water level, collision rules and game lifecycle; do not invent conflicting constants.
- Add only the smallest necessary adapters and UI.
- Preserve mobile performance: instance repeated meshes, limit shadows, avoid real-time reflections, and update AI/vehicle simulation at fixed intervals.
- After integration, perform one consolidated typecheck/test/build pass and report any unverified preview/device behavior.

## Owner's gameplay direction
COX'S LAND is a team-based survival game. Teams build and defend camps; enemy teams raid for food and supplies. Vehicles and roads support exploration, resource transport and camp logistics. Do not turn it into free-for-all PvP.
