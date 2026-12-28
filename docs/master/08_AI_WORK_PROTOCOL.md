# AI Collaboration Protocol — Gemini, Claude and ChatGPT

## Source of truth
Use the selective reading and source hierarchy in `docs/knowledge/00_START_HERE.md`. Actual source code and current branch establish what exists; test logs establish what passes; specifications establish intended behavior.

The documentation branch is `docs/knowledge-base`; the code prototype branch used as its base is `prototype/first-playable`. Do not assume a Google AI Studio workspace is synced with either branch. Never modify `main` without explicit owner approval.

## Task protocol
1. Read the knowledge-base start file, current-state file, master instructions and the one relevant package specification.
2. Inspect the actual current branch/commit and relevant source files.
3. Report any mismatch before editing.
4. Propose one bounded task and acceptance criteria.
5. Change only the files needed for that task.
6. Run relevant checks and report exact evidence.
7. Update status/changelog once.
8. Stop and wait for owner review.

## Gemini
Use Gemini for the imported project, preview and implementation tasks. Avoid repeating broad audits when no source change has occurred. Do not assume the preview is visually inspected if tools only inspect source or HTTP response.

## Claude
Use Claude only for a concrete independent review, error diagnosis or asset-pipeline question. Supply the exact diff/log and relevant files; do not pay for a duplicate full-project audit.

## ChatGPT
Use ChatGPT to maintain the project knowledge base, inspect GitHub, draft bounded specifications/prompts and review results. Avoid duplicating Gemini's work.

## Owner approval required
Engine/framework changes; modifying or merging into `main`; destructive rewrites; replacing major assets; paid services/accounts; multiplayer; monetization; release signing; broad dependency upgrades.
