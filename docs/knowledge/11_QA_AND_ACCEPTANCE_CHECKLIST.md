# COX'S LAND — QA and Acceptance Checklist

## Evidence labels
- **PASS:** the named test was actually executed and the result is recorded.
- **FAIL:** the named test was executed and failed; include the exact observed result.
- **NOT RUN:** no attempt was made.
- **NOT VERIFIED:** some code or indirect evidence exists, but the required behavior was not directly confirmed.
- **BLOCKED:** a required device, tool, asset, permission or dependency was unavailable.

Never convert code inspection into a visual test. Never convert a successful build into proof that gameplay works.

## Every package gate
- [ ] Correct repository, branch and commit identified.
- [ ] Relevant master instructions and package specification read.
- [ ] Existing implementation inspected before editing.
- [ ] Scope and files to change stated before implementation.
- [ ] No unrelated future package work included.
- [ ] Typecheck executed.
- [ ] Unit/integration tests executed where available.
- [ ] Production build executed.
- [ ] Preview visually inspected when visual behavior is involved.
- [ ] Device testing reported separately from browser testing.
- [ ] Documentation/status/changelog updated.
- [ ] Remaining defects and next single action reported.
- [ ] Owner approval received before next package.

## Package 02 manual test matrix
- [ ] Player is visible in the running preview.
- [ ] Joystick cardinal and diagonal directions move as expected.
- [ ] RUN increases speed and returns to walk correctly.
- [ ] JUMP rises and lands without becoming stuck.
- [ ] Camera follows and can rotate independently.
- [ ] Desktop keyboard controls work.
- [ ] Joystick, camera drag, RUN and JUMP support intended simultaneous input.
- [ ] Pointer cancel, window blur and pause release all controls.
- [ ] No visible UI breakage or live console/runtime errors.

## Package 03 manual test matrix
- [ ] Island silhouette and coastline read clearly.
- [ ] Ocean and terrain do not visibly overlap or show gaps.
- [ ] Beach, grass, hills and vegetation are distinguishable.
- [ ] Player spawn is on walkable ground.
- [ ] Major obstacles and world boundaries behave as intended.
- [ ] Props are grounded and do not block the camera unfairly.
- [ ] Scene is inspected from normal gameplay camera distance.
- [ ] Draw calls, triangles and frame timing are recorded where possible.

## Android release checks
- [ ] Debug APK artifact exists and is downloadable.
- [ ] APK installs on the target device.
- [ ] App launches and resumes correctly.
- [ ] Touch controls work on the actual device.
- [ ] Back button, pause/resume and app backgrounding behave correctly.
- [ ] Sustained performance and thermal behavior are measured.
- [ ] Save/load and data persistence are tested before release.
- [ ] Signing and release credentials are handled securely and only with owner approval.

## Required Gemini report format
1. Branch and commit.
2. Task scope and files inspected.
3. Files changed.
4. Commands actually run.
5. Test table with PASS / FAIL / NOT RUN / NOT VERIFIED / BLOCKED.
6. Browser preview evidence.
7. Physical device and APK evidence, if any.
8. Known issues and risks.
9. Confirmation that no unapproved future package was started.
10. One recommended next action; then wait.
