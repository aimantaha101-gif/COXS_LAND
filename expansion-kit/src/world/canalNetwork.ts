import type { Bounds2, Vec2 } from "../types";
import { normalizedToWorld } from "./islandLayout";

export interface CanalSegment {
 id:string;
 width:number;
 depth:number;
 surface:"freshwater";
 banks:"sand"|"grass"|"mud";
 points:readonly Vec2[];
 bridgesAt:readonly number[];
}
const canalPlan:readonly CanalSegment[]=[
 {id:"central-island-canal",width:13,depth:2.4,surface:"freshwater",banks:"grass",
  points:[{x:.08,z:.56},{x:.22,z:.53},{x:.34,z:.57},{x:.46,z:.52},{x:.58,z:.55},{x:.70,z:.49},{x:.84,z:.51},{x:.94,z:.46}],
  bridgesAt:[.22,.51,.79]},
 {id:"jungle-creek",width:5.5,depth:1.3,surface:"freshwater",banks:"mud",
  points:[{x:.38,z:.18},{x:.40,z:.28},{x:.37,z:.37},{x:.43,z:.46},{x:.41,z:.58}],
  bridgesAt:[.48]}
];
/** Canal centerlines in active game coordinates. Build a water ribbon and raised banks from these points. */
export function getIslandCanals(bounds:Bounds2):CanalSegment[]{
 return canalPlan.map(c=>({...c,points:c.points.map(p=>normalizedToWorld(p,bounds))}));
}
export const CANAL_RENDER_HINTS={
 useShallowFreshwater:true, waterTint:"#4D9E9A", visibleBedNearBanks:true,
 bankWidthMultiplier:1.65, gentleCurrent:true, smallRipples:true,
 bridgeDeckAboveWater:0.35, avoidOceanReflectionPass:true
} as const;
