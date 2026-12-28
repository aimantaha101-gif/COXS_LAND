# COX'S LAND — MASTER IMPLEMENTATION PROMPT FOR GEMINI
Version: 1.0
Purpose: one consolidated implementation pass for the full island, survival, combat, raid and match systems.
Target stack: React + TypeScript + Vite + Three.js + Capacitor (Android-first).

---

## 0. YOUR JOB — READ THIS FIRST

You are the implementation engineer for the existing COX'S LAND game. The owner wants you to **build and integrate the systems described below into the currently open project**, not write another plan.

The owner has NOT used the previous integration prompt yet. Treat this document as the single consolidated source of requirements. The current project workspace is the source of truth for the existing playable game. Preserve its working Package 02 player movement and Package 03 island implementation.

### Non-negotiable working rules
1. Start from the currently open COX'S LAND workspace. Do not replace it with an older prototype or recreate the game from scratch.
2. The modular TypeScript foundations are in GitHub repository `aimantaha101-gif/COXS_LAND`, branch `expansion/vehicles-building-world-kit`, folder `expansion-kit/`. Import/copy this folder into the current workspace, then adapt it to the actual source. If direct GitHub access is unavailable, tell the owner exactly which folder to upload; do not invent file contents.
3. Never overwrite newer game files with files from the old `prototype/first-playable` branch. Never modify protected GitHub `main`.
4. Keep the existing stack: React + TypeScript + Vite + Three.js + Capacitor. Do not migrate engines or add a second rendering/gameplay framework.
5. Preserve existing player movement, camera, collision, swimming, pause/resume and mobile controls. Extend existing systems; do not create parallel PlayerSystem, inventory, interaction, NPC, terrain or world managers.
6. The owner is new to coding and has limited Gemini credits. **Do not spend credits on repeated audits, repeated plans, asking for confirmation after every section, or running the same tests repeatedly.** Perform one brief targeted source inspection, implement the complete scoped work, then one consolidated validation pass.
7. If a requested feature is too large for one pass, implement a complete vertical slice in priority order and list only the genuinely unfinished pieces. Do not claim unfinished features are complete.
8. Do not create or finalize the player character model, face, outfit, rig, animation identity or final character art. The owner will provide character design instructions after the world/gameplay foundation is complete. Use the existing temporary placeholder character only.
9. Do not fake online multiplayer. If the current project is single-player, make the match simulation and bots work locally, and clearly mark network multiplayer as a later phase.
10. Avoid expensive mobile effects: no real-time reflection passes, screen-space refraction, heavy post-processing or excessive shadow-casting lights. Use instancing, LOD, pooled objects and deterministic placement.

### Required delivery
- Implement real functionality, not just documentation or UI mockups.
- Keep changes organized and explain where each module is connected.
- Run one typecheck, one test run and one production build after integration.
- Report exactly: files changed, systems implemented, tests/build results, performance/visual preview results, and what remains unverified on a physical Android device.
- Do not say “done” for features that are only catalog data or placeholder visuals.

---

## 1. GAME IDENTITY AND CORE MATCH FORMAT

COX'S LAND is an Android-first, third-person, tropical-island **Team Survival / Last Team Standing** game. The central loop is:
- Land on the island with your teammate.
- Search for food, water, tools, weapons and materials.
- Build and defend a camp.
- Explore jungle, river, coast and offshore islets.
- Fish, forage, chop trees, dig, cook and craft.
- Raid other teams or the high-risk Army Camp for rare supplies.
- Survive hunger, thirst, wildlife, enemies and the day/night cycle.
- The last surviving team wins together.

### Teams and victory
- Maximum 10 participants, maximum 5 teams, 2 players per team.
- Empty human slots may be filled by bots. Do not exceed 10 total participants.
- Team members share supplies and objectives; friendly fire is disabled by default.
- This is NOT solo free-for-all.
- Last surviving team wins. Every living member of that team is a winner. If a duo survives together, both win. If one member of the winning duo was eliminated, only the surviving teammate wins.
- Eliminated players cannot respawn into that same match.
- If all teams are eliminated, result is draw/no winner.
- Food and water are essential. Hunger and dehydration progress over time and can eliminate a player if ignored. Teams can forage, fish, cook, raid depots and share resources.
- Match duration is selectable from 10 to 20 minutes, default 15. Never exceed 20 minutes.
- A match cannot finish before minute 10. If only one team remains after minute 10, the match may end immediately. Otherwise continue to the selected duration.
- At the selected time limit, rank surviving teams by: (1) living players, (2) objective progress, (3) combined food/water reserves. Resolve exact ties consistently and show the reason.
- Display match timer, team status, alive team count and clear result screen naming all winning teammates.

