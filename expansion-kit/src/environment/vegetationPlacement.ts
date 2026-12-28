import type { Bounds2, CircleObstacle, GroundQuery, Vec3 } from "../types";
import { hashCell, TROPICAL_VEGETATION, type VegetationSpec } from "./vegetationCatalog";

export interface VegetationInstance {
  id: string;
  species: VegetationSpec["category"];
  position: Vec3;
  yaw: number;
  scale: number;
  group: string;
}

/**
 * Deterministic, grid-based vegetation scatter.
 * The caller should batch returned instances by species/group into Three.js InstancedMesh.
 */
export function generateVegetationInstances(args: {
  seed: number;
  bounds: Bounds2;
  cellSize: number;
  world: GroundQuery;
  obstacles?: readonly CircleObstacle[];
  maxInstances?: number;
  includeGrass?: boolean;
}): VegetationInstance[] {
  const cell = Math.max(2, args.cellSize);
  const obstacles = args.obstacles ?? [];
  const maxInstances = Math.max(0, args.maxInstances ?? 12000);
  const result: VegetationInstance[] = [];
  const minCellX = Math.floor(args.bounds.minX / cell);
  const maxCellX = Math.ceil(args.bounds.maxX / cell);
  const minCellZ = Math.floor(args.bounds.minZ / cell);
  const maxCellZ = Math.ceil(args.bounds.maxZ / cell);

  const speciesList = TROPICAL_VEGETATION.filter(s =>
    args.includeGrass !== false || s.category !== "grass-clump"
  );

  for (let cz = minCellZ; cz <= maxCellZ && result.length < maxInstances; cz++) {
    for (let cx = minCellX; cx <= maxCellX && result.length < maxInstances; cx++) {
      for (let si = 0; si < speciesList.length && result.length < maxInstances; si++) {
        const spec = speciesList[si];
        const chance = hashCell(args.seed, cx, cz, si * 101 + 7);
        const cellArea = (cell * cell) / 100;
        const probability = Math.min(1, spec.densityPer100m2 * cellArea * 0.16);
        if (chance > probability) continue;

        const x = (cx + hashCell(args.seed, cx, cz, si * 101 + 11)) * cell;
        const z = (cz + hashCell(args.seed, cx, cz, si * 101 + 13)) * cell;
        if (x < args.bounds.minX || x > args.bounds.maxX || z < args.bounds.minZ || z > args.bounds.maxZ) continue;
        if (args.world.isWaterAt?.(x, z)) continue;
        if ((args.world.slopeAt?.(x, z) ?? 0) > (spec.category === "coconut-palm" ? 0.48 : 0.7)) continue;

        const clearance = spec.category === "coconut-palm" ? 2.8 : spec.category === "broadleaf" ? 1.8 : 0.25;
        if (obstacles.some(o => Math.hypot(o.x - x, o.z - z) < o.radius + clearance)) continue;

        const variation = hashCell(args.seed, cx, cz, si * 101 + 17);
        const scale = spec.minScale + variation * (spec.maxScale - spec.minScale);
        result.push({
          id: `${spec.id}-${cx}-${cz}`,
          species: spec.category,
          position: { x, y: args.world.heightAt(x, z), z },
          yaw: hashCell(args.seed, cx, cz, si * 101 + 19) * Math.PI * 2,
          scale,
          group: spec.instanceGroup
        });
      }
    }
  }
  return result;
}
