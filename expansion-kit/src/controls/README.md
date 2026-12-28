# Mobile movement control adapter

The RUN button must be a persistent toggle. It must not be implemented as a one-frame key press or require the joystick to be pushed.

Expected behavior:
- Tap RUN: character automatically walks/runs forward using the current camera-facing direction.
- While auto-run is active, move the joystick left/right to steer or strafe without needing to push it forward.
- Pull joystick fully backward to intentionally reverse.
- Tap RUN again: stop auto-forward; joystick returns to normal manual movement.
- Keep jump, swim, collision, gravity and camera follow in the existing PlayerSystem.
- Do not create a second player controller or bypass collision.

Integration:
1. Keep autoRun state in the existing input/controller owner.
2. On RUN click, toggle it with `toggleAutoRun`.
3. Each simulation tick, call `resolveAutoRunMovement` with autoRun, joystick axes and camera yaw.
4. Pass its world-space movement vector into the existing PlayerSystem movement input before physics/collision.
5. Reset autoRun on death, respawn, game over or explicit pause if that matches the existing lifecycle.
6. Verify on a touch device: RUN alone moves; joystick sideways steers; releasing joystick keeps moving; RUN again stops; manual joystick works when auto-run is off.
