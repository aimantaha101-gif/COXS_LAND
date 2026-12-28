# COX'S LAND — Android Performance Playbook

## Target and truth
The initial target is stable 30 FPS on an agreed lower-end Android device. This is a target, not a current benchmark. A 30 FPS frame has approximately 33.3 ms available; sustained frame times matter more than a short peak reading.

## Profile before optimizing
Record:
- Exact device model and Android version.
- Screen resolution and device pixel ratio.
- App build/commit and graphics quality setting.
- Scene contents and test route.
- Warm-up time and test duration.
- Average FPS and low-percentile FPS or frame-time distribution when available.
- Draw calls, triangle count, texture memory and JavaScript/heap memory where available.
- Load time, thermal behavior, battery drain observations and any crashes.

Compare results using the same device, route, duration and quality setting.

## Rendering priorities
- Cap or adapt device pixel ratio on mobile.
- Prefer shared materials and instanced repeated props.
- Keep geometry appropriate to camera distance and screen size.
- Use compressed textures and avoid oversized source images.
- Limit transparent overdraw, expensive shader effects and real-time shadow maps.
- Use simple lighting first; add costly effects only after profiling.
- Reuse vectors, matrices and temporary objects in the frame loop.
- Avoid per-frame allocations and avoid putting simulation state in React state.
- Dispose geometries, materials, textures and render targets when no longer used.
- Pause or reduce work when the app is backgrounded.

## Quality scaling
Quality settings should have measurable differences. Prefer reducing render scale, shadow quality, vegetation density or distant detail before reducing essential gameplay readability. Do not expose settings that do nothing.

## Performance test protocol
1. Run a production build, not only a development server.
2. Use a repeatable route and fixed test duration.
3. Test the same scene at each supported quality setting.
4. Record frame-time/FPS data and draw calls.
5. Repeat after major environment or asset additions.
6. Test thermal behavior after sustained play, not only immediately after launch.
7. Report missing metrics as NOT MEASURED.

## Optimization guardrails
- Do not prematurely add complex LOD systems, worker pipelines or custom shaders without evidence.
- Do not reduce visual quality blindly; identify the bottleneck first.
- Avoid adding dependencies solely for speculative optimization.
- Keep the 30 FPS goal separate from proof that a device achieved it.