Use/adapt `src/gameplay/teamVictory.ts`. Verify its edge cases against the above rules; fix the helper if necessary rather than blindly trusting it.

---

## 2. LARGE, DETAILED TROPICAL ISLAND

Expand the actual playable island, not merely the camera view. The expansion-kit target is approximately 2.8x current width and 2.5x current depth, but choose the largest scale that remains stable on target Android hardware.

Required biomes and landmarks:
- Broad natural beach around the coast, with wet/dry sand transition, footprints/shoreline details where affordable.
- Dense central, east and west jungle, but preserve readable clearings for camps, roads and gameplay.
- Rolling hills, rocky ridges, inland high ground and winding mountain trails.
- Grassland clearings with varied ground materials.
- Main island freshwater river/canal through the middle of the jungle.
- Smaller jungle creek.
- Separate offshore islet(s), visible from the main shore and reachable by boat.
- Distant volcano on the horizon only, with recognizable crater silhouette, dark rock bands and subtle smoke/lava glow at night. It is not a playable landmass on the main island.
- A separate far distant snow-capped mountain silhouette on the opposite horizon, atmospheric and not playable.
- Visible roads: coastal asphalt, jungle dirt, gravel/mountain switchbacks, beach access tracks and footpaths.

Use normalized world layout and terrain modules from `expansion-kit/src/world/`. Adapt coordinates to actual Package 03 bounds. Update terrain mesh, collision bounds, spawn, camera limits, water boundaries, road placement and resource placement consistently. Do not simply scale visuals while leaving invisible old collision/world bounds.

### Terrain and vegetation quality
- Ground must not be a flat green carpet. Blend grass, soil, mud, exposed sand, rocky ground and forest floor according to biome and slope.
- Grass must be visibly three-dimensional: individual blades or small clumps, varied height, direction, density and green/yellow-green shades. Show soil and sand between clumps.
- Coconut palms: curved/ringed trunks, root flare, individually shaped fronds/leaflets, visible clusters of coconuts, varied heights and lean.
- Broadleaf trees: irregular branches and layered canopy clusters, varied silhouettes and multiple natural green tones; no identical green spheres.
- Add ferns, tropical shrubs, vines in selected places, exposed roots, fallen branches, leaf litter, driftwood, reeds and scattered rocks.
- Preserve paths and clearings; vegetation should vary by biome.
- Use deterministic seeded placement, instanced meshes, LOD and selective near-field shadows. Avoid too many draw calls.

---

## 3. CENTRAL JUNGLE RIVER AND REAL BRIDGE

Use `world/canalNetwork.ts` and river render profile from the expansion kit.

The river must pass visibly through the middle of the jungle. It is freshwater, not the ocean:
- Clear turquoise/green shallow water.
- The riverbed must be visible through the water, including varied small and medium stones, pebbles, sand patches and sparse submerged plants.
- Stones must sit on the bottom below the water surface, never float on top.
- Visibility fades naturally with depth.
- Gentle directional current, small ripples, soft reflections/highlights, irregular natural banks.
- Banks include grass, damp soil, mud, sand, reeds, ferns, exposed roots and pebbles.
- Water level, riverbed and banks must fit the terrain.

At least one bridge is mandatory; preferably use the planned bridge crossings:
- Real walkable deck connects both banks and sits above water.
- Visible support piers, guard rails and believable materials.
- Player collision and vehicle crossing/collision must work.
- It must not be a decorative bridge only.
- Add subtle aging, wood/stone/metal details appropriate to the selected bridge style.
- Optimize with simple geometry and shared materials.

---

## 4. OCEAN, SWIMMING, OFFSHORE ISLANDS AND FISHING

