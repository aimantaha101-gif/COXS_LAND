export type SurvivalToolId = "grass_sickle" | "utility_knife" | "fire_starter";
export interface SurvivalToolProfile { id: SurvivalToolId; name: string; durability: number; uses: readonly string[]; }
export const SURVIVAL_TOOLS: readonly SurvivalToolProfile[] = [
 { id:"grass_sickle",name:"Grass Sickle",durability:100,uses:["cut_grass","collect_fiber","clear_small_brush"] },
 { id:"utility_knife",name:"Utility Knife",durability:85,uses:["harvest_fiber","prepare_food","basic_crafting","cut_rope"] },
 { id:"fire_starter",name:"Fire Starter",durability:60,uses:["ignite_campfire","relight_cooking_fire","emergency_light"] }
] as const;
export interface CampfireState { lit:boolean; fuel:number; warmthRadius:number; lightRadius:number; }
export function igniteCampfire(fire:CampfireState, hasStarter:boolean, hasFuel:boolean):CampfireState {
 if(!hasStarter || !hasFuel || fire.lit) return fire;
 return { ...fire,lit:true,fuel:Math.max(fire.fuel,1) };
}
export function cutGrass(currentFiber:number, sickleDurability:number):{fiber:number;durability:number} {
 if(sickleDurability<=0) return {fiber:0,durability:0};
 return {fiber:Math.max(1,currentFiber),durability:Math.max(0,sickleDurability-1)};
}
