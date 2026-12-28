import type { Vec3 } from "../types";

export interface SkySunProfile { direction:Vec3; color:string; intensity:number; discAngularSize:number; haloIntensity:number; }
export interface HorizonLandmark {
 id:"volcano-horizon"|"snow-mountain-horizon";
 type:"volcano"|"snow-mountain";
 position:Vec3; scale:Vec3; distance:number;
 snowLine?:number; craterRadius?:number; ashPlume?:boolean;
}
export const COXS_LAND_SUN:SkySunProfile={
 direction:{x:-0.62,y:0.48,z:-0.61},color:"#FFD58A",intensity:2.1,discAngularSize:0.018,haloIntensity:0.32
};
/** These are horizon/backdrop objects, not playable island terrain. Keep them far beyond the island. */
export function getDistantHorizonLandmarks():HorizonLandmark[] {
 return [
  {id:"volcano-horizon",type:"volcano",position:{x:-1650,y:0,z:-2450},scale:{x:520,y:430,z:500},distance:2950,craterRadius:0.22,ashPlume:false},
  {id:"snow-mountain-horizon",type:"snow-mountain",position:{x:2350,y:0,z:-6200},scale:{x:1450,y:1750,z:900},distance:6600,snowLine:0.58}
 ];
}
/** Sun disc must be actual visible geometry/sprite, not light alone. */
export const SUN_RENDER_HINTS={
 useVisibleDisc:true, useSoftHalo:true, useDirectionalLight:true, useAtmosphericTint:true,
 avoidFlatWhiteCircle:true, discSegments:32, glowLayers:3
} as const;
/** Low-poly terrain silhouette recipe for distant Japanese alpine-style snowy peak. */
export const SNOW_MOUNTAIN_RENDER_HINTS={
 mainPeakCount:1, secondaryRidgeCount:3, snowCapAboveNormalizedHeight:0.58,
 rockyLowerSlopes:true, snowRidges:true, atmosphericFade:true, silhouetteDetail:"layered-ridges"
} as const;
/** Volcanic cone with open summit crater, dark rock bands and optional faint smoke. */
export const VOLCANO_RENDER_HINTS={
 crater:true, craterDepthRatio:0.12, lavaVisible:false, rockBands:5,
 ashPlumeOptional:true, keepDistantSilhouetteReadable:true
} as const;
