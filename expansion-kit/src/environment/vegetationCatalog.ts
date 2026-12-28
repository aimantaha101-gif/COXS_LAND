export interface VegetationSpec {
  id: string;
  category: "coconut-palm" | "broadleaf" | "grass-clump" | "coastal-shrub" | "driftwood";
  minScale: number;
  maxScale: number;
  densityPer100m2: number;
  renderDistance: number;
  castShadow: boolean;
  instanceGroup: string;
}

export const TROPICAL_VEGETATION: readonly VegetationSpec[] = [
  { id:"coconut-palm", category:"coconut-palm", minScale:0.82, maxScale:1.28, densityPer100m2:0.7, renderDistance:180, castShadow:true, instanceGroup:"palms" },
  { id:"broadleaf", category:"broadleaf", minScale:0.7, maxScale:1.35, densityPer100m2:1.1, renderDistance:145, castShadow:true, instanceGroup:"trees" },
  { id:"grass-clump", category:"grass-clump", minScale:0.65, maxScale:1.4, densityPer100m2:34, renderDistance:48, castShadow:false, instanceGroup:"grass-near" },
  { id:"coastal-shrub", category:"coastal-shrub", minScale:0.6, maxScale:1.3, densityPer100m2:4.5, renderDistance:75, castShadow:false, instanceGroup:"shrubs" },
  { id:"driftwood", category:"driftwood", minScale:0.7, maxScale:1.5, densityPer100m2:0.18, renderDistance:55, castShadow:false, instanceGroup:"beach-details" }
];

/** Stable integer hash; same seed + cell always produces the same variation. */
export function hashCell(seed: number, cellX: number, cellZ: number, salt = 0): number {
  let h = (seed ^ Math.imul(cellX, 0x45d9f3b) ^ Math.imul(cellZ, 0x119de1f3) ^ salt) | 0;
  h = Math.imul(h ^ (h >>> 16), 0x45d9f3b);
  h = Math.imul(h ^ (h >>> 16), 0x45d9f3b);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

export function grassVariation(seed: number, cellX: number, cellZ: number) {
  const r = hashCell(seed, cellX, cellZ, 17);
  return {
    height: 0.55 + r * 0.9,
    lean: (hashCell(seed, cellX, cellZ, 31) - 0.5) * 0.5,
    hueShift: (hashCell(seed, cellX, cellZ, 53) - 0.5) * 0.16,
    clumpSize: 0.75 + hashCell(seed, cellX, cellZ, 79) * 0.65
  };
}
