# Technical Architecture

## Current stack
React 19, TypeScript, Vite, Three.js and Capacitor 7. Android packaging uses the Capacitor Android platform and Gradle through GitHub Actions.

## Responsibilities
- `src/main.tsx`: app bootstrap.
- `src/App.tsx`: React HUD and touch input surface.
- `src/game.ts`: Three.js scene, player movement, camera and render loop.
- `src/style.css`: responsive mobile-first UI styling.
- `capacitor.config.ts`: Android wrapper configuration.
- `.github/workflows/android-apk.yml`: CI debug APK workflow.

## Rules
- Keep game simulation independent of React rendering.
- Use delta time for movement/animation; clamp unusually large frame deltas after app resume.
- Centralize input state and release all pressed controls on pointer cancel, blur, pause and visibility change.
- Dispose geometries, materials, textures, renderers, listeners and observers when a scene is destroyed.
- Avoid global mutable state unless ownership/lifecycle is explicit.
- Use deterministic random seeds for generated world content where repeatability matters.
- Keep asset loading asynchronous with progress/error/fallback states.
- Separate configuration/data from rendering code as systems grow.

## Future module boundaries
Suggested only when needed: PlayerController, CameraController, InputManager, WorldBuilder, ResourceSystem, InventorySystem, SurvivalSystem, InteractionSystem, SaveSystem, AudioManager, UI screens. Do not create empty abstractions prematurely.

## Save data
Use versioned JSON schema in IndexedDB or Capacitor Preferences/Filesystem as justified. Include schema version, timestamp and migration path. Save atomically where possible; handle corrupt/old saves gracefully. Never store secrets.

## Android
Use Capacitor WebView. Verify viewport, safe-area insets, touch input, app pause/resume, back button, offline behavior and GPU compatibility. Debug APK is for testing, not Play Store release.
