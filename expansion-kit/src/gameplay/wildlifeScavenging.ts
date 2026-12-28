export interface RemainsState { id: string; position: { x: number; y: number; z: number }; ageSeconds: number; buried: boolean; discovered: boolean; }
export type ScavengerState = "idle" | "investigate" | "approach" | "scavenge" | "flee";
export interface ScavengerDecision { state: ScavengerState; targetId?: string; alertRadius: number; }

export const HYENA_BEHAVIOR = {
  enabled: true, spawnOnlyAtNight: true, groupSize: [2, 4] as const,
  scentDetectRadius: 34, visualDetectRadius: 22, fleeFromPlayersRadius: 13,
  investigateSeconds: 4, scavengeSeconds: 18, attackIfProvoked: true,
  attackLivingPlayersByDefault: false, avoidCampLights: true,
  neverSpawnInsidePlayerView: true, despawnAfterDawn: true
} as const;

/** Wildlife AI chooses a non-graphic scavenging behavior; actual pathfinding/combat stays in the game AI. */
export function chooseScavengerDecision(remains: RemainsState, distance: number, isNight: boolean, playerNearby: boolean): ScavengerDecision {
  if (!isNight || remains.buried || remains.ageSeconds < 20) return { state: "idle", alertRadius: 0 };
  if (playerNearby && distance < HYENA_BEHAVIOR.fleeFromPlayersRadius) return { state: "flee", alertRadius: HYENA_BEHAVIOR.fleeFromPlayersRadius };
  if (!remains.discovered && distance <= HYENA_BEHAVIOR.scentDetectRadius) return { state: "investigate", targetId: remains.id, alertRadius: HYENA_BEHAVIOR.scentDetectRadius };
  if (remains.discovered && distance <= HYENA_BEHAVIOR.visualDetectRadius) return { state: "scavenge", targetId: remains.id, alertRadius: HYENA_BEHAVIOR.visualDetectRadius };
  return { state: "idle", alertRadius: HYENA_BEHAVIOR.scentDetectRadius };
}