The current player cannot travel far enough into the water. Fix this:
- Expand navigable ocean space and swim limits meaningfully.
- Do not let swimming continue infinitely. Add a readable outer boundary, stamina drain and clear feedback.
- Boats are the practical long-distance travel method.
- Add at least one clearly visible and reachable small offshore tropical islet beyond the main coast. Include rocky/sandy shore, a landing spot, a few palms and shrubs, rocks, fishing spots and small exploration rewards.
- Keep offshore islets visually separate from the main island silhouette.
- Add fishing zones: near shore, reef, deep sea and offshore-islet waters. Fish variety/availability may vary by zone and time.
- Fishing must be interactive and reward usable food, not decorative fish only.

### Ocean visual quality
The current water looks too flat and lacks depth. Replace it with:
- Layered waves of different scale, direction and speed.
- Animated normal/detail patterns.
- Crest foam and shoreline foam.
- Moving sunlight glitter/specular bands that respond to sun direction.
- Shallow-to-deep color gradient and subtle underwater visibility.
- Distinct coastal shallows, reef water and deep ocean.
- Optional small floating debris/sea life, kept sparse.
- Mobile-friendly LOD wave detail; avoid expensive real-time reflection/refraction.

Use/adapt `world/oceanRenderProfile.ts`.

---

## 5. SUN, SKY AND MATCH DAY/NIGHT CYCLE

A visible sun is required. A directional light alone is not enough.
- Show a visible sun disc with soft halo; make its direction clear from sky gradient, shadows and lighting on trees/terrain.
- The sun must slowly rise, move across the sky and set.
- At sunset, transition gradually through warm orange/red sky and warm environmental light.
- Night should be clearly dark, with cool blue sky, lower ambient light and appropriate visibility. Do not make night look like daytime with a dark overlay.
- Update sky, visible sun, directional light, ambient light, fog/atmosphere, water color/highlights and foliage lighting together.
- Day/night cycle is tied to match simulation time, not real-world clock. It pauses when the match pauses.
- One complete match solar cycle has exactly 50% day and 50% night. Suggested timeline: start in night; sunrise transition around 25% elapsed; full daylight across the middle; sunset transition around 75%; return to night for the final quarter. Keep the total day/night allocation balanced and the transitions smooth.
- Default match is 15 minutes; selectable 10–20 minutes. The cycle must scale with selected duration.
- Keep time deterministic so bots, lighting and match events agree.

Use/adapt `world/matchClock.ts` and `world/skyAndDistantMountains.ts`.

---

## 6. MOBILE MOVEMENT: FIX RUN AUTO-MOVE

There is a known bug: RUN currently does not move the character unless the joystick is also pushed. This is a high-priority real gameplay bug.

Required Free-Fire-like behavior:
1. Tap RUN once: persistent forward movement begins immediately without holding the joystick.
2. Release joystick: auto-forward continues.
3. Joystick left/right: steer or strafe relative to camera while auto-run stays active.
4. Pull joystick backward: intentionally slow/stop/reverse according to a clear threshold.
5. Tap RUN again: auto-run turns off.
6. With auto-run off, normal joystick movement continues.
7. Jump, swimming, gravity, collision, camera follow, pause/resume and death/respawn continue to use existing PlayerSystem.
8. Reset auto-run on death/respawn/game-over as appropriate.

Use `controls/autoRunController.ts` and `controls/README.md`. Keep autoRun as persistent state in the existing input owner. On each simulation tick, convert camera-relative input exactly once and feed it into the existing PlayerSystem before its normal physics/collision step. Check local-vs-world coordinate conventions and joystick Y sign; avoid double camera rotation. Do not create a parallel controller or bypass collision. Test RUN with no joystick input on a touch-sized viewport.

---

## 7. SURVIVAL, RESOURCE GATHERING AND BUILDING

### Tree harvesting
- Trees must be interactive and harvestable with an axe.
- Show hit feedback, health/progress, falling animation, stump left behind and wood/fiber drops.
- Trees occupying a building footprint must be cleared first.
- Keep protected decorative trees if needed; do not make every decorative prop harvestable.
- Save harvested state and support sensible regrowth only if intended by game balance.

Use/adapt `gameplay/resourceActions.ts` and `environment/vegetationCatalog.ts`.

