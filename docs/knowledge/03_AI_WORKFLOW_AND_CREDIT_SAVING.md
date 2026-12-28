# AI Workflow — Gemini, Claude and ChatGPT

## Goal
Reduce repeated explanation, duplicated audits and unnecessary context. This does not guarantee a specific credit saving; it reduces avoidable work.

## One source of truth
Use the current Git branch and source files as truth. Do not paste the full game vision into every prompt. Give the AI:
- the one-page start-here file;
- the current status file;
- the specification for the one package being implemented;
- only the source files and logs relevant to that task.

## Standard workflow
1. Ask the AI to identify current branch/commit and inspect relevant files.
2. Ask for a short plan and acceptance checklist.
3. Approve only the bounded package/task.
4. Implement only that task; no unrelated refactor.
5. Run the minimum relevant checks, then production build.
6. Report exact changed files and command output.
7. Update status and changelog once, not in multiple competing documents.
8. Stop and wait for owner review.

## Avoid waste
- Do not ask for repeated full-project audits after a successful audit unless the code or evidence changed.
- Do not ask Gemini and Claude to independently read the entire repository for the same question.
- Do not request a long plan and then a second prompt that repeats the same plan.
- Do not create speculative systems or empty files "for future use".
- Do not ask the AI to read all docs for a small isolated task; use the relevant specification.
- Do not ask it to rewrite code that already passes checks.
- Keep prompts specific: task, files allowed, acceptance criteria, tests, stop condition.

## Which AI does what
- Gemini in Google AI Studio: inspect/edit the imported project and run its available preview/build tools.
- ChatGPT: maintain project knowledge, inspect GitHub, draft bounded specs/prompts and review results.
- Claude: independent review for a specific code diff, error or asset pipeline question. Do not use Claude for a duplicate broad audit.

## Safe prompt template
Use this template and replace only the bracketed parts:

"Read docs/knowledge/00_START_HERE.md, docs/master/00_MASTER_INSTRUCTIONS.md, docs/knowledge/05_CURRENT_STATE_AND_TRUTH.md, and [the relevant package specification]. Inspect the actual current branch and only the files needed for this task.

Task: [one bounded task].

Before editing, report the current branch/commit, the files you will change, and concise acceptance criteria. Preserve existing working behavior. Do not change main, the engine/framework, dependencies unrelated to this task, or any other package. Implement only after this task is clear. Run [specific checks] and report PASS, FAIL, NOT RUN or NOT VERIFIED with exact evidence. Update the status/changelog once. Stop after the report and wait for owner review."

## Conflict rule
If Google AI Studio's imported workspace differs from the GitHub branch, do not sync blindly. First compare branch, changed files and commit history. Never overwrite the only known-good copy.
