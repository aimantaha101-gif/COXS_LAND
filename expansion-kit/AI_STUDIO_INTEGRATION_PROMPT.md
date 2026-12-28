# Gemini Integration Prompt — COX'S LAND World, Match Clock + Mobile Controls

The owner has added modular TypeScript systems in GitHub branch `expansion/vehicles-building-world-kit`, under `expansion-kit/`.

## Mandatory source handling
- Work in the currently open COX'S LAND AI Studio workspace and preserve its exact source version.
- Import/copy only the `expansion-kit/` directory from this branch. Do not replace current game files with the older prototype branch.
- Keep React + TypeScript + Vite + Three.js + Capacitor. Do not modify GitHub `main`.
- Preserve Package 02 player movement and Package 03 island/ocean. Extend through small adapters.
- Do not perform repeated broad audits. Inspect only files needed to connect terrain, scene, input, match clock and PlayerSystem, then implement in one focused pass.

## A. Required island world
The island is currently too small. Expand the actual playable landmass (initial target 2.8x width and 2.5x depth, or largest measured safe scale). This is not a camera zoom. Update terrain resolution, world/collision bounds, spawn, camera limits and resource positions consistently.
- Broad beach belt around a large interior.
- Dense central, west and east tropical jungle, with clearings and road corridors.
- Rolling hills and two inland highland ridges.
- Coastal asphalt road, jungle dirt track, gravel mountain roads and winding switchbacks.
- A separate distant volcano with summit crater and dark rock bands.
- A much farther Japanese alpine-style snow-capped mountain on the opposite horizon, with rocky lower slopes and atmospheric fade.

## B. Central jungle freshwater river — visual quality is mandatory
- Use `getIslandCanals(currentBounds)` from `world/canalNetwork.ts`.
- The main freshwater river/canal must visibly pass through the middle of the jungle, with a narrower creek as a secondary feature.
- Water must be clear turquoise/green freshwater, not opaque blue ocean water. Use layered shallow/deep color, restrained transparency and subtle refraction.
- The riverbed must be visible through shallow water: place natural varied stones/pebbles, sand patches and a few submerged plants on the bottom. Stones must be visibly below the water surface, not floating on top. Riverbed visibility should fade naturally with depth.
- Add gentle flowing current and small ripples. Keep river banks irregular with grass, damp mud, sand, exposed roots, pebbles, reeds and ferns.
- Build at least one real bridge across the river; preferably render all bridge positions from `bridgesAt`. It must connect both banks, sit above the water, include visible support piers and guard rails, have a proper walkable deck, and have collision so the player and vehicles can cross. Do not create a decorative bridge that cannot be crossed.
- Follow `RIVER_RENDER_PROFILE` from `world/riverRenderProfile.ts`. Keep mobile performance: instanced riverbed stones, no real-time reflection pass, no expensive screen-space refraction.

## C. Detailed tropical trees and ground cover
- Follow `VEGETATION_DETAIL_PROFILE` from `environment/vegetationDetailProfile.ts`.
- Coconut palms: curved/ringed trunks, visible root flare, detailed individual fronds with leaflets, visible clusters of 2–6 coconuts, varied height and lean. Avoid simple green spheres on straight poles.
- Broadleaf trees: irregular layered canopy clusters, branch silhouettes, varied heights and multiple natural green tones. Avoid identical round blobs.
- Grass: actual visible 3D blades or small clumps, with varied heights, direction and green/yellow-green colors. Ground must show soil, sand and dirt patches between clumps. No flat uniform green carpet.
- Add ferns, tropical shrubs, occasional vines, exposed roots, leaf litter and fallen branches. Density should change by biome and preserve gameplay clearings/paths.
- Use deterministic placement, instancing, LOD and limited near-field shadows. Keep draw calls and overdraw appropriate for Android.

## D. Visible sun and complete day/night cycle
- Use `getMatchClockState(elapsedSeconds, selectedDurationMinutes)` from `world/matchClock.ts`.
- The sun must be a visible disc with a soft halo, not merely a directional light. Make its direction obvious through sunlight, shadows and sky gradient.
- Animate sun azimuth and elevation continuously from match clock state. The sun must visibly rise, travel across the sky and set; at sunset, transition sky and lighting through warm orange/red tones. Night must become visibly dark with a cool blue sky and reduced ambient/directional light. Do not abruptly switch day/night.
- Update sky, sun disc, directional light, ambient light, fog/atmosphere, water tint and foliage lighting together. Keep time deterministic and pause-aware.

## E. Match length and time split
- Match duration is selectable from 10 through 20 minutes; default is 15 minutes. Never allow a round to exceed 20 minutes.
- One selected match duration represents one full solar cycle. It starts at night, sunrise occurs at 25% elapsed, daytime occupies the middle 50%, sunset occurs at 75%, then night returns. Thus total daytime = 50% and total nighttime = 50% of the round.
- The clock must use simulation delta and stop while paused.
- A match may end before its selected duration only after minute 10 and only when a decisive condition occurs (one team remains, or a decisive objective is completed). Otherwise continue to the selected duration.
- At the selected duration (hard cap at 20 minutes), end the match and determine the winner by survival first, objective progress second, team supplies third. Show a clear end-of-match result.
- Do not force every match to last exactly 20 minutes; default 15, selectable 10–20, with 10 minutes as earliest possible finish and 20 as absolute maximum.