### Grass cutting and hand tools
Add usable tools:
- Grass sickle/scythe: cut grass, clear small brush and collect fiber.
- Utility knife: basic harvesting, rope/food preparation and crafting interactions.
- Fire starter: ignite campfire/cooking fire when fuel is available.
- Axe: tree harvesting.
- Shovel: digging, filling and burial.
Each tool needs an inventory item, durability/use cost, interaction prompt, animation placeholder, sound/VFX feedback and save state.

Use/adapt `gameplay/survivalTools.ts`.

### Digging
- Shovel can create actual bounded terrain depressions/holes, not just a dark decal.
- Support filling the hole again using soil.
- Persist edits in save state and update collision safely.
- Digging is timed and consumes effort/resources.
- Reject digging underwater, on roads, under buildings/foundations and in protected locations.
- Keep terrain edits bounded for performance and prevent deep exploit holes.

### Camp building
- Keep modular construction: foundations, floors, walls, doors, windows, roofs, watchtowers, storage and defensive pieces.
- Require appropriate resources (wood, stone, fiber, metal etc.).
- Use grid snapping, terrain slope checks, water/world-bound checks and obstacle validation.
- Building placement must work with tree clearing and terrain edits.
- Teams need camps with storage, food/water, sleeping, cooking, walls and watch posts.
- Team members and bots can contribute resources and defend the camp.

Use/adapt `building/` modules.

### Fire and cooking
- Campfires can be lit with fire starter + fuel.
- Fire provides light/warmth and enables cooking.
- Fuel is consumed over time; extinguish/relight state is saved.
- Avoid fire spreading into an uncontrollable destructive simulation in this first pass.

---

## 8. WILDLIFE, HYENAS AND BURIAL

- Add hyenas as night wildlife with readable, telegraphed behavior.
- If abstract player remains are left unburied, hyenas may detect scent, investigate, approach and scavenge.
- Hyenas should usually flee if a living player approaches. Attacks on living players are exceptional, clearly telegraphed and avoid unfair surprise.
- A player can use shovel + soil to bury remains through a timed interaction on valid ground.
- Successfully buried remains stop attracting scavengers.
- Keep this non-graphic and respectful. No gore or detailed corpse visuals.
- Integrate with existing NPC/wildlife update loop, player elimination state, interaction system and save state. Do not create another AI manager.

Use/adapt `gameplay/wildlifeScavenging.ts` and `gameplay/burialSystem.ts`.

---

## 9. WEAPON AND COMBAT SYSTEM

Use/adapt `combat/weaponCatalog.ts` and `combat/combatRules.ts`. The expansion catalog has 24 fictional game weapon archetypes:
- 4 pistols.
- 4 rifles.
- 3 sniper/marksman options.
- 3 shotguns.
- 6 close-range options.
- 4 long-range/support options.

Implement actual gameplay integration:
- Pickup/drop, inventory slots, weapon switching, aim, fire, reload, magazine/reserve counters, hit feedback and rarity.
- Distinct weapon handling, fire rate, range falloff, spread, movement penalty, reload time and mobility.
- Pistol: lightweight backup.
- Rifle: versatile medium-range role.
- Sniper/marksman: precision at long distance but slow handling/reload.
- Shotgun: strong only at very close range.
- Close-range options: reward movement and close engagement.
- Long-range/support: range or sustained cover balanced by weight, slower movement/reload.
- Keep friendly fire disabled by default.
- Standard weapons must be findable around ordinary island locations; rare heavy weapons and high-tier equipment are concentrated at the Army Camp and special objectives.
- Use fictional names and abstract game values only. Do not spend time recreating real-world firearm models or technical specifications.
- Add appropriate sound, muzzle/impact effects, reload animation placeholders and UI indicators. Avoid excessive effects on mobile.

---

## 10. MAJOR HIGH-RISK ARMY CAMP RAID

This must be one of the largest and most recognizable landmarks on the island. It is a high-risk, high-reward location and a central team objective—not a small outpost.

Use/adapt:
- `world/poiCatalog.ts`
- `world/armyCampRaid.ts`
- `vehicles/armoredVehicleCatalog.ts`

### Layout and facilities
Build a large compound on defensible inland high ground with:
- Broad outer patrol/security zone.
- Perimeter fencing and controlled entrances.
- Multiple guard/watch towers.
- Barracks and command building.
- Reinforced armory with locked access.
- Large food and water depot.
- Medical supply store.
- General supply warehouse.
- Vehicle yard and dedicated tank bay.
- Fuel depot.
- Radio mast, training yard and extraction gate.
- Clear interior/exterior routes and distinct buildings. Do not make one empty box with loot scattered inside.

