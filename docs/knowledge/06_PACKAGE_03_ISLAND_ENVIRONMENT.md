# Package 03 — Tropical Island Environment Specification

## Objective
Create a cohesive, readable tropical island environment that looks intentional and performs well on Android. This package begins only after Package 02 is accepted.

## World composition
- A finite island surrounded by ocean.
- Clearly visible shoreline with a believable transition between sand, grass and water.
- Beach ring or beaches, central rolling hills, tropical vegetation and rocky high points.
- Distinct landmarks to support navigation.
- Spawn area must be safe, flat enough and visually welcoming.
- The world must not look like a square plane with props scattered randomly.

## Terrain requirements
- Use a bounded terrain mesh or another efficient representation.
- Terrain height and material/color should be deterministic for a given seed.
- Avoid abrupt height spikes and visible mesh seams.
- Keep coastline stable and ensure terrain does not disappear below or z-fight with water.
- Use the same ground-height query for player placement and world props.
- Add simple collision/bounds for major terrain and obstacles only where tested.

## Environment assets
- Palm trees, rocks, grass/low plants and a few distinctive landmarks.
- Reuse geometry/materials and instance repeated props where practical.
- Avoid thousands of independent draw calls.
- Keep prop scale, orientation and density plausible.
- Use LOD/distance culling only when it materially improves performance.
- Do not add external assets without checking licence and recording source.

## Water and lighting
- Water should clearly differ from land and sit at a consistent level.
- Start with inexpensive material and lighting.
- Realistic waves, reflections, shadows and post-processing are optional polish, not baseline requirements.
- Avoid expensive real-time shadows on low-end devices unless profiling supports them.

## Acceptance checklist
- [ ] Island silhouette and coastline are clearly readable.
- [ ] Ocean surrounds the island with no obvious terrain/water overlap defects.
- [ ] Beach, grass, hills and vegetation are visually distinguishable.
- [ ] Player spawn is on safe walkable ground.
- [ ] Major obstacles/bounds behave as documented.
- [ ] Props are coherent and not excessively repetitive.
- [ ] Scene can be explored without severe camera clipping.
- [ ] Mobile frame time/draw calls/triangle count are recorded where available.
- [ ] Typecheck and production build pass.
- [ ] Visual preview is inspected; real-device performance is labelled separately.

## Out of scope
No wildlife AI, resource pickups, inventory, survival meters, crafting, shelter, weather or day/night in this package.
