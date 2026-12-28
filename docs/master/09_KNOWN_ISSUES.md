# Known Issues and Verification Gaps

## Open
- No verified production build or successful GitHub Actions run recorded yet.
- No Android debug APK has been verified as generated.
- No physical Android device test has been recorded.
- Player is placeholder geometry, not a final animated character.
- No collision/obstacle handling.
- No camera-look touch region.
- No inventory, resource pickup, crafting, survival meters, wildlife, building, save/load or audio systems.
- Prototype is an early visual/movement slice only; do not describe it as a complete survival game.

## Historical repository issue
The build-system commit `1b40d05c6b9fbaf5371e3c63de61b0ea3e1bc3f6` was based on the wrong tree and removed the initial prototype files. The repair commit restores the full prototype tree and adds the Android build setup and master documentation. Keep the original prototype commit available for rollback.

## Resolution rule
When an issue is fixed, include the exact test evidence and date, then move it to a resolved section. Never silently delete known issues.