### Difficulty and security AI
- Much harder than ordinary settlements.
- Staged alert state: unaware → suspicious → alerted → reinforcement call.
- Patrol routes and search behavior after alarm.
- One delayed, finite reinforcement wave; no endless guard spawning.
- Guards must be challenging but fair and telegraph detection/attack.
- Add multiple objectives such as disable alarm, unlock armory, secure food depot, secure vehicle yard and extract supplies.
- Keep camp spawn and ordinary player spawn separate.

### Loot and extraction
- Large quantities of food, water, medicine and team supplies.
- Rare heavy weapons and advanced equipment concentrated here.
- Ordinary weapons still exist elsewhere.
- Loot is finite, divided between different rooms/containers and not guaranteed to fully equip every team.
- A raid is not complete by opening a crate. Teams must carry supplies or load them into a vehicle and reach an extraction point.
- Rival teams can interrupt extraction.
- Balance rewards: a successful raid improves survival chances but does not guarantee a win.

### Rare tank
- A fictional arcade armored tank is stored only in the camp tank bay.
- Requires a rare access key or objective.
- Limited fuel, slow handling, restricted terrain, cannot pass dense forest, loud engine reveals location, limited seats/cargo and scarce repair parts.
- Powerful but not invincible. Do not implement realistic tank operation or real-world technical details.
- Ensure tank is a team asset and cannot trivially dominate the entire match.

---

## 11. FIRE & RESCUE STATION

Add a second fully explorable point of interest near a road and coastline:
- Fire engine bay/garage.
- Rescue boat dock.
- Watch room.
- Medical/equipment corner.
- Emergency equipment store.
- Alarm siren.
- Training area.
- Rescue/utility objectives and limited useful supplies.
It must not become a free high-tier weapons chest. Give it its own visual identity and sensible gameplay purpose.

---

## 12. VEHICLES, ROADS AND TRAVEL

Use/adapt existing vehicle and road modules:
- Jeep, motorbike, car, boat and skateboard.
- Add the rare armored tank as described above.
- Vehicles have fuel, condition/health, seats, cargo capacity, surface compatibility, acceleration/braking/steering and repair requirements.
- Boat is the best way to reach offshore island and fishing areas.
- Different road surfaces affect handling: asphalt, dirt, gravel, sand and mud.
- Add road network connecting settlements, fire station, Army Camp, jungle, mountain trails and coast.
- Add garages/parking areas where appropriate.
- Keep controls mobile-friendly and distinct from player joystick.
- Do not make every vehicle equally fast or equally capable.

---

## 13. BOTS AND TEAM BEHAVIOR

For the current local/single-player version:
- Fill vacant participant slots with bots up to 10 total.
- Bots belong to teams and cooperate with teammates.
- Basic roles: gather food/water, forage, fish, guard camp, scout, patrol, raid, carry supplies, retreat and revive only if the chosen game rules support revival before elimination.
- Bots can recognize food/water shortage and seek resources.
- Army Camp bots/guards use patrol, alert and search behavior.
- Keep bots deterministic enough for repeatable testing and cheap enough for mobile.
- Do not fake network multiplayer. Keep bot simulation and future online networking separate.
- When online multiplayer is added later, important match, inventory, loot, damage and team victory state must be server-authoritative.

---

## 14. UI, FEEDBACK AND ACCESSIBILITY

Integrate with existing UI rather than replacing it:
- Main match HUD: timer, day/night indicator, health, hunger, thirst, stamina, team status, alive teams.
- Mobile joystick, persistent RUN toggle, jump, interact, attack/aim/reload, weapon switch, inventory and vehicle controls.
- Contextual interaction prompts for tree, grass, fish, shovel, fire, loot crate, door, vehicle and building.
- Loot rarity and capacity feedback.
- Camp alarm/raid alert indicator.
- Clear extraction status and progress.
- Clear winner/result screen listing winning team and living members.
- Keep buttons large enough for touch, avoid crowding, support safe-area insets and different Android aspect ratios.
- Use simple icons and readable labels; avoid UI clutter.

