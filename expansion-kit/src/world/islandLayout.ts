import type { Bounds2, Vec2 } from "../types";
import { clamp } from "../types";

/** Normalized world plan. Coordinates are converted to the active IslandWorld bounds at runtime. */
export type WorldLandmarkKind = "beach" | "jungle" | "hill" | "volcano" | "distant-snow-mountain" | "village";
export interface WorldLandmark { id: string; kind: WorldLandmarkKind; center: Vec2; radius: Vec2; elevation: number; }
export interface IslandScaleProfile { width: number; depth: number; interiorRatio: number; beachBand: number; }
export const COXS_LAND_SCALE: IslandScaleProfile = {
  width: 1, depth: 0.86, interiorRatio: 0.68, beachBand: 0.105
};

/** Coordinates use 0..1 and are independent of the current engine's unit scale. */
export const ISLAND_LANDMARKS: readonly WorldLandmark[] = [
  { id:"north-beach", kind:"beach", center:{x:0.50,z:0.10}, radius:{x:0.40,z:0.075}, elevation:1.2 },
  { id:"south-beach", kind:"beach", center:{x:0.50,z:0.90}, radius:{x:0.43,z:0.065}, elevation:1.0 },
  { id:"central-jungle", kind:"jungle", center:{x:0.48,z:0.49}, radius:{x:0.30,z:0.29}, elevation:8 },
  { id:"west-jungle", kind:"jungle", center:{x:0.22,z:0.53}, radius:{x:0.16,z:0.25}, elevation:5 },
  { id:"east-jungle", kind:"jungle", center:{x:0.78,z:0.48}, radius:{x:0.15,z:0.25}, elevation:6 },
  { id:"north-highlands", kind:"hill", center:{x:0.50,z:0.28}, radius:{x:0.27,z:0.18}, elevation:42 },
  { id:"south-highlands", kind:"hill", center:{x:0.58,z:0.72}, radius:{x:0.24,z:0.16}, elevation:29 },
  { id:"volcano-island", kind:"volcano", center:{x:0.12,z:0.28}, radius:{x:0.105,z:0.13}, elevation:125 },
  { id:"camp-clearing", kind:"village", center:{x:0.49,z:0.61}, radius:{x:0.075,z:0.055}, elevation:7 }
] as const;

export function normalizedToWorld(point: Vec2, bounds: Bounds2): Vec2 {
  return { x: bounds.minX + clamp(point.x,0,1)*(bounds.maxX-bounds.minX),
           z: bounds.minZ + clamp(point.z,0,1)*(bounds.maxZ-bounds.minZ) };
}
export function worldToNormalized(point: Vec2, bounds: Bounds2): Vec2 {
  return { x: clamp((point.x-bounds.minX)/(bounds.maxX-bounds.minX),0,1),
           z: clamp((point.z-bounds.minZ)/(bounds.maxZ-bounds.minZ),0,1) };
}
export function landmarkToWorld(item: WorldLandmark, bounds: Bounds2) {
  const center=normalizedToWorld(item.center,bounds);
  return { ...item, center, radius:{x:item.radius.x*(bounds.maxX-bounds.minX),z:item.radius.z*(bounds.maxZ-bounds.minZ)} };
}
/** Recommended expansion target: make playable land substantially larger, not merely zoom the camera out. */
export function getIslandExpansionTarget(currentWidth:number,currentDepth:number) {
  return { width:currentWidth*2.8, depth:currentDepth*2.5, keepSpawnNearCoast:true, preserveCurrentMovementUnits:true };
}
