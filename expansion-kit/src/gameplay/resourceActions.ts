export type ResourceKind = "tree" | "rock" | "bush" | "soil";
export type ResourceAction = "chop" | "mine" | "gather" | "dig" | "fill";
export interface ResourceNode { id: string; kind: ResourceKind; health: number; remaining: number; regrowSeconds?: number; }
export interface ResourceActionResult { node: ResourceNode; removed: number; drops: Record<string, number>; terrainDeformation?: { radius: number; depth: number; mode: "hole" | "fill" }; }

const drops: Record<ResourceKind, Record<string, number>> = {
  tree: { wood: 4, fiber: 1 }, rock: { stone: 3 }, bush: { fiber: 2, berries: 1 }, soil: { soil: 1 }
};

/** Call from the existing interaction system after range/tool validation. */
export function applyResourceAction(node: ResourceNode, action: ResourceAction, toolPower = 1): ResourceActionResult {
  const power = Math.max(1, toolPower);
  if (node.remaining <= 0) return { node, removed: 0, drops: {} };
  if (node.kind === "tree" && action !== "chop") return { node, removed: 0, drops: {} };
  if (node.kind === "rock" && action !== "mine") return { node, removed: 0, drops: {} };
  if (node.kind === "bush" && action !== "gather") return { node, removed: 0, drops: {} };
  if (node.kind === "soil" && action !== "dig" && action !== "fill") return { node, removed: 0, drops: {} };
  if (node.kind === "soil") return { node: { ...node }, removed: 1, drops: {}, terrainDeformation: { radius: 0.65, depth: action === "dig" ? 0.45 : -0.45, mode: action === "dig" ? "hole" : "fill" } };
  const removed = Math.min(node.remaining, power);
  const ratio = removed / Math.max(1, node.remaining);
  const reward = Object.fromEntries(Object.entries(drops[node.kind]).map(([key, value]) => [key, Math.max(1, Math.round(value * ratio))]));
  return { node: { ...node, remaining: node.remaining - removed, health: Math.max(0, node.health - power) }, removed, drops: reward };
}

export const TREE_FELLING_RULES = {
  requiresAxe: true, yieldsWoodAndFiber: true, stumpRemains: true,
  regrowAfterSeconds: 900, regrowOnlyIfStumpRemoved: false,
  treeMustBeRemovedFromBuildingFootprint: true, fallingTreeCanBlockBriefly: true
} as const;

export const TERRAIN_DIGGING_RULES = {
  maxHoleDepth: 1.2, maxHoleRadius: 2.5, requiresShovel: true,
  disallowNearBuildings: true, disallowOnRoads: true, disallowUnderWater: true,
  deformationMustPersist: true, fillConsumesSoil: true
} as const;