---

## 15. SOUND, VFX AND ENVIRONMENTAL POLISH

Add lightweight, purposeful feedback:
- Jungle ambience: wind, insects, birds, distant wildlife.
- River flow and small water sounds.
- Ocean waves, surf and boat movement.
- Day/night ambience changes.
- Tree chop, grass cut, digging, fire ignition, cooking, loot pickup and tool use.
- Camp alarm, guard alert, distant engine and vehicle sounds.
- Weapon audio and impact feedback appropriate to fictional arcade combat.
- Footsteps vary by sand, grass, soil, rock and wood.
- Avoid playing too many loops at once; use audio pooling and distance attenuation.

---

## 16. IMPLEMENTATION ORDER — ONE PASS, NO REPEATED PLANNING

Perform a short targeted inspection only to locate the existing:
- scene/world creation,
- terrain and water,
- PlayerSystem/input,
- inventory/interaction,
- match loop/time,
- NPC/bot update,
- UI and save state.

Then implement in this order:

### Priority 1 — Core playable correctness
1. Fix RUN auto-forward bug.
2. Ensure match timer, team elimination and team victory rules work.
3. Implement match day/night clock and visible sun.
4. Ensure current player movement, collisions, swimming and pause remain stable.

### Priority 2 — Island visual foundation
5. Expand island terrain and bounds.
6. Improve jungle trees, 3D grass and ground blending.
7. Add clear jungle river, visible stones and a traversable bridge.
8. Improve ocean waves and offshore islet; extend swim/boat exploration.

### Priority 3 — Survival loop
9. Integrate tree cutting, grass sickle, knife, fire starter, shovel/digging.
10. Integrate fishing, food/water, cooking, hunger/thirst.
11. Integrate hyena scavenging and burial.
12. Integrate building placement and team camp storage/defense.

### Priority 4 — Combat and landmarks
13. Integrate weapon catalog and functional combat/inventory.
14. Build the large Army Camp with guard AI, loot, objectives and extraction.
15. Add rare tank and other vehicles.
16. Build Fire & Rescue Station.
17. Integrate bots, HUD, audio and feedback.

If a priority-1 feature is broken, do not hide it behind a visual polish task. Deliver a working core before adding decorative detail.

---

## 17. PERFORMANCE TARGETS AND QUALITY BAR

- Android-first, stable frame pacing. Use the existing quality settings; do not silently lower the user's High setting to disguise performance problems.
- Keep instanced foliage/rocks/grass and use LOD for distant vegetation.
- Limit dynamic shadows to important nearby objects.
- Reuse materials and geometry; avoid creating new objects every frame.
- Use fixed or bounded update rates for distant NPCs, waves and ambient effects.
- Pool projectiles, particles, loot and sound emitters.
- Avoid expensive full-scene reflections and post-processing.
- Do not make the world empty to reach performance. Use LOD and density management.
- Keep loading and scene generation deterministic and avoid long blocking main-thread work.
- If performance is poor, profile the actual bottleneck and optimize it; do not remove required gameplay silently.

---

## 18. FINAL VALIDATION — ONLY ONE CONSOLIDATED PASS

After implementation:
1. TypeScript typecheck.
2. Existing automated tests plus targeted tests for RUN, match timer, team victory, inventory/weapon reload, loot extraction and survival interactions.
3. Production build.
4. Open the actual game preview and inspect:
   - bridge connects both banks and is traversable,
   - riverbed stones are visible below clear water,
   - grass is visibly 3D and ground is not uniformly green,
   - visible sun moves and sunset turns red/orange,
   - day/night split follows match duration,
   - ocean waves have depth/foam/highlights,
   - offshore islet can be reached,
   - RUN works without joystick,
   - Army Camp is large and clearly harder than ordinary areas,
   - winning duo/team is displayed correctly.
5. Do not claim physical Android performance, touch behavior, or APK success unless actually tested on a device/build target.

### Final report format
Return a concise but complete report:
- Implemented and working.
- Implemented but not visually/device-tested.
- Not implemented yet (with exact reason).
- Files changed.
- Typecheck/test/build outcomes.
- Current known bugs.
- Exact next action the owner must take, if any.

