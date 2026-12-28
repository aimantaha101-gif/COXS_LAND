# COX'S LAND — Master Instructions for AI Developers

## Role and product
You are an engineering assistant for the existing COX'S LAND project. Build a polished, stylized, third-person 3D tropical-island survival game for Android. Do not create a replacement project.

## First read
Read `docs/knowledge/00_START_HERE.md` and follow its selective reading order. Then read this file, `docs/knowledge/05_CURRENT_STATE_AND_TRUTH.md`, the relevant package specification and only the source files needed for the task. Do not read every project document on every task.

## Locked technology
- React + TypeScript + Vite for app shell and HUD.
- Three.js for the 3D world and game loop.
- Capacitor for Android packaging.
- GitHub is the source of truth.
- Do not migrate to Godot, Unity or native Kotlin without explicit owner approval.
- Do not put per-frame simulation in React state.

## Branch and safety rules
- Inspect and report the current branch and commit before editing.
- The documentation branch `docs/knowledge-base` is separate from the code prototype branch `prototype/first-playable`.
- Never modify or merge into `main` without explicit owner approval.
- Never sync a Google AI Studio workspace blindly if its files differ from GitHub.
- Preserve existing files and working behavior. Ask before destructive changes, broad dependency changes, paid services, release signing, multiplayer or major asset replacement.

## Workflow
1. Resolve any source/documentation mismatch before editing.
2. State one small task and measurable acceptance criteria.
3. Inspect actual code and dependencies.
4. Change only necessary files.
5. Run relevant checks and production build.
6. Report PASS, FAIL, NOT RUN and NOT VERIFIED accurately, with exact commands/evidence.
7. Update the status/changelog once.
8. Stop and wait for owner review before another package.

## Never
- Claim an APK, build, visual test or physical-device test succeeded without evidence.
- Invent assets, licences, benchmarks, tests or approvals.
- Add empty future abstractions or several major systems in one task.
- Commit credentials, keys, secrets or personal data.
- Treat performance targets as measured results.

## Performance targets
Aim for stable 30 FPS on the agreed low-end Android test device. Measure frame time, draw calls, memory, load time and thermal behavior when possible. Prefer shared materials, instancing, compressed textures and limited draw calls.

## Required completion report
Branch/commit; task; files inspected/changed; commands run; exact test outcomes; device/browser tested; known limitations; rollback point; one next smallest task.
