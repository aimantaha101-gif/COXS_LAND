# Package 02 — Player Movement, Camera and Mobile Controls

## Objective
Deliver responsive, predictable third-person movement on touch devices and keyboard controls in desktop preview. This package does not create the final character model or full island.

## Required behavior
### Movement
- Left virtual joystick provides normalized X/Z intent.
- Player moves relative to the camera's horizontal facing direction, not in arbitrary screen/world axes, once camera orbit is available.
- Walk speed and run speed are separate configurable values.
- Use delta time; clamp unusually large frame deltas after app resume.
- Normalize diagonal movement so diagonal speed is not faster than forward movement.
- Apply a small dead zone so joystick drift does not move the player.
- Smoothly rotate the player toward movement direction without snapping.
- Do not allow movement to create NaN/Infinity or uncontrolled acceleration.

### Camera
- Third-person follow camera with smoothing.
- Right-side drag region controls yaw/pitch independently of the left joystick.
- Clamp pitch to prevent looking below the ground or straight upward.
- Clamp camera distance/height to sensible values.
- Camera should not roll.
- Handle resize and orientation changes.
- If collision-aware camera is not in scope, document that limitation.

### Touch input
- Joystick and camera look must support multitouch.
- Use pointer capture and handle pointerup, pointercancel, lostpointercapture, window blur and document visibility changes.
- A touch on the RUN button must not accidentally start camera look or joystick input.
- Use touch-action CSS deliberately; prevent page scrolling/zoom only over gameplay controls, not the entire app unless justified.
- Touch targets should aim for at least 48 CSS pixels.
- Run behavior must be obvious (hold or toggle). Pick one, document it and make the label/state clear.

### Keyboard fallback
- WASD and arrow keys move.
- Shift runs.
- Ignore repeated keydown events where they would cause state errors.
- Release all keys on blur/visibility change.

### Player bounds and terrain
- Keep the player inside the current test area.
- If terrain height exists, place the player on the ground using the same height source as the world.
- Do not add a full physics engine unless required and approved.
- Do not claim obstacle collision unless implemented and tested.

## Suggested code boundaries
Use existing architecture first. Do not create a large framework or unnecessary dependencies. Keep input state separate from React render state; React may render joystick visuals, but the game loop reads a small mutable input object or equivalent stable interface. Add modules only when they reduce complexity and are actually used.

## Files likely relevant
Inspect before editing. Expected candidates may include `src/App.tsx`, `src/game.ts`, `src/style.css` and a focused input/controller module if needed. Do not assume paths exist.

## Acceptance checklist
- [ ] Joystick moves player in all directions.
- [ ] Walk/run speeds differ and UI state is clear.
- [ ] Keyboard WASD/arrows and Shift work in desktop preview.
- [ ] Camera follow is smooth.
- [ ] Right-side drag rotates camera without affecting movement.
- [ ] Simultaneous joystick + camera touch works.
- [ ] Pointer cancel/blur/pause clears all inputs.
- [ ] Resize/orientation does not break canvas or controls.
- [ ] No fatal console/runtime error during a short play test.
- [ ] Typecheck and production build pass.
- [ ] Real Android testing is separately recorded; preview testing is not a substitute.

## Out of scope
No terrain generation, final character assets, inventory, survival meters, wildlife, crafting, building, weather, monetization or multiplayer.
