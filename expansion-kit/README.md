# COX'S LAND Expansion Kit

Engine-independent TypeScript foundations for the next COX'S LAND world expansion. The kit stays isolated under `expansion-kit/` because the current GitHub prototype branch is older than the Package 02/03 workspace reported by Gemini. Never copy these files over existing game files blindly.

## Included systems
- Vehicle profiles, fixed-step vehicle motion, surface rules and damage helpers.
- Road path sampling, road surface metadata and a normalized island road network.
- Grid-snapped building placement validation and construction costs.
- Tropical vegetation descriptors and coastal ground-material blending.
- Large-island normalized layout with beach belts, central/west/east jungle zones, inland highlands and a camp clearing.
- Deterministic terrain height sampling for a much larger playable landmass.
- Coastal ring road, jungle dirt track, gravel mountain passes and a volcanic trail.
- Two separate distant horizon silhouettes: a volcanic cone with crater and a far-away snow-capped alpine/Japanese-style mountain.
- Visible sun-disc, halo and directional-light rendering hints.

## World-generation integration
1. Use the current Package 03 bounds as the coordinate adapter; convert normalized layout positions into those bounds.
2. Expand the actual playable terrain bounds (target approximately 2.8x current width and 2.5x current depth) only after checking memory, terrain resolution, spawn coordinates, collision bounds and mobile frame time. Do not merely zoom the camera out.
3. Sample `sampleIslandTerrain(x,z,bounds)` to build one terrain mesh. Use biome output for beach, grassland, jungle and rock material regions.
4. Place dense instanced tropical forest in the interior zones, leaving roads, camps, spawn and sightline clearings open.
5. Build the road network as Three.js ribbons/tubes, sample height along every point, and use switchbacks on steep mountain slopes.
6. Render the volcano and snowy mountain as distant horizon/backdrop geometry beyond the playable island; apply atmospheric fade and do not make them look like tiny nearby props.
7. Render an actual sun disc/sprite plus soft halo and directional light. A directional light by itself is not a visible sun.
8. Add layered water/coast and keep all repeated vegetation instanced.

## Not included / not verified
- Three.js meshes/materials, final art assets, character models/animations, multiplayer networking, bot navigation, physics-engine collision, audio, UI, or APK integration.
- No claim that this kit is playable in AI Studio until adapters are connected and verified there.
- The new TypeScript modules have been added to GitHub but have not yet been run through the current AI Studio project's typecheck, tests or build.

## Constraints
- Keep React + TypeScript + Vite + Three.js + Capacitor. No new runtime dependencies.
- Do not replace current Package 02 movement or Package 03 files with older prototype files.
- Do not create final character or vehicle art; the owner will provide visual direction later.
- Mobile-first: one terrain mesh, instanced foliage, capped shadows, no real-time ocean reflections, distance-based vegetation density.
