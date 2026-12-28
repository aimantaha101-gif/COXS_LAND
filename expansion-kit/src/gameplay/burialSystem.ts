import type { RemainsState } from "./wildlifeScavenging";
export interface BurialResult { remains: RemainsState; soilCost: number; timeSeconds: number; }
export const BURIAL_RULES = {
  requiresShovel: true, requiresUnburiedRemains: true, interactionRange: 2.2,
  soilCost: 3, durationSeconds: 8, wildlifeCanNoLongerDetect: true,
  burialLocationMustBeDiggable: true, disallowRoadsAndBuildingFoundations: true
} as const;

/** Mark remains buried only after the interaction completes successfully. */
export function completeBurial(remains: RemainsState, hasShovel: boolean, hasSoil: boolean): BurialResult | null {
  if (remains.buried || !hasShovel || !hasSoil) return null;
  return { remains: { ...remains, buried: true, discovered: false }, soilCost: BURIAL_RULES.soilCost, timeSeconds: BURIAL_RULES.durationSeconds };
}
