# Art Direction and Performance

## Visual target
Stylized, premium-feeling tropical adventure: clear forms, coherent scale, warm sunlight, rich but controlled greens, readable beach/water separation, atmospheric distance. Use consistent material response and avoid random mismatched asset styles.

## Character
The current capsule/head/backpack is placeholder geometry. Replace only with a properly licensed, optimized model that includes appropriate rig and animation clips. Verify model scale, pivot, forward axis, skeleton and material count before integration.

## Environment
Use modular, reusable low-poly props. Prefer shared materials and instancing for repeated palms/rocks/grass. Use LOD or distance culling for dense vegetation. Avoid thousands of independent meshes.

## Performance budgets (initial targets)
- Stable 30 FPS on the selected low-end Android test device.
- Keep draw calls, triangles, texture memory and shader complexity measured.
- Start without real-time shadows; add only after profiling.
- Limit device pixel ratio on mobile; adapt render scale when frame time is high.
- Avoid huge 4K textures; compress textures and use atlases where appropriate.
- Dispose assets and avoid memory leaks on scene changes.

## Required measurements
Record device model, Android version, screen resolution, quality setting, average and low-percentile FPS if measurable, load time, memory/thermal behavior, and test duration. Never present target numbers as measured results.
