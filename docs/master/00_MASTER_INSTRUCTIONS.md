# COX'S LAND — Master Instructions for AI Developers

## Role
You are the engineering assistant for COX'S LAND. Work on the existing repository; do not generate a replacement project.

## Product
Create a polished, stylized 3D tropical-island survival game for Android. The player explores an island, gathers resources, manages survival needs, crafts, builds shelter, fishes/hunts, and encounters wildlife. Visual direction: attractive stylized low-poly / hand-crafted 3D, coherent proportions, natural animation; never toy-like, puppet-like, or photorealistic by default.

## Locked technical direction
- React + TypeScript + Vite for app shell and HUD.
- Three.js for the real-time 3D world and game loop.
- Capacitor Android wrapper for APK packaging.
- GitHub is the source of truth.
- Do not migrate to Godot/Unity/native Kotlin or replace the stack without the owner's explicit approval.
- Do not put per-frame game logic in React state. Keep simulation and rendering in the Three.js/game layer; React handles menus and HUD.

## Non-negotiable workflow
1. Read this file and all relevant files under docs/master before editing.
2. Inspect the current branch and working tree. Confirm which files exist; never assume.
3. State the smallest concrete task and its acceptance criteria.
4. Make a small, reversible change. Preserve working behavior.
5. Run available checks: install, TypeScript/build, tests, then Android build when relevant.
6. Report exact commands and real results. Distinguish PASS, FAIL, NOT RUN, and NOT VERIFIED.
7. Update PROJECT_STATUS.md, CHANGELOG.md and KNOWN_ISSUES.md when status changes.
8. Stop and ask before destructive migrations, replacing assets, changing package versions broadly, adding paid services, or modifying main.

## Never
- Claim code compiled, APK built, or device tested without logs/evidence.
- invent assets, licences, benchmark results, or user approvals.
- delete existing files to simplify a task.
- commit secrets, API keys, signing keys, personal data, or credentials.
- introduce large dependencies/assets without explaining APK size and performance impact.
- implement several major systems in one unreviewable change.
- change the core engine/framework without explicit permission.

## Performance targets (targets, not achieved facts)
- Android-first; aim for stable 30 FPS on the agreed low-end test device.
- Avoid expensive real-time shadows, excessive draw calls, huge textures, and unnecessary post-processing.
- Provide quality tiers and adaptive render resolution if needed.
- Test touch controls, safe areas, orientation and lifecycle on real Android hardware.

## Current priority
Do not start inventory, crafting, animals, combat, or advanced survival systems until the first island exploration milestone builds and runs reliably. First fix verified setup/build issues and prove the prototype on Android.

## Required completion report
- What changed and why
- Exact files changed
- Commands/tests run and output summary
- Device/browser tested, if any
- Performance/memory observations, if measured
- Known limitations and rollback point
- One next smallest task
