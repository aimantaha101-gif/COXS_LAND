# Gemini Integration Prompt — COX'S LAND World Expansion

The owner has added a modular TypeScript expansion kit in GitHub branch `expansion/vehicles-building-world-kit`, under `expansion-kit/`.

## Mandatory source handling
- Work in the currently open COX'S LAND AI Studio workspace and preserve its exact current source version.
- Import/copy only the `expansion-kit/` directory from this branch. Do not replace existing game files with the older prototype branch.
- Do not change React + TypeScript + Vite + Three.js + Capacitor.
- Do not modify GitHub `main`.
- Keep current Package 02 player movement and Package 03 ocean/island logic working. Extend them through small adapters.
- Do not start another broad audit. Inspect only the current IslandWorld bounds, height query, terrain mesh creation, scene setup and renderer entry points needed for integration, then implement.

## Required world result
The present island feels too small. Make the actual playable island substantially larger, targeting about 2.8x its current width and 2.5x its current depth as a starting target. This is a real terrain/world-bounds expansion, not a camera zoom. Before applying the scale, update terrain resolution, collision/world bounds, spawn positions, camera limits and resource placement consistently. Keep mobile memory and frame-time safe; if the full target is too expensive, use the largest tested safe scale and report the measured result.

The island must have:
- A broad beach/coastal belt around a much larger interior.
- A substantial central jungle plus separate west/east forest regions, with visible dense 3D tropical trees, palms, shrubs and layered ground vegetation.
- Multiple rolling hills and two main inland highland ridges, with visible changes in elevation and rock/grass material transitions.
- A clear camp/village clearing and open paths; do not fill every square metre with trees.
- A road network: coastal asphalt route, jungle dirt track, gravel mountain roads and winding switchbacks climbing hills. Road meshes must conform to the terrain height and not float or clip.
- Keep the playable volcano out of the main beach spawn. Render the volcanic mountain as a distinct distant horizon landmark with a readable summit crater and dark rock bands.
- Render a second, much farther mountain on the opposite horizon: a large Japanese alpine-style peak with a bright snow cap, rocky lower slopes, layered ridges and atmospheric distance fade. It must read as a huge far-away mountain, not a small prop.
- A visible sun disc in the sky, with soft halo/glow and matching directional light. Do not rely on directional lighting alone; the sun itself must be visible.
- Preserve ocean/coastline quality and current movement/collision behavior.

## Implementation instructions
1. Read `expansion-kit/src/index.ts` and the `world/` modules. Connect the exports to the existing project using the current bounds and height-query APIs.
2. Use `getIslandExpansionTarget` as a target only; apply consistent world scaling to terrain, roads, vegetation, buildings, spawn, collision and camera bounds.
3. Use `sampleIslandTerrain` to generate the terrain height field, but adapt its output to the existing water level and terrain coordinate system. Do not create a second competing terrain system.
4. Use normalized landmarks and convert them through the current IslandWorld bounds.
5. Use `getIslandRoadNetwork` for route centerlines. Generate efficient Three.js ribbon meshes, sample the terrain under each vertex, add shoulder/edge variation and use switchbacks on slopes.
6. Populate interior forest with InstancedMesh batches and near/mid/far density tiers. Keep clearings and road corridors free of blocking vegetation.
7. Build the volcano and snow mountain as distant horizon silhouettes with atmospheric perspective. They are backdrop geometry beyond the playable island, not tiny objects placed beside the player.
8. Create the visible sun disc and halo in the sky and align the directional light with its direction.
9. Keep shadows limited, avoid real-time reflections, avoid one mesh per grass blade, and do not update terrain geometry every frame.
10. Preserve current player controls and test beach spawn, jungle traversal, hill climbing, road alignment and camera bounds.

## Existing kit systems
- Vehicle handling, vehicle surface rules and damage helpers.
- Road sampling and road surface presets.
- Modular building placement and construction costs.
- Tropical vegetation catalog and deterministic placement.
- Coastal material blending.
- Large-island layout, terrain height sampler, mountain-road network, distant volcano/snow-mountain and visible-sun profiles.

## Work discipline / credit saving
- Do not spend credits generating repeated plans, audits or speculative tests.
- Make the code changes in one focused implementation pass.
- Run one consolidated typecheck, test and production build after integration.
- Report exactly what was implemented, what passed, any performance numbers measured, and what remains unverified.
- Do not claim a feature works visually or on Android unless actually previewed/tested.
- Do not create final character models or final vehicle art; the owner will direct those separately.

## Gameplay direction
COX'S LAND is a team-based survival game. Teams build and defend camps; enemy teams raid for food and supplies. Keep this gameplay direction intact.
