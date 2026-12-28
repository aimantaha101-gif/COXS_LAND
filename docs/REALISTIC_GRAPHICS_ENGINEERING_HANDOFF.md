# COX'S LAND — Realistic Graphics Engineering Handoff

## Current branch
`expansion/vehicles-building-world-kit`

## Implemented code in this pass
- `src/graphics/graphicsQuality.ts`: renderer quality profiles and adaptive resolution controller (existing module; ULTRA is now selected by the game).
- `src/graphics/realisticVegetation.ts`: detailed coconut palm trunks, root flare, bark rings, rachis and instanced individual leaflets.
- `src/graphics/materialLibrary.ts`: deterministic 512×512 procedural albedo, roughness and height maps for terrain micro-detail.
- `src/graphics/characterRenderer.ts`: articulated procedural player proxy with separate torso, limbs, fingers, nails, forearm hair strands, facial features and backpack.
- `src/graphics/waterSurface.ts`: animated layered coastal-water wave displacement and moving highlights.
- `src/coxBazarMountainSector.ts`: replaces two faceted canopy blobs per tree with batches of individually modelled tapered leaves.
- `src/game.ts`: integrates ULTRA renderer profile, detailed palms, PBR terrain material, animated water and detailed player proxy; increases terrain tessellation and removes flat-shaded terrain.

## Important quality boundary
This is a procedural visual-foundation pass, not a finished AAA asset pass. The player is still a procedural proxy, not a scanned human with production facial rigging. Palm and jungle foliage now have individual geometry, but botanical fidelity still needs authored/scanned GLB assets and high-resolution texture sets. The terrain maps are procedural 512×512 maps, not scanned 4K/8K source textures. Do not describe this branch as PUBG-level or photorealistic until the actual models, textures, animation and device captures prove that result.

## Required next implementation steps
1. Add licensed, optimized GLB character models with a real skeleton, skinning, facial/hand details, clothing materials, animation clips and proper LODs. Keep the procedural player as a fallback only.
2. Add species-appropriate GLB vegetation: coconut palms, Jhau/Casuarina, mangrove/wetland plants, broadleaf tropical trees, ferns and ground cover. Use leaf cards/meshes with alpha, normal and roughness maps; use GPU instancing and wind deformation.
3. Replace the remaining low-detail mountain terrain and rocks with displacement-aware terrain tiles, triplanar rock/soil materials, normal/roughness/AO maps, erosion detail and distance-based LOD.
4. Upgrade sea with a coherent coastal water model: multi-scale Gerstner-style waves, shoreline foam, wet-sand transition, depth tint, Fresnel reflection and foam particles. Keep the river mouth connected to the sea.
5. Add a production lighting/post stack only after profiling: cascaded or stable directional shadows, contact shadows, color grading, SSAO/GTAO where supported, and a mobile fallback.
6. Add collision-aware vegetation and terrain LOD, frustum culling, pooled/instanced objects, texture compression (KTX2/Basis), GLB compression (Draco/Meshopt), and memory budgets.
7. Profile on real Android hardware at 40 FPS minimum and target 60 FPS. ULTRA must not silently destroy responsiveness; use measured adaptive resolution and report actual frame-time data.
8. Run `npm run build`, fix all TypeScript errors, build Android APK, then test on device. Capture screenshots/video at the same camera position before and after each graphics milestone.

## Non-negotiable engineering rules
- Do not replace realistic assets with cones, spheres, cubes, flat painted colors or low-poly placeholders.
- Do not claim a feature is complete unless it is integrated, built and visually checked.
- Do not overwrite unrelated gameplay, map placement, audio registry, controls or existing asset paths.
- Keep the current branch; do not commit to `main`.
- Keep draw calls bounded. Prefer instancing and shared materials; never create thousands of independent meshes for leaves/hair.
- All new external assets must have clear licenses and be stored locally for Android builds; no runtime dependency on arbitrary remote URLs.
- Add LOD and mobile memory controls without degrading the close-up ULTRA detail.
