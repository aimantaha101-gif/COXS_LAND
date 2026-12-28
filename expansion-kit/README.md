# COX'S LAND Expansion Kit

This branch contains engine-independent TypeScript foundations for the next world expansion. It is intentionally isolated under `expansion-kit/` because the current GitHub prototype branch is older than the Package 02/03 workspace reported by Gemini. Do not copy these files over existing game files blindly.

## Included
- Vehicle handling profiles and deterministic fixed-step vehicle motion.
- Road path sampling and road surface metadata.
- Grid-snapped building placement validation and construction-cost checks.
- Tropical vegetation descriptors and coastal ground/shore blending helpers.

## Not included yet
- Three.js meshes/materials, final vehicle models, character models/animations, multiplayer networking, bot navigation, physics-engine collision, audio, UI, or APK integration.
- This kit does not claim to be playable in the current AI Studio workspace until an adapter is connected and verified there.

## Integration contract
1. Compare the current AI Studio source tree with the interfaces in this kit.
2. Connect `VehiclePhysicsState` to the existing vehicle/player update loop.
3. Feed road samples into the renderer's road mesh builder.
4. Feed placement validation into the build-mode UI and authoritative camp/building manager.
5. Render vegetation descriptors with InstancedMesh and distance-based density.
6. Use one fixed simulation step and clamp frame delta; do not run vehicle simulation directly from React render.

## Design targets
- Mobile-first, low draw calls, deterministic procedural placement.
- No new runtime dependencies.
- Data and simulation remain separate from React and Three.js.
- Owner supplies final character and vehicle visual design later.
