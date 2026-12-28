# COX'S LAND Expansion Kit

Engine-independent TypeScript foundations for the next COX'S LAND world expansion. The kit stays isolated under `expansion-kit/` because the current GitHub prototype branch is older than the Package 02/03 workspace reported by Gemini. Never copy these files over existing game files blindly.

## Included systems
- Vehicle profiles, fixed-step vehicle motion, surface rules and damage helpers.
- Road path sampling, road surface metadata and normalized island road network.
- Grid-snapped building placement validation and construction costs.
- Tropical vegetation descriptors, detailed foliage art direction and coastal ground-material blending.
- Large-island normalized layout, jungle regions, highlands and camp clearing.
- Deterministic terrain height sampling and mountain-road network.
- Distant volcanic cone, far-away snow-capped alpine mountain and visible sun profile.
- Freshwater canal/creek routes, clear-water/visible-riverbed rendering profile and bridge requirements.
- Match clock with selectable 10–20 minute rounds, 15-minute default, and an even 50/50 day/night solar cycle.
- Persistent auto-run controller for Free-Fire-style mobile movement.

## Central jungle river and bridge
Use `getIslandCanals(currentBounds)` from `src/world/canalNetwork.ts`. Create an actual freshwater ribbon through the jungle and at least one fully traversable bridge (preferably render all planned crossing points). The bridge deck must sit above the water, connect both banks, have visible supports/guard rails, and have player plus vehicle collision. Do not leave it as a decorative prop.

Follow `RIVER_RENDER_PROFILE` in `src/world/riverRenderProfile.ts`: clear shallow water, layered depth tint, gentle ripples/current, and a visible riverbed with varied stones, sand patches and sparse submerged plants. The bed should be clearest near shallow banks and naturally fade with depth. Keep freshwater visually distinct from the ocean. Avoid expensive real-time reflections and screen-space refraction on mobile.

## Detailed tropical vegetation
Follow `VEGETATION_DETAIL_PROFILE` in `src/environment/vegetationDetailProfile.ts`. Coconut palms need curved/ringed trunks, individually shaped fronds and visible coconut clusters. Broadleaf canopies must be layered and irregular, not identical spheres. Grass must have visible 3D blade/clump silhouettes, varied heights/colors, and patches of soil, sand and dirt between it—never a flat uniform green carpet. Add ferns, shrubs, occasional vines, roots, leaf litter and fallen branches. Use deterministic instancing, LOD and limited near-field shadows for mobile performance.

## Sun and complete day/night match cycle
Use `getMatchClockState(elapsedSeconds, selectedDurationMinutes)` from `src/world/matchClock.ts`. Match duration is selectable from 10 to 20 minutes; default is 15. The selected match runs one complete solar cycle: it starts at night, sunrise occurs at 25% elapsed, daytime lasts through the middle 50%, sunset occurs at 75%, then night returns. This makes total daylight and total darkness each exactly half the match. Drive the visible sun disc, azimuth/elevation, directional light, ambient light, sky tint and environmental colors from the returned state. The sun must visibly rise, cross the sky and set; sunset should become orange/red. Pause must stop the match clock.

A match may end early only after minute 10 when a decisive condition is met (only one team remains or a decisive objective is completed). Otherwise it continues to the selected duration, with 20 minutes as the hard maximum. At the hard limit, determine the winner by survival, then objective progress, then team supplies. Use simulation delta, not wall-clock time.

## Auto-run integration
The RUN button must toggle persistent auto-forward, not send a one-frame movement event. With RUN enabled, the character moves forward without touching the joystick. Joystick X steers/strafe-controls; pulling the stick backward deliberately reverses. Releasing the joystick must not cancel auto-run. Feed `resolveAutoRunMovement` output into the existing PlayerSystem input before its current gravity, collision and movement logic. Do not create a second controller or bypass collision. See `controls/README.md`.

## World-generation integration
1. Adapt normalized positions to the current Package 03 bounds.
2. Expand actual terrain bounds (target 2.8x width, 2.5x depth) only after checking memory, terrain resolution, spawn, collision and mobile frame time.
3. Sample the height field into the existing terrain mesh; do not create competing terrain systems.
4. Render dense interior forest with InstancedMesh, preserving road/camp clearings.
5. Build roads and freshwater canals as efficient ribbons that conform to terrain.
6. Render volcano and snowy mountain as distant horizon silhouettes with atmospheric fade.
7. Render an actual sun disc/sprite plus halo and directional light; animate all of them from match clock state.

## Not included / not verified
- Three.js meshes/materials, final art, character animation, networking, bot navigation, physics-engine collision, audio, UI or APK integration.
- New modules have not yet been compiled or tested inside the current AI Studio project.

## Constraints
- Keep React + TypeScript + Vite + Three.js + Capacitor; no new runtime dependencies.
- Do not replace current Package 02/03 files with older prototype files.
- Do not create final character or vehicle art; owner will direct those later.
- Mobile-first: instanced foliage, capped shadows, no real-time reflections, distance-based density.

