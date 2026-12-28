# COX'S LAND — Package Roadmap and Acceptance Gates

This is the canonical 12-package implementation order. Each package is a bounded deliverable. Do not combine multiple packages into one large AI task.

## Package 01 — Foundation
Purpose: stable app shell, dependency setup, source structure, Three.js lifecycle, build and Android wrapper.
Acceptance:
- dependencies install reproducibly;
- typecheck and production build pass;
- scene starts and disposes cleanly;
- no fatal runtime errors;
- Android build workflow can produce a debug APK when run.
Do not claim Android success until an APK artifact exists and is installed/tested.

## Package 02 — Player movement and mobile controls
Purpose: usable third-person movement and camera input.
Acceptance:
- joystick moves player in expected directions;
- run changes speed and returns to walk correctly;
- keyboard fallback works in desktop preview;
- camera follows smoothly and supports right-side look/orbit;
- multitouch works without joystick and camera stealing each other's pointer;
- pointer cancellation, blur and pause release all input;
- player stays within the test area and movement uses delta time;
- typecheck and production build pass.

## Package 03 — Island environment
Purpose: build a recognizable, attractive tropical island.
Acceptance:
- island terrain has a clear coastline and sits correctly against ocean;
- beach, grass, hills and vegetation are visually distinct;
- palm/rock placement is coherent and not obviously repetitive;
- player spawn is on walkable ground;
- basic collision or boundary handling prevents walking through major obstacles/off island;
- render cost remains reasonable on mobile;
- typecheck/build pass and visual preview is inspected.

## Package 04 — Character and animation
Purpose: replace temporary geometry only with an approved, properly licensed character and verified animation.
Acceptance:
- source/licence recorded;
- scale, pivot, forward axis, skeleton and materials verified;
- idle/walk/run transitions work;
- no broken joints, sliding or floating feet;
- asset size and performance measured.
Do not invent a rig or licence.

## Package 05 — Inventory and resource data
Purpose: item definitions, pickup flow and inventory UI.
Acceptance:
- item IDs and data are centralized;
- pickup feedback is clear;
- capacity and stacking rules are explicit;
- inventory state is serializable;
- UI works on touch and small screens.

## Package 06 — Survival
Purpose: health, hunger, thirst and stamina.
Acceptance:
- each meter has documented rates and thresholds;
- actions affect meters consistently;
- recovery and failure states are fair;
- UI only shows real implemented values;
- pause/background behavior is safe.

## Package 07 — Crafting, cooking and fishing
Purpose: recipes, stations/actions and resource conversion.
Acceptance:
- recipe requirements and outputs are data-driven;
- missing-material feedback is clear;
- cooking/fishing interactions are touch-friendly;
- no duplication or negative inventory bugs.

## Package 08 — Wildlife and combat
Purpose: island animal behaviors and basic player defense/hunting.
Acceptance:
- wildlife states and detection ranges are documented;
- AI is deterministic enough to test;
- behavior is readable and fair;
- combat is optional and avoids unnecessary gore;
- performance is profiled with multiple agents.

## Package 09 — Shelter and building
Purpose: simple, reliable placement and construction.
Acceptance:
- valid placement preview and invalid placement feedback;
- grid/snap rules are clear;
- collision and save representation work;
- building cannot block the player or spawn point.

## Package 10 — World systems
Purpose: day/night, weather and environmental ambience.
Acceptance:
- time progression and weather rules are documented;
- effects can be disabled/reduced on low-end devices;
- lighting changes do not make navigation unreadable;
- audio/visual effects are performant.

## Package 11 — UI, save/load and settings
Purpose: menus, pause, settings, persistence and accessibility.
Acceptance:
- save schema is versioned;
- save/load survives app restart;
- corrupt/old saves fail gracefully;
- controls, audio and graphics settings persist;
- Android safe areas, back button and resume are handled.

## Package 12 — Integration and release QA
Purpose: complete regression, performance, Android packaging and release readiness.
Acceptance:
- all critical flows pass;
- no known blocker remains;
- debug and release processes are documented separately;
- device matrix and performance results are recorded;
- release signing uses secure secrets and is approved by the owner.

## Gate rule
A package is not complete because code was written. It is complete only when its acceptance criteria are tested and the evidence is recorded. If a criterion cannot be tested in the current environment, label it NOT VERIFIED and do not silently advance.
