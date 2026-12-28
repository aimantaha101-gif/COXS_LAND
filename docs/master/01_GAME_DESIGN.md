# Game Design — COX'S LAND

## High-level experience
A single-player, third-person tropical island survival adventure for Android. The player wakes on an unfamiliar island and gradually learns to explore, collect, craft, shelter, and survive. The game should feel inviting, adventurous, and atmospheric rather than punishing at the start.

## Core loop
Explore safely → notice resources/points of interest → gather → manage hunger/thirst/health/stamina → craft useful tools → improve shelter and access to new areas → encounter greater environmental challenges.

## World
- One cohesive tropical island surrounded by ocean.
- Distinct readable zones: beach, palm grove, grassland, rocky high ground, freshwater point, and later caves/ruins only if performance allows.
- Landmarks should help navigation; avoid a repetitive empty terrain.
- Water is a boundary and later a fishing/swimming system, not an instant invisible wall.

## Player
- Third-person human character with readable silhouette, natural proportions, idle/walk/run/jump animations.
- Camera follows smoothly and does not clip through terrain.
- Mobile movement must be comfortable with one thumb; camera look should be independent and configurable.
- Current capsule character is temporary placeholder art.

## Survival systems — planned, not implemented
- Health, hunger, thirst, stamina.
- Resource pickup and inventory capacity.
- Food, water and cooking.
- Crafting recipes and tool durability where useful.
- Shelter and simple building placement.
- Wildlife with predictable, fair behaviors; no unnecessary gore.
- Day/night and weather only after baseline performance is stable.

## UX
- Minimal readable HUD with health/food/water/stamina.
- Contextual pickup/interact prompt.
- Inventory and crafting screens should be touch-first, readable on small screens, and pause or safely throttle the world when open.
- Autosave and explicit save/load; show save status and handle app backgrounding.

## Progression
Deliver in small milestones. Every system must have a visible player benefit and tutorial/discovery path. Avoid adding features just to increase feature count.

## Scope control
Multiplayer, monetization, online accounts, large open-world streaming, voice chat, and complex procedural generation are out of initial scope unless the owner explicitly approves.