## F. Fix RUN button / mobile movement (high priority)
There is a real bug: pressing RUN currently does not move the character unless the joystick is also pushed. Fix the existing input pipeline; do not merely change the button appearance.
Required Free-Fire-style behavior:
1. Tap RUN once: persistent auto-forward begins immediately, without touching/holding the joystick.
2. While auto-run is active, the character keeps moving when the joystick is released.
3. Joystick left/right steers or strafes relative to the camera while auto-forward remains active. User should not need to push the joystick forward.
4. Pull joystick fully backward to intentionally reverse.
5. Tap RUN again: auto-forward stops. Normal joystick movement continues to work.
6. Jump, swimming, gravity, collisions, camera follow and pause/resume must continue using the existing PlayerSystem.
7. Reset auto-run on death/respawn/game-over and handle pause consistently with the existing lifecycle.
8. RUN must be a persistent toggle, not a one-frame keydown event, not dependent on joystick movement, and not reset every render frame.

Implementation:
- Read `controls/README.md` and import `toggleAutoRun` and `resolveAutoRunMovement`.
- Keep autoRun state in the existing input/controller owner.
- Every simulation tick, combine auto-forward and joystick axes using camera yaw, then pass the resulting movement vector into the existing PlayerSystem before its normal physics/collision step.
- Check whether current PlayerSystem expects local axes or world-space direction; adapt correctly. Avoid double-applying camera yaw.
- Ensure RUN alone works on touch devices; ensure joystick X steers without cancelling forward; ensure manual joystick works when auto-run is off.
- Do not create a parallel player controller and do not bypass collision.

## G. Gameplay direction
COX'S LAND is a team-based survival game. Teams build and defend camps; enemy teams raid for food and supplies. Preserve this design.

## H. Work discipline
- Do not spend credits on repeated plans, audits or speculative tests.
- Implement the actual integration in one focused pass.
- Run one consolidated typecheck, test and production build.
- Report exact files changed, test/build result, visual preview result and any unverified Android behavior.
- Do not claim success unless the feature was actually tested.
- Do not create final character models or vehicle art; the owner will direct those separately.

## I. Offshore ocean, fishing and a small outer island
- Import `world/oceanRenderProfile.ts`. Current swimming distance is too limited: expand the navigable ocean area and tune swim stamina/safety boundaries so the player can travel meaningfully farther offshore. Do not let the player swim infinitely; provide readable boundary feedback and make boats the efficient long-distance option.
- Add at least one small, clearly visible and reachable offshore island/islet beyond the main coast. It should have its own shoreline, rocks, a few palms/vegetation, a landing area, fishing points and small exploration rewards. Keep it separate from the main island silhouette.
- Improve ocean waves substantially: layered waves with different sizes/directions/speeds, animated normal/detail patterns, crest and shoreline foam, sunlight glints/specular streaks and subtle color/depth gradients. Water must not look like a flat smooth blue sheet. Make waves respond visually to the sun direction. Keep mobile performance using LOD and no expensive real-time reflection or screen-space refraction.
- Add usable sea fishing zones: near shore, reef, deep sea and offshore islet. Catch variety and availability can depend on zone/time; do not make fish only decorative.

## J. Harvesting, digging, hyena scavenging and burial
- Import `gameplay/resourceActions.ts`, `gameplay/wildlifeScavenging.ts` and `gameplay/burialSystem.ts`.
- Trees must be harvestable: axe interaction, health/hit feedback, falling animation, stump remaining, wood/fiber drops. A building footprint blocked by a tree must require the player to chop/clear it first. Preserve regrowth rules and avoid chopping protected decorative trees if any.
- Soil must be diggable with a shovel. Create persistent but bounded holes/depressions and allow refilling with soil. Digging must have a timed interaction and resource cost. Reject digging on roads, beneath foundations/buildings and underwater. Do not fake holes with a dark decal only; deform terrain mesh or use a proper bounded terrain-edit layer with collision update.
- Add hyenas as night wildlife. If player remains are left unburied, hyenas can detect the scent, investigate, approach and scavenge. They should flee when a living player comes close; attacks on living players should be exceptional and clearly telegraphed, not default. Keep depiction non-graphic.
- Add burial interaction: shovel + soil, timed progress, valid diggable ground. Successful burial marks remains buried and removes their scent attraction so scavengers stop targeting them. Keep the system respectful and non-graphic.
- Do not add gore or graphic corpse detail. Represent remains abstractly and keep gameplay focused on survival/resource consequences.

## K. Integration and validation additions
- Wire tree harvesting into the existing interaction/inventory/building placement pipeline.
- Wire digging into terrain mesh and collision safely; preserve terrain edits in save state.
- Wire ocean swim limits, boat movement, fishing and islet landing into existing movement/world bounds.
- Wire scavenger AI into the existing wildlife/NPC update loop; do not spawn a parallel AI manager.
- Wire burial into the interaction and remains state lifecycle.
- Keep all new logic isolated and adapt to the current Package 02/03 workspace; never overwrite its newer files with old prototype sources.