## Offshore ocean, fishing and small islands
Use `OCEAN_RENDER_PROFILE` and `OFFSHORE_ISLANDS` from `src/world/oceanRenderProfile.ts`. Extend the swim boundary far enough to explore offshore waters, but retain a clear outer-world boundary and stamina/safety feedback. Add at least one small reachable tropical islet with a beach/rocky shore, landing space, fishing spots and a modest resource/loot loop. Boat travel should make offshore exploration practical. Ocean visuals need layered wave motion, changing wave directions/scales, foam at crests and shorelines, sun-glitter highlights and moving specular bands; avoid a flat plane with a simple scrolling texture. Use layered normal maps and LOD waves for Android, not costly reflection/refraction passes.

## Survival interactions: harvesting, digging, wildlife and burial
- Use `applyResourceAction` and `TREE_FELLING_RULES` from `src/gameplay/resourceActions.ts`. Players need to chop trees with an axe; trees leave stumps and yield wood/fiber. Building placement should reject tree-occupied footprints until trees are cleared.
- Add shovel-based digging and filling with persistent, bounded terrain deformation. Holes must not be allowed under roads, building foundations or underwater. Digging/filling must cost time and resources.
- Use `chooseScavengerDecision` and `HYENA_BEHAVIOR` from `src/gameplay/wildlifeScavenging.ts`. Hyenas investigate unburied remains mostly at night, approach/scavenge, and flee from nearby living players. Keep this non-graphic and avoid surprise spawns inside the camera view. Hyenas are wildlife AI, not an excuse for gore.
- Use `completeBurial` and `BURIAL_RULES` from `src/gameplay/burialSystem.ts`. A player can use a shovel and soil to bury remains through a timed interaction; buried remains stop attracting scavengers.
- Keep all systems deterministic, saveable, server-authoritative when multiplayer is added, and performant on Android. Do not claim multiplayer synchronization exists in this single-player integration.

## Combat, weapons and survival tools
The game-only weapon catalog contains 4 pistols, 4 rifles, 3 sniper/marksman options, 3 shotguns, 6 close-range weapons and 4 long-range support weapons. These are fictional balanced archetypes with abstract game stats, not real-world weapon specifications. Use rarity tiers and distinct handling/reload/mobility trade-offs. Avoid making any one class universally best; tune by playtesting. Weapon drops should be biome/POI-specific and scarce enough to preserve survival tension.

Survival tools include a grass sickle for cutting grass and collecting fiber, a utility knife for basic harvesting/crafting, and a fire starter for campfires and cooking fires.

## Major island points of interest
Use `WORLD_POINTS_OF_INTEREST` from `src/world/poiCatalog.ts`. Add a guarded army camp on inland high ground with fence, watchtowers, barracks, command tent, vehicle shed, supply store, radio mast and patrol routes. It should be a high-risk loot/objective location, not the default player spawn. Add an Island Fire & Rescue Station near a road/coast with fire-engine bay, rescue-boat dock, equipment store, watch room and emergency objective. The volcano remains a distant horizon landmark, not a playable landmass on the main island.

## Major high-risk army camp raid
The Army Camp is a major endgame-risk landmark, not a small outpost. Use `ARMY_CAMP_RAID_PROFILE` and `ARMY_CAMP_LOOT` from `src/world/armyCampRaid.ts`. Build a large compound with outer patrol grounds, perimeter defenses, several watchtowers, barracks, command area, reinforced armory, food/water depot, medical store, vehicle yard, tank bay, fuel depot, warehouses and extraction gate. Keep it visually distinct and visible from a distance, with dense but readable environmental storytelling.

The camp is deliberately very hard. Use staged alert AI, patrol search behavior, alarm response and a delayed reinforcement wave. Do not make guards infinitely spawn. Valuable food, water, medical supplies and high-tier heavy weapons are finite and stored in different locked/contested locations. Standard weapons remain obtainable elsewhere, but rare heavy weapons and the tank are concentrated here. A successful raid requires the team to secure supplies and carry/load them to an exit; extraction can be interrupted by rival teams. Do not guarantee enough loot for every team.

The tank is a rare, fictional arcade vehicle in `vehicles/armoredVehicleCatalog.ts`. It is stored only in the camp vehicle yard, requires a rare access key, has limited fuel, slow movement, loud engine audio and restricted terrain. It seats a small team and carries extra cargo. It should be powerful but not invincible: low maneuverability, fuel scarcity, repair-part scarcity and high visibility create counterplay. It is not a real-world tank simulation.

## Team survival victory
Use `evaluateTeamVictory` and `TEAM_SURVIVAL_RULES` from `src/gameplay/teamVictory.ts`. This is team-based last-team-standing survival: maximum 5 teams, 2 players per team, 10 participants total. If two teammates start together and both remain alive when their team is the last surviving team, both win. If four teams enter and three are eliminated, the surviving team wins together. A player who dies is eliminated for that match; no same-match respawn. Food and water are survival resources; starvation/dehydration can eliminate players. A match can finish after minute 10 when only one team remains; otherwise it ends at the selected 10–20 minute limit. At the time limit rank surviving teams by living members, then objective progress, then combined food/water. Never award victory to an individual while their teammate is also alive on the winning team.
