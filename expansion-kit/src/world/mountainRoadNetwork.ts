import type { Bounds2, Vec2 } from "../types";
import { normalizedToWorld } from "./islandLayout";

export type RoadClass="coastal-highway"|"jungle-track"|"mountain-pass"|"volcano-trail";
export interface WorldRoad { id:string; kind:RoadClass; width:number; points:readonly Vec2[]; surface:"asphalt"|"dirt"|"gravel"|"volcanic-rock"; }
const roads:readonly WorldRoad[]=[
 {id:"island-ring-road",kind:"coastal-highway",width:8,surface:"asphalt",points:[{x:.12,z:.12},{x:.34,z:.08},{x:.62,z:.09},{x:.87,z:.18},{x:.92,z:.48},{x:.86,z:.80},{x:.60,z:.92},{x:.30,z:.91},{x:.09,z:.72},{x:.07,z:.39},{x:.12,z:.12}]},
 {id:"jungle-crossing",kind:"jungle-track",width:4.5,surface:"dirt",points:[{x:.13,z:.47},{x:.27,z:.42},{x:.38,z:.50},{x:.49,z:.57},{x:.63,z:.53},{x:.78,z:.42},{x:.88,z:.38}]},
 {id:"north-mountain-pass",kind:"mountain-pass",width:5,surface:"gravel",points:[{x:.30,z:.38},{x:.37,z:.31},{x:.44,z:.27},{x:.51,z:.30},{x:.58,z:.35},{x:.68,z:.34}]},
 {id:"south-highland-switchbacks",kind:"mountain-pass",width:4.2,surface:"gravel",points:[{x:.43,z:.62},{x:.49,z:.68},{x:.56,z:.65},{x:.62,z:.71},{x:.68,z:.68},{x:.73,z:.75}]},
 {id:"volcano-access-trail",kind:"volcano-trail",width:3.2,surface:"volcanic-rock",points:[{x:.22,z:.37},{x:.18,z:.33},{x:.15,z:.30},{x:.12,z:.27}]}
] as const;
export function getIslandRoadNetwork(bounds:Bounds2):WorldRoad[] {
 return roads.map(r=>({...r,points:r.points.map(p=>normalizedToWorld(p,bounds))}));
}
/** Suggested switchback interpolation points for a smooth Three.js tube/ribbon road mesh. */
export function buildSwitchbackControlPoints(start:Vec2,end:Vec2,bends=5,amplitude=0.035):Vec2[] {
 const dx=end.x-start.x,dz=end.z-start.z,len=Math.hypot(dx,dz)||1;
 const nx=-dz/len,nz=dx/len;
 return Array.from({length:Math.max(2,bends+2)},(_,i)=>{
  const t=i/(Math.max(2,bends+2)-1),side=i===0||i===Math.max(2,bends+2)-1?0:(i%2?1:-1)*amplitude;
  return {x:start.x+dx*t+nx*side,z:start.z+dz*t+nz*side};
 });
}
