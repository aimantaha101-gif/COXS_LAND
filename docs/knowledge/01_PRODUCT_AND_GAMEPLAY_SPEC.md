# COX'S LAND — Product and Gameplay Specification

## Product identity
- Name: COX'S LAND.
- Genre: single-player third-person 3D survival/adventure.
- Primary platform: Android phones and tablets.
- Presentation: stylized, crafted low-poly / 2.5D-feeling 3D world with believable proportions, smooth movement and atmospheric lighting.
- Initial release priority: a stable offline single-player experience. Multiplayer, accounts, monetization and online services are out of initial scope.

## Player fantasy
The player is stranded on a beautiful but unfamiliar tropical island. They explore, learn the landscape, collect useful materials, find food and fresh water, craft tools and gradually build a safe shelter. The early game should invite exploration and teach survival gradually rather than punish the player immediately.

## Core gameplay loop
Explore → discover a point of interest/resource → gather or interact → manage health/hunger/thirst/stamina → craft or cook → improve shelter/tools → explore farther → face new environmental and wildlife challenges.

## World design
The island should read as one coherent landmass surrounded by ocean, not a flat empty plane. Planned zones:
- sandy beaches and shoreline;
- palm groves and tropical vegetation;
- open grassland and forest clearings;
- rocky hills / elevated viewpoints;
- freshwater source;
- optional caves, ruins or hidden locations only after the baseline world performs well.

Navigation should use recognizable landmarks, varied silhouettes and readable paths. Avoid repetitive prop placement and excessive clutter. The ocean should visually establish the island boundary; later swimming/fishing can be added as separate systems.

## Player and camera
- Third-person human character with readable silhouette and natural proportions.
- Planned animation states: idle, walk, run, jump, interact and tool-use as systems are introduced.
- Camera follows smoothly, avoids terrain clipping where feasible and supports independent look/orbit input.
- Do not use an unlicensed or random final character asset. Keep placeholder geometry until a suitable licensed rigged asset is approved and verified.

## Survival and progression (future systems)
- Health, hunger, thirst and stamina.
- Resource pickup and an inventory with sensible capacity.
- Food, clean water, cooking and fishing.
- Crafting recipes and tools; durability only if it improves gameplay.
- Shelter and simple building placement.
- Wildlife with fair, readable behavior and no unnecessary gore.
- Day/night and weather after stable baseline performance.
Each system must have a clear player benefit and an understandable UI/tutorial path.

## Controls and interface
- Mobile-first touch controls with large touch targets.
- Left virtual joystick for movement.
- Separate right-side touch/drag region for camera look.
- Run control; contextual action buttons appear only when their systems exist.
- HUD should show only systems that are implemented. Do not display fake hunger/thirst/inventory meters.
- Pause/settings, safe-area support and clear save feedback are required before release.

## Art direction
Warm tropical sunlight, rich but controlled greens, distinct sand/grass/water materials, coherent scale and natural animation. Avoid plastic-looking materials, overly saturated random colors, mismatched asset styles, puppet-like motion and unnecessary photorealism.

## Audio direction
Use original or properly licensed ambience, footsteps, water, wildlife, UI and action sounds. Record source and licence for every external asset. Audio must be configurable and should not block gameplay if unavailable.

## Performance and device support
- Android-first; 30 FPS is a target, not a verified result.
- Prefer shared materials, instancing, simple geometry, compressed textures and limited draw calls.
- Avoid expensive real-time shadows and heavy post-processing until profiling justifies them.
- Measure load time, frame rate, memory and thermal behavior on the agreed physical Android test device.
- Keep the game usable on lower-end Android hardware; add quality settings only where they have measurable value.

## Explicitly not approved by this document
This specification does not approve a new engine, paid service, online account system, multiplayer, monetization, copyrighted assets or release signing. Ask the owner before introducing them.
