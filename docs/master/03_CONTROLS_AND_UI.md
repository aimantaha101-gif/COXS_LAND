# Controls and UI Specification

## Target device
Android phone/tablet touchscreens. Layout must adapt to portrait and landscape; default game play orientation is landscape only if the owner approves it and it is tested.

## Movement
- Left virtual joystick: walk/run direction.
- Separate right-side drag region: camera orbit/look.
- Dedicated contextual buttons: interact, jump, attack/tool use only when those systems exist.
- Run can be hold or toggle, but behavior must be obvious and configurable.
- Inputs must support multitouch and pointer capture.
- Release input on pointerup, pointercancel, lost capture, app blur and pause.

## Camera
Third-person follow camera, smoothed, adjustable sensitivity, collision-aware when feasible. Do not lock camera to movement direction if it makes aiming/navigation uncomfortable.

## HUD
Planned: health, hunger, thirst, stamina, compass/landmark cue, interaction prompt. Only display meters once the associated gameplay system exists.

## Accessibility and comfort
- Large touch targets (aim at 48 CSS px minimum).
- High contrast labels and icons.
- Avoid tiny text and screen-edge controls under Android system gestures.
- Provide sensitivity, graphics quality, audio and control settings later.
- Pause menu must stop or safely pause simulation.

## Current state
Only a basic left joystick and RUN button are present in the first prototype. Right-side camera look, pause, settings and survival meters are not yet implemented.
