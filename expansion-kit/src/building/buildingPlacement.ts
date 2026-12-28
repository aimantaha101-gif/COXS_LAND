import type { CircleObstacle, GroundQuery, Vec2 } from "../types";

export type BuildPieceKind = "foundation" | "floor" | "wall" | "door" | "window" | "roof" | "watchtower" | "storage";
export type ResourceKind = "wood" | "stone" | "fiber" | "metal";

export interface ResourceCost { resource: ResourceKind; amount: number; }
export interface BuildPieceSpec {
  kind: BuildPieceKind;
  width: number;
  depth: number;
  height: number;
  maxSlope: number;
  cost: readonly ResourceCost[];
  requiresFoundation?: boolean;
}

export interface BuildPlacement {
  id: string;
  teamId: string;
  kind: BuildPieceKind;
  x: number;
  z: number;
  rotation: number;
  health: number;
}

export interface PlacementResult {
  valid: boolean;
  reason?: "outside-world" | "in-water" | "slope-too-steep" | "blocked" | "missing-resources" | "foundation-required";
  snapped: Vec2;
  y: number;
}

export const BUILD_SPECS: Readonly<Record<BuildPieceKind, BuildPieceSpec>> = {
  foundation: { kind: "foundation", width: 4, depth: 4, height: 0.25, maxSlope: 0.18, cost: [{resource:"wood",amount:8},{resource:"fiber",amount:4}] },
  floor: { kind: "floor", width: 4, depth: 4, height: 0.2, maxSlope: 0.18, cost: [{resource:"wood",amount:6}], requiresFoundation: true },
  wall: { kind: "wall", width: 4, depth: 0.25, height: 2.6, maxSlope: 0.22, cost: [{resource:"wood",amount:5}], requiresFoundation: true },
  door: { kind: "door", width: 1.5, depth: 0.25, height: 2.4, maxSlope: 0.22, cost: [{resource:"wood",amount:4}], requiresFoundation: true },
  window: { kind: "window", width: 2, depth: 0.25, height: 2.4, maxSlope: 0.22, cost: [{resource:"wood",amount:4}], requiresFoundation: true },
  roof: { kind: "roof", width: 4, depth: 4, height: 0.3, maxSlope: 0.22, cost: [{resource:"wood",amount:7},{resource:"fiber",amount:3}], requiresFoundation: true },
  watchtower: { kind: "watchtower", width: 3, depth: 3, height: 6, maxSlope: 0.15, cost: [{resource:"wood",amount:18},{resource:"fiber",amount:8}] },
  storage: { kind: "storage", width: 2, depth: 1.5, height: 1.4, maxSlope: 0.2, cost: [{resource:"wood",amount:6}] }
};

export type Inventory = Readonly<Partial<Record<ResourceKind, number>>>;

export function snapToGrid(position: Vec2, gridSize = 1): Vec2 {
  const safeGrid = Math.max(0.25, gridSize);
  return {
    x: Math.round(position.x / safeGrid) * safeGrid,
    z: Math.round(position.z / safeGrid) * safeGrid
  };
}

export function validateBuildPlacement(args: {
  kind: BuildPieceKind;
  position: Vec2;
  gridSize?: number;
  bounds: { minX: number; maxX: number; minZ: number; maxZ: number };
  world: GroundQuery;
  obstacles: readonly CircleObstacle[];
  inventory: Inventory;
  existing: readonly BuildPlacement[];
  teamId: string;
}): PlacementResult {
  const spec = BUILD_SPECS[args.kind];
  const snapped = snapToGrid(args.position, args.gridSize);
  const halfDiagonal = Math.hypot(spec.width, spec.depth) * 0.5;
  const inside = snapped.x - halfDiagonal >= args.bounds.minX &&
    snapped.x + halfDiagonal <= args.bounds.maxX &&
    snapped.z - halfDiagonal >= args.bounds.minZ &&
    snapped.z + halfDiagonal <= args.bounds.maxZ;
  const y = args.world.heightAt(snapped.x, snapped.z);

  if (!inside) return { valid:false, reason:"outside-world", snapped, y };
  if (args.world.isWaterAt?.(snapped.x, snapped.z)) return { valid:false, reason:"in-water", snapped, y };
  if ((args.world.slopeAt?.(snapped.x, snapped.z) ?? 0) > spec.maxSlope)
    return { valid:false, reason:"slope-too-steep", snapped, y };
  if (args.obstacles.some(o => Math.hypot(o.x-snapped.x, o.z-snapped.z) < o.radius + halfDiagonal))
    return { valid:false, reason:"blocked", snapped, y };

  const hasResources = spec.cost.every(c => (args.inventory[c.resource] ?? 0) >= c.amount);
  if (!hasResources) return { valid:false, reason:"missing-resources", snapped, y };

  if (spec.requiresFoundation) {
    const foundation = args.existing.some(p => p.teamId === args.teamId &&
      p.kind === "foundation" && Math.hypot(p.x-snapped.x,p.z-snapped.z) <= 2.5);
    if (!foundation) return { valid:false, reason:"foundation-required", snapped, y };
  }
  return { valid:true, snapped, y };
}

export function deductBuildCost(kind: BuildPieceKind, inventory: Record<ResourceKind, number>): boolean {
  const cost = BUILD_SPECS[kind].cost;
  if (!cost.every(c => inventory[c.resource] >= c.amount)) return false;
  for (const item of cost) inventory[item.resource] -= item.amount;
  return true;
}
