# AI Collaboration Protocol — Gemini, Claude and ChatGPT

## Source of truth
GitHub branch `prototype/first-playable` is the active prototype. `main` is not to be changed unless the owner explicitly approves. Before editing, inspect the branch name and recent commits.

## Task protocol
For each task:
1. Read `docs/master/00_MASTER_INSTRUCTIONS.md`, `06_MILESTONES_AND_STATUS.md`, and the relevant specification.
2. Inspect the actual code and identify dependencies.
3. Give a short plan and acceptance criteria.
4. Change only the files required for that task.
5. Run checks and report raw errors accurately.
6. Summarize changed files and update status/changelog.
7. Do not start another milestone without passing the current acceptance gate.

## Gemini prompt discipline
Do not ask Gemini to redesign the whole project in one prompt. Ask it to inspect first, then fix one bounded task. Preserve all current features. Require it to show test results and not claim unrun checks.

## Claude review use
Use Claude for an independent review only when a concrete question exists (e.g., code review, build error, asset pipeline). Do not spend credits on repeated full-project audits. If asked to review, provide only the relevant source files and exact error/logs where possible.

## Owner approval required
- Changing engine/framework.
- Modifying `main` or merging branches.
- Removing/replacing major features.
- Adding paid APIs/services or online accounts.
- Adding large asset packs or changing licence strategy.
- Release signing, monetization or multiplayer.
