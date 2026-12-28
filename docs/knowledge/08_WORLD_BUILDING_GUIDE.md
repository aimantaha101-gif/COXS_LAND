# COX'S LAND — World Building Guide

This guide expands Package 03's environment specification. It defines a coherent world layout without locking arbitrary world dimensions before the current scene and player scale are inspected.

## World structure
Build one finite island surrounded by ocean. The island should have a readable outer silhouette and a varied interior. Do not make a square ground plane with randomly scattered props.

### Suggested zones
1. **Starting beach:** broad, safe, low-slope area with a clear view of the sea and a visible route inland.
2. **Palm coast:** curved beach sections with palm clusters, rocks and occasional open gaps.
3. **Central green:** gently rolling grassland and forest clearings that provide navigable routes.
4. **High ground:** one or more rocky hills or ridges that create distant silhouettes and viewpoints.
5. **Freshwater landmark:** a stream, pond or spring can be reserved as a later gameplay landmark; Package 03 may create only its visual placeholder if needed and must not add water collection mechanics.
6. **Discovery pockets:** reserve space for future cave, ruin or shelter locations, but do not implement those systems in Package 03.

## Spatial planning
- Inspect the current player scale, movement speed, camera height and test bounds before selecting final island dimensions.
- Use relative proportions and a blockout first; do not invent precise meters without calibration.
- Make routes legible through terrain shape, vegetation gaps and landmarks.
- Avoid placing all points of interest along one straight line.
- Preserve open spaces near the spawn and around major turns.
- Keep steep slopes and cliff edges away from the initial spawn route.
- Ensure the island boundary is visually obvious and consistent with collision/world bounds.

## Terrain construction sequence
1. Create a simple blockout silhouette and test it from the gameplay camera.
2. Establish shoreline and water level.
3. Shape broad beach, grassland and hill regions.
4. Verify ground-height queries at spawn and planned prop positions.
5. Add reusable vegetation and rock clusters.
6. Add only essential collision/bounds.
7. Inspect the scene from player height and from a few distant viewpoints.
8. Profile rendering before adding decorative detail.

## Terrain and prop rules
- Terrain generation must be deterministic for a fixed seed.
- Avoid sudden spikes, holes, visible seams and z-fighting at the waterline.
- Use one consistent ground-height source for player spawn and environment placement.
- Do not place floating, buried or intersecting props.
- Use shared geometry/materials and instancing for repeated objects where practical.
- Use distance-based density reduction or LOD only when measured performance justifies it.
- Keep the main route readable; decorative vegetation must not trap the player or block the camera.

## Package 03 boundaries
Allowed: terrain, shoreline, water appearance, beach/grass/hill material regions, palms, rocks, low vegetation, a few visual landmarks, basic tested world boundaries and obstacle collision.

Not allowed in Package 03: wildlife AI, resource harvesting, inventory, hunger/thirst, crafting, shelter construction, weather simulation, day/night simulation, fishing or combat. These belong to later packages.

## Review checklist
- Island silhouette reads as one landmass.
- Shoreline and ocean meet cleanly.
- Spawn area is safe and obvious.
- Major zones look distinct without clashing art styles.
- Landmarks help orientation.
- Props are grounded, scaled correctly and not visibly repetitive.
- Player can traverse the intended test route without falling through or leaving the world.
- Camera does not spend most of its time inside terrain or vegetation.
- Build and visual preview are checked; real-device performance remains separately labelled.