## L. Combat equipment and weapon variety
- Import `combat/weaponCatalog.ts` and `combat/combatRules.ts`. The catalog includes 4 pistols, 4 rifles, 3 sniper/marksman weapons, 3 shotguns, 6 close-range options and 4 long-range support options.
- Use fictional names and abstract game-only stats. Implement pickup, inventory slots, weapon switching, aim, fire, reload, magazine/reserve counts, hit feedback, drop/pickup and rarity. No real-world model or ammunition specification is required.
- Distinguish roles: pistols are backup/lightweight; rifles are versatile; sniper/marksman are precision but slow; shotguns dominate only very close range; close-range weapons reward mobility; long-range support weapons trade mobility/reload speed for range or sustained cover.
- Apply range falloff, armor reduction, spread, movement penalty and cooldown through the shared combat system. Keep friendly fire disabled by default. Avoid one weapon being best in every situation.
- Loot distribution: common sidearms/tools around basic settlements; close-range and standard rifles in contested camps; rare precision and support equipment in high-risk military locations or late-match objectives. Avoid guaranteed high-tier loot.

## M. Survival tools and island facilities
- Import `gameplay/survivalTools.ts`: grass sickle cuts grass and gathers fiber; utility knife supports basic harvesting/crafting; fire starter lights campfires and cooking fires when fuel is available.
- Import `world/poiCatalog.ts` and create two fully explorable POIs: (1) Army Camp on inland high ground with fence, guard/watch towers, barracks, command tent, vehicle shed, supply store, training yard and radio mast; (2) Fire & Rescue Station near a road and coast with fire-engine bay, rescue-boat dock, watch room, medical/equipment corner, siren and training area.
- Add patrol/alert behavior and valuable but balanced supplies at the army camp. The fire station should offer rescue/utility supplies and a few objectives, not function as a free combat loot chest.
- Keep the volcano as a distant horizon landmark with a subtle night glow/smoke effect. Do not turn it into a playable volcano or move it onto the main island.
- Integrate all pickups, tools, POIs, interaction prompts, inventory icons, sound/VFX and save state into existing systems. Do not create parallel inventory or interaction systems.

## N. Major army camp raid and rare armored vehicle
- Replace the small generic army camp with one large, visually imposing high-risk military compound on inland high ground. Use `ARMY_CAMP_RAID_PROFILE`, `ARMY_CAMP_LOOT` and the expanded Army Camp entry in `world/poiCatalog.ts`.
- Include a broad outer patrol area, perimeter fence, multiple watchtowers, barracks, command building, reinforced armory, large food/water depot, medical store, warehouse, vehicle yard, dedicated tank bay, fuel depot, radio mast and extraction gate. Build distinct interior spaces and readable loot containers, not one empty warehouse.
- The camp must be much harder than ordinary settlements. Add staged security awareness, patrol routes, alarm activation, search behavior and one delayed reinforcement wave. Do not spawn endless guards. Guards and objectives should be challenging but fair and telegraphed.
- Keep ordinary weapons available in other parts of the island. Concentrate rare heavy weapons, large food/water stocks, medical supplies and valuable team equipment in the camp. Use finite loot, locked armory access and separate objectives so teams must explore and take risks.
- A raid is not complete merely by opening a crate: supplies must be carried by players or loaded into a vehicle and extracted through a contested exit. Rival teams can interrupt extraction. Balance rewards so one raid does not guarantee an automatic win.
- Add the rare Island Armored Tank using `vehicles/armoredVehicleCatalog.ts`. It spawns only in the camp tank bay, needs a rare key/access objective, has limited fuel, restricted terrain, slow handling, loud engine that reveals its location, limited seats/cargo and scarce repair parts. Make it powerful but not invincible; no realistic tank operation or real-world specifications are needed.

## O. Definitive team-survival win condition
- Import `gameplay/teamVictory.ts`. The core mode is Team Survival / Last Team Standing, not free-for-all.
- Support up to 5 teams with 2 players each (10 participants total); vacant player slots can be filled by bots. Team members cooperate, share supplies and win together.
- Victory belongs to the last surviving team. Example: if two teammates enter and both survive as the final team, both players are winners. If four teams enter and three teams are eliminated, the remaining team wins; if both members are alive, both win.
- A player eliminated during the match cannot respawn into that same match. Do not count a dead teammate as a winner.
- Food and water are essential survival resources. Hunger and dehydration progress over time and can cause elimination if ignored; allow teams to forage, fish, cook, raid depots and share supplies.
- The match can end once only one team remains, but never before minute 10. If multiple teams remain at the selected match time limit (10–20 minutes, default 15), determine winner by living team members first, objective progress second, and combined food/water reserves third. If all teams are eliminated, return a draw/no-winner result.
- Show a clear result screen naming the winning team and every surviving teammate. Preserve the selected day/night clock and hard 20-minute maximum.
- Do not convert this into solo free-for-all. Keep friendly fire disabled by default and ensure all team members share the same win state.
