# COX'S LAND — AI Project Knowledge Base

This folder is the compact entry point for Gemini, Claude and human contributors. It is designed to reduce repeated explanations and prevent contradictory implementation decisions.

## Read order for every new task
1. Read this file.
2. Read `docs/master/00_MASTER_INSTRUCTIONS.md`.
3. Read `docs/knowledge/05_CURRENT_STATE_AND_TRUTH.md`.
4. Read `docs/master/06_MILESTONES_AND_STATUS.md`.
5. Read only the specification and supporting guide for the package being worked on.
6. Inspect the actual source files that the task will change.

Do **not** read every document on every task. Read only relevant files. This saves context and reduces repeated work.

## Selective document map
- Product/gameplay direction: `01_PRODUCT_AND_GAMEPLAY_SPEC.md`
- 12-package order and acceptance gates: `02_PACKAGE_ROADMAP.md`
- Gemini/Claude workflow and credit saving: `03_AI_WORKFLOW_AND_CREDIT_SAVING.md`
- Package 02 player/controls: `04_PACKAGE_02_PLAYER_AND_CONTROLS.md`
- Package 03 island specification: `06_PACKAGE_03_ISLAND_ENVIRONMENT.md`
- Shared art style: `07_VISUAL_ART_BIBLE.md`
- Island layout and terrain workflow: `08_WORLD_BUILDING_GUIDE.md`
- Models, textures, audio and licensing: `09_ASSET_PIPELINE_AND_LICENSES.md`
- Android performance and profiling: `10_ANDROID_PERFORMANCE_PLAYBOOK.md`
- Test evidence and acceptance: `11_QA_AND_ACCEPTANCE_CHECKLIST.md`

## Source-of-truth hierarchy
1. Actual source code and current Git branch establish what exists.
2. Latest verified test logs establish what passes.
3. Package specifications establish intended behavior.
4. Product vision documents establish future direction.
5. Old AI summaries and chat messages are context only; they are not proof.

If source, documentation and a previous AI report disagree, stop and report the mismatch before editing.

## Repository safety
- The documentation branch is `docs/knowledge-base`.
- The code prototype branch used as its base is `prototype/first-playable`.
- `main` is protected by project policy: do not modify, merge or sync into it without explicit owner approval.
- This documentation branch is separate from the user's Google AI Studio workspace. Do not assume the workspace has these files.
- Before any write, report the current branch and latest commit.

## Product summary
COX'S LAND is a single-player, third-person, stylized 3D tropical-island survival game for Android. The player explores a cohesive island, gathers resources, manages survival needs, crafts, cooks, fishes, builds shelter and encounters wildlife. It should feel atmospheric and polished, with natural character proportions and animation—not toy-like, puppet-like or photorealistic by default.

## Locked technology
React + TypeScript + Vite for the application shell and HUD; Three.js for the 3D world and game loop; Capacitor for Android packaging. Do not switch engines or frameworks without explicit owner approval.

## Non-negotiable engineering rules
- One package/milestone at a time.
- Preserve working features and existing files.
- Do not invent test results, APKs, assets, licences or approvals.
- Keep per-frame simulation out of React state.
- Optimize for Android and measure performance instead of claiming targets were achieved.
- Keep dependencies and large assets minimal.
- Ask before destructive changes, broad dependency upgrades, paid services, release signing, multiplayer or changes to `main`.

## Required task report
State: branch and commit; task scope; files inspected/changed; commands run; PASS/FAIL/NOT RUN/NOT VERIFIED results; remaining issues; and the single next action. Wait for owner review before starting the next package.