**Start implementing now. Do not respond with another long plan or ask the owner to approve each section. Preserve the existing project and make the best complete implementation possible within the current workspace.**


---

## ADDENDUM — CURRENT COX'S BAZAR ENVIRONMENT CODE ALREADY ADDED TO THIS BRANCH

Do not overwrite these files or recreate them from scratch. Inspect them once, preserve their useful work, and integrate/fix them into the actual preview:

- src/bangladeshGroundVegetation.ts — 54 procedural vegetation catalog entries covering coastal grasses, roadside/open-area grasses, jungle grasses, sedges, ferns and creeping groundcovers, with biome placement and shader wind. These are procedural shape variants, not 54 separately photo-scanned botanical meshes.
- src/saintMartinIslet.ts — separate offshore Saint Martin-inspired islet with coconut palms, Keya/Pandanus-style spiky coastal plants, sandy/rocky shore, small thatched homestead huts, jetty and fishing boat.
- src/coxBazarCoastalDistrict.ts — paved main street, sidewalks, curbs, drains, faded road markings, mid-rise hotel/restaurant facade archetypes, Bengali/English signboards, police box, static abandoned bus/jeep/car/CNG, sea-facing benches, reclining loungers, umbrellas, Dolphin Mor marine-animal fountain landmark, drifting cloud banks and a 15-minute preview day/night lighting cycle.
- src/coxBazarMountainSector.ts — mountain ridges, dense instanced jungle trees, mountain access road and visual Army Camp blockout.
- src/coxBazarLootZones.ts — authored urban and Army Camp loot spawn anchors.
- expansion-kit/COX_BAZAR_IMAGE_REFERENCE_MANIFEST.md — reference sources, license notes and download policy.
- expansion-kit/COXS_BAZAR_DOLPHIN_MOR_ENVIRONMENT_SPEC.md — full visual/gameplay specification.

### Critical integration and quality work
1. Preserve the existing main branch. Work only on expansion/vehicles-building-world-kit or the current AI Studio workspace.
2. Do not call the current city/plant/sky code production-ready. It is a first detailed procedural blockout and needs a visual pass, typecheck, performance check and collision integration.
3. Fix terrain height/biome blending so mountain trees and buildings sit on real terrain and never float or appear below the ocean surface.
4. The current offshore Saint Martin-style islet is a distant visual blockout. The current player movement clamp and water traversal do not yet make it reachable. Implement swim/boat traversal and collision before claiming it is reachable.
5. The current 15-minute sky cycle is a preview cycle, not yet driven by the real match clock. Connect it to the authoritative match clock and selected 10–20 minute match length; exactly half of match time must be daylight and half night, with smooth sunrise/sunset.
6. The city facade geometry is procedural archetypes, not exact 1:1 replicas of every real hotel/restaurant. Use the image manifest to compare selected buildings, collect multiple angle references, then tune each important facade's floor count, width, balconies, color, signage and frontage. Do not label a building as an exact replica without evidence.
7. The image manifest includes both licensed and reference-only photographs. Do not copy/paywall/hotlink unlicensed images. Only download a binary image into the game if its game-use license is verified and attribution/share-alike obligations are recorded. Reference-only photos are for visual modeling, not texture files.
8. Add detailed Casuarina/Jhau Bon trees, actual species-distinct broadleaf and bamboo assets, improved grass species models, terrain-ground blending, cloud shadows, sky weather states and proper coastal waterline.
9. Add real collision proxies for the roads, building blocks, abandoned vehicles, benches, loungers, islet and Army Camp. Do not leave the player walking through scenery.
10. Add LOD/instancing/distance culling, keep High quality intact, and profile on Android. Do not claim a performance number unless measured.
11. Update the preview and inspect all views: from the sea, from the beach toward town, from Dolphin Mor toward the beach, from the inland hill toward town, and from the islet toward the main coast.
12. Run one consolidated typecheck and production build. Report actual results and remaining work. Do not burn credits on repeated plans or audits.

### Photo references versus actual 3D assets
The owner requests real photos be used directly. Use real photos as reference inputs and, only when licensed, as distant background/billboard or material references. For playable close-up geometry, create 3D buildings, plants, terrain, props and island assets based on those references. A flat photograph pasted onto a close-up building or hill is not a faithful 3D reconstruction and must not be presented as one.
