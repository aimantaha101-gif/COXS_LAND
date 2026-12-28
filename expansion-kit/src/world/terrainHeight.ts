import type { Bounds2, Vec2 } from "../types";
import { clamp } from "../types";
import { worldToNormalized } from "./islandLayout";

export interface TerrainSample { height:number; slopeHint:number; biome:"beach"|"grassland"|"jungle"|"hill"|"rock"; }
const gaussian=(x:number,z:number,cx:number,cz:number,sx:number,sz:number)=>Math.exp(-(((x-cx)/sx)**2+((z-cz)/sz)**2)*0.5);
const smooth=(a:number,b:number,v:number)=>{const t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t);};

/** Deterministic broad landform height function; renderer should sample it into one terrain mesh. */
export function sampleIslandTerrain(x:number,z:number,bounds:Bounds2,seaLevel=0):TerrainSample {
  const p=worldToNormalized({x,z},bounds);
  const edge=Math.min(p.x,1-p.x,p.z,1-p.z);
  const landMask=smooth(0.015,0.12,edge);
  const inland=smooth(0.06,0.28,edge);
  const beach=1-smooth(0.035,0.105,edge);
  const central=gaussian(p.x,p.z,0.49,0.49,0.24,0.25);
  const west=gaussian(p.x,p.z,0.25,0.52,0.15,0.22);
  const east=gaussian(p.x,p.z,0.77,0.47,0.15,0.23);
  const northRidge=gaussian(p.x,p.z,0.51,0.29,0.22,0.12);
  const southRidge=gaussian(p.x,p.z,0.60,0.72,0.19,0.12);
  const volcano=gaussian(p.x,p.z,0.12,0.28,0.085,0.105);
  const ridgeNoise=(Math.sin(p.x*51+Math.sin(p.z*19))*Math.cos(p.z*43-p.x*11))*1.15;
  const hills=central*18+west*9+east*11+northRidge*40+southRidge*27;
  const volcanoMass=volcano*112;
  const height=seaLevel + landMask*(beach*1.5+inland*(3+ hills + volcanoMass + ridgeNoise));
  const biome:TerrainSample["biome"] = beach>0.52?"beach":volcano>0.35||northRidge>0.42||southRidge>0.42?"rock":central>0.25||west>0.25||east>0.25?"jungle":"grassland";
  return {height,slopeHint:clamp((hills/55)+(volcanoMass/125)*0.8,0,1),biome};
}
export function isInteriorJungle(x:number,z:number,bounds:Bounds2):boolean {
  const p=worldToNormalized({x,z},bounds);
  return (gaussian(p.x,p.z,0.49,0.49,0.27,0.25)>0.23 ||
          gaussian(p.x,p.z,0.25,0.52,0.16,0.23)>0.24 ||
          gaussian(p.x,p.z,0.77,0.47,0.16,0.23)>0.24) &&
          Math.min(p.x,1-p.x,p.z,1-p.z)>0.075;
}
