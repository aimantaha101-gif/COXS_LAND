import { clamp } from "../types";

export type GroundMaterial = "deep-water" | "shallow-water" | "wet-sand" | "dry-sand" | "coastal-grass" | "inland-grass" | "rock";

export interface CoastalMaterialWeights {
  deepWater: number;
  shallowWater: number;
  wetSand: number;
  drySand: number;
  coastalGrass: number;
  inlandGrass: number;
  rock: number;
}

const smoothstep = (a: number, b: number, x: number): number => {
  const t = clamp((x-a)/(b-a),0,1);
  return t*t*(3-2*t);
};

/** Returns normalized material blend weights by height above sea level and distance inland. */
export function coastalMaterialWeights(height: number, distanceInland: number, rockiness = 0): CoastalMaterialWeights {
  const water = 1 - smoothstep(-1.2, 0.15, height);
  const shallow = (1 - water) * (1 - smoothstep(0.15, 1.8, height));
  const wetSand = smoothstep(-0.35, 0.05, height) * (1 - smoothstep(0.45, 1.25, height));
  const drySand = smoothstep(0.45, 1.0, height) * (1 - smoothstep(1.2, 3.2, distanceInland));
  const grassStart = smoothstep(1.1, 2.8, distanceInland) * smoothstep(0.8, 2.2, height);
  const coastalGrass = grassStart * (1 - smoothstep(7, 18, distanceInland));
  const inlandGrass = smoothstep(10, 24, distanceInland) * (1 - clamp(rockiness,0,1));
  const rock = clamp(rockiness,0,1) * smoothstep(2, 8, height);
  const raw = { deepWater:water, shallowWater:shallow, wetSand, drySand, coastalGrass, inlandGrass, rock };
  const total = Object.values(raw).reduce((sum,v)=>sum+v,0) || 1;
  return {
    deepWater:raw.deepWater/total, shallowWater:raw.shallowWater/total,
    wetSand:raw.wetSand/total, drySand:raw.drySand/total,
    coastalGrass:raw.coastalGrass/total, inlandGrass:raw.inlandGrass/total,
    rock:raw.rock/total
  };
}

export function chooseDominantGround(weights: CoastalMaterialWeights): GroundMaterial {
  const entries: [GroundMaterial, number][] = [
    ["deep-water",weights.deepWater],["shallow-water",weights.shallowWater],
    ["wet-sand",weights.wetSand],["dry-sand",weights.drySand],
    ["coastal-grass",weights.coastalGrass],["inland-grass",weights.inlandGrass],
    ["rock",weights.rock]
  ];
  return entries.reduce((best,current)=>current[1]>best[1]?current:best)[0];
}
